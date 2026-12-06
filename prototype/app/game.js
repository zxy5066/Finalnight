(()=>{var Pu=0,Dc=1,Iu=2;var Vr=1,Ra=2,Ns=3,Ai=0,We=1,we=2,Yi=0,Hs=1,Nc=2,Hc=3,Uc=4,Lu=5;var $i=100,Du=101,Nu=102,Hu=103,Uu=104,Fu=200,Bu=201,Ou=202,zu=203,Fc=204,Bc=205,ku=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,Yu=212,$u=213,Zu=214,Vo=0,Wo=1,Xo=2,vs=3,qo=4,Yo=5,$o=6,Zo=7,Wr=0,Ku=1,Ju=2,Zn=0,Oc=1,zc=2,kc=3,Gc=4,Vc=5,Wc=6,Xc=7;var qc=300,Zi=301,Us=302,Aa=303,Ca=304,Ln=1e3,Cn=1001,Ko=1002,ke=1003,ju=1004;var Xr=1005;var cn=1006,Pa=1007;var ui=1008;var un=1009,Yc=1010,$c=1011,Fs=1012,Ia=1013,Vn=1014,Hn=1015,Wn=1016,La=1017,Da=1018,Ki=1020,Zc=35902,Kc=35899,Jc=1021,jc=1022,En=1023,ai=1026,fi=1027,Na=1028,Ha=1029,Ci=1030,Ua=1031;var Fa=1033,qr=33776,Yr=33777,$r=33778,Zr=33779,Ba=35840,Oa=35841,za=35842,ka=35843,Ga=36196,Va=37492,Wa=37496,Xa=37488,qa=37489,Kr=37490,Ya=37491,$a=37808,Za=37809,Ka=37810,Ja=37811,ja=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,Jr=36285,dl=36286;var ar=2300,Jo=2301,ko=2302,vc=2303,Ec=2400,Sc=2401,bc=2402;var Qu=3200;var Ji=0,tf=1,di="",De="srgb",lr="srgb-linear",cr="linear",be="srgb";var Go=7680;var ef=519,nf=512,sf=513,rf=514,Qc=515,of=516,af=517,th=518,eh=519,nh=35044,Bs=35048;var ih="300 es",Pn=2e3,Es=2001;function bp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lf(){let s=hr("canvas");return s.style.display="block",s}var $h={},Ss=null;function ur(...s){let t="THREE."+s.shift();Ss?Ss("log",t,...s):console.log(t,...s)}function cf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ne(...s){s=cf(s);let t="THREE."+s.shift();if(Ss)Ss("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=cf(s);let t="THREE."+s.shift();if(Ss)Ss("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function sr(...s){let t=s.join(" ");t in $h||($h[t]=!0,ne(...s))}function hf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uf={[Vo]:Vo,[Xo]:$o,[qo]:qo,[vs]:Yo,[Wo]:Wo,[$o]:Xo,[Zo]:Zo,[Yo]:vs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,jo=180/Math.PI;function Pi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Tp(s,t){return(s%t+t)%t}function Zl(s,t,e){return(1-e)*s+e*t}function ff(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(s,t){if(t.constructor===Float32Array)return s;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pf(s,t){if(t.constructor===Float32Array)return s;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var It=ch,He=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],h=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==u||f!==p){let m=l*h+c*u+f*p+d*x;m<0&&(h=-h,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=y,c*=y,f*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=r[o],h=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+f*d+l*u-c*h,t[e+1]=l*p+f*h+c*d-a*u,t[e+2]=c*p+f*u+a*h-l*d,t[e+3]=f*p-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),d=a(r/2),h=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=i+l*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var C=hh,Kl=new C,Zh=new He,uh=class uh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],_=i[4],v=i[7],E=i[2],b=i[5],M=i[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*_+l*b,r[6]=o*g+a*v+l*M,r[1]=c*x+f*y+d*E,r[4]=c*m+f*_+d*b,r[7]=c*g+f*v+d*M,r[2]=h*x+u*y+p*E,r[5]=h*m+u*_+p*b,r[8]=h*g+u*v+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*o-a*c,h=a*l-f*r,u=c*r-o*l,p=e*d+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var re=uh,Jl=new re,Kh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let s={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[lr]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var ge=Rp();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ns,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=hr("canvas")),ns.width=t.width,ns.height=t.height;let i=ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(jl(i[o].image)):r.push(jl(i[o]))}else r=jl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Cp=0,Ql=new C,hn=class s extends Yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Cn,i=Cn,r=cn,o=ui,a=En,l=un,c=s.DEFAULT_ANISOTROPY,f=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Pi(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=qc;hn.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(u+1)/2,E=(g+1)/2,b=(f+h)/4,M=(d+x)/4,w=(p+m)/4;return _>v&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=M/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=M/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(h-f)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var Pe=fh,ta=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ta=class Ta{constructor(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m)}set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ta().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=u*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=p*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=x-h*d,e[8]=p*d+u,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=o*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Ip)}lookAt(t,e,n){let i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),xi.crossVectors(n,dn),xi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),xi.crossVectors(n,dn)),xi.normalize(),fo.crossVectors(dn,xi),i[0]=xi.x,i[4]=fo.x,i[8]=dn.x,i[1]=xi.y,i[5]=fo.y,i[9]=dn.y,i[2]=xi.z,i[6]=fo.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],_=n[7],v=n[11],E=n[15],b=i[0],M=i[4],w=i[8],D=i[12],P=i[1],H=i[5],k=i[9],Y=i[13],I=i[2],K=i[6],G=i[10],V=i[14],ct=i[3],J=i[7],rt=i[11],mt=i[15];return r[0]=o*b+a*P+l*I+c*ct,r[4]=o*M+a*H+l*K+c*J,r[8]=o*w+a*k+l*G+c*rt,r[12]=o*D+a*Y+l*V+c*mt,r[1]=f*b+d*P+h*I+u*ct,r[5]=f*M+d*H+h*K+u*J,r[9]=f*w+d*k+h*G+u*rt,r[13]=f*D+d*Y+h*V+u*mt,r[2]=p*b+x*P+m*I+g*ct,r[6]=p*M+x*H+m*K+g*J,r[10]=p*w+x*k+m*G+g*rt,r[14]=p*D+x*Y+m*V+g*mt,r[3]=y*b+_*P+v*I+E*ct,r[7]=y*M+_*H+v*K+E*J,r[11]=y*w+_*k+v*G+E*rt,r[15]=y*D+_*Y+v*V+E*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*h,_=a*u-c*d,v=a*h-l*d,E=o*u-c*f,b=o*h-l*f,M=o*d-a*f;return e*(x*y-m*_+g*v)-n*(p*y-m*E+g*b)+i*(p*_-x*E+g*M)-r*(p*v-x*b+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,_=e*l-i*o,v=e*c-r*o,E=n*l-i*a,b=n*c-r*a,M=i*c-r*l,w=f*x-d*p,D=f*m-h*p,P=f*g-u*p,H=d*m-h*x,k=d*g-u*x,Y=h*g-u*m,I=y*Y-_*k+v*H+E*P-b*D+M*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/I;return t[0]=(a*Y-l*k+c*H)*K,t[1]=(i*k-n*Y-r*H)*K,t[2]=(x*M-m*b+g*E)*K,t[3]=(h*b-d*M-u*E)*K,t[4]=(l*P-o*Y-c*D)*K,t[5]=(e*Y-i*P+r*D)*K,t[6]=(m*v-p*M-g*_)*K,t[7]=(f*M-h*v+u*_)*K,t[8]=(o*k-a*P+c*w)*K,t[9]=(n*P-e*k-r*w)*K,t[10]=(p*b-x*v+g*y)*K,t[11]=(d*v-f*b-u*y)*K,t[12]=(a*D-o*H-l*w)*K,t[13]=(e*H-n*D+i*w)*K,t[14]=(x*_-p*E-m*y)*K,t[15]=(f*E-d*_+h*y)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,d=a+a,h=r*c,u=r*f,p=r*d,x=o*f,m=o*d,g=a*d,y=l*c,_=l*f,v=l*d,E=n.x,b=n.y,M=n.z;return i[0]=(1-(x+g))*E,i[1]=(u+v)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(u-v)*b,i[5]=(1-(h+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+_)*M,i[9]=(m-y)*M,i[10]=(1-(h+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=is.set(i[0],i[1],i[2]).length(),a=is.set(i[4],i[5],i[6]).length(),l=is.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,f=1/a,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=f,Bn.elements[5]*=f,Bn.elements[6]*=f,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Pn,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Pn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Es)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Pn,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Pn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Es)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ta.prototype.isMatrix4=!0;var oe=Ta,is=new C,Bn=new oe,Pp=new C(0,0,0),Ip=new C(1,1,1),xi=new C,fo=new C,dn=new C,jh=new oe,Qh=new He,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lp=0,tu=new C,ss=new He,ti=new oe,po=new C,Ys=new C,Dp=new C,Np=new He,eu=new C(1,0,0),nu=new C(0,1,0),iu=new C(0,0,1),su={type:"added"},Hp={type:"removed"},rs={type:"childadded",child:null},tc={type:"childremoved",child:null},Ze=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new sn,n=new He,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new re}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ys,po,this.up):ti.lookAt(po,Ys,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(ti),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),rs.child=t,this.dispatchEvent(rs),rs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new C(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Tp(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ge.workingToColorSpace(en.copy(this),t),Math.round(fe(en.r*255,0,255))*65536+Math.round(fe(en.g*255,0,255))*256+Math.round(fe(en.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=De){ge.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(mo);let n=Zl(yi.h,mo.h,e),i=Zl(yi.s,mo.s,e),r=Zl(yi.l,mo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Nt;Nt.NAMES=mf;var Ts=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new C,ei=new C,nc=new C,ni=new C,os=new C,as=new C,ru=new C,ic=new C,sc=new C,rc=new C,oc=new Pe,ac=new Pe,lc=new Pe,ri=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){On.subVectors(i,e),ei.subVectors(n,e),nc.subVectors(t,e);let o=On.dot(On),a=On.dot(ei),l=On.dot(nc),c=ei.dot(ei),f=ei.dot(nc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-a*f)*h,p=(o*f-a*l)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ei.subVectors(t,e),On.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),On.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;os.subVectors(i,n),as.subVectors(r,n),ic.subVectors(t,n);let l=os.dot(ic),c=as.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,i);let f=os.dot(sc),d=as.dot(sc);if(f>=0&&d<=f)return e.copy(i);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(os,o);rc.subVectors(t,r);let u=os.dot(rc),p=as.dot(rc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(as,a);let m=f*p-u*d;if(m<=0&&d-f>=0&&u-p>=0)return ru.subVectors(r,i),a=(d-f)/(d-f+(u-p)),e.copy(i).addScaledVector(ru,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),xo.subVectors(this.max,$s),ls.subVectors(t.a,$s),cs.subVectors(t.b,$s),hs.subVectors(t.c,$s),Mi.subVectors(cs,ls),_i.subVectors(hs,cs),Bi.subVectors(ls,hs);let e=[0,-Mi.z,Mi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];return!cc(e,ls,cs,hs,xo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,ls,cs,hs,xo))?!1:(yo.crossVectors(Mi,_i),e=[yo.x,yo.y,yo.z],cc(e,ls,cs,hs,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new C,new C,new C,new C,new C,new C,new C,new C],zn=new C,go=new $n,ls=new C,cs=new C,hs=new C,Mi=new C,_i=new C,Bi=new C,$s=new C,xo=new C,yo=new C,Oi=new C;function cc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Oi.fromArray(s,r);let a=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var ze=new C,Mo=new It,Fp=0,In=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var mr=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new $n,Zs=new C,hc=new C,li=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(hc)),this.expandByPoint(Zs.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Op=0,An=new oe,uc=new Ze,us=new C,pn=new $n,Ks=new $n,$e=new C,xe=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(pn.min,Ks.min),pn.expandByPoint($e),$e.addVectors(pn.max,Ks.max),pn.expandByPoint($e)):(pn.expandByPoint(Ks.min),pn.expandByPoint(Ks.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)$e.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),$e.add(us)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;let f=new C,d=new C,h=new C,u=new It,p=new It,x=new It,m=new C,g=new C;function y(D,P,H){c[D]=c[P]=c[H]=1,f.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,H),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,H),d.sub(f),h.sub(f),p.sub(u),x.sub(u);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(k),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),a[D].add(m),a[P].add(m),a[H].add(m),l[D].add(g),l[P].add(g),l[H].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,P=_.length;D<P;++D){let H=_[D],k=H.start,Y=H.count;for(let I=k,K=k+Y;I<K;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new C,E=new C,b=new C,M=new C;function w(D){b.fromBufferAttribute(i,D),M.copy(b);let P=a[D];v.copy(P),v.sub(b.multiplyScalar(b.dot(P))).normalize(),E.crossVectors(M,P);let k=E.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,k)}for(let D=0,P=n.count;D<P;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,f=new C,d=new C;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[u++]}return new In(h,f,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ln=new C,xr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.data.array)}},fc=new C,zp=new C,kp=new re,kn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fc.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(fc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,gn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Hs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Bc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=class extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,Js=new C,ds=new C,ps=new C,ms=new It,js=new It,gf=new oe,_o=new C,Qs=new C,vo=new C,au=new It,dc=new It,lu=new It,Gi=class extends Ze{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new xr(n,3,0,!1)),fs.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Eo(_o.set(-.5,-.5,0),ps,o,ds,i,r),Eo(Qs.set(.5,-.5,0),ps,o,ds,i,r),Eo(vo.set(.5,.5,0),ps,o,ds,i,r),au.set(0,0),dc.set(1,0),lu.set(1,1);let a=t.ray.intersectTriangle(_o,Qs,vo,!1,Js);if(a===null&&(Eo(Qs.set(-.5,.5,0),ps,o,ds,i,r),dc.set(0,1),a=t.ray.intersectTriangle(_o,vo,Qs,!1,Js),a===null))return;let l=t.ray.origin.distanceTo(Js);l<t.near||l>t.far||e.push({distance:l,point:Js.clone(),uv:ri.getInterpolation(Js,_o,Qs,vo,au,dc,lu,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Eo(s,t,e,n,i,r){ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(js.x=r*ms.x-i*ms.y,js.y=i*ms.x+r*ms.y):js.copy(ms),s.copy(t),s.x+=js.x,s.y+=js.y,s.applyMatrix4(gf)}var si=new C,pc=new C,So=new C,bo=new C,yr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){pc.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=bo.dot(this.direction),l=-bo.dot(So),c=bo.lengthSq(),f=Math.abs(1-o*o),d,h,u,p;if(f>0)if(d=o*l-a,h=o*a-l,p=r*f,d>=0)if(h>=-p)if(h<=p){let x=1/f;d*=x,h*=x,u=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(pc).addScaledVector(So,h),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=t.x-o.x,h=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,_=n.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(f),M,w,D,P,H,k,Y,I,K,G,V,ct;if(v>=E&&v>=b?(D=l,k=d,K=p,ct=g,l>=0?(M=c,w=f,P=h,H=u,Y=x,I=m,G=y,V=_):(M=f,w=c,P=u,H=h,Y=m,I=x,G=_,V=y)):E>=b?(D=c,k=h,K=x,ct=y,c>=0?(M=f,w=l,P=u,H=d,Y=m,I=p,G=_,V=g):(M=l,w=f,P=d,H=u,Y=p,I=m,G=g,V=_)):(D=f,k=u,K=m,ct=_,f>=0?(M=l,w=c,P=d,H=h,Y=p,I=x,G=g,V=y):(M=c,w=l,P=h,H=d,Y=x,I=p,G=y,V=g)),D===0)return null;let J=M/D,rt=w/D,mt=1/D,Ut=P-J*k,Et=H-rt*k,O=Y-J*K,dt=I-rt*K,bt=G-J*ct,vt=V-rt*ct,pt=bt*dt-vt*O,wt=Ut*vt-Et*bt,Yt=O*Et-dt*Ut;if(i){if(pt<0||wt<0||Yt<0)return null}else if((pt<0||wt<0||Yt<0)&&(pt>0||wt>0||Yt>0))return null;let Ht=pt+wt+Yt;if(Ht===0)return null;let Ft=mt*(pt*k+wt*K+Yt*ct);return(Ht>0?Ft<0:Ft>0)?null:this.at(Ft/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new oe,zi=new yr,wo=new li,hu=new C,To=new C,Ro=new C,Ao=new C,mc=new C,Co=new C,uu=new C,Po=new C,F=class extends Ze{constructor(t=new xe,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],d=r[l];f!==0&&(mc.fromBufferAttribute(d,t),o?Co.addScaledVector(mc,f):Co.addScaledVector(mc.sub(e),f))}e.add(Co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(wo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(wo,hu)===null||zi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),zi.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,E=_;v<E;v+=3){let b=a.getX(v),M=a.getX(v+1),w=a.getX(v+2);i=Io(this,g,t,n,c,f,d,b,M,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);i=Io(this,o,t,n,c,f,d,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,E=_;v<E;v+=3){let b=v,M=v+1,w=v+2;i=Io(this,g,t,n,c,f,d,b,M,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,v=m+2;i=Io(this,o,t,n,c,f,d,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Vp(s,t,e,n,i,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ai,a),l===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:s}}function Io(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,To),s.getVertexPosition(l,Ro),s.getVertexPosition(c,Ao);let f=Vp(s,t,e,n,To,Ro,Ao,uu);if(f){let d=new C;ri.getBarycoord(uu,To,Ro,Ao,d),i&&(f.uv=ri.getInterpolatedAttribute(i,a,l,c,d,new It)),r&&(f.uv1=ri.getInterpolatedAttribute(r,a,l,c,d,new It)),o&&(f.normal=ri.getInterpolatedAttribute(o,a,l,c,d,new C),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};ri.getNormal(To,Ro,Ao,h.normal),f.face=h,f.barycoord=d}return f}var Vi=class extends hn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ke,f=ke,d,h){super(null,o,a,l,c,f,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends In{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new oe,fu=new oe,Lo=[],du=new $n,Wp=new oe,tr=new F,er=new li,Ge=class extends F{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),du.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),er.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),fu.multiplyMatrices(n,gs),tr.matrixWorld=fu,tr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(i*this.count),i,this.count,Na,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ki=new li,Xp=new It(.5,.5),Do=new C,Si=class{constructor(t=new kn,e=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],v=r[14],E=r[15];if(i[0].setComponents(c-o,u-f,g-p,E-y).normalize(),i[1].setComponents(c+o,u+f,g+p,E+y).normalize(),i[2].setComponents(c+a,u+d,g+x,E+_).normalize(),i[3].setComponents(c-a,u-d,g-x,E-_).normalize(),n)i[4].setComponents(l,h,m,v).normalize(),i[5].setComponents(c-l,u-h,g-m,E-v).normalize();else if(i[4].setComponents(c-l,u-h,g-m,E-v).normalize(),e===Pn)i[5].setComponents(c+l,u+h,g+m,E+v).normalize();else if(e===Es)i[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Xp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Do.x=i.normal.x>0?t.max.x:t.min.x,Do.y=i.normal.y>0?t.max.y:t.min.y,Do.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new oe,ia=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Si),n[i].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Si),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bi=class extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new C,ra=new C,mu=new oe,nr=new yr,No=new li,gc=new C,gu=new C,Wi=class extends Ze{constructor(t=new xe,e=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)sa.fromBufferAttribute(e,i-1),ra.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new te(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;mu.copy(i).invert(),nr.copy(t.ray).applyMatrix4(mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=f.getX(x),y=f.getX(x+1),_=Ho(this,t,nr,l,g,y,x);_&&e.push(_)}if(this.isLineLoop){let x=f.getX(p-1),m=f.getX(u),g=Ho(this,t,nr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=Ho(this,t,nr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ho(this,t,nr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ho(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(sa.fromBufferAttribute(a,i),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,gc,gu)>n)return;gc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:gu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _r=class extends hn{constructor(t=[],e=Zi,n,i,r,o,a,l,c,f){super(t,e,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends hn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends hn{constructor(t,e,n=Vn,i,r,o,a=ke,l=ke,c,f=ai,d=1){if(f!==ai&&f!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ci{constructor(t,e=Vn,n=Zi,i,r,o=ke,a=ke,l,c=ai){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jt=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function p(x,m,g,y,_,v,E,b,M,w,D){let P=v/M,H=E/w,k=v/2,Y=E/2,I=b/2,K=M+1,G=w+1,V=0,ct=0,J=new C;for(let rt=0;rt<G;rt++){let mt=rt*H-Y;for(let Ut=0;Ut<K;Ut++){let Et=Ut*P-k;J[x]=Et*y,J[m]=mt*_,J[g]=I,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=b>0?1:-1,f.push(J.x,J.y,J.z),d.push(Ut/M),d.push(1-rt/w),V+=1}}for(let rt=0;rt<w;rt++)for(let mt=0;mt<M;mt++){let Ut=h+mt+K*rt,Et=h+mt+K*(rt+1),O=h+(mt+1)+K*(rt+1),dt=h+(mt+1)+K*rt;l.push(Ut,Et,dt),l.push(Et,O,dt),ct+=6}a.addGroup(u,ct,D),u+=ct,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yn=class s extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],f=e/2,d=Math.PI/2*t,h=e,u=2*d+h,p=n*2+r,x=i+1,m=new C,g=new C;for(let y=0;y<=p;y++){let _=0,v=0,E=0,b=0;if(y<=n){let D=y/n,P=D*Math.PI/2;v=-f-t*Math.cos(P),E=t*Math.sin(P),b=-t*Math.cos(P),_=D*d}else if(y<=n+r){let D=(y-n)/r;v=-f+D*e,E=t,b=0,_=d+D*h}else{let D=(y-n-r)/n,P=D*Math.PI/2;v=f+t*Math.sin(P),E=t*Math.cos(P),b=t*Math.sin(P),_=d+h+D*d}let M=Math.max(0,Math.min(1,_/u)),w=0;y===0?w=.5/i:y===p&&(w=-.5/i);for(let D=0;D<=i;D++){let P=D/i,H=P*Math.PI*2,k=Math.sin(H),Y=Math.cos(H);g.x=-E*Y,g.y=v,g.z=E*k,a.push(g.x,g.y,g.z),m.set(-E*Y,b,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+w,M)}if(y>0){let D=(y-1)*x;for(let P=0;P<i;P++){let H=D+P,k=D+P+1,Y=y*x+P,I=y*x+P+1;o.push(H,k,Y),o.push(k,I,Y)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Dn=class s extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,f=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gt=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],d=[],h=[],u=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function y(){let v=new C,E=new C,b=0,M=(e-t)/n;for(let w=0;w<=r;w++){let D=[],P=w/r,H=P*(e-t)+t;for(let k=0;k<=i;k++){let Y=k/i,I=Y*l+a,K=Math.sin(I),G=Math.cos(I);E.x=H*K,E.y=-P*n+m,E.z=H*G,d.push(E.x,E.y,E.z),v.set(K,M,G).normalize(),h.push(v.x,v.y,v.z),u.push(Y,1-P),D.push(p++)}x.push(D)}for(let w=0;w<i;w++)for(let D=0;D<r;D++){let P=x[D][w],H=x[D+1][w],k=x[D+1][w+1],Y=x[D][w+1];(t>0||D!==0)&&(f.push(P,H,Y),b+=3),(e>0||D!==r-1)&&(f.push(H,k,Y),b+=3)}c.addGroup(g,b,0),g+=b}function _(v){let E=p,b=new It,M=new C,w=0,D=v===!0?t:e,P=v===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*P,0),h.push(0,P,0),u.push(.5,.5),p++;let H=p;for(let k=0;k<=i;k++){let I=k/i*l+a,K=Math.cos(I),G=Math.sin(I);M.x=D*G,M.y=m*P,M.z=D*K,d.push(M.x,M.y,M.z),h.push(0,P,0),b.x=K*.5+.5,b.y=G*.5*P+.5,u.push(b.x,b.y),p++}for(let k=0;k<i;k++){let Y=E+k,I=H+k;v===!0?f.push(I,I+1,Y):f.push(I+1,I,Y),w+=3}c.addGroup(g,w,v===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ve=class s extends Gt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class s extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),f(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new C,v=new C,E=new C;for(let b=0;b<e.length;b+=3)u(e[b+0],_),u(e[b+1],v),u(e[b+2],E),l(_,v,E,y)}function l(y,_,v,E){let b=E+1,M=[];for(let w=0;w<=b;w++){M[w]=[];let D=y.clone().lerp(v,w/b),P=_.clone().lerp(v,w/b),H=b-w;for(let k=0;k<=H;k++)k===0&&w===b?M[w][k]=D:M[w][k]=D.clone().lerp(P,k/H)}for(let w=0;w<b;w++)for(let D=0;D<2*(b-w)-1;D++){let P=Math.floor(D/2);D%2===0?(h(M[w][P+1]),h(M[w+1][P]),h(M[w][P])):(h(M[w][P+1]),h(M[w+1][P+1]),h(M[w+1][P]))}}function c(y){let _=new C;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let y=new C;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(v,1-E)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],E=o[y+4],b=Math.max(_,v,E),M=Math.min(_,v,E);b>.9&&M<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function u(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new C,_=new C,v=new C,E=new C,b=new It,M=new It,w=new It;for(let D=0,P=0;D<r.length;D+=9,P+=6){y.set(r[D+0],r[D+1],r[D+2]),_.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),b.set(o[P+0],o[P+1]),M.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),E.copy(y).add(_).add(v).divideScalar(3);let H=m(E);x(b,P+0,y,H),x(M,P+2,_,H),x(w,P+4,v,H)}}function x(y,_,v,E){E<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Sr=class s extends Rs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let f=n[i],h=n[i+1]-f,u=(o-f)/h;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new It:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],o=[],a=new C,l=new oe;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(fe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends As{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,u*=f,i(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var xu=new C,yu=new C,xc=new sh,yc=new sh,Mc=new sh,aa=class extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%r]:(yu.subVectors(i[0],i[1]).add(i[0]),c=yu);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(xu.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),xc.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,p,x,m),yc.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,p,x,m),Mc.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),yc.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Mc.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(xc.calc(l),yc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function qp(s,t){let e=1-s;return e*e*t}function Yp(s,t){return 2*(1-s)*s*t}function $p(s,t){return s*s*t}function rr(s,t,e,n){return qp(s,t)+Yp(s,e)+$p(s,n)}function Zp(s,t){let e=1-s;return e*e*e*t}function Kp(s,t){let e=1-s;return 3*e*e*s*t}function Jp(s,t){return 3*(1-s)*s*s*t}function jp(s,t){return s*s*s*t}function or(s,t,e,n,i){return Zp(s,t)+Kp(s,e)+Jp(s,n)+jp(s,i)}var br=class extends Mn{constructor(t=new It,e=new It,n=new It,i=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new It){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Mn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y),or(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends Mn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Mn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends Mn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Mn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y),rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Mu(a,l.x,c.x,f.x,d.x),Mu(a,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new It().fromArray(i))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:aa,CubicBezierCurve:br,CubicBezierCurve3:la,EllipseCurve:As,LineCurve:wr,LineCurve3:ca,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:ha,SplineCurve:Rr}),ua=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new wc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ar=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wr(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Tr(this.currentPoint.clone(),new It(t,e),new It(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new br(this.currentPoint.clone(),new It(t,e),new It(n,i),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new As(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends Ar{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ar().fromJSON(i))}return this}};function Qp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=xf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let f=a,d=l;for(let h=e;h<i;h+=e){let u=s[h],p=s[h+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>d&&(d=p)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function xf(s,t,e,n,i){let r;if(i===mm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=_u(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_u(o/n|0,s[o],s[o+1],r);return r&&Ps(r,r.next)&&(Ir(r),r=r.next),r}function Xi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&cm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?em(s,n,i,r):tm(s)){t.push(l.i,s.i,c.i),Ir(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=nm(Xi(s),t),Cr(s,t,e,n,i,r,2)):o===2&&im(s,t,e,n,i,r):Cr(Xi(s),t,e,n,i,r,1);break}}}function tm(s){let t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=d&&p.y<=u&&ir(i,a,r,l,o,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function em(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ne(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,f=i.y,d=r.y,h=o.y,u=Math.min(a,l,c),p=Math.min(f,d,h),x=Math.max(a,l,c),m=Math.max(f,d,h),g=Tc(u,p,t,e,n),y=Tc(x,m,t,e,n),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=g&&v&&v.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ir(a,f,l,d,c,h,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ir(a,f,l,d,c,h,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ir(a,f,l,d,c,h,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ir(a,f,l,d,c,h,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ps(n,i)&&Mf(n,e,e.next,i)&&Pr(n,i)&&Pr(i,n)&&(t.push(n.i,e.i,i.i),Ir(e),Ir(e.next),e=s=i),e=e.next}while(e!==s);return Xi(e)}function im(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fm(o,a)){let l=_f(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Cr(o,t,e,n,i,r,0),Cr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=xf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(um(c))}i.sort(rm);for(let r=0;r<i.length;r++)e=om(i[r],e);return e}function rm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function om(s,t){let e=am(s,t);if(!e)return t;let n=_f(e,s);return Xi(n,n.next),Xi(e,e.next)}function am(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ps(s,e))return e;do{if(Ps(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Pr(e,s)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&lm(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function lm(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function cm(s,t,e,n){let i=s;do i.z===0&&(i.z=Tc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hm(i)}function hm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Tc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function um(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function yf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ir(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&yf(s,t,e,n,i,r,o,a)}function fm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dm(s,t)&&(Pr(s,t)&&Pr(t,s)&&pm(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||Ps(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ps(s,t){return s.x===t.x&&s.y===t.y}function Mf(s,t,e,n){let i=Fo(Ne(s,t,e)),r=Fo(Ne(s,t,n)),o=Fo(Ne(e,n,s)),a=Fo(Ne(e,n,t));return!!(i!==r&&o!==a||i===0&&Uo(s,e,t)||r===0&&Uo(s,n,t)||o===0&&Uo(e,s,n)||a===0&&Uo(e,t,n))}function Uo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fo(s){return s>0?1:s<0?-1:0}function dm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Mf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function pm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _f(s,t){let e=Rc(s.i,s.x,s.y),n=Rc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(s,t,e,n){let i=Rc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Rc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ac=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},Gn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];vu(t),Eu(n,t);let o=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Eu(n,e[l]);let a=Ac.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Eu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Lr=class s extends xe{constructor(t=new Cs([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gm,_,v=!1,E,b,M,w;if(g){_=g.getSpacedPoints(f),v=!0,h=!1;let lt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,lt),b=new C,M=new C,w=new C}h||(m=0,u=0,p=0,x=0);let D=a.extractPoints(c),P=D.shape,H=D.holes;if(!Gn.isClockWise(P)){P=P.reverse();for(let lt=0,Tt=H.length;lt<Tt;lt++){let xt=H[lt];Gn.isClockWise(xt)&&(H[lt]=xt.reverse())}}function Y(lt){let xt=10000000000000001e-36,yt=lt[0];for(let _t=1;_t<=lt.length;_t++){let L=_t%lt.length,z=lt[L],Z=z.x-yt.x,at=z.y-yt.y,U=Z*Z+at*at,T=Math.max(Math.abs(z.x),Math.abs(z.y),Math.abs(yt.x),Math.abs(yt.y)),$=xt*T*T;if(U<=$){lt.splice(L,1),_t--;continue}yt=z}}Y(P),H.forEach(Y);let I=H.length,K=P;for(let lt=0;lt<I;lt++){let Tt=H[lt];P=P.concat(Tt)}function G(lt,Tt,xt){return Tt||se("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Tt,xt)}let V=P.length;function ct(lt,Tt,xt){let yt,_t,L,z=lt.x-Tt.x,Z=lt.y-Tt.y,at=xt.x-lt.x,U=xt.y-lt.y,T=z*z+Z*Z,$=z*U-Z*at;if(Math.abs($)>Number.EPSILON){let et=Math.sqrt(T),Q=Math.sqrt(at*at+U*U),tt=Tt.x-Z/et,Pt=Tt.y+z/et,St=xt.x-U/Q,At=xt.y+at/Q,R=((St-tt)*U-(At-Pt)*at)/(z*U-Z*at);yt=tt+z*R-lt.x,_t=Pt+Z*R-lt.y;let S=yt*yt+_t*_t;if(S<=2)return new It(yt,_t);L=Math.sqrt(S/2)}else{let et=!1;z>Number.EPSILON?at>Number.EPSILON&&(et=!0):z<-Number.EPSILON?at<-Number.EPSILON&&(et=!0):Math.sign(Z)===Math.sign(U)&&(et=!0),et?(yt=-Z,_t=z,L=Math.sqrt(T)):(yt=z,_t=Z,L=Math.sqrt(T/2))}return new It(yt/L,_t/L)}let J=[];for(let lt=0,Tt=K.length,xt=Tt-1,yt=lt+1;lt<Tt;lt++,xt++,yt++)xt===Tt&&(xt=0),yt===Tt&&(yt=0),J[lt]=ct(K[lt],K[xt],K[yt]);let rt=[],mt,Ut=J.concat();for(let lt=0,Tt=I;lt<Tt;lt++){let xt=H[lt];mt=[];for(let yt=0,_t=xt.length,L=_t-1,z=yt+1;yt<_t;yt++,L++,z++)L===_t&&(L=0),z===_t&&(z=0),mt[yt]=ct(xt[yt],xt[L],xt[z]);rt.push(mt),Ut=Ut.concat(mt)}let Et;if(m===0)Et=Gn.triangulateShape(K,H);else{let lt=[],Tt=[];for(let xt=0;xt<m;xt++){let yt=xt/m,_t=u*Math.cos(yt*Math.PI/2),L=p*Math.sin(yt*Math.PI/2)+x;for(let z=0,Z=K.length;z<Z;z++){let at=G(K[z],J[z],L);wt(at.x,at.y,-_t),yt===0&&lt.push(at)}for(let z=0,Z=I;z<Z;z++){let at=H[z];mt=rt[z];let U=[];for(let T=0,$=at.length;T<$;T++){let et=G(at[T],mt[T],L);wt(et.x,et.y,-_t),yt===0&&U.push(et)}yt===0&&Tt.push(U)}}Et=Gn.triangulateShape(lt,Tt)}let O=Et.length,dt=p+x;for(let lt=0;lt<V;lt++){let Tt=h?G(P[lt],Ut[lt],dt):P[lt];v?(M.copy(E.normals[0]).multiplyScalar(Tt.x),b.copy(E.binormals[0]).multiplyScalar(Tt.y),w.copy(_[0]).add(M).add(b),wt(w.x,w.y,w.z)):wt(Tt.x,Tt.y,0)}for(let lt=1;lt<=f;lt++)for(let Tt=0;Tt<V;Tt++){let xt=h?G(P[Tt],Ut[Tt],dt):P[Tt];v?(M.copy(E.normals[lt]).multiplyScalar(xt.x),b.copy(E.binormals[lt]).multiplyScalar(xt.y),w.copy(_[lt]).add(M).add(b),wt(w.x,w.y,w.z)):wt(xt.x,xt.y,d/f*lt)}for(let lt=m-1;lt>=0;lt--){let Tt=lt/m,xt=u*Math.cos(Tt*Math.PI/2),yt=p*Math.sin(Tt*Math.PI/2)+x;for(let _t=0,L=K.length;_t<L;_t++){let z=G(K[_t],J[_t],yt);wt(z.x,z.y,d+xt)}for(let _t=0,L=H.length;_t<L;_t++){let z=H[_t];mt=rt[_t];for(let Z=0,at=z.length;Z<at;Z++){let U=G(z[Z],mt[Z],yt);v?wt(U.x,U.y+_[f-1].y,_[f-1].x+xt):wt(U.x,U.y,d+xt)}}}bt(),vt();function bt(){let lt=i.length/3;if(h){let Tt=0,xt=V*Tt;for(let yt=0;yt<O;yt++){let _t=Et[yt];Yt(_t[2]+xt,_t[1]+xt,_t[0]+xt)}Tt=f+m*2,xt=V*Tt;for(let yt=0;yt<O;yt++){let _t=Et[yt];Yt(_t[0]+xt,_t[1]+xt,_t[2]+xt)}}else{for(let Tt=0;Tt<O;Tt++){let xt=Et[Tt];Yt(xt[2],xt[1],xt[0])}for(let Tt=0;Tt<O;Tt++){let xt=Et[Tt];Yt(xt[0]+V*f,xt[1]+V*f,xt[2]+V*f)}}n.addGroup(lt,i.length/3-lt,0)}function vt(){let lt=i.length/3,Tt=0;pt(K,Tt),Tt+=K.length;for(let xt=0,yt=H.length;xt<yt;xt++){let _t=H[xt];pt(_t,Tt),Tt+=_t.length}n.addGroup(lt,i.length/3-lt,1)}function pt(lt,Tt){let xt=lt.length;for(;--xt>=0;){let yt=xt,_t=xt-1;_t<0&&(_t=lt.length-1);for(let L=0,z=f+m*2;L<z;L++){let Z=V*L,at=V*(L+1),U=Tt+yt+Z,T=Tt+_t+Z,$=Tt+_t+at,et=Tt+yt+at;Ht(U,T,$,et)}}}function wt(lt,Tt,xt){l.push(lt),l.push(Tt),l.push(xt)}function Yt(lt,Tt,xt){Ft(lt),Ft(Tt),Ft(xt);let yt=i.length/3,_t=y.generateTopUV(n,i,yt-3,yt-2,yt-1);Bt(_t[0]),Bt(_t[1]),Bt(_t[2])}function Ht(lt,Tt,xt,yt){Ft(lt),Ft(Tt),Ft(yt),Ft(Tt),Ft(xt),Ft(yt);let _t=i.length/3,L=y.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);Bt(L[0]),Bt(L[1]),Bt(L[3]),Bt(L[1]),Bt(L[2]),Bt(L[3])}function Ft(lt){i.push(l[lt*3+0]),i.push(l[lt*3+1]),i.push(l[lt*3+2])}function Bt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wc[i.type]().fromJSON(i)),new s(n,t.options)}},gm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new It(r,o),new It(a,l),new It(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[i*3],u=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-d),new It(h,1-p),new It(x,1-g)]:[new It(a,1-l),new It(f,1-d),new It(u,1-p),new It(m,1-g)]}};function xm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class s extends Rs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Dr=class s extends xe{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,d=new C,h=new It,u=new C,p=new C,x=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*f*i,v=Math.sin(_),E=Math.cos(_);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*E,o.push(d.x,d.y,d.z),h.x=y/e,h.y=b/(t.length-1),a.push(h.x,h.y);let M=l[3*b+0]*v,w=l[3*b+1],D=l[3*b+0]*E;c.push(M,w,D)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,E=v,b=v+t.length,M=v+t.length+1,w=v+1;r.push(E,b,w),r.push(M,w,b)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Nr=class s extends Rs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ke=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,d=t/a,h=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*h-o;for(let _=0;_<c;_++){let v=_*d-r;p.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,v=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;u.push(_,v,b),u.push(v,E,b)}this.setIndex(u),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hi=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],f=[],d=t,h=(e-t)/i,u=new C,p=new It;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,f.push(p.x,p.y)}d+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,_=y,v=y+n+1,E=y+n+2,b=y+1;a.push(_,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var he=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new C,h=new C,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,v=o+_*a,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let D=w/e,P=i+D*r;d.x=-b*Math.cos(P),d.y=E,d.z=b*Math.sin(P),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(D+M,1-_),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=f[g][y+1],v=f[g][y],E=f[g+1][y],b=f[g+1][y+1];(g!==0||o>0)&&u.push(_,v,b),(g!==n-1||l<Math.PI)&&u.push(v,E,b)}this.setIndex(u),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _e=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],d=[],h=new C,u=new C,p=new C;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),f.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,v=(i+1)*x+m;l.push(g,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ji(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Su(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Su(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=ji(s[e]);for(let i in n)t[i]=n[i]}return t}function Su(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ym(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var vf={clone:ji,merge:rn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new It().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qi=class extends gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Wr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hr=class extends gn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var de=class extends gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Wr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:r=t,a=2*e-n;break;case bc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=t,l=2*n-e;break;case bc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-u)*m+(1.5+u)*x+.5*p,v=u*m-u*x;for(let E=0;E!==a;++E)r[E]=g*o[f+E]+y*o[c+E]+_*o[l+E]+v*o[d+E];return r}},ga=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*f;return r}},xa=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends wi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*h+p*2,y=d[g],_=d[g+1],v=t*h+p*2,E=f[v],b=f[v+1],M=Em(n,e,y,E,i);r[p]=Ef(M,x,_,b,m)}return r}};function Ef(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function vm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Em(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Ef(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=vm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Bo(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Bo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Bo(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&wp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Bo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function bu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function wu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Jo;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ar;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};Ma.prototype.ValueTypeName="color";var _a=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};_a.prototype.ValueTypeName="number";var va=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ur=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends vn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ar;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};Ea.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new Sa,ba=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new oe,Tu=new C,Ru=new C,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new C,zo=new He,qn=new C,Br=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,zo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oo,zo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new C,Au=new It,Cu=new It,nn=class extends Br{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Cu),e.subVectors(Cu,Au)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($l*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cc=class extends Fr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Is{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zr=class extends Br{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends Fr{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=-90,Ms=1,Ds=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(ys,Ms,t,e);i.layers=this.layers,this.add(i);let r=new nn(ys,Ms,t,e);r.layers=this.layers,this.add(r);let o=new nn(ys,Ms,t,e);o.layers=this.layers,this.add(o);let a=new nn(ys,Ms,t,e);a.layers=this.layers,this.add(a);let l=new nn(ys,Ms,t,e);l.layers=this.layers,this.add(l);let c=new nn(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",Sm=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",bm="[^"+oh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",ah),Tm=/(WCOD+)?/.source.replace("WCOD",bm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Cm=new RegExp("^"+wm+Tm+Rm+Am+"$"),Pm=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ic;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Gr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ne("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var dh=class dh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};dh.prototype.isMatrix2=!0;var Lc=dh;function lh(s,t,e,n){let i=Im(n);switch(e){case Jc:return s*t;case Na:return s*t/i.components*i.byteLength;case Ha:return s*t/i.components*i.byteLength;case Ci:return s*t*2/i.components*i.byteLength;case Ua:return s*t*2/i.components*i.byteLength;case jc:return s*t*3/i.components*i.byteLength;case En:return s*t*4/i.components*i.byteLength;case Fa:return s*t*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:case ka:return Math.max(s,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(s,8)*Math.max(t,8)/2;case Ga:case Va:case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Kr:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Jr:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(s){switch(s){case un:case Yc:return{byteLength:1,components:1};case Fs:case $c:case Wn:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case Vn:case Ia:case Hn:return{byteLength:4,components:1};case Zc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Dm(s){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let f=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,f);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){let p=d[h],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];s.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Nm,alphahash_pars_fragment:Hm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Bm,alphatest_pars_fragment:Om,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:w0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:S0,lights_pars_begin:b0,lights_toon_fragment:T0,lights_toon_pars_fragment:R0,lights_phong_fragment:A0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:O0,map_fragment:z0,map_pars_fragment:k0,map_particle_fragment:G0,map_particle_pars_fragment:V0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:$0,morphtarget_pars_vertex:Z0,morphtarget_vertex:K0,normal_fragment_begin:J0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:_g,skinning_vertex:vg,skinnormal_vertex:Eg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Rg,transmission_pars_fragment:Ag,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Hg,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Bg,depth_vert:Og,depth_frag:zg,distance_vert:kg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:$g,meshlambert_vert:Zg,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:ax,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:fx},Wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Jn={basic:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:rn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:rn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:rn([Wt.points,Wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:rn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:rn([Wt.common,Wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:rn([Wt.sprite,Wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:rn([Wt.common,Wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:rn([Wt.lights,Wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Jn.physical={uniforms:rn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var ml={r:0,b:0,g:0},dx=new oe,qf=new re;qf.set(-1,0,0,0,1,0,0,0,1);function px(s,t,e,n,i,r){let o=new Nt(0),a=i===!0?0:1,l,c,f=null,d=0,h=null;function u(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(y){let _=!1,v=u(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,_){let v=u(_);v&&v.isCubeTexture?(c===void 0&&(c=new F(new Jt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ji(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qf),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,(f!==v||d!==v.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new F(new Ke(2,2),new Nn({name:"BackgroundMaterial",uniforms:ji(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(ml,rh(s)),e.buffers.color.setClear(ml.r,ml.g,ml.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function mx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(H,k,Y,I,K){let G=!1,V=d(H,I,Y,k);r!==V&&(r=V,c(r.object)),G=u(H,I,Y,K),G&&p(H,I,Y,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(H,k,Y,I),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(H){return s.bindVertexArray(H)}function f(H){return s.deleteVertexArray(H)}function d(H,k,Y,I){let K=I.wireframe===!0,G=n[k.id];G===void 0&&(G={},n[k.id]=G);let V=H.isInstancedMesh===!0?H.id:0,ct=G[V];ct===void 0&&(ct={},G[V]=ct);let J=ct[Y.id];J===void 0&&(J={},ct[Y.id]=J);let rt=J[K];return rt===void 0&&(rt=h(l()),J[K]=rt),rt}function h(H){let k=[],Y=[],I=[];for(let K=0;K<e;K++)k[K]=0,Y[K]=0,I[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:I,object:H,attributes:{},index:null}}function u(H,k,Y,I){let K=r.attributes,G=k.attributes,V=0,ct=Y.getAttributes();for(let J in ct)if(ct[J].location>=0){let mt=K[J],Ut=G[J];if(Ut===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(Ut=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(Ut=H.instanceColor)),mt===void 0||mt.attribute!==Ut||Ut&&mt.data!==Ut.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function p(H,k,Y,I){let K={},G=k.attributes,V=0,ct=Y.getAttributes();for(let J in ct)if(ct[J].location>=0){let mt=G[J];mt===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(mt=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(mt=H.instanceColor));let Ut={};Ut.attribute=mt,mt&&mt.data&&(Ut.data=mt.data),K[J]=Ut,V++}r.attributes=K,r.attributesNum=V,r.index=I}function x(){let H=r.newAttributes;for(let k=0,Y=H.length;k<Y;k++)H[k]=0}function m(H){g(H,0)}function g(H,k){let Y=r.newAttributes,I=r.enabledAttributes,K=r.attributeDivisors;Y[H]=1,I[H]===0&&(s.enableVertexAttribArray(H),I[H]=1),K[H]!==k&&(s.vertexAttribDivisor(H,k),K[H]=k)}function y(){let H=r.newAttributes,k=r.enabledAttributes;for(let Y=0,I=k.length;Y<I;Y++)k[Y]!==H[Y]&&(s.disableVertexAttribArray(Y),k[Y]=0)}function _(H,k,Y,I,K,G,V){V===!0?s.vertexAttribIPointer(H,k,Y,K,G):s.vertexAttribPointer(H,k,Y,I,K,G)}function v(H,k,Y,I){x();let K=I.attributes,G=Y.getAttributes(),V=k.defaultAttributeValues;for(let ct in G){let J=G[ct];if(J.location>=0){let rt=K[ct];if(rt===void 0&&(ct==="instanceMatrix"&&H.instanceMatrix&&(rt=H.instanceMatrix),ct==="instanceColor"&&H.instanceColor&&(rt=H.instanceColor)),rt!==void 0){let mt=rt.normalized,Ut=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;let O=Et.buffer,dt=Et.type,bt=Et.bytesPerElement,vt=dt===s.INT||dt===s.UNSIGNED_INT||rt.gpuType===Ia;if(rt.isInterleavedBufferAttribute){let pt=rt.data,wt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Yt=rt.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ht=0;Ht<J.locationSize;Ht++)g(J.location+Ht,pt.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ht=0;Ht<J.locationSize;Ht++)m(J.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,O);for(let Ht=0;Ht<J.locationSize;Ht++)_(J.location+Ht,Ut/J.locationSize,dt,mt,wt*bt,(Yt+Ut/J.locationSize*Ht)*bt,vt)}else{if(rt.isInstancedBufferAttribute){for(let pt=0;pt<J.locationSize;pt++)g(J.location+pt,rt.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<J.locationSize;pt++)m(J.location+pt);s.bindBuffer(s.ARRAY_BUFFER,O);for(let pt=0;pt<J.locationSize;pt++)_(J.location+pt,Ut/J.locationSize,dt,mt,Ut*bt,Ut/J.locationSize*pt*bt,vt)}}else if(V!==void 0){let mt=V[ct];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(J.location,mt);break;case 3:s.vertexAttrib3fv(J.location,mt);break;case 4:s.vertexAttrib4fv(J.location,mt);break;default:s.vertexAttrib1fv(J.location,mt)}}}}y()}function E(){D();for(let H in n){let k=n[H];for(let Y in k){let I=k[Y];for(let K in I){let G=I[K];for(let V in G)f(G[V].object),delete G[V];delete I[K]}}delete n[H]}}function b(H){if(n[H.id]===void 0)return;let k=n[H.id];for(let Y in k){let I=k[Y];for(let K in I){let G=I[K];for(let V in G)f(G[V].object),delete G[V];delete I[K]}}delete n[H.id]}function M(H){for(let k in n){let Y=n[k];for(let I in Y){let K=Y[I];if(K[H.id]===void 0)continue;let G=K[H.id];for(let V in G)f(G[V].object),delete G[V];delete K[H.id]}}}function w(H){for(let k in n){let Y=n[k],I=H.isInstancedMesh===!0?H.id:0,K=Y[I];if(K!==void 0){for(let G in K){let V=K[G];for(let ct in V)f(V[ct].object),delete V[ct];delete K[G]}delete Y[I],Object.keys(Y).length===0&&delete n[k]}}}function D(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function gx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==En&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let w=M===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==un&&M!==Hn&&!w&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ne("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:E,samples:b}}function yx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new kn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,_=y*4,v=g.clippingState||null;l.value=v,v=f(p,h,_,u);for(let E=0;E!==_;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=u;_!==x;++_,v+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var to=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Yi});r.uniforms.tEquirect.value=e;let o=new F(i,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=cn),new Ds(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},bf=256,Mx=3,_x=20,Yf=256,$f=16,vx=3,Ex=new C,Sx=new Nt,xl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new F(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ex}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Sx));let m=new Ds(n,i,f);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,ff(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===Us?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wf(t,!1,!1),n=Math.log2(t)-Mx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zi||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=wx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-vx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function wf(s,t,e){return new to(s,{minFilter:ui,generateMipmaps:t,type:Wn,colorSpace:lr,depthBuffer:e})}function eo(s,t,e){return new Nn({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:We,blending:Yi,depthTest:!1,depthWrite:!1})}function bx(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function wx(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function Tx(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function Tf(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Aa||u===Ca)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new to(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===Aa||u===Ca,x=u===Zi||u===Us;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new xl(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new xl(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,u){return u===Aa?h.mapping=Zi:u===Ca&&(h.mapping=Us),h}function l(h){let u=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ax(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&sr("WebGLRenderer: "+n+" extension not supported."),i}}}function Cx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?gr:mr,v=new _(Math.ceil(y/3)*6,1),E=v.array;if(x!==null){let M=x.array;g=x.version;for(let w=0,D=0;w<y;w+=3){let P=M[w+0],H=M[w+1],k=M[w+2];E[D++]=P,E[D++]=H,E[D++]=H,E[D++]=k,E[D++]=k,E[D++]=P}}else{g=m.version;for(let M=0,w=0;M<y;M+=3){let D=M+0,P=M+1,H=M+2;E[w++]=D,E[w++]=P,E[w++]=P,E[w++]=H,E[w++]=H,E[w++]=D}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Px(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,u){u!==0&&(s.drawElementsInstanced(n,h,r,d*o,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ix(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lx(s,t,e){let n=new WeakMap,i=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let D=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*d),M=new fr(b,v,E,d);M.type=Hn,M.needsUpdate=!0;let w=_*4;for(let P=0;P<d;P++){let H=m[P],k=g[P],Y=y[P],I=v*E*4*P;for(let K=0;K<H.count;K++){let G=K*w;u===!0&&(i.fromBufferAttribute(H,K),b[I+G+0]=i.x,b[I+G+1]=i.y,b[I+G+2]=i.z,b[I+G+3]=0),p===!0&&(i.fromBufferAttribute(k,K),b[I+G+4]=i.x,b[I+G+5]=i.y,b[I+G+6]=i.z,b[I+G+7]=0),x===!0&&(i.fromBufferAttribute(Y,K),b[I+G+8]=i.x,b[I+G+9]=i.y,b[I+G+10]=i.z,b[I+G+11]=Y.itemSize===4?i.w:1)}}h={count:d,texture:M,size:new It(v,E)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Dx(s,t,e,n,i){let r=new WeakMap;function o(c){let f=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Nx={[Oc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Hx(s,t,e,n,i,r){let o=new mn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new xe;f.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new F(f,d),u=new zr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,_=[],v=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let M=0;M<_.length;M++){let w=_[M];w.setSize&&w.setSize(E,b)}},this.setEffects=function(E){_=E,v=_.length>0&&_[0].isRenderPass===!0;let b=o.width,M=o.height;_.length>0&&a===null&&(a=new mn(b,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(b,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&_.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ci(b,M),r===!0&&(c.format=fi,c.type=Ki)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<_.length;D++){let P=_[D];P.setSize&&P.setSize(b,M),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,b){if(m||E.toneMapping===Zn&&_.length===0)return!1;if(y=b,b!==null){let M=b.width,w=b.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return v===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(E,b){E.toneMapping=g,m=!0;let M=o,w=a;for(let D=0;D<_.length;D++){let P=_[D];P.enabled!==!1&&(P.render(E,w,M,b),P.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},ge.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");let D=Nx[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(y),E.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}var Zf=new hn,Kf=new ci(1,1),Jf=new vr(1),jf=new fr,Qf=new ea,td=new _r,Af=[],Cf=[],Pf=new Float32Array(16),If=new Float32Array(9),Lf=new Float32Array(4);function zs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Af[i];if(r===void 0&&(r=new Float32Array(i),Af[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ml(s,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ux(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function zx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Lf.set(n),s.uniformMatrix2fv(this.addr,!1,Lf),qe(e,n)}}function kx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),qe(e,n)}}function Gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Pf.set(n),s.uniformMatrix4fv(this.addr,!1,Pf),qe(e,n)}}function Vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function _l(s){return s.version===0&&(s.compareFunction=eh,s.needsUpdate=!0),s}function Jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_l(Kf):r=Zf,e.setTexture2D(t||r,i)}function jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qf,i)}function Qx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_l(Jf):r=td,e.setTextureCube(t||r,i)}function ty(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||jf,i)}function ey(s){switch(s){case 5126:return Ux;case 35664:return Fx;case 35665:return Bx;case 35666:return Ox;case 35674:return zx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ty}}function ny(s,t){s.uniform1fv(this.addr,t)}function iy(s,t){let e=zs(t,this.size,2);s.uniform2fv(this.addr,e)}function sy(s,t){let e=zs(t,this.size,3);s.uniform3fv(this.addr,e)}function ry(s,t){let e=zs(t,this.size,4);s.uniform4fv(this.addr,e)}function oy(s,t){let e=zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ay(s,t){let e=zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ly(s,t){let e=zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function cy(s,t){s.uniform1iv(this.addr,t)}function hy(s,t){s.uniform2iv(this.addr,t)}function uy(s,t){s.uniform3iv(this.addr,t)}function fy(s,t){s.uniform4iv(this.addr,t)}function dy(s,t){s.uniform1uiv(this.addr,t)}function py(s,t){s.uniform2uiv(this.addr,t)}function my(s,t){s.uniform3uiv(this.addr,t)}function gy(s,t){s.uniform4uiv(this.addr,t)}function xy(s,t,e){let n=this.cache,i=t.length,r=Ml(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=_l(Kf):o=Zf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function yy(s,t,e){let n=this.cache,i=t.length,r=Ml(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Qf,r[o])}function My(s,t,e){let n=this.cache,i=t.length,r=Ml(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=_l(Jf):o=td;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function _y(s,t,e){let n=this.cache,i=t.length,r=Ml(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||jf,r[o])}function vy(s){switch(s){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return _y}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ey(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vy(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Df(s,t){s.seq.push(t),s.map[t.id]=t}function Ey(s,t,e){let n=s.name,i=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Df(e,c===void 0?new gh(a,s,t):new xh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new yh(a),Df(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ey(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Nf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Sy=37297,by=0;function wy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hf=new re;function Ty(s){ge._getMatrix(Hf,ge.workingColorSpace,s);let t=`mat3( ${Hf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wy(s.getShaderSource(t),a)}else return r}function Ry(s,t){let e=Ty(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[Oc]:"Linear",[zc]:"Reinhard",[kc]:"Cineon",[Gc]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Vc]:"Custom"};function Cy(s,t){let e=Ay[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new C;function Py(){ge.getLuminanceCoefficients(gl);let s=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Ly(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Qr(s){return s!==""}function Ff(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(s){return s.replace(Ny,Hy)}function Hy(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(s){return s.replace(Uy,Fy)}function Fy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var By={[Vr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Oy(s){return By[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zy={[Us]:"ENVMAP_MODE_REFRACTION"};function ky(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gy={[Wr]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Vy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gy[s.combine]||"ENVMAP_BLENDING_NONE"}function Wy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Oy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ky(e),d=Vy(e),h=Iy(e),u=Ly(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(x=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ue.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Cy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Mh(o),o=Ff(o,e),o=Bf(o,e),a=Mh(a),a=Ff(a,e),a=Bf(a,e),o=Of(o),a=Of(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,_=g+m+a,v=Nf(i,i.VERTEX_SHADER,y),E=Nf(i,i.FRAGMENT_SHADER,_);i.attachShader(p,v),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(P){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(p)||"",k=i.getShaderInfoLog(v)||"",Y=i.getShaderInfoLog(E)||"",I=H.trim(),K=k.trim(),G=Y.trim(),V=!0,ct=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,E);else{let J=Uf(i,v,"vertex"),rt=Uf(i,E,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+J+`
`+rt)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(K===""||G==="")&&(ct=!1);ct&&(P.diagnostics={runnable:V,programLog:I,vertexShader:{log:K,prefix:x},fragmentShader:{log:G,prefix:m}})}i.deleteShader(v),i.deleteShader(E),M=new Os(i,p),w=Dy(i,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,Sy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var Xy=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}};function qy(s){return s===Ci||s===Kr||s===Jr}function Yy(s,t,e,n,i,r){let o=new dr,a=new _h,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,D,P,H,k){let Y=P.fog,I=H.geometry,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||K,G),ct=h[M.type],J=n.precision;M.precision!==null&&(J=n.getMaxPrecision(M.precision),J!==M.precision&&ne("WebGLProgram.getParameters:",M.precision,"not supported, using",J,"instead."));let rt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,mt=rt!==void 0?rt.length:0,Ut=0;I.morphAttributes.position!==void 0&&(Ut=1),I.morphAttributes.normal!==void 0&&(Ut=2),I.morphAttributes.color!==void 0&&(Ut=3);let Et,O,dt,bt;if(ct){let Vt=Jn[ct];Et=Vt.vertexShader,O=Vt.fragmentShader}else{Et=M.vertexShader,O=M.fragmentShader;let Vt=a.getVertexShaderStage(M),ye=a.getFragmentShaderStage(M);a.update(M,Vt,ye),dt=Vt.id,bt=ye.id}let vt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),wt=H.isInstancedMesh===!0,Yt=H.isBatchedMesh===!0,Ht=!!M.map,Ft=!!M.matcap,Bt=!!V,lt=Bt&&V.isPMREMTexture===!0,Tt=!!M.aoMap,xt=!!M.lightMap,yt=!!M.bumpMap&&M.wireframe===!1,_t=!!M.normalMap,L=!!M.displacementMap,z=!!M.emissiveMap,Z=!!M.metalnessMap,at=!!M.roughnessMap,U=M.anisotropy>0,T=M.clearcoat>0,$=M.diffuseRoughness>0,et=M.dispersion>0,Q=M.retroreflectivity>0,tt=M.iridescence>0,Pt=M.sheen>0,St=M.transmission>0,At=U&&!!M.anisotropyMap,R=T&&!!M.clearcoatMap,S=T&&!!M.clearcoatNormalMap,B=T&&!!M.clearcoatRoughnessMap,q=$&&!!M.diffuseRoughnessMap,W=tt&&!!M.iridescenceMap,nt=tt&&!!M.iridescenceThicknessMap,gt=Pt&&!!M.sheenColorMap,j=Pt&&!!M.sheenRoughnessMap,it=!!M.specularMap,Mt=!!M.specularColorMap,N=!!M.specularIntensityMap,ut=St&&!!M.transmissionMap,ht=St&&!!M.thicknessMap,Rt=!!M.gradientMap,Ct=!!M.alphaMap,Lt=M.alphaTest>0,qt=!!M.alphaHash,ee=!!M.extensions,Dt=Zn;M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Dt=s.toneMapping);let jt=lt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ae={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:Et,fragmentShader:O,defines:M.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:J,batching:Yt,batchingColor:Yt&&H._colorsTexture!==null,instancing:wt,instancingColor:wt&&H.instanceColor!==null,instancingMorph:wt&&H.morphTexture!==null,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:Ft,envMap:Bt,envMapMode:Bt&&V.mapping,envMapPMREM:lt,envMapMaxLod:lt?jt.length-1:null,envMapSize:lt?jt[0].width:null,aoMap:Tt,lightMap:xt,bumpMap:yt,normalMap:_t,displacementMap:L,emissiveMap:z,normalMapObjectSpace:_t&&M.normalMapType===tf,normalMapTangentSpace:_t&&M.normalMapType===Ji,packedNormalMap:_t&&M.normalMapType===Ji&&qy(M.normalMap.format),metalnessMap:Z,roughnessMap:at,anisotropy:U,anisotropyMap:At,clearcoat:T,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:$,diffuseRoughnessMap:q,dispersion:et,retroreflection:Q,iridescence:tt,iridescenceMap:W,iridescenceThicknessMap:nt,sheen:Pt,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:it,specularColorMap:Mt,specularIntensityMap:N,transmission:St,transmissionMap:ut,thicknessMap:ht,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Lt,alphaHash:qt,combine:M.combine,mapUv:Ht&&u(M.map.channel),aoMapUv:Tt&&u(M.aoMap.channel),lightMapUv:xt&&u(M.lightMap.channel),bumpMapUv:yt&&u(M.bumpMap.channel),normalMapUv:_t&&u(M.normalMap.channel),displacementMapUv:L&&u(M.displacementMap.channel),emissiveMapUv:z&&u(M.emissiveMap.channel),metalnessMapUv:Z&&u(M.metalnessMap.channel),roughnessMapUv:at&&u(M.roughnessMap.channel),anisotropyMapUv:At&&u(M.anisotropyMap.channel),clearcoatMapUv:R&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:W&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(M.sheenRoughnessMap.channel),specularMapUv:it&&u(M.specularMap.channel),specularColorMapUv:Mt&&u(M.specularColorMap.channel),specularIntensityMapUv:N&&u(M.specularIntensityMap.channel),transmissionMapUv:ut&&u(M.transmissionMap.channel),thicknessMapUv:ht&&u(M.thicknessMap.channel),alphaMapUv:Ct&&u(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_t||U),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!I.attributes.uv&&(Ht||Ct),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&_t===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===be,decodeVideoTextureEmissive:z&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ee&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&M.extensions.multiDraw===!0||Yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)w.push(D),w.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let w=h[M.type],D;if(w){let P=Jn[w];D=vf.clone(P.uniforms)}else D=M.uniforms;return D}function _(M,w){let D=f.get(w);return D!==void 0?++D.usedTimes:(D=new Wy(s,w,M,i),c.push(D),f.set(w,D)),D}function v(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function $y(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Zy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function kf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Gf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,p,x,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let _=a(h,u,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function c(h,u,p,x,m,g){let y=a(h,u,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function f(h,u){e.length>1&&e.sort(h||Zy),n.length>1&&n.sort(u||kf),i.length>1&&i.sort(u||kf)}function d(){for(let h=t,u=s.length;h<u;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:f}}function Ky(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Gf,s.set(n,[o])):i>=r.length?(o=new Gf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Jy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Nt};break;case"SpotLight":e={position:new C,direction:new C,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function jy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Qy=0;function tM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function eM(s){let t=new Jy,e=jy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let i=new C,r=new oe,o=new oe;function a(c){let f=0,d=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,_=0,v=0,E=0,b=0,M=0,w=0,D=0,P=0;c.sort(tM);for(let k=0,Y=c.length;k<Y;k++){let I=c[k],K=I.color,G=I.intensity,V=I.distance,ct=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ci?ct=I.shadow.map.texture:ct=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=K.r*G,d+=K.g*G,h+=K.b*G;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],G);P++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[p]=mt,n.sunShadowMap[p]=ct;let Ut=rt.getViewportCount();for(let Et=0;Et<Ut;Et++)n.sunShadowMatrix[x+Et]=rt.getMatrix(Et),n.sunShadowCascade[x+Et]=rt._cascadeData[Et];x+=Ut,p++}n.sun[u]=J,u++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.directionalShadow[m]=mt,n.directionalShadowMap[m]=ct,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(K).multiplyScalar(G),J.distance=V,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[y]=J;let rt=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,rt.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[y]=rt.matrix,I.castShadow){let mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.spotShadow[y]=mt,n.spotShadowMap[y]=ct,M++}y++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(K).multiplyScalar(G),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=J,_++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,mt.shadowCameraNear=rt.camera.near,mt.shadowCameraFar=rt.camera.far,n.pointShadow[g]=mt,n.pointShadowMap[g]=ct,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(G),J.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[v]=J,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let H=n.hash;(H.sunLength!==u||H.directionalLength!==m||H.pointLength!==g||H.spotLength!==y||H.rectAreaLength!==_||H.hemiLength!==v||H.numSunShadows!==p||H.numDirectionalShadows!==E||H.numPointShadows!==b||H.numSpotShadows!==M||H.numSpotMaps!==w||H.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,H.sunLength=u,H.directionalLength=m,H.pointLength=g,H.spotLength=y,H.rectAreaLength=_,H.hemiLength=v,H.numSunShadows=p,H.numDirectionalShadows=E,H.numPointShadows=b,H.numSpotShadows=M,H.numSpotMaps=w,H.numLightProbes=P,n.version=Qy++)}function l(c,f){let d=0,h=0,u=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),h++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Vf(s){let t=new eM(s),e=[],n=[],i=[];function r(d){f.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Vf(s),t.set(i,[a])):r>=o.length?(a=new Vf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
}`,rM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],oM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Wf=new oe,jr=new C,mh=new C;function aM(s,t,e){let n=new Si,i=new It,r=new It,o=new Pe,a=new da,l=new pa,c={},f=e.maxTextureSize,d={[Ai]:We,[We]:Ai,[we]:we},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:iM,fragmentShader:sM}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new F(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(b,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ra&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=g!==this.type;Y&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(K=>K.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,K=b.length;I<K;I++){let G=b[I],V=G.shadow;if(V===void 0){ne("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ct=V.getFrameExtents();i.multiply(ct),r.copy(V.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/ct.x),i.x=r.x*ct.x,V.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/ct.y),i.y=r.y*ct.y,V.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||Y===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ns){if(G.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new mn(i.x,i.y,{format:Ci,type:Wn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new ci(i.x,i.y,Hn),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke}else G.isPointLight?(V.map=new to(i.x),V.map.depthTexture=new vr(i.x,Vn)):(V.map=new mn(i.x,i.y),V.map.depthTexture=new ci(i.x,i.y,Vn)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=ai,this.type===Vr?(V.map.depthTexture.compareFunction=J?th:Qc,V.map.depthTexture.minFilter=cn,V.map.depthTexture.magFilter=cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let rt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,w);let mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Ut=0;Ut<rt;Ut++){let Et=V.getCamera(Ut);if(G.isPointLight){let O=V.camera,dt=V.matrix,bt=G.distance||O.far;bt!==O.far&&(O.far=bt,O.updateProjectionMatrix()),jr.setFromMatrixPosition(G.matrixWorld),O.position.copy(jr),mh.copy(O.position),mh.add(rM[Ut]),O.up.copy(oM[Ut]),O.lookAt(mh),O.updateMatrixWorld(),dt.makeTranslation(-jr.x,-jr.y,-jr.z),Wf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wf,O.coordinateSystem,O.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(V.map),s.clear());let O=V.getViewport(Ut);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),k.viewport(o)}n=V.getFrustum(Ut),v(M,w,Et,G,mt,this.type)}V.isPointLightShadow!==!0&&this.type===Ns&&y(V,w),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,P,H)};function y(b,M){let w=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(i.x,i.y,{format:Ci,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(M,null,w,h,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(M,null,w,u,x,null)}function _(b,M,w,D){let P=null,H=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(H!==void 0)P=H;else if(P=w.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=P.uuid,Y=M.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let K=I[Y];K===void 0&&(K=P.clone(),I[Y]=K,M.addEventListener("dispose",E)),P=K}if(P.visible=M.visible,P.wireframe=M.wireframe,D===Ns?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:d[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=s.properties.get(P);k.light=w}return P}function v(b,M,w,D,P,H){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&H===Ns)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let I=t.update(b),K=b.material;if(Array.isArray(K)){let G=I.groups;for(let V=0,ct=G.length;V<ct;V++){let J=G[V],rt=K[J.materialIndex];if(rt&&rt.visible){let mt=_(b,rt,D,H);b.onBeforeShadow(s,b,M,w,I,mt,J),s.renderBufferDirect(w,null,I,mt,b,J),b.onAfterShadow(s,b,M,w,I,mt,J)}}}else if(K.visible){let G=_(b,K,D,H);b.onBeforeShadow(s,b,M,w,I,G,null),s.renderBufferDirect(w,null,I,G,b,null),b.onAfterShadow(s,b,M,w,I,G,null)}}let Y=b.children;for(let I=0,K=Y.length;I<K;I++)v(Y[I],M,w,D,P,H)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function lM(s,t){function e(){let N=!1,ut=new Pe,ht=null,Rt=new Pe(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!N&&(s.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,qt,ee,Dt){Dt===!0&&(Ct*=ee,Lt*=ee,qt*=ee),ut.set(Ct,Lt,qt,ee),Rt.equals(ut)===!1&&(s.clearColor(Ct,Lt,qt,ee),Rt.copy(ut))},reset:function(){N=!1,ht=null,Rt.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,ht=null,Rt=null,Ct=null;return{setReversed:function(Lt){if(ut!==Lt){let qt=t.get("EXT_clip_control");Lt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ut=Lt;let ee=Ct;Ct=null,this.setClear(ee)}},getReversed:function(){return ut},setTest:function(Lt){Lt?pt(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(Lt){ht!==Lt&&!N&&(s.depthMask(Lt),ht=Lt)},setFunc:function(Lt){if(ut&&(Lt=uf[Lt]),Rt!==Lt){switch(Lt){case Vo:s.depthFunc(s.NEVER);break;case Wo:s.depthFunc(s.ALWAYS);break;case Xo:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case qo:s.depthFunc(s.EQUAL);break;case Yo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case Zo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,ut&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){N=!1,ht=null,Rt=null,Ct=null,ut=!1}}}function i(){let N=!1,ut=null,ht=null,Rt=null,Ct=null,Lt=null,qt=null,ee=null,Dt=null;return{setTest:function(jt){N||(jt?pt(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!N&&(s.stencilMask(jt),ut=jt)},setFunc:function(jt,ae,Vt){(ht!==jt||Rt!==ae||Ct!==Vt)&&(s.stencilFunc(jt,ae,Vt),ht=jt,Rt=ae,Ct=Vt)},setOp:function(jt,ae,Vt){(Lt!==jt||qt!==ae||ee!==Vt)&&(s.stencilOp(jt,ae,Vt),Lt=jt,qt=ae,ee=Vt)},setLocked:function(jt){N=jt},setClear:function(jt){Dt!==jt&&(s.clearStencil(jt),Dt=jt)},reset:function(){N=!1,ut=null,ht=null,Rt=null,Ct=null,Lt=null,qt=null,ee=null,Dt=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,E=null,b=null,M=null,w=new Nt(0,0,0),D=0,P=!1,H=null,k=null,Y=null,I=null,K=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ct=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=ct>=1):J.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=ct>=2);let rt=null,mt={},Ut=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),O=new Pe().fromArray(Ut),dt=new Pe().fromArray(Et);function bt(N,ut,ht,Rt){let Ct=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(N,Lt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<ht;qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(ut+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Lt}let vt={};vt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(vs),yt(!1),_t(Dc),pt(s.CULL_FACE),Tt(Yi);function pt(N){f[N]!==!0&&(s.enable(N),f[N]=!0)}function wt(N){f[N]!==!1&&(s.disable(N),f[N]=!1)}function Yt(N,ut){return h[N]!==ut?(s.bindFramebuffer(N,ut),h[N]=ut,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ht(N,ut){let ht=p,Rt=!1;if(N){ht=u.get(ut),ht===void 0&&(ht=[],u.set(ut,ht));let Ct=N.textures;if(ht.length!==Ct.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,qt=Ct.length;Lt<qt;Lt++)ht[Lt]=s.COLOR_ATTACHMENT0+Lt;ht.length=Ct.length,Rt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(ht)}function Ft(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let Bt={[$i]:s.FUNC_ADD,[Du]:s.FUNC_SUBTRACT,[Nu]:s.FUNC_REVERSE_SUBTRACT};Bt[Hu]=s.MIN,Bt[Uu]=s.MAX;let lt={[Fu]:s.ZERO,[Bu]:s.ONE,[Ou]:s.SRC_COLOR,[Fc]:s.SRC_ALPHA,[Xu]:s.SRC_ALPHA_SATURATE,[Vu]:s.DST_COLOR,[ku]:s.DST_ALPHA,[zu]:s.ONE_MINUS_SRC_COLOR,[Bc]:s.ONE_MINUS_SRC_ALPHA,[Wu]:s.ONE_MINUS_DST_COLOR,[Gu]:s.ONE_MINUS_DST_ALPHA,[qu]:s.CONSTANT_COLOR,[Yu]:s.ONE_MINUS_CONSTANT_COLOR,[$u]:s.CONSTANT_ALPHA,[Zu]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(N,ut,ht,Rt,Ct,Lt,qt,ee,Dt,jt){if(N===Yi){m===!0&&(wt(s.BLEND),m=!1);return}if(m===!1&&(pt(s.BLEND),m=!0),N!==Lu){if(N!==g||jt!==P){if((y!==$i||E!==$i)&&(s.blendEquation(s.FUNC_ADD),y=$i,E=$i),jt)switch(N){case Hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nc:s.blendFunc(s.ONE,s.ONE);break;case Hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",N);break}else switch(N){case Hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",N);break}_=null,v=null,b=null,M=null,w.set(0,0,0),D=0,g=N,P=jt}return}Ct=Ct||ut,Lt=Lt||ht,qt=qt||Rt,(ut!==y||Ct!==E)&&(s.blendEquationSeparate(Bt[ut],Bt[Ct]),y=ut,E=Ct),(ht!==_||Rt!==v||Lt!==b||qt!==M)&&(s.blendFuncSeparate(lt[ht],lt[Rt],lt[Lt],lt[qt]),_=ht,v=Rt,b=Lt,M=qt),(ee.equals(w)===!1||Dt!==D)&&(s.blendColor(ee.r,ee.g,ee.b,Dt),w.copy(ee),D=Dt),g=N,P=!1}function xt(N,ut){N.side===we?wt(s.CULL_FACE):pt(s.CULL_FACE);let ht=N.side===We;ut&&(ht=!ht),yt(ht),N.blending===Hs&&N.transparent===!1?Tt(Yi):Tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Rt=N.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){H!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),H=N)}function _t(N){N!==Pu?(pt(s.CULL_FACE),N!==k&&(N===Dc?s.cullFace(s.BACK):N===Iu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),k=N}function L(N){N!==Y&&(V&&s.lineWidth(N),Y=N)}function z(N,ut,ht){N?(pt(s.POLYGON_OFFSET_FILL),(I!==ut||K!==ht)&&(I=ut,K=ht,o.getReversed()&&(ut=-ut,ht=-ht),s.polygonOffset(ut,ht))):wt(s.POLYGON_OFFSET_FILL)}function Z(N){N?pt(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function at(N){N===void 0&&(N=s.TEXTURE0+G-1),rt!==N&&(s.activeTexture(N),rt=N)}function U(N,ut,ht){ht===void 0&&(rt===null?ht=s.TEXTURE0+G-1:ht=rt);let Rt=mt[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},mt[ht]=Rt),(Rt.type!==N||Rt.texture!==ut)&&(rt!==ht&&(s.activeTexture(ht),rt=ht),s.bindTexture(N,ut||vt[N]),Rt.type=N,Rt.texture=ut)}function T(){let N=mt[rt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{s.compressedTexImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function Q(){try{s.texSubImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function tt(){try{s.texSubImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function St(){try{s.compressedTexSubImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function At(){try{s.texStorage2D(...arguments)}catch(N){se("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){se("WebGLState:",N)}}function S(){try{s.texImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function B(){try{s.texImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function q(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function W(N,ut){d[N]!==ut&&(s.pixelStorei(N,ut),d[N]=ut)}function nt(N){O.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),O.copy(N))}function gt(N){dt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function j(N,ut){let ht=c.get(ut);ht===void 0&&(ht=new WeakMap,c.set(ut,ht));let Rt=ht.get(N);Rt===void 0&&(Rt=s.getUniformBlockIndex(ut,N.name),s.uniformBlockBinding(ut,Rt,Rt),ht.set(N,Rt))}function it(N,ut,ht){let Ct=c.get(ut).get(N);l[Ct]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ct,ht),l[Ct]=ht)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},d={},rt=null,mt={},h={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,E=null,b=null,M=null,w=new Nt(0,0,0),D=0,P=!1,H=null,k=null,Y=null,I=null,K=null,O.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:wt,bindFramebuffer:Yt,drawBuffers:Ht,useProgram:Ft,setBlending:Tt,setMaterial:xt,setFlipSided:yt,setCullFace:_t,setLineWidth:L,setPolygonOffset:z,setScissorTest:Z,activeTexture:at,bindTexture:U,unbindTexture:T,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:S,texImage3D:B,pixelStorei:W,getParameter:q,updateUBOMapping:j,uniformBlockBinding:it,texStorage2D:At,texStorage3D:R,texSubImage2D:Q,texSubImage3D:tt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:St,scissor:nt,viewport:gt,reset:Mt}}function cM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):hr("canvas")}function y(R,S,B){let q=1,W=At(R);if((W.width>B||W.height>B)&&(q=B/Math.max(W.width,W.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let nt=Math.floor(q*W.width),gt=Math.floor(q*W.height);h===void 0&&(h=g(nt,gt));let j=S?g(nt,gt):h;return j.width=nt,j.height=gt,j.getContext("2d").drawImage(R,0,0,nt,gt),ne("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+nt+"x"+gt+")."),j}else return"data"in R&&ne("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function _(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,S,B,q,W,nt=!1){if(R!==null){if(s[R]!==void 0)return s[R];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;q&&(gt=t.get("EXT_texture_norm16"),gt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),B===s.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),S===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),B===s.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),B===s.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),S===s.RGBA){let it=nt?cr:ge.getTransfer(W);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=it===be?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),B===s.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,S){let B;return R?S===null||S===Vn||S===Ki?B=s.DEPTH24_STENCIL8:S===Hn?B=s.DEPTH32F_STENCIL8:S===Fs&&(B=s.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vn||S===Ki?B=s.DEPTH_COMPONENT24:S===Hn?B=s.DEPTH_COMPONENT32F:S===Fs&&(B=s.DEPTH_COMPONENT16),B}function w(R,S){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function D(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),x.register(R,S,S)}function P(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function H(R){Y(R.target)}function k(R){I(R.target)}function Y(R){R.removeEventListener("dispose",H),P(R),G(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",k),P(R),ct(R)}function K(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):Y(S))}p.clear(),d.clear()}function G(R){let S=n.get(R);if(S.__webglInit===void 0)return;let B=R.source,q=u.get(B);if(q){let W=q[S.__cacheKey];W.usedTimes--,W.usedTimes===0&&V(R),Object.keys(q).length===0&&u.delete(B)}n.remove(R)}function V(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let B=R.source,q=u.get(B);delete q[S.__cacheKey],o.memory.textures--}function ct(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&Y(B),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(S.__webglFramebuffer[W]))for(let nt=0;nt<S.__webglFramebuffer[W].length;nt++)s.deleteFramebuffer(S.__webglFramebuffer[W][nt]);else s.deleteFramebuffer(S.__webglFramebuffer[W]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[W])}else{if(Array.isArray(S.__webglFramebuffer))for(let W=0;W<S.__webglFramebuffer.length;W++)s.deleteFramebuffer(S.__webglFramebuffer[W]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let W=0;W<S.__webglColorRenderbuffer.length;W++)S.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[W]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=R.textures;for(let W=0,nt=q.length;W<nt;W++){let gt=n.get(q[W]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(q[W])}n.remove(R)}let J=0;function rt(){J=0}function mt(){return J}function Ut(R){J=R}function Et(){let R=J;return R>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function dt(R,S){let B=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let q=R.image;if(q===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function bt(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,S);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function vt(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function pt(R,S){let B=n.get(R);if(R.version>0&&B.__version!==R.version){yt(B,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let wt={[Ln]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[Ko]:s.MIRRORED_REPEAT},Yt={[ke]:s.NEAREST,[ju]:s.NEAREST_MIPMAP_NEAREST,[Xr]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Pa]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},Ht={[nf]:s.NEVER,[eh]:s.ALWAYS,[sf]:s.LESS,[Qc]:s.LEQUAL,[rf]:s.EQUAL,[th]:s.GEQUAL,[of]:s.GREATER,[af]:s.NOTEQUAL};function Ft(R,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===cn||S.magFilter===Pa||S.magFilter===Xr||S.magFilter===ui||S.minFilter===cn||S.minFilter===Pa||S.minFilter===Xr||S.minFilter===ui)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,wt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,wt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,wt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Yt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Yt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ke||S.minFilter!==Xr&&S.minFilter!==ui||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Bt(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",H),D(S));let q=S.source,W=u.get(q);W===void 0&&(W={},u.set(q,W));let nt=O(S);if(nt!==R.__cacheKey){W[nt]===void 0&&(W[nt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),W[nt].usedTimes++;let gt=W[R.__cacheKey];gt!==void 0&&(W[R.__cacheKey].usedTimes--,gt.usedTimes===0&&V(S)),R.__cacheKey=nt,R.__webglTexture=W[nt].texture}return B}function lt(R,S,B){return Math.floor(Math.floor(R/B)/S)}function Tt(R,S,B,q){let nt=R.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,q,S.data);else{nt.sort((N,ut)=>N.start-ut.start);let gt=0;for(let N=1;N<nt.length;N++){let ut=nt[gt],ht=nt[N],Rt=ut.start+ut.count,Ct=lt(ht.start,S.width,4),Lt=lt(ut.start,S.width,4);ht.start<=Rt+1&&Ct===Lt&&lt(ht.start+ht.count-1,S.width,4)===Ct?ut.count=Math.max(ut.count,ht.start+ht.count-ut.start):(++gt,nt[gt]=ht)}nt.length=gt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let N=0,ut=nt.length;N<ut;N++){let ht=nt[N],Rt=Math.floor(ht.start/4),Ct=Math.ceil(ht.count/4),Lt=Rt%S.width,qt=Math.floor(Rt/S.width),ee=Ct,Dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,qt,ee,Dt,B,q,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function xt(R,S,B){let q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=s.TEXTURE_3D);let W=Bt(R,S),nt=S.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+B);let gt=n.get(nt);if(nt.version!==gt.__version||W===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Dt=ge.getPrimaries(ge.workingColorSpace),jt=S.colorSpace===di?null:ge.getPrimaries(S.colorSpace),ae=S.colorSpace===di||Dt===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let it=y(S.image,!1,i.maxTextureSize);it=St(S,it);let Mt=r.convert(S.format,S.colorSpace),N=r.convert(S.type),ut=b(S.internalFormat,Mt,N,S.normalized,S.colorSpace,S.isVideoTexture);Ft(q,S);let ht,Rt=S.mipmaps,Ct=S.isVideoTexture!==!0,Lt=gt.__version===void 0||W===!0,qt=nt.dataReady,ee=w(S,it);if(S.isDepthTexture)ut=M(S.format===fi,S.type),Lt&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,ut,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,ut,it.width,it.height,0,Mt,N,null));else if(S.isDataTexture)if(Rt.length>0){Ct&&Lt&&e.texStorage2D(s.TEXTURE_2D,ee,ut,Rt[0].width,Rt[0].height);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,N,ht.data):e.texImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,Mt,N,ht.data);S.generateMipmaps=!1}else Ct?(Lt&&e.texStorage2D(s.TEXTURE_2D,ee,ut,it.width,it.height),qt&&Tt(S,it,Mt,N)):e.texImage2D(s.TEXTURE_2D,0,ut,it.width,it.height,0,Mt,N,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ct&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ee,ut,Rt[0].width,Rt[0].height,it.depth);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)if(ht=Rt[Dt],S.format!==En)if(Mt!==null)if(Ct){if(qt)if(S.layerUpdates.size>0){let ae=lh(ht.width,ht.height,S.format,S.type);for(let Vt of S.layerUpdates){let ye=ht.data.subarray(Vt*ae/ht.data.BYTES_PER_ELEMENT,(Vt+1)*ae/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,Vt,ht.width,ht.height,1,Mt,ye)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,ht.width,ht.height,it.depth,Mt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Dt,ut,ht.width,ht.height,it.depth,0,ht.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?qt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,ht.width,ht.height,it.depth,Mt,N,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Dt,ut,ht.width,ht.height,it.depth,0,Mt,N,ht.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ct&&Lt&&e.texStorage2D(s.TEXTURE_2D,ee,ut,Rt[0].width,Rt[0].height);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],S.format!==En?Mt!==null?Ct?qt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,ht.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,N,ht.data):e.texImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,Mt,N,ht.data)}else if(S.isDataArrayTexture)if(Ct){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ee,ut,it.width,it.height,it.depth),qt)if(S.layerUpdates.size>0){let Dt=lh(it.width,it.height,S.format,S.type);for(let jt of S.layerUpdates){let ae=it.data.subarray(jt*Dt/it.data.BYTES_PER_ELEMENT,(jt+1)*Dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,it.width,it.height,1,Mt,N,ae)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,N,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,it.width,it.height,it.depth,0,Mt,N,it.data);else if(S.isData3DTexture)Ct?(Lt&&e.texStorage3D(s.TEXTURE_3D,ee,ut,it.width,it.height,it.depth),qt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,N,it.data)):e.texImage3D(s.TEXTURE_3D,0,ut,it.width,it.height,it.depth,0,Mt,N,it.data);else if(S.isFramebufferTexture){if(Lt)if(Ct)e.texStorage2D(s.TEXTURE_2D,ee,ut,it.width,it.height);else{let Dt=it.width,jt=it.height;for(let ae=0;ae<ee;ae++)e.texImage2D(s.TEXTURE_2D,ae,ut,Dt,jt,0,Mt,N,null),Dt>>=1,jt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let Dt=s.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),it.parentNode!==Dt){Dt.appendChild(it),d.add(S),Dt.onpaint=jt=>{let ae=jt.changedElements;for(let Vt of d)ae.includes(Vt.image)&&(Vt.needsUpdate=!0)},Dt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let ae=s.RGBA,Vt=s.RGBA,ye=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Vt,ye,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Ct&&Lt){let Dt=At(Rt[0]);e.texStorage2D(s.TEXTURE_2D,ee,ut,Dt.width,Dt.height)}for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,Mt,N,ht):e.texImage2D(s.TEXTURE_2D,Dt,ut,Mt,N,ht);S.generateMipmaps=!1}else if(Ct){if(Lt){let Dt=At(it);e.texStorage2D(s.TEXTURE_2D,ee,ut,Dt.width,Dt.height)}qt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,N,it)}else e.texImage2D(s.TEXTURE_2D,0,ut,Mt,N,it);_(S)&&S.mipmapsAutoUpdate===!0&&v(q),gt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function yt(R,S,B){if(S.image.length!==6)return;let q=Bt(R,S),W=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);let nt=n.get(W);if(W.version!==nt.__version||q===!0){e.activeTexture(s.TEXTURE0+B);let gt=ge.getPrimaries(ge.workingColorSpace),j=S.colorSpace===di?null:ge.getPrimaries(S.colorSpace),it=S.colorSpace===di||gt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let Vt=0;Vt<6;Vt++)!Mt&&!N?ut[Vt]=y(S.image[Vt],!0,i.maxCubemapSize):ut[Vt]=N?S.image[Vt].image:S.image[Vt],ut[Vt]=St(S,ut[Vt]);let ht=ut[0],Rt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Lt=b(S.internalFormat,Rt,Ct,S.normalized,S.colorSpace),qt=S.isVideoTexture!==!0,ee=nt.__version===void 0||q===!0,Dt=W.dataReady,jt=w(S,ht);Ft(s.TEXTURE_CUBE_MAP,S);let ae;if(S.isDepthTexture){if(Lt=M(S.format===fi,S.type),ee)if(qt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,ht.width,ht.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,ht.width,ht.height,0,Rt,Ct,null)}else if(Mt){qt&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,ht.width,ht.height);for(let Vt=0;Vt<6;Vt++){ae=ut[Vt].mipmaps;for(let ye=0;ye<ae.length;ye++){let ve=ae[ye];S.format!==En?Rt!==null?qt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye,0,0,ve.width,ve.height,Rt,ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye,Lt,ve.width,ve.height,0,ve.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye,0,0,ve.width,ve.height,Rt,Ct,ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye,Lt,ve.width,ve.height,0,Rt,Ct,ve.data)}}}else{if(ae=S.mipmaps,qt&&ee){ae.length>0&&jt++;let Vt=At(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(N){qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ut[Vt].width,ut[Vt].height,Rt,Ct,ut[Vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,ut[Vt].width,ut[Vt].height,0,Rt,Ct,ut[Vt].data);for(let ye=0;ye<ae.length;ye++){let fn=ae[ye].image[Vt].image;qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye+1,0,0,fn.width,fn.height,Rt,Ct,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye+1,Lt,fn.width,fn.height,0,Rt,Ct,fn.data)}}else{qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Rt,Ct,ut[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,Rt,Ct,ut[Vt]);for(let ye=0;ye<ae.length;ye++){let ve=ae[ye];qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye+1,0,0,Rt,Ct,ve.image[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ye+1,Lt,Rt,Ct,ve.image[Vt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),nt.__version=W.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function _t(R,S,B,q,W,nt){let gt=r.convert(B.format,B.colorSpace),j=r.convert(B.type),it=b(B.internalFormat,gt,j,B.normalized,B.colorSpace),Mt=n.get(S),N=n.get(B);if(N.__renderTarget=S,!Mt.__hasExternalTextures){let ut=Math.max(1,S.width>>nt),ht=Math.max(1,S.height>>nt);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?e.texImage3D(W,nt,it,ut,ht,S.depth,0,gt,j,null):e.texImage2D(W,nt,it,ut,ht,0,gt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),tt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,W,N.__webglTexture,0,Q(S)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,W,N.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function L(R,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let q=S.depthTexture,W=q&&q.isDepthTexture?q.type:null,nt=M(S.stencilBuffer,W),gt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;tt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q(S),nt,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q(S),nt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,nt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let q=S.textures;for(let W=0;W<q.length;W++){let nt=q[W],gt=r.convert(nt.format,nt.colorSpace),j=r.convert(nt.type),it=b(nt.internalFormat,gt,j,nt.normalized,nt.colorSpace);tt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q(S),it,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function z(R,S,B){let q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(S.depthTexture);W.__renderTarget=S;let nt=q?S.depthTexture.image[0]:S.depthTexture.image;(!W.__webglTexture||nt.width!==S.width||nt.height!==S.height)&&(nt.width=S.width,nt.height=S.height,S.depthTexture.needsUpdate=!0),q?pt(S.depthTexture,0):dt(S.depthTexture,0);let gt=W.__webglTexture,j=Q(S),it=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,Mt=S.depthTexture.format===fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ai)tt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,it,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,it,gt,0);else if(S.depthTexture.format===fi)tt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,it,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,it,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){let S=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let W=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",W)};q.addEventListener("dispose",W),S.__depthDisposeCallback=W}S.__boundDepthTexture=q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let q=0;q<6;q++)z(S.__webglFramebuffer[q],R,q);else R.texture.mipmaps.length>0?z(S.__webglFramebuffer[0],R,0):z(S.__webglFramebuffer,R,0);else if(B){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=s.createRenderbuffer(),L(S.__webglDepthbuffer[q],R,!1);else{let W=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,nt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),L(S.__webglDepthbuffer,R,!1);else{let W=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,S,B){let q=n.get(R);S!==void 0&&_t(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Z(R)}function U(R){let S=R.texture,B=n.get(R),q=n.get(S);R.addEventListener("dispose",k),D(R);let W=R.textures,nt=R.isWebGLCubeRenderTarget===!0,gt=W.length>1;if(gt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=S.version,o.memory.textures++),nt){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let it=0;it<S.mipmaps.length;it++)B.__webglFramebuffer[j][it]=s.createFramebuffer()}else B.__webglFramebuffer[j]=s.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)B.__webglFramebuffer[j]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(gt)for(let j=0,it=W.length;j<it;j++){let Mt=n.get(W[j]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&tt(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<W.length;j++){let it=W[j];B.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let Mt=r.convert(it.format,it.colorSpace),N=r.convert(it.type),ut=b(it.internalFormat,Mt,N,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),ht=Q(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ut,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,B.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),L(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_t(B.__webglFramebuffer[j][it],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else _t(B.__webglFramebuffer[j],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(S)?v(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,it=W.length;j<it;j++){let Mt=W[j],N=n.get(Mt),ut=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,N.__webglTexture),Ft(ut,Mt),_t(B.__webglFramebuffer,R,Mt,s.COLOR_ATTACHMENT0+j,ut,0),_(Mt)&&v(ut)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Ft(j,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_t(B.__webglFramebuffer[it],R,S,s.COLOR_ATTACHMENT0,j,it);else _t(B.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,j,0);_(S)?v(j):S.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Z(R)}function T(R){let S=R.textures;for(let B=0,q=S.length;B<q;B++){let W=S[B];if(_(W)&&W.mipmapsAutoUpdate===!0){let nt=E(R),gt=n.get(W).__webglTexture;e.bindTexture(nt,gt),v(nt),e.unbindTexture()}}}let $=[];function et(R){if(R.samples>0){if(tt(R)===!1){let S=R.textures,B=R.width,q=R.height,W=s.COLOR_BUFFER_BIT,nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),j=S.length>1;if(j)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let N=n.get(S[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,W,s.NEAREST),l===!0&&($.length=0,$.push(s.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&$.push(nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let N=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Q(R){return Math.min(i.maxSamples,R.samples)}function tt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(R){let S=o.render.frame;f.get(R)!==S&&(f.set(R,S),R.update())}function St(R,S){let B=R.colorSpace,q=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==lr&&B!==di&&(ge.getTransfer(B)===be?(q!==En||W!==un)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",B)),S}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=rt,this.getTextureUnits=mt,this.setTextureUnits=Ut,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=vt,this.setTextureCube=pt,this.rebindTextures=at,this.setupRenderTarget=U,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=tt,this.dispose=K}function hM(s,t){function e(n,i=di){let r,o=ge.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===La)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return s.BYTE;if(n===$c)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===Ia)return s.INT;if(n===Vn)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===jc)return s.RGB;if(n===En)return s.RGBA;if(n===ai)return s.DEPTH_COMPONENT;if(n===fi)return s.DEPTH_STENCIL;if(n===Na)return s.RED;if(n===Ha)return s.RED_INTEGER;if(n===Ci)return s.RG;if(n===Ua)return s.RG_INTEGER;if(n===Fa)return s.RGBA_INTEGER;if(n===qr||n===Yr||n===$r||n===Zr)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===za||n===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Kr||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Va)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$a||n===Za||n===Ka||n===Ja||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===Jr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:uM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Yn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Eh,g={},y=e.getContextAttributes(),_=null,v=null,E=[],b=[],M=new It,w=null,D=null,P=new nn;P.viewport=new Pe;let H=new nn;H.viewport=new Pe;let k=[P,H],Y=new wa,I=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let dt=E[O];return dt===void 0&&(dt=new ws,E[O]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(O){let dt=E[O];return dt===void 0&&(dt=new ws,E[O]=dt),dt.getGripSpace()},this.getHand=function(O){let dt=E[O];return dt===void 0&&(dt=new ws,E[O]=dt),dt.getHandSpace()};function G(O){let dt=b.indexOf(O.inputSource);if(dt===-1)return;let bt=E[dt];bt!==void 0&&(bt.update(O.inputSource,O.frame,c||o),bt.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ct);for(let O=0;O<E.length;O++){let dt=b[O];dt!==null&&(b[O]=null,E[O].disconnect(dt))}I=null,K=null,m.reset();for(let O in g)delete g[O];if(t.setRenderTarget(_),u=null,h=null,d=null,i=null,v=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),D!==null){let O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,vt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?fi:ai,vt=y.stencil?Ki:Vn);let wt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(wt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new mn(h.textureWidth,h.textureHeight,{format:En,type:un,depthTexture:new ci(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new mn(u.framebufferWidth,u.framebufferHeight,{format:En,type:un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(O){for(let dt=0;dt<O.removed.length;dt++){let bt=O.removed[dt],vt=b.indexOf(bt);vt>=0&&(b[vt]=null,E[vt].disconnect(bt))}for(let dt=0;dt<O.added.length;dt++){let bt=O.added[dt],vt=b.indexOf(bt);if(vt===-1){for(let wt=0;wt<E.length;wt++)if(wt>=b.length){b.push(bt),vt=wt;break}else if(b[wt]===null){b[wt]=bt,vt=wt;break}if(vt===-1)break}let pt=E[vt];pt&&pt.connect(bt)}}function J(O,dt){dt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(dt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let dt=O.near,bt=O.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),Y.near=H.near=P.near=dt,Y.far=H.far=P.far=bt,(I!==Y.near||K!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),I=Y.near,K=Y.far),Y.layers.mask=O.layers.mask|6,P.layers.mask=Y.layers.mask&-5,H.layers.mask=Y.layers.mask&-3;let vt=O.parent,pt=Y.cameras;J(Y,vt);for(let wt=0;wt<pt.length;wt++)J(pt[wt],vt);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),rt(O,Y,vt)};function rt(O,dt,bt){bt===null?O.matrix.copy(dt.matrixWorld):(O.matrix.copy(bt.matrixWorld),O.matrix.invert(),O.matrix.multiply(dt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(dt.projectionMatrix),O.projectionMatrixInverse.copy(dt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=jo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(O){return g[O]};let mt=null;function Ut(O,dt){if(f=dt.getViewerPose(c||o),p=dt,f!==null){let bt=f.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let vt=!1;bt.length!==Y.cameras.length&&(Y.cameras.length=0,vt=!0);for(let Ht=0;Ht<bt.length;Ht++){let Ft=bt[Ht],Bt=null;if(u!==null)Bt=u.getViewport(Ft);else{let Tt=d.getViewSubImage(h,Ft);Bt=Tt.viewport,Ht===0&&(t.setRenderTargetTextures(v,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(v))}let lt=k[Ht];lt===void 0&&(lt=new nn,lt.layers.enable(Ht),lt.viewport=new Pe,k[Ht]=lt),lt.matrix.fromArray(Ft.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ft.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ht===0&&(Y.matrix.copy(lt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),vt===!0&&Y.cameras.push(lt)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ht=d.getDepthInformation(bt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,i.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<bt.length;Ht++){let Ft=bt[Ht].camera;if(Ft){let Bt=g[Ft];Bt||(Bt=new Er,g[Ft]=Bt);let lt=d.getCameraImage(Ft);Bt.sourceTexture=lt}}}}for(let bt=0;bt<E.length;bt++){let vt=b[bt],pt=E[bt];vt!==null&&pt!==void 0&&pt.update(vt,dt,c||o)}mt&&mt(O,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Et=new Xf;Et.setAnimationLoop(Ut),this.setAnimationLoop=function(O){mt=O},this.dispose=function(){}}},dM=new oe,ed=new re;ed.set(-1,0,0,0,1,0,0,0,1);function pM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,_,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===We&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===We&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ed),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(s,t,e,n){let i={},r={};function o(y,_){let v=_.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,_){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let _=s.createBuffer(),v=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=i[y.id],v=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,M=v.length;b<M;b++){let w=v[b];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)f(w[D],b,D,E);else f(w,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,_,v,E){if(h(y,_,v,E)===!0){let b=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let D=0;D<M.length;D++){let P=M[D],H=x(P,!0);d(P,y.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function h(y,_,v,E){let b=y.value,M=_+"_"+v;if(Array.isArray(b)){E[M]===void 0&&(E[M]=[]);let w=E[M],D=!1;for(let P=0;P<b.length;P++)u(b[P],w,P)===!0&&(D=!0);return D}return u(b,E,M)}function u(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let E=_[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let _=y.uniforms,v=0,E=16;for(let M=0,w=_.length;M<w;M++){let D=Array.isArray(_[M])?_[M]:[_[M]];for(let P=0,H=D.length;P<H;P++){let k=D[P],Y=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(_[M])||Array.isArray(k.value),K=v;for(let V=0,ct=Y.length;V<ct;V++){let J=Y[V],rt=x(J,I),mt=v%E,Ut=mt%rt.boundary,Et=mt+Ut;v+=Ut,Et!==0&&E-Et<rt.storage&&(v+=E-Et),V===0&&(K=v),v+=rt.storage}let G=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new G((v-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}let b=v%E;return b>0&&(v+=E-b),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function xM(){return Kn===null&&(Kn=new Vi(gM,16,16,Ci,Wn),Kn.name="DFG_LUT",Kn.minFilter=cn,Kn.magFilter=cn,Kn.wrapS=Cn,Kn.wrapT=Cn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var yl=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([Fa,Ua,Ha]),g=new Set([un,Vn,Fs,Ki,La,Da]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,b=null,M=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,k=null,Y=null,I=null,K=null;this._outputColorSpace=De;let G=0,V=0,ct=null,J=-1,rt=null,mt=new Pe,Ut=new Pe,Et=null,O=new Nt(0),dt=0,bt=e.width,vt=e.height,pt=1,wt=null,Yt=null,Ht=new Pe(0,0,bt,vt),Ft=new Pe(0,0,bt,vt),Bt=!1,lt=new Si,Tt=new ia,xt=!1,yt=!1,_t=new oe,L=new C,z=new Pe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function U(){return ct===null?pt:1}let T=n;function $(A,X){return e.getContext(A,X)}let et,Q,tt,Pt,St,At,R,S,B,q,W,nt,gt,j,it,Mt,N,ut,ht,Rt,Ct,Lt,qt;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),T===null){let X="webgl2";if(T=$(X,A),T===null)throw $(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(A){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),se("WebGLRenderer: "+A.message),A}function ee(){et=new Ax(T),et.init(),Ct=new hM(T,et),Q=new xx(T,et,t,Ct),tt=new lM(T,et),Q.reversedDepthBuffer&&h&&tt.buffers.depth.setReversed(!0),Y=T.createFramebuffer(),I=T.createFramebuffer(),K=T.createFramebuffer(),Pt=new Ix(T),St=new $y,At=new cM(T,et,tt,St,Q,Ct,Pt),R=new Rx(P),S=new Dm(T),Lt=new mx(T,S),B=new Cx(T,S,Pt,Lt),q=new Dx(T,B,S,Lt,Pt),ut=new Lx(T,Q,At),it=new yx(St),W=new Yy(P,R,et,Q,Lt,it),nt=new pM(P,St),gt=new Ky,j=new nM(et),N=new px(P,R,tt,q,p,l),Mt=new aM(P,q,Q),qt=new mM(T,Pt,Q,tt),ht=new gx(T,et,Pt),Rt=new Px(T,et,Pt),Pt.programs=W.programs,P.capabilities=Q,P.extensions=et,P.properties=St,P.renderLists=gt,P.shadowMap=Mt,P.state=tt,P.info=Pt}x!==un&&(D=new Hx(x,e.width,e.height,a,i,r));let Dt=new Sh(P,T);this.xr=Dt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(bt,vt,!1))},this.getSize=function(A){return A.set(bt,vt)},this.setSize=function(A,X,ft=!0){if(Dt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,vt=X,e.width=Math.floor(A*pt),e.height=Math.floor(X*pt),ft===!0&&(e.style.width=A+"px",e.style.height=X+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(bt*pt,vt*pt).floor()},this.setDrawingBufferSize=function(A,X,ft){bt=A,vt=X,pt=ft,e.width=Math.floor(A*ft),e.height=Math.floor(X*ft),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(x===un){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(mt)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,X,ft,st){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,X,ft,st),tt.viewport(mt.copy(Ht).multiplyScalar(U()).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,X,ft,st){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,X,ft,st),tt.scissor(Ut.copy(Ft).multiplyScalar(U()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){tt.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){wt=A},this.setTransparentSort=function(A){Yt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ft=!0){let st=0;if(A){let ot=!1;if(ct!==null){let zt=ct.texture.format;ot=m.has(zt)}if(ot){let zt=ct.texture.type,$t=g.has(zt),Ot=N.getClearColor(),Xt=N.getClearAlpha(),Qt=Ot.r,le=Ot.g,pe=Ot.b;$t?(y[0]=Qt,y[1]=le,y[2]=pe,y[3]=Xt,T.clearBufferuiv(T.COLOR,0,y)):(_[0]=Qt,_[1]=le,_[2]=pe,_[3]=Xt,T.clearBufferiv(T.COLOR,0,_))}else st|=T.COLOR_BUFFER_BIT}X&&(st|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(st|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&T.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),N.dispose(),gt.dispose(),j.dispose(),At.dispose(),St.dispose(),R.dispose(),q.dispose(),B.dispose(),Lt.dispose(),qt.dispose(),W.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Xs),Dt.removeEventListener("sessionend",Oh),Hi.stop()};function jt(A){A.preventDefault(),ur("WebGLRenderer: Context Lost."),H=!0}function ae(){ur("WebGLRenderer: Context Restored."),H=!1;let A=Pt.autoReset,X=Mt.enabled,ft=Mt.autoUpdate,st=Mt.needsUpdate,ot=Mt.type;ee(),Pt.autoReset=A,Mt.enabled=X,Mt.autoUpdate=ft,Mt.needsUpdate=st,Mt.type=ot}function Vt(A){se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let X=A.target;X.removeEventListener("dispose",ye),ve(X)}function ve(A){fn(A),St.remove(A)}function fn(A){let X=St.get(A).programs;X!==void 0&&(X.forEach(function(ft){W.releaseProgram(ft)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ft,st,ot,zt){X===null&&(X=Z);let $t=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ot=vp(A,X,ft,st,ot);tt.setMaterial(st,$t);let Xt=ft.index,Qt=1;if(st.wireframe===!0){if(Xt=B.getWireframeAttribute(ft),Xt===void 0)return;Qt=2}let le=ft.drawRange,pe=ft.attributes.position,Zt=le.start*Qt,me=(le.start+le.count)*Qt;zt!==null&&(Zt=Math.max(Zt,zt.start*Qt),me=Math.min(me,(zt.start+zt.count)*Qt)),Xt!==null?(Zt=Math.max(Zt,0),me=Math.min(me,Xt.count)):pe!=null&&(Zt=Math.max(Zt,0),me=Math.min(me,pe.count));let Oe=me-Zt;if(Oe<0||Oe===1/0)return;Lt.setup(ot,st,Ot,ft,Xt);let Ae,Re=ht;if(Xt!==null&&(Ae=S.get(Xt),Re=Rt,Re.setIndex(Ae)),ot.isMesh)st.wireframe===!0?(tt.setLineWidth(st.wireframeLinewidth*U()),Re.setMode(T.LINES)):Re.setMode(T.TRIANGLES);else if(ot.isLine){let je=st.linewidth;je===void 0&&(je=1),tt.setLineWidth(je*U()),ot.isLineSegments?Re.setMode(T.LINES):ot.isLineLoop?Re.setMode(T.LINE_LOOP):Re.setMode(T.LINE_STRIP)}else ot.isPoints?Re.setMode(T.POINTS):ot.isSprite&&Re.setMode(T.TRIANGLES);if(ot.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Re.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let je=ot._multiDrawStarts,Kt=ot._multiDrawCounts,an=ot._multiDrawCount,Ee=Xt?S.get(Xt).bytesPerElement:1,Ui=St.get(st).currentProgram.getUniforms();for(let Qe=0;Qe<an;Qe++)Ui.setValue(T,"_gl_DrawID",Qe),Re.render(je[Qe]/Ee,Kt[Qe])}else if(ot.isInstancedMesh)Re.renderInstances(Zt,Oe,ot.count);else if(ft.isInstancedBufferGeometry){let je=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Kt=Math.min(ft.instanceCount,je);Re.renderInstances(Zt,Oe,Kt)}else Re.render(Zt,Oe)};function Ni(A,X,ft,st){k!==null&&A.isNodeMaterial&&k.setObject(st,A),xt===!0&&it.setState(A,ft,!1),A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,qs(A,X,st),A.side=Ai,A.needsUpdate=!0,qs(A,X,st),A.side=we):qs(A,X,st)}this.compile=function(A,X,ft=null){ft===null&&(ft=A),k!==null&&k.renderStart(A,X,ft),b=j.get(ft),b.init(X),w.push(b),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),A!==ft&&A.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,yt),xt===!0&&it.setGlobalState(this.clippingPlanes,X),k!==null&&Mt.render(b.state.shadowsArray,ft,X);let st=new Set;return A.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let zt=ot.material;if(zt)if(Array.isArray(zt))for(let $t=0;$t<zt.length;$t++){let Ot=zt[$t];Ni(Ot,ft,X,ot),st.add(Ot)}else Ni(zt,ft,X,ot),st.add(zt)}),b=w.pop(),k!==null&&k.renderEnd(),st},this.compileAsync=function(A,X,ft=null){let st=this.compile(A,X,ft);return new Promise(ot=>{function zt(){if(st.forEach(function($t){let Xt=St.get($t).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete($t)}),st.size===0){ot(A);return}setTimeout(zt,10)}et.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let es=null;function co(A){es&&es(A)}function Xs(){Hi.stop()}function Oh(){Hi.start()}let Hi=new Xf;Hi.setAnimationLoop(co),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(A){es=A,Dt.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},Dt.addEventListener("sessionstart",Xs),Dt.addEventListener("sessionend",Oh),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;k!==null&&k.renderStart(A,X);let ft=Dt.enabled===!0&&Dt.isPresenting===!0,st=D!==null&&(ct===null||ft)&&D.begin(P,ct);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(X),X=Dt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,X,ct),b=j.get(A,w.length),b.init(X),b.state.textureUnits=At.getTextureUnits(),w.push(b),_t.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Tt.setFromArrayCamera(X):lt.setFromProjectionMatrix(_t,Pn,X.reversedDepth),yt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,yt),E=gt.get(A,M.length),E.init(),M.push(E),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let $t=P.xr.getDepthSensingMesh();$t!==null&&Yl($t,X,-1/0,P.sortObjects)}Yl(A,X,0,P.sortObjects),E.finish(),k!==null&&k.updateLights(b.state.lightsArray),P.sortObjects===!0&&E.sort(wt,Yt),at=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,at&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let ot=b.state.shadowsArray;if(Mt.render(ot,A,X),xt===!0&&it.endShadows(),(st&&D.hasRenderPass())===!1){let $t=E.opaque,Ot=E.transmissive;if(b.setupLights(),X.isArrayCamera){let Xt=X.cameras;if(Ot.length>0)for(let Qt=0,le=Xt.length;Qt<le;Qt++){let pe=Xt[Qt];kh($t,Ot,A,pe)}at&&N.render(A);for(let Qt=0,le=Xt.length;Qt<le;Qt++){let pe=Xt[Qt];zh(E,A,pe,pe.viewport)}}else Ot.length>0&&kh($t,Ot,A,X),at&&N.render(A),zh(E,A,X)}ct!==null&&V===0&&(At.updateMultisampleRenderTarget(ct),At.updateRenderTargetMipmap(ct)),st&&D.end(P),A.isScene===!0&&A.onAfterRender(P,A,X),Lt.resetDefaultState(),J=-1,rt=null,w.pop(),w.length>0?(b=w[w.length-1],At.setTextureUnits(b.state.textureUnits),xt===!0&&it.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?E=M[M.length-1]:E=null,k!==null&&k.renderEnd()};function Yl(A,X,ft,st){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ft=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let $t=X.isArrayCamera?Tt:lt;if(!A.frustumCulled||A.intersectsFrustum($t)){st&&z.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);let Ot=q.update(A),Xt=A.material;Xt.visible&&E.push(A,Ot,Xt,ft,z.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let $t=X.isArrayCamera?Tt:lt;if(!A.frustumCulled||A.intersectsFrustum($t)){let Ot=q.update(A),Xt=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),z.copy(A.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),z.copy(Ot.boundingSphere.center)),z.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(Xt)){let Qt=Ot.groups;for(let le=0,pe=Qt.length;le<pe;le++){let Zt=Qt[le],me=Xt[Zt.materialIndex];me&&me.visible&&E.push(A,Ot,me,ft,z.z,Zt,X)}}else Xt.visible&&E.push(A,Ot,Xt,ft,z.z,null,X)}}}let zt=A.children;for(let $t=0,Ot=zt.length;$t<Ot;$t++)Yl(zt[$t],X,ft,st)}function zh(A,X,ft,st){let{opaque:ot,transmissive:zt,transparent:$t}=A;b.setupLightsView(ft),xt===!0&&it.setGlobalState(P.clippingPlanes,ft),st&&tt.viewport(mt.copy(st)),ot.length>0&&ho(ot,X,ft),zt.length>0&&ho(zt,X,ft),$t.length>0&&ho($t,X,ft),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function kh(A,X,ft,st){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let Zt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new mn(1,1,{generateMipmaps:!0,type:Zt?Wn:un,minFilter:ui,samples:Math.max(4,Q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let zt=b.state.transmissionRenderTarget[st.id],$t=st.viewport||mt;zt.setSize($t.z*P.transmissionResolutionScale,$t.w*P.transmissionResolutionScale);let Ot=P.getRenderTarget(),Xt=P.getActiveCubeFace(),Qt=P.getActiveMipmapLevel();P.setRenderTarget(zt),P.getClearColor(O),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),at&&N.render(ft);let le=P.toneMapping;P.toneMapping=Zn;let pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),xt===!0&&it.setGlobalState(P.clippingPlanes,st),ho(A,ft,st),At.updateMultisampleRenderTarget(zt),At.updateRenderTargetMipmap(zt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let me=0,Oe=X.length;me<Oe;me++){let Ae=X[me],{object:Re,geometry:je,material:Kt,group:an}=Ae;if(Kt.side===we&&Re.layers.test(st.layers)){let Ee=Kt.side;Kt.side=We,Kt.needsUpdate=!0,Gh(Re,ft,st,je,Kt,an),Kt.side=Ee,Kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(At.updateMultisampleRenderTarget(zt),At.updateRenderTargetMipmap(zt))}P.setRenderTarget(Ot,Xt,Qt),P.setClearColor(O,dt),pe!==void 0&&(st.viewport=pe),P.toneMapping=le}function ho(A,X,ft){let st=X.isScene===!0?X.overrideMaterial:null;for(let ot=0,zt=A.length;ot<zt;ot++){let $t=A[ot],{object:Ot,geometry:Xt,group:Qt}=$t,le=$t.material;le.allowOverride===!0&&st!==null&&(le=st),Ot.layers.test(ft.layers)&&Gh(Ot,X,ft,Xt,le,Qt)}}function Gh(A,X,ft,st,ot,zt){k!==null&&ot.isNodeMaterial&&k.setObject(A,ot),A.onBeforeRender(P,X,ft,st,ot,zt),A.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ot.onBeforeRender(P,X,ft,st,A,zt),ot.transparent===!0&&ot.side===we&&ot.forceSinglePass===!1?(ot.side=We,ot.needsUpdate=!0,P.renderBufferDirect(ft,X,st,ot,A,zt),ot.side=Ai,ot.needsUpdate=!0,P.renderBufferDirect(ft,X,st,ot,A,zt),ot.side=we):P.renderBufferDirect(ft,X,st,ot,A,zt),A.onAfterRender(P,X,ft,st,ot,zt)}function Vh(A){let X=0;for(let ft of A)ft.texture!==null&&X++;return X}function qs(A,X,ft){X.isScene!==!0&&(X=Z);let st=St.get(A),ot=b.state.lights,zt=b.state.shadowsArray,$t=ot.state.version,Ot=W.getParameters(A,ot.state,zt,X,ft,b.state.lightProbeGridArray),Xt=W.getProgramCacheKey(Ot),Qt=st.programs;st.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,st.fog=X.fog;let le=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;st.envMap=R.get(A.envMap||st.environment,le),st.envMapRotation=st.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Qt===void 0&&(A.addEventListener("dispose",ye),Qt=new Map,st.programs=Qt,st.programVariants=new Map);let pe=Qt.get(Xt);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===$t)return Xh(A,Ot),pe}else Ot.uniforms=W.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,ft,Ot),A.onBeforeCompile(Ot,P),pe=W.acquireProgram(Ot,Xt),Qt.set(Xt,pe),st.uniforms=Ot.uniforms;let Zt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=it.uniform),Xh(A,Ot),st.needsLights=Sp(A),st.lightsStateVersion=$t,st.needsLights&&(Zt.ambientLightColor.value=ot.state.ambient,Zt.lightProbe.value=ot.state.probe,Zt.sunLights.value=ot.state.sun,Zt.sunLightShadows.value=ot.state.sunShadow,Zt.directionalLights.value=ot.state.directional,Zt.directionalLightShadows.value=ot.state.directionalShadow,Zt.spotLights.value=ot.state.spot,Zt.spotLightShadows.value=ot.state.spotShadow,Zt.rectAreaLights.value=ot.state.rectArea,Zt.ltc_1.value=ot.state.rectAreaLTC1,Zt.ltc_2.value=ot.state.rectAreaLTC2,Zt.pointLights.value=ot.state.point,Zt.pointLightShadows.value=ot.state.pointShadow,Zt.hemisphereLights.value=ot.state.hemi,Zt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Zt.sunShadowCascade.value=ot.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ot.state.spotLightMatrix,Zt.spotLightMap.value=ot.state.spotLightMap,Zt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Vh(b.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function _p(A,X,ft,st,ot){let zt=St.get(A),$t=zt.currentProgram.id+","+st+","+ot,Ot=zt.programVariants.get($t);return Ot===void 0?(Ot=qs(A,X,ft),zt.programVariants.set($t,Ot)):(zt.currentProgram=Ot,zt.uniformsList=null,zt.outputColorSpace=st,zt.toneMapping=ot),Ot}function Wh(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Xh(A,X){let ft=St.get(A);ft.outputColorSpace=X.outputColorSpace,ft.batching=X.batching,ft.batchingColor=X.batchingColor,ft.instancing=X.instancing,ft.instancingColor=X.instancingColor,ft.instancingMorph=X.instancingMorph,ft.skinning=X.skinning,ft.morphTargets=X.morphTargets,ft.morphNormals=X.morphNormals,ft.morphColors=X.morphColors,ft.morphTargetsCount=X.morphTargetsCount,ft.numClippingPlanes=X.numClippingPlanes,ft.numIntersection=X.numClipIntersection,ft.vertexAlphas=X.vertexAlphas,ft.vertexTangents=X.vertexTangents,ft.toneMapping=X.toneMapping}function vp(A,X,ft,st,ot){X.isScene!==!0&&(X=Z),At.resetTextureUnits();let zt=X.fog,$t=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?X.environment:null,Ot=ct===null?P.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ge.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Qt=R.get(st.envMap||$t,Xt),le=st.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pe=!!ft.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Zt=!!ft.morphAttributes.position,me=!!ft.morphAttributes.normal,Oe=!!ft.morphAttributes.color,Ae=Zn;st.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ae=P.toneMapping);let Re=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,je=Re!==void 0?Re.length:0,Kt=St.get(st),an=b.state.lights;if(xt===!0&&(yt===!0||A!==rt)){let Le=A===rt&&st.id===J;it.setState(st,A,Le)}let Ee=!1,Ui=!1;st.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==an.state.version||ot.isBatchedMesh&&Kt.batching===!1||!ot.isBatchedMesh&&Kt.batching===!0||ot.isBatchedMesh&&Kt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Kt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Kt.instancing===!1||!ot.isInstancedMesh&&Kt.instancing===!0||ot.isSkinnedMesh&&Kt.skinning===!1||!ot.isSkinnedMesh&&Kt.skinning===!0||ot.isInstancedMesh&&Kt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Kt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Kt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Kt.instancingMorph===!1&&ot.morphTexture!==null||Kt.envMap!==Qt||st.fog===!0&&Kt.fog!==zt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==it.numPlanes||Kt.numIntersection!==it.numIntersection)||Kt.vertexAlphas!==le||Kt.vertexTangents!==pe||Kt.morphTargets!==Zt||Kt.morphNormals!==me||Kt.morphColors!==Oe||Kt.morphTargetsCount!==je||Kt.numLightProbeGrids!==Vh(b.state.lightProbeGridArray)?Ee=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==Ae)&&(Ui=!0):(Ee=!0,Kt.__version=st.version);let Qe=Kt.currentProgram;(Ee===!0||Ui===!0)&&(Qe=Ui===!0?_p(st,X,ot,Ot,Ae):qs(st,X,ot),k&&st.isNodeMaterial&&k.onUpdateProgram(st,Qe,Kt));let uo=!1,gi=!1,Fi=!1,Me=Qe.getUniforms(),Je=Kt.uniforms;if(tt.useProgram(Qe.program)&&(uo=!0,gi=!0,Fi=!0),st.id!==J&&(J=st.id,gi=!0),uo||rt!==A){tt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(T,"projectionMatrix",A.projectionMatrix),Me.setValue(T,"viewMatrix",A.matrixWorldInverse);let Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(T,L.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Me.setValue(T,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Me.setValue(T,"isOrthographic",A.isOrthographicCamera===!0),rt!==A&&(rt=A,gi=!0,Fi=!0)}if(Kt.needsLights&&(an.state.sunShadowMap.length>0&&Me.setValue(T,"sunShadowMap",an.state.sunShadowMap,At),an.state.directionalShadowMap.length>0&&Me.setValue(T,"directionalShadowMap",an.state.directionalShadowMap,At),an.state.spotShadowMap.length>0&&Me.setValue(T,"spotShadowMap",an.state.spotShadowMap,At),an.state.pointShadowMap.length>0&&Me.setValue(T,"pointShadowMap",an.state.pointShadowMap,At)),ot.isSkinnedMesh){Me.setOptional(T,ot,"bindMatrix"),Me.setOptional(T,ot,"bindMatrixInverse");let Le=ot.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(T,"boneTexture",Le.boneTexture,At))}ot.isBatchedMesh&&(Me.setOptional(T,ot,"batchingTexture"),Me.setValue(T,"batchingTexture",ot._matricesTexture,At),Me.setOptional(T,ot,"batchingIdTexture"),Me.setValue(T,"batchingIdTexture",ot._indirectTexture,At),Me.setOptional(T,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Me.setValue(T,"batchingColorTexture",ot._colorsTexture,At));let Fn=ft.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ut.update(ot,ft,Qe),(gi||Kt.receiveShadow!==ot.receiveShadow)&&(Kt.receiveShadow=ot.receiveShadow,Me.setValue(T,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&X.environment!==null&&(Je.envMapIntensity.value=X.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=xM()),gi){if(Me.setValue(T,"toneMappingExposure",P.toneMappingExposure),Kt.needsLights&&Ep(Je,Fi),zt&&st.fog===!0&&nt.refreshFogUniforms(Je,zt),nt.refreshMaterialUniforms(Je,st,pt,vt,b.state.transmissionRenderTarget[A.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Le=v,Ye=0;for(let Qn of b.state.lightProbeGridArray)Qn.texture!==null&&(Le.textures[Ye]=Qn.texture,Le.min[Ye]=Qn.boundingBox.min,Le.max[Ye]=Qn.boundingBox.max,Le.resolution[Ye]=Qn.resolution,Ye++);for(let Qn in Le)Le[Qn].length=Ye;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution}Os.upload(T,Wh(Kt),Je,At)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Os.upload(T,Wh(Kt),Je,At),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Me.setValue(T,"center",ot.center),Me.setValue(T,"modelViewMatrix",ot.modelViewMatrix),Me.setValue(T,"normalMatrix",ot.normalMatrix),Me.setValue(T,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let Le=st.uniformsGroups;for(let Ye=0,Qn=Le.length;Ye<Qn;Ye++){let Yh=Le[Ye];qt.update(Yh,Qe),qt.bind(Yh,Qe)}}return Qe}function Ep(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Sp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(A,X,ft){let st=St.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),St.get(A.texture).__webglTexture=X,St.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ft,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let ft=St.get(A);ft.__webglFramebuffer=X,ft.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ft=0){ct=A,G=X,V=ft;let st=null,ot=!1,zt=!1;if(A){let Ot=St.get(A);if(Ot.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(T.FRAMEBUFFER,Ot.__webglFramebuffer),mt.copy(A.viewport),Ut.copy(A.scissor),Et=A.scissorTest,tt.viewport(mt),tt.scissor(Ut),tt.setScissorTest(Et),J=-1;return}else if(Ot.__webglFramebuffer===void 0)At.setupRenderTarget(A);else if(Ot.__hasExternalTextures)At.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let le=A.depthTexture;if(Ot.__boundDepthTexture!==le){if(le!==null&&St.has(le)&&(A.width!==le.image.width||A.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(A)}}let Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);let Qt=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?st=Qt[X][ft]:st=Qt[X],ot=!0):A.samples>0&&At.useMultisampledRTT(A)===!1?st=St.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?st=Qt[ft]:st=Qt,mt.copy(A.viewport),Ut.copy(A.scissor),Et=A.scissorTest}else mt.copy(Ht).multiplyScalar(pt).floor(),Ut.copy(Ft).multiplyScalar(pt).floor(),Et=Bt;if(ft!==0&&(st=Y),tt.bindFramebuffer(T.FRAMEBUFFER,st)&&tt.drawBuffers(A,st),tt.viewport(mt),tt.scissor(Ut),tt.setScissorTest(Et),ot){let Ot=St.get(A.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,ft)}else if(zt){let Ot=X;for(let Xt=0;Xt<A.textures.length;Xt++){let Qt=St.get(A.textures[Xt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Xt,Qt.__webglTexture,ft,Ot)}}else if(A!==null&&ft!==0){let Ot=St.get(A.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ot.__webglTexture,ft)}J=-1};function qh(A){let X=St.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Q.textureFormatReadable(A.format),X.__typeReadable=Q.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ft,st,ot,zt,$t,Ot=0){if(!(A&&A.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$t!==void 0&&(Xt=Xt[$t],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){tt.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let Qt=A.textures[Ot],le=Qt.format,pe=Qt.type;A.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ot);let Zt=qh(Qt);if(Zt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-st&&ft>=0&&ft<=A.height-ot&&T.readPixels(X,ft,st,ot,Ct.convert(le),Ct.convert(pe),zt)}finally{let Qt=ct!==null?St.get(ct).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(A,X,ft,st,ot,zt,$t,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$t!==void 0&&(Xt=Xt[$t],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(X>=0&&X<=A.width-st&&ft>=0&&ft<=A.height-ot){tt.bindFramebuffer(T.FRAMEBUFFER,Xt);let Qt=A.textures[Ot],le=Qt.format,pe=Qt.type;A.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ot);let Zt=qh(Qt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.bufferData(T.PIXEL_PACK_BUFFER,zt.byteLength,T.STREAM_READ),T.readPixels(X,ft,st,ot,Ct.convert(le),Ct.convert(pe),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Oe=ct!==null?St.get(ct).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,Oe);let Ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await hf(T,Ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,zt),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(me),T.deleteSync(Ae),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ft=0){let st=Math.pow(2,-ft),ot=Math.floor(A.image.width*st),zt=Math.floor(A.image.height*st),$t=X!==null?X.x:0,Ot=X!==null?X.y:0;At.setTexture2D(A,0),T.copyTexSubImage2D(T.TEXTURE_2D,ft,0,0,$t,Ot,ot,zt),tt.unbindTexture()},this.copyTextureToTexture=function(A,X,ft=null,st=null,ot=0,zt=0){let $t,Ot,Xt,Qt,le,pe,Zt,me,Oe,Ae=A.isCompressedTexture?A.mipmaps[zt]:A.image;if(ft!==null)$t=ft.max.x-ft.min.x,Ot=ft.max.y-ft.min.y,Xt=ft.isBox3?ft.max.z-ft.min.z:1,Qt=ft.min.x,le=ft.min.y,pe=ft.isBox3?ft.min.z:0;else{let Me=Math.pow(2,-ot);$t=Math.floor(Ae.width*Me),Ot=Math.floor(Ae.height*Me),A.isDataArrayTexture?Xt=Ae.depth:A.isData3DTexture?Xt=Math.floor(Ae.depth*Me):Xt=1,Qt=0,le=0,pe=0}st!==null?(Zt=st.x,me=st.y,Oe=st.z):(Zt=0,me=0,Oe=0);let Re=Ct.convert(X.format),je=Ct.convert(X.type),Kt;X.isData3DTexture?(At.setTexture3D(X,0),Kt=T.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(At.setTexture2DArray(X,0),Kt=T.TEXTURE_2D_ARRAY):(At.setTexture2D(X,0),Kt=T.TEXTURE_2D),tt.activeTexture(T.TEXTURE0),tt.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,X.flipY),tt.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),tt.pixelStorei(T.UNPACK_ALIGNMENT,X.unpackAlignment);let an=tt.getParameter(T.UNPACK_ROW_LENGTH),Ee=tt.getParameter(T.UNPACK_IMAGE_HEIGHT),Ui=tt.getParameter(T.UNPACK_SKIP_PIXELS),Qe=tt.getParameter(T.UNPACK_SKIP_ROWS),uo=tt.getParameter(T.UNPACK_SKIP_IMAGES);tt.pixelStorei(T.UNPACK_ROW_LENGTH,Ae.width),tt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ae.height),tt.pixelStorei(T.UNPACK_SKIP_PIXELS,Qt),tt.pixelStorei(T.UNPACK_SKIP_ROWS,le),tt.pixelStorei(T.UNPACK_SKIP_IMAGES,pe);let gi=A.isDataArrayTexture||A.isData3DTexture,Fi=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Me=St.get(A),Je=St.get(X),Fn=St.get(Me.__renderTarget),Le=St.get(Je.__renderTarget);tt.bindFramebuffer(T.READ_FRAMEBUFFER,Fn.__webglFramebuffer),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ye=0;Ye<Xt;Ye++)gi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(A).__webglTexture,ot,pe+Ye),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(X).__webglTexture,zt,Oe+Ye)),T.blitFramebuffer(Qt,le,Qt+$t,le+Ot,Zt,me,Zt+$t,me+Ot,T.DEPTH_BUFFER_BIT,T.NEAREST);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(ot!==0||A.isRenderTargetTexture||St.has(A)){let Me=St.get(A),Je=St.get(X);tt.bindFramebuffer(T.READ_FRAMEBUFFER,I),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,K);for(let Fn=0;Fn<Xt;Fn++)gi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.__webglTexture,ot,pe+Fn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,ot),Fi?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Je.__webglTexture,zt,Oe+Fn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Je.__webglTexture,zt),ot!==0?T.blitFramebuffer(Qt,le,Qt+$t,le+Ot,Zt,me,Zt+$t,me+Ot,T.COLOR_BUFFER_BIT,T.NEAREST):Fi?T.copyTexSubImage3D(Kt,zt,Zt,me,Oe+Fn,Qt,le,$t,Ot):T.copyTexSubImage2D(Kt,zt,Zt,me,Qt,le,$t,Ot);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Fi?A.isDataTexture||A.isData3DTexture?T.texSubImage3D(Kt,zt,Zt,me,Oe,$t,Ot,Xt,Re,je,Ae.data):X.isCompressedArrayTexture?T.compressedTexSubImage3D(Kt,zt,Zt,me,Oe,$t,Ot,Xt,Re,Ae.data):T.texSubImage3D(Kt,zt,Zt,me,Oe,$t,Ot,Xt,Re,je,Ae):A.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,zt,Zt,me,$t,Ot,Re,je,Ae.data):A.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,zt,Zt,me,Ae.width,Ae.height,Re,Ae.data):T.texSubImage2D(T.TEXTURE_2D,zt,Zt,me,$t,Ot,Re,je,Ae);tt.pixelStorei(T.UNPACK_ROW_LENGTH,an),tt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ee),tt.pixelStorei(T.UNPACK_SKIP_PIXELS,Ui),tt.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),tt.pixelStorei(T.UNPACK_SKIP_IMAGES,uo),zt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&T.generateMipmap(Kt),tt.unbindTexture()},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&At.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?At.setTextureCube(A,0):A.isData3DTexture?At.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?At.setTexture2DArray(A,0):At.setTexture2D(A,0),tt.unbindTexture()},this.resetState=function(){G=0,V=0,ct=null,tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var yM=[{id:"fire",label:"\u2694\uFE0F",r:34,b:120,s:96,hold:!0},{id:"jump",label:"\u2912",r:150,b:40,s:76,hold:!0},{id:"aim",label:"\u{1F3AF}",r:150,b:140,s:64,hold:!0},{id:"weapon",label:"\u21C4",r:40,b:238,s:60},{id:"interact",label:"\u{1F388}",r:112,b:238,s:56},{id:"stone",label:"\u{1FAA8}",r:236,b:46,s:56},{id:"curveL",label:"\u21B6",r:236,b:116,s:52,hold:!0},{id:"curveR",label:"\u21B7",r:236,b:176,s:52,hold:!0},{id:"grenade",label:"\u{1F4A3}",r:236,b:116,s:56},{id:"prone",label:"\u{1F6CC}",r:236,b:176,s:52},{id:"shield",label:"\u{1F6E1}\uFE0F",r:236,b:236,s:56,hold:!0},{id:"crouch",label:"\u{1F9CE}",r:300,b:46,s:52,hold:!0},{id:"blower",label:"\u{1F32C}\uFE0F",r:300,b:116,s:52},{id:"down",label:"\u2913",r:40,b:30,s:60,hold:!0}],vl=class{constructor(){if(this.enabled="ontouchstart"in window||navigator.maxTouchPoints>0,this.held={},this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.used=!1,!this.enabled)return;let t=document.createElement("div");t.id="touch",t.innerHTML=`
      <div class="tzone"></div>
      <div class="stick"><div class="knob"></div></div>
      <button class="tbtn tpause" data-id="pause">\u23F8</button>
      ${yM.map(i=>`<button class="tbtn" data-id="${i.id}" style="right:${i.r}px;bottom:${i.b}px;width:${i.s}px;height:${i.s}px;font-size:${Math.round(i.s*.42)}px">${i.label}</button>`).join("")}`,document.body.appendChild(t),this.root=t,this.stickEl=t.querySelector(".stick"),this.knob=t.querySelector(".knob");for(let i of t.querySelectorAll(".tbtn")){let r=i.dataset.id,o=l=>{l.preventDefault(),l.stopPropagation(),this.used=!0,this.held[r]=!0,this.pressed.add(r),i.classList.add("on");try{i.setPointerCapture(l.pointerId)}catch{}},a=l=>{l.preventDefault(),this.held[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("lostpointercapture",a)}let e=t.querySelector(".tzone");this.stickId=null,this.lookId=null,e.addEventListener("pointerdown",i=>{i.preventDefault(),this.used=!0,i.clientX<window.innerWidth*.45&&this.stickId===null?(this.stickId=i.pointerId,this.sx=i.clientX,this.sy=i.clientY,this.stickEl.style.left=`${i.clientX}px`,this.stickEl.style.top=`${i.clientY}px`,this.stickEl.classList.add("on"),this.knob.style.transform="translate(-50%,-50%)"):this.lookId===null&&(this.lookId=i.pointerId,this.lx=i.clientX,this.ly=i.clientY);try{e.setPointerCapture(i.pointerId)}catch{}}),e.addEventListener("pointermove",i=>{if(i.pointerId===this.stickId){let r=i.clientX-this.sx,o=i.clientY-this.sy,a=60,l=Math.hypot(r,o);l>a&&(r*=a/l,o*=a/l),this.move.x=r/a,this.move.y=-o/a,this.knob.style.transform=`translate(calc(-50% + ${r}px), calc(-50% + ${o}px))`}else i.pointerId===this.lookId&&(this.lookDX+=i.clientX-this.lx,this.lookDY+=i.clientY-this.ly,this.lx=i.clientX,this.ly=i.clientY)});let n=i=>{i.pointerId===this.stickId?(this.stickId=null,this.move.x=0,this.move.y=0,this.stickEl.classList.remove("on")):i.pointerId===this.lookId&&(this.lookId=null)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),this.setVisible(!1)}setVisible(t){this.root&&t!==this.visible&&(this.visible=t,this.root.style.display=t?"block":"none",t||(this.held={},this.move.x=0,this.move.y=0,this.stickId=null,this.lookId=null))}setContext({weapon:t,balloon:e}){if(!this.root)return;let n=`${t}|${e}`;if(n===this._ctx)return;this._ctx=n;let i=(l,c)=>{let f=this.root.querySelector(`[data-id="${l}"]`);f&&(f.style.display=c?"flex":"none")};i("stone",t==="sling"),i("curveL",!1),i("curveR",!1),i("aim",t!=="sword"&&t!=="cannon");let o=this.root.querySelector('[data-id="aim"]');o&&(o.textContent=t==="scythe"?"\u{1F680}":"\u{1F3AF}"),i("down",!!e),i("prone",!e),i("grenade",!e),i("shield",!e),i("crouch",!e),i("blower",!e);let a=this.root.querySelector('[data-id="fire"]');a.textContent=t==="bsniper"?"\u{1F4A5}":t==="hmini"?"\u{1F4AB}":t==="minigun"?"\u{1F300}":t==="hsniper"?"\u{1F52D}":t==="rpg"?"\u{1F9E8}":t==="giga"?"\u{1F531}":t==="fart"?"\u{1F4A8}":t==="ear"?"\u2734\uFE0F":t==="scythe"?"\u{1F319}":t==="blitz"?"\u{1F329}\uFE0F":t==="pistols"?"\u{1F4A0}":t==="cannon"?"\u{1F4A5}":t==="sword"?"\u2694\uFE0F":t==="sling"?"\u{1FA83}":t==="sniper"?"\u{1F3AF}":"\u26A1"}apply(t){if(!this.enabled||!this.visible)return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!1;let e=this.held,n=this.pressed;Math.abs(this.move.x)+Math.abs(this.move.y)>.05&&(t.moveX=this.move.x,t.moveY=this.move.y,Math.hypot(this.move.x,this.move.y)>.92&&(t.sprint=!0)),t.mouseLookX+=this.lookDX*.0042,t.mouseLookY+=this.lookDY*.0042,t.fire=t.fire||!!e.fire||n.has("fire"),t.aim=t.aim||!!e.aim||n.has("aim"),t.jump=t.jump||n.has("jump"),t.jumpHeld=t.jumpHeld||!!e.jump,t.ascend=t.ascend||!!e.jump,t.descend=t.descend||!!e.down,t.curveLeft=t.curveLeft||!!e.curveL,t.curveRight=t.curveRight||!!e.curveR,t.interact=t.interact||n.has("interact"),t.weaponSwitch=t.weaponSwitch||n.has("weapon"),t.stoneCycle=t.stoneCycle||n.has("stone"),t.grenade=t.grenade||n.has("grenade"),t.prone=t.prone||n.has("prone"),t.shield=t.shield||!!e.shield,t.crouch=t.crouch||!!e.crouch,t.placeBlower=t.placeBlower||n.has("blower"),t.pause=t.pause||n.has("pause");let i=n.size>0||this.lookDX||this.lookDY||this.move.x||this.move.y;return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!!i}};var bh=.18;function nd(s,t){let e=Math.hypot(s,t);if(e<bh)return[0,0];let n=Math.min(1,(e-bh)/(1-bh))/e;return[s*n,t*n]}var El=class{constructor(t){this.canvas=t,this.keys=new Set,this.keysPressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=new Set,this.mouseWheel=0,this.pointerLocked=!1,this.prevPad=[],this.padConnected=!1,this.padName="",this.state=this.blank(),this.lastDevice="keyboard",this.mouseSensitivity=.0025,this.touch=new vl,window.addEventListener("keydown",e=>{this.keys.has(e.code)||this.keysPressed.add(e.code),this.keys.add(e.code),this.lastDevice="keyboard",["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons.clear()}),t.addEventListener("mousedown",e=>{this.mouseButtons.add(e.button),this.lastDevice="keyboard"}),window.addEventListener("mouseup",e=>this.mouseButtons.delete(e.button)),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.pointerLocked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("wheel",e=>{this.mouseWheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t})}requestPointerLock(){if(!this.pointerLocked&&this.canvas.requestPointerLock)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releasePointerLock(){document.pointerLockElement&&document.exitPointerLock()}blank(){return{moveX:0,moveY:0,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,jump:!1,jumpHeld:!1,fire:!1,aim:!1,curveLeft:!1,curveRight:!1,curveReset:!1,curveWheel:0,interact:!1,sprint:!1,pause:!1,ascend:!1,descend:!1,menuUp:!1,menuDown:!1,menuLeft:!1,menuRight:!1,confirm:!1,back:!1,toggleMusic:!1,anyKey:!1,weaponSwitch:!1,weapon1:!1,weapon2:!1,weapon3:!1,weapon4:!1,weapon5:!1,weapon6:!1,weapon7:!1,weapon8:!1,weapon9:!1,weapon0:!1,weaponHS:!1,weaponRPG:!1,weaponMini:!1,weaponHMini:!1,weaponBS:!1,shield:!1,crouch:!1,placeBlower:!1,grenade:!1,prone:!1,shopExit:!1,buy:!1,stoneCycle:!1,wheel:!1,wheelX:0,wheelY:0}}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}rumble(t=.5,e=.5,n=120){let i=this.getPad();if(!(!i||!i.vibrationActuator))try{i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:t,weakMagnitude:e})}catch{}}update(){let t=this.blank(),e=this.keys,n=this.keysPressed;t.moveX=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),t.moveY=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0),t.lookX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0),t.lookY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0),t.jump=n.has("Space"),t.jumpHeld=e.has("Space"),t.fire=this.mouseButtons.has(0)||e.has("KeyJ"),t.aim=this.mouseButtons.has(2)||e.has("KeyK"),t.curveLeft=e.has("KeyQ"),t.curveRight=e.has("KeyE"),t.curveReset=n.has("KeyR"),t.curveWheel=this.mouseWheel,t.interact=n.has("KeyF"),t.sprint=e.has("ControlLeft")||e.has("ControlRight"),t.crouch=e.has("ShiftLeft")||e.has("ShiftRight"),t.pause=n.has("Escape")||n.has("KeyP"),t.ascend=e.has("Space"),t.descend=e.has("KeyC"),t.menuUp=n.has("ArrowUp")||n.has("KeyW"),t.menuDown=n.has("ArrowDown")||n.has("KeyS"),t.menuLeft=n.has("ArrowLeft")||n.has("KeyA"),t.menuRight=n.has("ArrowRight")||n.has("KeyD"),t.confirm=n.has("Enter")||n.has("Space"),t.back=n.has("Escape")||n.has("Backspace"),t.toggleMusic=n.has("KeyN"),t.prone=n.has("KeyM"),t.shopExit=n.has("KeyT"),t.buy=n.has("KeyK")||n.has("KeyA"),t.weaponSwitch=n.has("Tab")||this.pointerLocked&&this.mouseWheel!==0,t.weapon1=n.has("Digit1"),t.weapon2=n.has("Digit2"),t.weapon3=n.has("Digit3"),t.weapon4=n.has("Digit4"),t.weapon5=n.has("Digit5"),t.weapon6=n.has("Digit6"),t.weapon7=n.has("Digit7"),t.weapon8=n.has("Digit8"),t.weapon9=n.has("Digit9"),t.weapon0=n.has("Digit0"),t.grenade=n.has("KeyG"),t.weaponHS=n.has("Minus")||n.has("KeyZ"),t.weaponRPG=n.has("Equal")||n.has("KeyX"),t.weaponMini=n.has("KeyB"),t.weaponHMini=n.has("KeyH"),t.weaponBS=n.has("KeyL"),t.shield=e.has("KeyC"),t.placeBlower=n.has("KeyO"),t.wheel=e.has("KeyV"),t.wheelX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0)+this.mouseDX*.05,t.wheelY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0)+this.mouseDY*.05,t.anyKey=n.size>0,t.mouseLookX=this.mouseDX*this.mouseSensitivity,t.mouseLookY=this.mouseDY*this.mouseSensitivity,this.touch.apply(t)&&(this.lastDevice="touch",document.body.classList.add("touchmode"));let i=this.getPad();if(this.padConnected=!!i,i){this.padName=i.id;let r=E=>!!(i.buttons[E]&&(i.buttons[E].pressed||i.buttons[E].value>.5)),o=this.prevPad,a=E=>r(E)&&!o[E],[l,c]=nd(i.axes[0]||0,i.axes[1]||0),[f,d]=nd(i.axes[2]||0,i.axes[3]||0),h=!1;for(let E=0;E<i.buttons.length;E++)a(E)&&(h=!0);(h||Math.abs(l)+Math.abs(c)+Math.abs(f)+Math.abs(d)>.3)&&(this.lastDevice="gamepad"),Math.abs(l)>Math.abs(t.moveX)&&(t.moveX=l),Math.abs(c)>Math.abs(t.moveY)&&(t.moveY=-c);let u=E=>Math.sign(E)*Math.pow(Math.abs(E),1.6);Math.abs(f)>0&&(t.lookX=u(f)),Math.abs(d)>0&&(t.lookY=u(d)),t.jump=t.jump||a(0),t.jumpHeld=t.jumpHeld||r(0),t.ascend=t.ascend||r(0),t.descend=t.descend||r(1),t.fire=t.fire||r(7),t.aim=t.aim||r(6),t.curveLeft=t.curveLeft||r(14),t.shield=t.shield||r(4),t.placeBlower=t.placeBlower||a(15),t.crouch=t.crouch||r(11),t.wheel=t.wheel||r(13),r(13)&&(t.wheelX=i.axes[2]||0,t.wheelY=i.axes[3]||0),t.interact=t.interact||a(3),t.sprint=t.sprint||r(10)||r(2),t.pause=t.pause||a(9),t.toggleMusic=t.toggleMusic||a(8),t.weaponSwitch=t.weaponSwitch||a(12),t.grenade=t.grenade||a(5),t.prone=t.prone||a(1);let p=performance.now(),x=i.axes[1]||0,m=i.axes[0]||0;this._stickT||(this._stickT=0);let g=a(12),y=a(13),_=a(14),v=a(15);Math.abs(x)>.6||Math.abs(m)>.6?p>this._stickT&&(x<-.6?g=!0:x>.6?y=!0:m<-.6?_=!0:m>.6&&(v=!0),this._stickT=p+220):this._stickT=0,t.menuUp=t.menuUp||g,t.menuDown=t.menuDown||y,t.menuLeft=t.menuLeft||_,t.menuRight=t.menuRight||v,t.confirm=t.confirm||a(0),t.back=t.back||a(1),t.anyKey=t.anyKey||h,this.prevPad=i.buttons.map((E,b)=>r(b))}else this.prevPad=[];return this.keysPressed.clear(),this.mouseDX=0,this.mouseDY=0,this.mouseWheel=0,this.state=t,t}};var Sl=class{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.musicOn=!0,this.musicTimer=null,this.stretchOsc=null,this.blower=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let e=this.ctx.sampleRate*1.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.startMusic()}get t(){return this.ctx?this.ctx.currentTime:0}tone(t,e,n="sine",i=.3,r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,a),r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfx),l.start(a),l.stop(a+e+.02)}noiseBurst(t,e=.3,n=2e3,i="bandpass",r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createBufferSource();l.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(n,a),r&&c.frequency.exponentialRampToValueAtTime(r,a+t),c.Q.value=1.2;let f=this.ctx.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(f),f.connect(this.sfx),l.start(a,Math.random()*.5),l.stop(a+t+.02)}att(t){return Math.max(.05,Math.min(1,18/(t+6)))}zap(t){if(this.ctx)if(t==="ear")this.tone(900,.09,"sawtooth",.16,2400),this.noiseBurst(.06,.12,6e3);else if(t==="blitz")this.tone(1400,.16,"sawtooth",.22,120),this.tone(2600,.08,"square",.08,400),this.noiseBurst(.12,.18,5e3);else{let e=this.t;if(this._zapT&&e-this._zapT<.028)return;this._zapT=e,this.tone(2200+Math.random()*600,.045,"square",.07,900)}}fart(t=0){if(!this.ctx)return;let e=this.att(t),n=this.t,i=.3+Math.random()*.35,r=this.ctx.createOscillator();r.type="sawtooth";let o=65+Math.random()*55;r.frequency.setValueAtTime(o*1.5,n),r.frequency.exponentialRampToValueAtTime(o*.7,n+i);let a=this.ctx.createOscillator();a.frequency.value=16+Math.random()*16;let l=this.ctx.createGain();l.gain.value=o*.4,a.connect(l),l.connect(r.frequency);let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=650,c.Q.value=5;let f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.5*e,n+.02),f.gain.setValueAtTime(.45*e,n+i*.7),f.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(c),c.connect(f),f.connect(this.sfx),r.start(n),a.start(n),r.stop(n+i+.05),a.stop(n+i+.05),this.noiseBurst(i*.8,.1*e,320,"lowpass")}boom(t=0){let e=this.att(t);this.noiseBurst(.9,.6*e,260,"lowpass",60),this.tone(90,.6,"sine",.5*e,30),this.noiseBurst(.25,.25*e,3e3,"bandpass",800)}rocket(){this.noiseBurst(.35,.25,900,"bandpass",2500),this.tone(300,.25,"sawtooth",.08,700)}sniperShot(){this.tone(1800,.12,"square",.12,300),this.noiseBurst(.25,.35,2500,"bandpass",600)}giga(){this.ctx&&(this._gigaT&&this.t-this._gigaT<.05||(this._gigaT=this.t,this.tone(3200+Math.random()*800,.06,"square",.05,2600),this.tone(110,.07,"sawtooth",.08,90)))}shoot(t){this.tone(180+t*200,.18,"triangle",.35,60),this.noiseBurst(.08,.2,3e3)}jump(){this.tone(300,.18,"sine",.25,620)}boing(){this.tone(160,.45,"sine",.4,900),this.tone(240,.3,"triangle",.15,1200,.05)}land(){this.noiseBurst(.06,.12,400,"lowpass")}squeak(t=0){let e=this.att(t);this.tone(900+Math.random()*300,.12,"square",.12*e,1500),this.tone(700,.15,"sine",.2*e,400,.05)}hiss(t=0){this.noiseBurst(.5,.12*this.att(t),6e3,"highpass")}pop(t=0){let e=this.att(t);this.noiseBurst(.18,.7*e,1200,"lowpass",200),this.tone(120,.25,"sine",.6*e,40),[784,988,1175,1568].forEach((n,i)=>this.tone(n,.18,"triangle",.12*e,null,.06+i*.05))}thud(t=0){this.noiseBurst(.07,.2*this.att(t),700,"lowpass")}splash(t=0){this.noiseBurst(.35,.3*this.att(t),1500,"bandpass",400)}hurt(){this.tone(500,.25,"square",.12,250),this.noiseBurst(.3,.15,5e3,"highpass")}enemyShoot(t){this.tone(260,.14,"triangle",.18*this.att(t),120)}pickup(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.15,"triangle",.2,null,e*.06))}win(){[523,659,784,1047,784,1047,1319].forEach((t,e)=>this.tone(t,.25,"triangle",.25,null,e*.12))}lose(){this.noiseBurst(1.2,.3,4e3,"bandpass",300),this.tone(400,1.2,"sawtooth",.08,80)}click(){this.tone(660,.05,"square",.08)}burner(){this.noiseBurst(.4,.25,500,"lowpass",900)}stretch(t){if(this.ctx){if(t<=0){this.stretchOsc&&(this.stretchG.gain.setTargetAtTime(0,this.t,.02),this.stretchOsc.stop(this.t+.1),this.stretchOsc=null);return}if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchOsc.type="sawtooth",this.stretchG=this.ctx.createGain(),this.stretchG.gain.value=0;let e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.stretchOsc.connect(e),e.connect(this.stretchG),this.stretchG.connect(this.sfx),this.stretchOsc.start()}this.stretchOsc.frequency.setTargetAtTime(70+t*160,this.t,.03),this.stretchG.gain.setTargetAtTime(.03+t*.04,this.t,.03)}}blowerSound(t,e=1){if(this.ctx){if(!this.blower){let n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.6;let r=this.ctx.createGain();r.gain.value=0,n.connect(i),i.connect(r),r.connect(this.sfx),n.start(),this.blower={src:n,f:i,g:r}}this.blower.g.gain.setTargetAtTime(t?.12*e:0,this.t,.1),this.blower.f.frequency.setTargetAtTime(600+e*900,this.t,.1)}}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.t,.2)}startMusic(){if(!this.ctx)return;let e=60/128/2,n=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],i=[72,74,76,79,76,74,72,-1,71,72,74,79,74,71,67,-1,69,71,72,76,72,71,69,-1,65,67,69,72,74,72,69,67,76,76,79,76,74,72,74,-1,74,74,79,74,71,67,71,-1,72,72,76,72,69,72,76,81,77,76,74,72,69,67,65,-1],r=f=>440*Math.pow(2,(f-69)/12),o=this.ctx.currentTime+.1,a=0,l=(f,d,h,u,p)=>{let x=this.ctx.createOscillator(),m=this.ctx.createGain();x.type=u,x.frequency.value=f,m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(p,d+.015),m.gain.exponentialRampToValueAtTime(1e-4,d+h),x.connect(m),m.connect(this.musicGain),x.start(d),x.stop(d+h+.05)},c=()=>{for(;o<this.ctx.currentTime+.3;){let f=Math.floor(a/8)%4,d=n[f],h=a%8;(h===0||h===4)&&l(r(d[0]-24),o,e*1.8,"triangle",.5),h%2===1&&d.forEach(x=>l(r(x),o,e*.6,"square",.04));let u=a%64;if(Math.floor(a/64)%3!==2&&i[u]>0&&l(r(i[u]),o,e*.9,"triangle",.22),h%2===0){let x=this.ctx.createBufferSource();x.buffer=this.noise;let m=this.ctx.createBiquadFilter();m.type="highpass",m.frequency.value=7e3;let g=this.ctx.createGain();g.gain.setValueAtTime(.08,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.04),x.connect(m),m.connect(g),g.connect(this.musicGain),x.start(o,Math.random()),x.stop(o+.05)}o+=e,a++}};this.musicTimer=setInterval(c,100)}};var Sn=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.color=[1,1,1]}setColor(t){if(t instanceof Nt)this.color=[t.r,t.g,t.b];else if(Array.isArray(t))this.color=t;else{let e=new Nt(t);this.color=[e.r,e.g,e.b]}return this}tri(t,e,n,i,r,o,a=!1){a&&([e,n]=[n,e],[r,o]=[o,r]);let l=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],d=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],p=c*u-f*h,x=f*d-l*u,m=l*h-c*d,g=Math.hypot(p,x,m)||1;p/=g,x/=g,m/=g;for(let[y,_]of[[t,i],[e,r],[n,o]])this.p.push(y[0],y[1],y[2]),this.n.push(p,x,m),this.uv.push(_[0],_[1]),this.c.push(this.color[0],this.color[1],this.color[2])}quad(t,e,n,i,r=[0,0],o=[1,0],a=[1,1],l=[0,1],c=!1){this.tri(t,e,n,r,o,a,c),this.tri(t,n,i,r,a,l,c)}box(t,e,n,i,r,o,a={}){let l=a.su||1,c=a.sv||l,f=a.vOff||0,d=a.suz||l,h=a.ux0??0,u=a.uz0??0,p=a.faces||"nsewtb",x=(e-f)/c,m=(r-f)/c,g=(t-h)/l,y=(i-h)/l,_=(n-u)/d,v=(o-u)/d;p.includes("s")&&this.quad([t,e,o],[i,e,o],[i,r,o],[t,r,o],[g,x],[y,x],[y,m],[g,m]),p.includes("n")&&this.quad([i,e,n],[t,e,n],[t,r,n],[i,r,n],[-y,x],[-g,x],[-g,m],[-y,m]),p.includes("e")&&this.quad([i,e,o],[i,e,n],[i,r,n],[i,r,o],[-v,x],[-_,x],[-_,m],[-v,m]),p.includes("w")&&this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[_,x],[v,x],[v,m],[_,m]),p.includes("t")&&this.quad([t,r,o],[i,r,o],[i,r,n],[t,r,n],[g,-v],[y,-v],[y,-_],[g,-_]),p.includes("b")&&this.quad([t,e,n],[i,e,n],[i,e,o],[t,e,o],[g,_],[y,_],[y,v],[g,v])}gableRoof(t,e,n,i,r,o,a="z",l=.6,c=2){if(a==="z"){let g=(e+i)/2,y=(i-e)/2,_=r+y*o,v=r-l*o,E=Math.hypot(y+l,_-v)/c,b=t-l,M=n+l;return this.quad([b,v,i+l],[M,v,i+l],[M,_,g],[b,_,g],[b/c,0],[M/c,0],[M/c,E],[b/c,E]),this.quad([M,v,e-l],[b,v,e-l],[b,_,g],[M,_,g],[-M/c,0],[-b/c,0],[-b/c,E],[-M/c,E]),this.quad([b,v,i+l],[b,r,i],[M,r,i],[M,v,i+l],[0,0],[0,.2],[1,.2],[1,0]),this.quad([M,v,e-l],[M,r,e],[b,r,e],[b,v,e-l],[0,0],[0,.2],[1,.2],[1,0]),_}let f=(t+n)/2,d=(n-t)/2,h=r+d*o,u=r-l*o,p=Math.hypot(d+l,h-u)/c,x=e-l,m=i+l;return this.quad([n+l,u,m],[n+l,u,x],[f,h,x],[f,h,m],[-m/c,0],[-x/c,0],[-x/c,p],[-m/c,p]),this.quad([t-l,u,x],[t-l,u,m],[f,h,m],[f,h,x],[x/c,0],[m/c,0],[m/c,p],[x/c,p]),this.quad([n+l,u,x],[n,r,x],[n,r,m],[n+l,u,m],[0,0],[0,.2],[1,.2],[1,0]),this.quad([t-l,u,m],[t,r,m],[t,r,x],[t-l,u,x],[0,0],[0,.2],[1,.2],[1,0]),h}gableEnds(t,e,n,i,r,o,a="z",l=3.4,c=3.1,f=0){if(a==="z"){let d=(e+i)/2,h=r+(i-e)/2*o,u=p=>(p-f)/c;this.tri([n,r,i],[n,r,e],[n,h,d],[-i/l,u(r)],[-e/l,u(r)],[-d/l,u(h)]),this.tri([t,r,e],[t,r,i],[t,h,d],[e/l,u(r)],[i/l,u(r)],[d/l,u(h)])}else{let d=(t+n)/2,h=r+(n-t)/2*o,u=p=>(p-f)/c;this.tri([t,r,i],[n,r,i],[d,h,i],[t/l,u(r)],[n/l,u(r)],[d/l,u(h)]),this.tri([n,r,e],[t,r,e],[d,h,e],[-n/l,u(r)],[-t/l,u(r)],[-d/l,u(h)])}}archFill(t,e,n,i,r,o,a,l,c="x",f=10){let d=[];for(let p=0;p<=f;p++){let x=p/f;d.push([t+(e-t)*x,i+o*Math.sin(Math.PI*x)])}let h=(p,x,m)=>c==="x"?[p,x,n+m]:[n+m,x,p],u=c==="z";for(let p=0;p<f;p++){let[x,m]=d[p],[g,y]=d[p+1];this.quad(h(x,m,0),h(g,y,0),h(g,r,0),h(x,r,0),[0,0],[1,0],[1,1],[0,1],l>0?!u:u),this.quad(h(x,m,l*a),h(g,y,l*a),h(g,r,l*a),h(x,r,l*a),[0,0],[1,0],[1,1],[0,1],l>0?u:!u),this.quad(h(x,m,0),h(x,m,l*a),h(g,y,l*a),h(g,y,0),[0,0],[0,1],[1,1],[1,0],l>0?u:!u)}}build(){let t=new xe;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("uv",new te(this.uv,2)),t.setAttribute("color",new te(this.c,3)),t.computeBoundingSphere(),t}};var ce=class{constructor(t,e,n,i,r,o,a={}){this.minX=t,this.minY=e,this.minZ=n,this.maxX=i,this.maxY=r,this.maxZ=o,this.roof=a.roof||null,this.tag=a.tag||null,this.data=a.data||null}topAt(t,e){if(!this.roof)return this.maxY;let n=this.roof,i=n.axis==="z"?Math.abs(e-n.center):Math.abs(t-n.center);return Math.min(this.maxY,n.eave+Math.max(0,n.half-i)*n.slope)}containsXZ(t,e,n=0){return t>=this.minX-n&&t<=this.maxX+n&&e>=this.minZ-n&&e<=this.maxZ+n}},bn=class extends ce{constructor(t,e,n,i={}){let r=1/0,o=1/0,a=-1/0,l=-1/0;for(let c=0;c<t.length;c+=2)r=Math.min(r,t[c]),a=Math.max(a,t[c]),o=Math.min(o,t[c+1]),l=Math.max(l,t[c+1]);super(r,e,o,a,n,l,i),this.poly=t}containsXZ(t,e,n=0){if(t<this.minX-n||t>this.maxX+n||e<this.minZ-n||e>this.maxZ+n)return!1;let i=this.poly,r=i.length,o=!1;for(let a=0,l=r-2;a<r;l=a,a+=2){let c=i[a],f=i[a+1],d=i[l],h=i[l+1];f>e!=h>e&&t<(d-c)*(e-f)/(h-f)+c&&(o=!o)}return o}closest(t,e){let n=this.poly,i=n.length,r=n[0],o=n[1],a=1/0;for(let l=0,c=i-2;l<i;c=l,l+=2){let f=n[c],d=n[c+1],h=n[l],u=n[l+1],p=h-f,x=u-d,m=p*p+x*x||1e-9,g=Math.max(0,Math.min(1,((t-f)*p+(e-d)*x)/m)),y=f+p*g,_=d+x*g,v=(t-y)*(t-y)+(e-_)*(e-_);v<a&&(a=v,r=y,o=_)}return[r,o]}},bl=class{constructor(t){this.terrain=t,this.colliders=[],this.grid=new Map,this._stamp=0}add(t){this.colliders.push(t),t._stamp=0;let e=Math.floor(t.minX/16),n=Math.floor(t.maxX/16),i=Math.floor(t.minZ/16),r=Math.floor(t.maxZ/16);for(let o=e;o<=n;o++)for(let a=i;a<=r;a++){let l=o*100003+a,c=this.grid.get(l);c||(c=[],this.grid.set(l,c)),c.push(t)}return t}remove(t){let e=this.colliders.indexOf(t);e>=0&&this.colliders.splice(e,1);for(let n of this.grid.values()){let i=n.indexOf(t);i>=0&&n.splice(i,1)}}query(t,e,n,i=[]){i.length=0;let r=++this._stamp,o=Math.floor((t-n)/16),a=Math.floor((t+n)/16),l=Math.floor((e-n)/16),c=Math.floor((e+n)/16);for(let f=o;f<=a;f++)for(let d=l;d<=c;d++){let h=this.grid.get(f*100003+d);if(h)for(let u of h)u._stamp!==r&&(u._stamp=r,i.push(u))}return i}groundAt(t,e,n,i=.5){let r=this.terrain(t,e),o=null,a=this.query(t,e,0,this._q1||(this._q1=[]));for(let l of a){if(!l.containsXZ(t,e))continue;let c=l.topAt(t,e);c<=n+i&&c>r&&(r=c,o=l)}return{h:r,collider:o}}resolveCylinder(t,e,n,i,r=.5){let o=!1,a=this.query(t.x,t.z,e+1,this._q2||(this._q2=[]));for(let l=0;l<2;l++)for(let c of a){if(c.tag==="nocollide")continue;if(c.poly){this.resolvePoly(c,t,e,n,i,r)&&(o=!0);continue}let f=Math.max(c.minX,Math.min(t.x,c.maxX)),d=Math.max(c.minZ,Math.min(t.z,c.maxZ)),h=t.x-f,u=t.z-d,p=h*h+u*u;if(p>=e*e)continue;let x=p<1e-9,m=c.topAt(x?t.x:f,x?t.z:d),g=t.y,y=t.y+n;if(!(g>=m-r)&&!(y<=c.minY)){if(i&&i.y>0&&c.minY>g+.2&&y-c.minY<.6&&x){t.y=c.minY-n,i.y=0,o=!0;continue}if(x){let _=t.x-c.minX+e,v=c.maxX-t.x+e,E=t.z-c.minZ+e,b=c.maxZ-t.z+e,M=Math.min(_,v,E,b);M===_?t.x-=_:M===v?t.x+=v:M===E?t.z-=E:t.z+=b}else{let _=Math.sqrt(p),v=e-_;if(h/=_,u/=_,t.x+=h*v,t.z+=u*v,i){let E=i.x*h+i.z*u;E<0&&(i.x-=E*h,i.z-=E*u)}}}}return o}resolvePoly(t,e,n,i,r,o){if(e.x<t.minX-n||e.x>t.maxX+n||e.z<t.minZ-n||e.z>t.maxZ+n)return!1;let a=e.y,l=e.y+i;if(a>=t.maxY-o||l<=t.minY)return!1;let c=t.containsXZ(e.x,e.z),[f,d]=t.closest(e.x,e.z),h=e.x-f,u=e.z-d,p=Math.hypot(h,u);if(!c&&p>=n)return!1;if(r&&r.y>0&&c&&t.minY>a+.2&&l-t.minY<.6)return e.y=t.minY-i,r.y=0,!0;if(p<1e-6)return!1;h/=p,u/=p,c&&(h=-h,u=-u);let x=c?p+n:n-p;if(e.x+=h*x,e.z+=u*x,r){let m=r.x*h+r.z*u;m<0&&(r.x-=m*h,r.z-=m*u)}return!1}pointBlocked(t,e,n){if(e<this.terrain(t,n))return"terrain";let i=this.query(t,n,0,this._q3||(this._q3=[]));for(let r of i)if(r.tag!=="nocollide"&&r.containsXZ(t,n)&&e>=r.minY&&e<=r.topAt(t,n))return r;return null}segmentFree(t,e,n,i,r,o,a=16){for(let l=1;l<=a;l++){let c=l/a;if(this.pointBlocked(t+(i-t)*c,e+(r-e)*c,n+(o-n)*c))return(l-1)/a}return 1}};function wn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Tn(s,t=!0){let e=new xn(s);return t&&(e.wrapS=e.wrapT=Ln),e.colorSpace=De,e.anisotropy=8,e}function Xn(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ks(s,t,e,n,i,r,o=2){for(let a=0;a<n;a++)s.fillStyle=i[Math.floor(r()*i.length)],s.fillRect(r()*t,r()*e,1+r()*o,1+r()*o)}function id(){let[s,t]=wn(128,128),e=Xn(7);t.fillStyle="#d9d2b6",t.fillRect(0,0,128,128),ks(t,128,128,900,["#cfc7a8","#e2dcc3","#c9c19f","#d4ccae"],e),t.strokeStyle="rgba(120,110,80,0.25)",t.lineWidth=1;for(let i=0;i<128;i+=16)t.beginPath(),t.moveTo(0,i+.5),t.lineTo(128,i+.5),t.stroke();for(let i=0;i<128;i+=16){let r=i/16%2?0:20;for(let o=r;o<128;o+=40)t.beginPath(),t.moveTo(o+.5,i),t.lineTo(o+.5,i+16),t.stroke()}t.fillStyle="#c4b998",t.fillRect(38,22,52,76),t.fillStyle="#4f8a4a",t.fillRect(22,26,15,68),t.fillRect(91,26,15,68),t.fillStyle="rgba(0,0,0,0.18)";for(let i=30;i<92;i+=6)t.fillRect(24,i,11,2),t.fillRect(93,i,11,2);let n=t.createLinearGradient(0,26,0,94);n.addColorStop(0,"#9cc6e0"),n.addColorStop(1,"#4d6f8c"),t.fillStyle=n,t.fillRect(43,27,42,66),t.fillStyle="#f4f1e6",t.fillRect(62,27,4,66),t.fillRect(43,52,42,4),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(46,30,8,18),t.fillStyle="#7a4a2a",t.fillRect(36,96,56,9);for(let i=0;i<26;i++)t.fillStyle=e()<.65?"#e5303a":e()<.5?"#ff6f91":"#3f8f3a",t.beginPath(),t.arc(38+e()*52,92+e()*6,2.5+e()*2.5,0,Math.PI*2),t.fill();return t.fillStyle="#c8bf9f",t.fillRect(0,120,128,8),Tn(s)}function sd(){let[s,t]=wn(128,128),e=Xn(11);t.fillStyle="#cfc6a6",t.fillRect(0,0,128,128),ks(t,128,128,500,["#c2b997","#d8d0b2"],e),t.fillStyle="#5a3c26",t.fillRect(8,30,70,70),t.fillStyle="#ffe9a8",t.fillRect(12,34,62,60);let n=["#e94f37","#3f88c5","#f6ae2d","#44bba4","#ff6f91","#8e5bd6"];for(let i=0;i<14;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(14+e()*52,60+e()*26,6+e()*6,6+e()*6);return t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(16,38,10,30),t.fillStyle="#6b3f22",t.fillRect(86,26,34,102),t.fillStyle="#8a5530",t.fillRect(90,32,26,40),t.fillRect(90,78,26,44),t.fillStyle="#e8c15a",t.beginPath(),t.arc(112,80,2.5,0,Math.PI*2),t.fill(),t.fillStyle=n[2],t.fillRect(10,8,66,16),t.fillStyle="#5a3c26",t.font="bold 11px sans-serif",t.fillText("LADE",28,20),Tn(s)}function rd(){let[s,t]=wn(128,128),e=Xn(3);t.fillStyle="#a8432e",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=12){let i=n/12%2?0:8;for(let r=-8+i;r<128;r+=16){let o=Math.floor(e()*40);t.fillStyle=`rgb(${150+o},${55+o*.6},${38+o*.3})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+15,n),t.lineTo(r+15,n+9),t.quadraticCurveTo(r+8,n+14,r+1,n+9),t.closePath(),t.fill(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(r+1,n+10,14,2)}}return Tn(s)}function od(){let[s,t]=wn(256,256),e=Xn(5);t.fillStyle="#8d8676",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){let i=n/16%2?0:9;for(let r=-9+i;r<256;r+=18){let o=Math.floor(e()*45);t.fillStyle=`rgb(${150+o},${143+o},${128+o})`,t.beginPath(),t.ellipse(r+9,n+8,7.6+e(),6.6+e(),e()*.4,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.12)",t.beginPath(),t.ellipse(r+7,n+6,3.5,2.5,0,0,Math.PI*2),t.fill()}}return Tn(s)}function ad(){let[s,t]=wn(256,256),e=Xn(9);return t.fillStyle="#ffffff",t.fillRect(0,0,256,256),ks(t,256,256,6e3,["#e8f0e0","#f6fbef","#dfe8d4","#ffffff","#eef4e6"],e,3),Tn(s)}function wl(){let[s,t]=wn(64,64),e=Xn(13);t.fillStyle="#9a6a3c",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=8)t.fillStyle=`rgba(60,35,15,${.25+e()*.2})`,t.fillRect(0,n,64,1);return ks(t,64,64,200,["#8a5c30","#ad7a48"],e,3),Tn(s)}function ld(s){let[t,e]=wn(256,128),n=12;for(let r=0;r<n;r++)e.fillStyle=s[r%s.length],e.fillRect(r*256/n,0,256/n+1,128);e.fillStyle="rgba(255,255,255,0.85)",e.fillRect(0,60,256,8),e.fillStyle="#ffffff";for(let r=0;r<6;r++){let o=20+r*43,a=36;e.beginPath();for(let l=0;l<10;l++){let c=l/10*Math.PI*2-Math.PI/2,f=l%2?4:9;e.lineTo(o+Math.cos(c)*f,a+Math.sin(c)*f)}e.fill()}let i=Tn(t);return i.wrapT=Cn,i}function cd(){let[s,t]=wn(256,128),e=Xn(21);for(let n=0;n<40;n++){let i=40+e()*176,r=50+e()*40,o=18+e()*30,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}return Tn(s,!1)}function hd(){let[s,t]=wn(128,128);t.fillStyle="#1f3c7a",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#f2c94c",t.lineWidth=6,t.beginPath(),t.arc(64,64,56,0,Math.PI*2),t.stroke(),t.fillStyle="#f2c94c";for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.fillRect(64+Math.cos(n)*46-3,64+Math.sin(n)*46-3,6,6)}return t.strokeStyle="#f2c94c",t.lineWidth=5,t.beginPath(),t.moveTo(64,64),t.lineTo(64,26),t.stroke(),t.beginPath(),t.moveTo(64,64),t.lineTo(90,70),t.stroke(),Tn(s,!1)}function ud(){let[s,t]=wn(128,128),e=Xn(21);t.fillStyle="#f4efe2",t.fillRect(0,0,128,128),ks(t,128,128,500,["#ece5d4","#f8f4ea","#e6dfcc"],e,3),t.fillStyle="#6b4a33",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.save(),t.translate(8,8),t.rotate(.62),t.fillRect(0,-3,70,6),t.restore(),t.save(),t.translate(120,8),t.rotate(Math.PI-.62),t.fillRect(0,-3,70,6),t.restore(),t.fillStyle="#7a5537",t.fillRect(44,40,40,46);let n=t.createLinearGradient(0,44,0,82);n.addColorStop(0,"#bfe0ee"),n.addColorStop(1,"#5d86a3"),t.fillStyle=n,t.fillRect(48,44,32,38),t.fillStyle="#7a5537",t.fillRect(62,44,4,38),t.fillRect(48,61,32,4),t.fillStyle="#6b4a33",t.fillRect(40,86,48,5);for(let i=0;i<9;i++)t.fillStyle=["#ff7a8a","#ffd166","#ffffff"][i%3],t.beginPath(),t.arc(44+i*5,84,2.6,0,6.3),t.fill();return Tn(s)}function fd(){let[s,t]=wn(128,128),e=Xn(33);t.fillStyle="#9d9a93",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=21){let i=n/21%2?0:18;for(let r=-18+i;r<128;r+=36){let o=Math.floor(e()*40);t.fillStyle=`rgb(${190+o},${188+o},${180+o})`,t.fillRect(r+2,n+2,32,17),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(r+2,n+2,32,3)}}return Tn(s)}function dd(){let[s,t]=wn(128,128),e=Xn(44);t.fillStyle="#b9b9b9",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=10){let i=n/10%2?0:7;for(let r=-7+i;r<128;r+=14){let o=Math.floor(e()*35);t.fillStyle=`rgb(${215+o*.5},${215+o*.5},${215+o*.5})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+13,n),t.lineTo(r+13,n+8),t.quadraticCurveTo(r+7,n+12,r+1,n+8),t.closePath(),t.fill()}}return Tn(s)}function pd(){let[s,t]=wn(128,128),e=Xn(55);return t.fillStyle="#ffffff",t.fillRect(0,0,128,128),ks(t,128,128,1400,["#efe6d6","#e2d6c0","#f7f1e6","#d9cbb2"],e,4),Tn(s)}var Te=2,gd=8,Tl=class{constructor(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=h=>{for(let u=0;u<h.length;u+=2)e=Math.min(e,h[u]),i=Math.max(i,h[u]),n=Math.min(n,h[u+1]),r=Math.max(r,h[u+1])};for(let h of t.buildings)o(h[3]);for(let h of t.water)o(h);this.x0=Math.floor(e-60),this.z0=Math.floor(n-60),this.nx=Math.ceil((i-e+120)/Te),this.nz=Math.ceil((r-n+120)/Te);let a=this.nx*this.nz;this.water=new Uint8Array(a);for(let h of t.water)this.fill(h,this.water,1);let l=new Float32Array(a).fill(0),c=1e9;for(let h=0;h<a;h++)l[h]=this.water[h]?c:0;let f=this.nx,d=this.nz;for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u;if(!l[p])continue;let x=l[p];u>0&&(x=Math.min(x,l[p-1]+1)),h>0&&(x=Math.min(x,l[p-f]+1)),u>0&&h>0&&(x=Math.min(x,l[p-f-1]+1.414)),u<f-1&&h>0&&(x=Math.min(x,l[p-f+1]+1.414)),l[p]=x}for(let h=d-1;h>=0;h--)for(let u=f-1;u>=0;u--){let p=h*f+u;if(!l[p])continue;let x=l[p];u<f-1&&(x=Math.min(x,l[p+1]+1)),h<d-1&&(x=Math.min(x,l[p+f]+1)),u<f-1&&h<d-1&&(x=Math.min(x,l[p+f+1]+1.414)),u>0&&h<d-1&&(x=Math.min(x,l[p+f-1]+1.414)),l[p]=x}this.h=new Float32Array(a);for(let h=0;h<a;h++){if(!this.water[h])continue;let u=l[h]*Te;this.h[h]=u<gd?-(u/gd)*9:-9}this.green=new Uint8Array(a);for(let h of t.green)this.fill(h,this.green,1);if(this.terrain=t.terrain||null,this.terrain){for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u,x=this.terrain(this.x0+(u+.5)*Te,this.z0+(h+.5)*Te);this.h[p]=this.water[p]?Math.min(x,this.h[p]):x}this.village=new Uint8Array(a);for(let h of t.village||[])this.fill(h,this.village,1)}}fill(t,e,n){let i=this.nx,r=this.nz,o=t.length/2;for(let a=0;a<r;a++){let l=this.z0+(a+.5)*Te,c=[];for(let f=0,d=o-1;f<o;d=f++){let h=t[f*2+1],u=t[d*2+1];if(h>l!=u>l){let p=t[f*2],x=t[d*2];c.push(p+(l-h)/(u-h)*(x-p))}}c.sort((f,d)=>f-d);for(let f=0;f+1<c.length;f+=2){let d=Math.max(0,Math.ceil((c[f]-this.x0)/Te-.5)),h=Math.min(i-1,Math.floor((c[f+1]-this.x0)/Te-.5));for(let u=d;u<=h;u++)e[a*i+u]=n}}}cell(t,e){let n=Math.floor((t-this.x0)/Te),i=Math.floor((e-this.z0)/Te);return n<0||i<0||n>=this.nx||i>=this.nz?-1:i*this.nx+n}height(t,e){let n=(t-this.x0)/Te-.5,i=(e-this.z0)/Te-.5,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.edgeHeight(t,e);let a=n-r,l=i-o,c=o*this.nx+r,f=this.h;return(f[c]*(1-a)+f[c+1]*a)*(1-l)+(f[c+this.nx]*(1-a)+f[c+this.nx+1]*a)*l}edgeHeight(t,e){if(this.terrain)return this.terrain(t,e);let n=Math.max(this.x0-t,t-(this.x0+this.nx*Te),0),i=Math.max(this.z0-e,e-(this.z0+this.nz*Te),0),r=Math.max(n,i);return r*.6+Math.sin(t*.03)*Math.min(r,6)}isWater(t,e){let n=this.cell(t,e);return n>=0&&this.water[n]===1}isVillage(t,e){let n=this.cell(t,e);return!!this.village&&n>=0&&this.village[n]===1}isGreen(t,e){let n=this.cell(t,e);return n>=0&&this.green[n]===1}};function Md(){return[-1.7,-1]}function Rl(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var xd=["#f3ead2","#efe0c0","#e9d3b0","#f2e6dc","#e6d8c3","#dfe6d6","#f0dccc","#e8c9a8","#d9c7b0","#f5efe4","#d8b99a","#c9d6dc"],yd=["#b5533c","#a8472f","#c0613f","#9c4a36","#b85c43"],MM=[[/rathaus/i,"#c23b2a"],[/münster|muenster/i,"#b0604f"],[/spalentor|st\. alban-tor|st\.johanns-tor/i,"#c9a27a"]],no=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2};function Al(s,t){let e=0,n=0,i=s.length/2;for(let r=0;r<s.length;r+=2)e+=s[r],n+=s[r+1];if(e/=i,n/=i,t.containsXZ(e,n))return[e,n];for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=(s[r]+s[o])/2,l=(s[r+1]+s[o+1])/2,c=a+(e-a)*.15,f=l+(n-l)*.15;if(t.containsXZ(c,f))return[c,f]}return null}function _d(s,t,e){let n=s.scene,i=s.collision,r=s.b,o=Rl(4051),a=new Nt;{let Et=e.nx*Te+1200,O=e.nz*Te+1200,dt=e.x0+e.nx*Te/2,bt=e.z0+e.nz*Te/2,vt=Math.round(Et/4),pt=Math.round(O/4),wt=new Ke(Et,O,vt,pt);wt.rotateX(-Math.PI/2),wt.translate(dt,0,bt);let Yt=wt.attributes.position,Ht=wt.attributes.uv,Ft=[],Bt=new Nt("#bdb5a3"),lt=new Nt("#7cc456"),Tt=new Nt("#b9ab86"),xt=new Nt("#6f8463"),yt=new Nt("#86b95a");for(let L=0;L<Yt.count;L++){let z=Yt.getX(L),Z=Yt.getZ(L),at=e.height(z,Z);Yt.setY(L,at),Ht.setXY(L,z/6,Z/6),e.cell(z,Z)<0?a.copy(yt):at<-.2?a.copy(Tt).lerp(xt,Math.min(1,-at/9)):e.isGreen(z,Z)?a.copy(lt):a.copy(Bt),Ft.push(a.r,a.g,a.b)}wt.setAttribute("color",new te(Ft,3)),wt.computeVertexNormals();let _t=new F(wt,new de({vertexColors:!0,map:s.tex.cobble}));_t.receiveShadow=!0,n.add(_t),s.groundSize=[Et,O,dt,bt]}let l=new de({color:"#8d8a86",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new de({map:s.tex.cobble,color:"#e5ddcb",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new de({color:"#55504b",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),d=(Et,O,dt,bt)=>{let vt=[],pt=[],wt=[];for(let Yt=0;Yt+3<Et.length;Yt+=2){let Ht=Et[Yt],Ft=Et[Yt+1],Bt=Et[Yt+2],lt=Et[Yt+3],Tt=Bt-Ht,xt=lt-Ft,yt=Math.hypot(Tt,xt)||1,_t=-xt/yt*O/2,L=Tt/yt*O/2,z=vt.length/3,Z=Tt/yt*O*.3,at=xt/yt*O*.3;vt.push(Ht-Z+_t,dt,Ft-at+L,Ht-Z-_t,dt,Ft-at-L,Bt+Z-_t,dt,lt+at-L,Bt+Z+_t,dt,lt+at+L);for(let U=0;U<4;U++)pt.push(vt[(z+U)*3]/bt,vt[(z+U)*3+2]/bt);wt.push(z,z+2,z+1,z,z+3,z+2)}return{P:vt,U:pt,I:wt}},h=(Et,O)=>{let dt=[],bt=[],vt=[];for(let Yt of Et){let Ht=dt.length/3;dt.push(...Yt.P),bt.push(...Yt.U);for(let Ft of Yt.I)vt.push(Ft+Ht)}if(!dt.length)return;let pt=new xe;pt.setAttribute("position",new te(dt,3)),pt.setAttribute("uv",new te(bt,2)),pt.setIndex(vt),pt.computeVertexNormals();let wt=new F(pt,O);wt.receiveShadow=!0,n.add(wt)},u=[],p=[],x=[],m=[];for(let Et of t.roads){let[O,dt,,bt]=Et;if(dt){m.push(Et);continue}O>=7?u.push(d(bt,O,.03,8)):p.push(d(bt,O,.035,6))}for(let Et of t.tram)x.push(d(Et,1.6,.05,4));h(u,l),h(p,c),h(x,f);let g=r.stone;for(let[Et,,,O]of m){let dt=Math.max(Et,6)+1;for(let bt=0;bt+3<O.length;bt+=2){let vt=O[bt],pt=O[bt+1],wt=O[bt+2],Yt=O[bt+3],Ht=wt-vt,Ft=Yt-pt,Bt=Math.hypot(Ht,Ft)||1,lt=-Ft/Bt*dt/2,Tt=Ht/Bt*dt/2,xt=Ht/Bt*1.2,yt=Ft/Bt*1.2,_t=[vt-xt+lt,pt-yt+Tt,vt-xt-lt,pt-yt-Tt,wt+xt-lt,Yt+yt-Tt,wt+xt+lt,Yt+yt+Tt],L=no(_t)<0?[_t[6],_t[7],_t[4],_t[5],_t[2],_t[3],_t[0],_t[1]]:_t;g.setColor("#b8b0a2");let z=.06,Z=-1.1;g.quad([L[0],z,L[1]],[L[2],z,L[3]],[L[4],z,L[5]],[L[6],z,L[7]]),g.quad([L[0],z,L[1]],[L[6],z,L[7]],[L[4],z,L[5]],[L[2],z,L[3]]),g.setColor("#9e9486");for(let U=0;U<4;U++){let T=[L[U*2],L[U*2+1]],$=[L[(U+1)%4*2],L[(U+1)%4*2+1]];g.quad([$[0],Z,$[1]],[T[0],Z,T[1]],[T[0],z,T[1]],[$[0],z,$[1]])}i.add(new bn(L,Z,z,{tag:"bridge"})),g.setColor("#7d746a");for(let U of[1,-1]){let T=vt+lt*U,$=pt+Tt*U,et=wt+lt*U,Q=Yt+Tt*U;g.quad([T,z,$],[et,z,Q],[et,1,Q],[T,1,$]),g.quad([et,z,Q],[T,z,$],[T,1,$],[et,1,Q])}let at=Math.max(1,Math.floor(Bt/30));for(let U=1;U<=at;U++){let T=U/(at+1),$=vt+Ht*T,et=pt+Ft*T;e.height($,et)>-5||(g.setColor("#a39886"),g.box($-2.2,-10,et-2.2,$+2.2,Z,et+2.2,{faces:"nsew"}))}for(let U=.2;U<1;U+=.35)s.spots.bridge.push(new C(vt+Ht*U,z,pt+Ft*U))}}let y=r.facade,_=r.roof,v=[];for(let Et of t.buildings){let[O,dt,bt,vt,pt]=Et;if(vt.length<6)continue;let wt=xd[Math.floor(o()*xd.length)];if(pt)for(let[xt,yt]of MM)xt.test(pt)&&(wt=yt);bt===1&&!pt&&(wt="#c9b39a");let Yt=O>26;y.setColor(wt);let Ht=0;for(let xt=0,yt=vt.length-2;xt<vt.length;yt=xt,xt+=2){let _t=vt[yt],L=vt[yt+1],z=vt[xt],Z=vt[xt+1],at=Math.hypot(z-_t,Z-L),U=Ht/3.4,T=(Ht+at)/3.4;y.quad([z,dt,Z],[_t,dt,L],[_t,O,L],[z,O,Z],[T,dt/3.1],[U,dt/3.1],[U,O/3.1],[T,O/3.1]),Ht+=at}let Ft=[];for(let xt=0;xt<vt.length;xt+=2)Ft.push(new It(vt[xt],vt[xt+1]));let Bt;try{Bt=Gn.triangulateShape(Ft,[])}catch{Bt=[]}_.setColor(Yt||bt===2?"#9a9a96":yd[Math.floor(o()*yd.length)]);for(let[xt,yt,_t]of Bt){let L=[vt[xt*2],O,vt[xt*2+1]],z=[vt[yt*2],O,vt[yt*2+1]],Z=[vt[_t*2],O,vt[_t*2+1]],at=(z[2]-L[2])*(Z[0]-L[0])-(z[0]-L[0])*(Z[2]-L[2]);_.tri(L,z,Z,[L[0]/4,L[2]/4],[z[0]/4,z[2]/4],[Z[0]/4,Z[2]/4],at<0)}let lt=i.add(new bn(vt,dt,O,{tag:"house"})),Tt=Math.abs(no(vt));if(Tt>40){let xt=Al(vt,lt);if(xt){let yt=new C(xt[0],O,xt[1]);O>=32?s.spots.tower.push(yt):O>5&&(s.spots.roof.push(yt),v.push([yt,Tt]))}}if(pt&&/münster|muenster/i.test(pt)&&bt===1){let xt=0;for(let L=0;L<vt.length;L+=2)vt[L]<vt[xt]&&(xt=L);let yt=vt[xt]+7,_t=vt[xt+1];for(let L of[-8.5,8.5]){y.setColor("#b0604f"),y.box(yt-3.5,0,_t+L-3.5,yt+3.5,52,_t+L+3.5,{su:3.4,sv:3.1,faces:"nsew"}),_.setColor("#8a4a3c");let z=[yt,66,_t+L],Z=[[yt-3.5,_t+L-3.5],[yt+3.5,_t+L-3.5],[yt+3.5,_t+L+3.5],[yt-3.5,_t+L+3.5]];for(let at=0;at<4;at++){let U=Z[at],T=Z[(at+1)%4];_.tri([T[0],52,T[1]],[U[0],52,U[1]],z,[0,0],[1,0],[.5,1])}i.add(new ce(yt-3.5,0,_t+L-3.5,yt+3.5,52,_t+L+3.5,{tag:"house"})),s.spots.tower.push(new C(yt,52,_t+L))}}}let E=(Et,O)=>{if(e.isWater(Et,O)||e.cell(Et,O)<0)return!1;let dt=i.query(Et,O,1.5,[]);for(let bt of dt)if(bt.tag!=="bridge"&&bt.containsXZ(Et,O,1.2))return!1;return!0};for(let[Et,O,,dt,bt]of t.roads)if(!(O||Et<3))for(let vt=0;vt+3<dt.length;vt+=2){let pt=dt[vt],wt=dt[vt+1],Yt=dt[vt+2],Ht=dt[vt+3],Ft=Math.hypot(Yt-pt,Ht-wt);for(let Bt=4;Bt<Ft;Bt+=11){let lt=pt+(Yt-pt)*Bt/Ft,Tt=wt+(Ht-wt)*Bt/Ft;if(!E(lt,Tt))continue;let xt=new C(lt,0,Tt);Et>=8&&/platz/i.test(bt||"")&&s.spots.square.push(xt),s.spots.street.push(xt)}}for(let Et of s.spots.street)for(let[O,dt]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(Et.x+O,Et.z+dt)){s.spots.bank.push(Et);break}s.spots.arcade=s.spots.street.filter((Et,O)=>O%3===0);let b=r.stone;for(let[Et,O]of t.fountains)E(Et,O)&&(b.setColor("#9fb3a6"),b.box(Et-1.6,0,O-1.6,Et+1.6,.8,O+1.6,{faces:"nsewt"}),b.setColor("#7c8f84"),b.box(Et-.25,.8,O-.25,Et+.25,2.4,O+.25,{faces:"nsewt"}),i.add(new ce(Et-1.6,0,O-1.6,Et+1.6,.8,O+1.6,{tag:"fountain"})));let M=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],w=new Gt(1.4,1.4,.15,24),D=new Gt(1.5,1.2,.5,24,1,!0),P=new de({color:"#2b2d42",side:we}),H=[],k=s.spots.street;for(let Et=0;Et<k.length&&H.length<160;Et+=7){let O=k[Et];if(H.some(wt=>wt.distanceTo(O)<45)||!v.some(([wt])=>Math.hypot(wt.x-O.x,wt.z-O.z)<22&&wt.y<26))continue;let dt=new ie,bt=new F(w,new de({color:M[H.length%M.length]}));bt.position.y=.55;let vt=new F(D,P);vt.position.y=.25,dt.add(bt,vt),dt.position.set(O.x,0,O.z),dt.traverse(wt=>{wt.castShadow=!0,wt.receiveShadow=!0}),n.add(dt);let pt=i.add(new ce(O.x-1.4,0,O.z-1.4,O.x+1.4,.6,O.z+1.4,{tag:"trampoline",data:{mesh:bt}}));s.trampolines.push(pt),H.push(O)}let Y=[];for(let Et=0;Et<9e3&&Y.length<900;Et++){let O=e.x0+o()*e.nx*Te,dt=e.z0+o()*e.nz*Te;!e.isGreen(O,dt)||!E(O,dt)||Y.push([O,dt,.8+o()*.7])}for(let Et of s.spots.bank)o()<.25&&Y.length<1200&&Y.push([Et.x+(o()-.5)*3,Et.z+(o()-.5)*3,.9+o()*.5]);let I=new Gt(.25,.4,3,6);I.translate(0,1.5,0);let K=new _n(2.6,1);K.translate(0,4.6,0);let G=new Ge(I,new de({color:"#7a5434"}),Y.length),V=new Ge(K,new de({color:"#ffffff",flatShading:!0}),Y.length),ct=new oe,J=new He,rt=new C,mt=new C,Ut=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"];Y.forEach(([Et,O,dt],bt)=>{mt.set(Et,-.1,O),rt.set(dt,dt,dt),J.setFromAxisAngle(new C(0,1,0),o()*6.28),ct.compose(mt,J,rt),G.setMatrixAt(bt,ct),V.setMatrixAt(bt,ct),V.setColorAt(bt,a.set(Ut[bt%Ut.length])),i.add(new ce(Et-.4*dt,-1,O-.4*dt,Et+.4*dt,3*dt,O+.4*dt))}),G.castShadow=V.castShadow=!0,n.add(G,V)}var _M=(()=>{let s=new Uint8Array([105,105,105,255,185,185,185,255,255,255,255,255]),t=new Vi(s,3,1,En);return t.minFilter=t.magFilter=ke,t.generateMipmaps=!1,t.needsUpdate=!0,t})();function Fe(s={}){return new Hr({gradientMap:_M,...s})}var vd=new WeakMap;function Ed(s){if(!s||s.isMeshToonMaterial||s.userData.noToon||!(s.isMeshLambertMaterial||s.isMeshStandardMaterial||s.isMeshPhongMaterial))return s;let t=vd.get(s);return t||(t=Fe({color:s.color,map:s.map||null,vertexColors:s.vertexColors,side:s.side,transparent:s.transparent,opacity:s.opacity,depthWrite:s.depthWrite,emissive:s.emissive||new Nt(0),emissiveIntensity:s.emissiveIntensity??1,polygonOffset:s.polygonOffset,polygonOffsetFactor:s.polygonOffsetFactor,polygonOffsetUnits:s.polygonOffsetUnits}),t.color=s.color,s.emissive&&(t.emissive=s.emissive),vd.set(s,t),t)}function Sd(s){s.traverse(t=>{!t.isMesh||t.userData.outline||(Array.isArray(t.material)?t.material=t.material.map(Ed):t.material=Ed(t.material))})}var wh=new Se({color:"#1d1a2b",side:We});wh.userData.noToon=!0;wh.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.028;")};function Cl(s){if(s.userData.outlined)return;s.userData.outlined=!0;let t=[];s.traverse(e=>{e.isMesh&&!e.userData.outline&&!e.isInstancedMesh&&e.geometry.attributes.normal&&!(e.material&&e.material.transparent)&&t.push(e)});for(let e of t){let n=new F(e.geometry,wh);n.userData.outline=!0,n.castShadow=!1,n.raycast=()=>{},e.add(n)}}function vM(){let s=document.createElement("canvas");s.width=256,s.height=512;let t=s.getContext("2d");t.fillStyle="#e8eef7",t.fillRect(0,0,256,512);for(let n=0;n<900;n++){let i=Math.random()*256,r=Math.random()*512,o=40+Math.random()*300;t.fillStyle=Math.random()<.5?`rgba(255,255,255,${.15+Math.random()*.35})`:`rgba(150,170,200,${.05+Math.random()*.15})`,t.fillRect(i,r-o/2,.6+Math.random()*1.6,o)}for(let n=0;n<60;n++)t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(Math.random()*256,Math.random()*512,2+Math.random()*6,1+Math.random()*3);let e=new xn(s);return e.wrapS=e.wrapT=Ln,e.colorSpace=De,e}function EM(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.fillStyle="#f2efe9",t.fillRect(0,0,128,128);for(let n=0;n<1400;n++){let i=200+Math.random()*55;t.fillStyle=`rgb(${i},${i-4},${i-10})`,t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1+Math.random()*2)}for(let n=0;n<25;n++){t.strokeStyle="rgba(120,110,100,0.35)",t.beginPath();let i=Math.random()*128,r=Math.random()*128;t.moveTo(i,r);for(let o=0;o<4;o++)i+=(Math.random()-.5)*30,r+=(Math.random()-.5)*30,t.lineTo(i,r);t.stroke()}let e=new xn(s);return e.wrapS=e.wrapT=Ln,e.colorSpace=De,e}var bd=(s,t,e,n,i=0)=>{let r=[];for(let o=0;o<n;o++){let a=i+o/n*Math.PI*2;r.push(s+Math.cos(a)*e,t+Math.sin(a)*e)}return r};function wd(s,t){let e=s.scene,n=s.collision,i=t.x,r=t.z,o=t.h,a=vM(),l=EM(),c=new kt({color:"#f4f8ff",map:a,emissive:"#c9dcff",emissiveIntensity:.35,roughness:.35}),f=new kt({color:"#ffffff",map:l,roughness:.95}),d=new ie;e.add(d);let h=q=>(q.castShadow=!0,q.receiveShadow=!0,d.add(q),q),u=[[13,16],[11,14],[9.5,14],[8,12]],p=o;u.forEach(([q,W],nt)=>{let gt=h(new F(new Gt(q*.97,q,W,8,1),c.clone()));gt.material.map=a.clone(),gt.material.map.needsUpdate=!0,gt.material.map.repeat.set(3,W/14),gt.position.set(i,p+W/2,r),gt.rotation.y=nt*.2,n.add(new bn(bd(i,r,q*.93,8,-nt*.2+Math.PI/8),p-1,p+W,{tag:"selenit"})),p+=W;let j=h(new F(new Gt(q*.9,q*1.02,1.1,8,1),f));j.position.set(i,p-.4,r),j.rotation.y=nt*.2+.1,nt<u.length-1&&s.spots.tower.push(new C(i+q*.75,p,r))});let x=p+1.2,m=18;h(new F(new Gt(m,m*.8,2.2,24,1),f)).position.set(i,x-1.1,r),h(new F(new Gt(m-.4,m-.4,.12,24),new kt({color:"#e9e2d6",roughness:.8}))).position.set(i,x+.02,r),n.add(new bn(bd(i,r,m,24),x-2.2,x,{tag:"selenit"}));let _=19.6,v=22.6,E=.4,b=Math.ceil((x-o)/E),M=1.15/((_+v)/2),w=Math.PI/2,D=w-b*M,P=new Jt(v-_,.35,1.25),H=new kt({color:"#f1f5fb",map:a,emissive:"#c9dcff",emissiveIntensity:.25,roughness:.4}),k=new Ge(P,H,b),Y=new Gt(.06,.06,1.1,6),I=new kt({color:"#d4af37",metalness:.7,roughness:.3}),K=new Ge(Y,I,b*2),G=new Gt(.35,.45,1,8),V=[],ct=new oe,J=new He,rt=new C,mt=new C(1,1,1),Ut=new C(0,1,0),Et=(q,W,nt)=>n.add(new ce(q-.18,nt,W-.18,q+.18,nt+1.1,W+.18,{tag:"rail"}));for(let q=0;q<b;q++){let W=D+(q+.5)*M,nt=o+(q+1)*E,gt=(_+v)/2;rt.set(i+Math.cos(W)*gt,nt-.175,r+Math.sin(W)*gt),J.setFromAxisAngle(Ut,-W),ct.compose(rt,J,mt),k.setMatrixAt(q,ct);for(let j of[_+.5,gt,v-.5]){let it=i+Math.cos(W)*j,Mt=r+Math.sin(W)*j;n.add(new ce(it-.62,nt-.5,Mt-.62,it+.62,nt,Mt+.62,{tag:"stair"}))}[_-.05,v+.05].forEach((j,it)=>{let Mt=i+Math.cos(W)*j,N=r+Math.sin(W)*j;rt.set(Mt,nt+.55,N),ct.compose(rt,new He,mt),K.setMatrixAt(q*2+it,ct),q%2===0&&q<b-2&&Et(Mt,N,nt)}),q%12===6&&V.push([i+Math.cos(W)*gt,r+Math.sin(W)*gt,nt-.35])}k.castShadow=k.receiveShadow=!0,K.castShadow=!0,d.add(k,K);for(let[q,W,nt]of V){let gt=h(new F(G,c));gt.scale.y=nt-o,gt.position.set(q,o+(nt-o)/2,W),n.add(new ce(q-.35,o-1,W-.35,q+.35,nt-.5,W+.35))}let O=i+Math.cos(w)*19.5,dt=r+Math.sin(w)*19.5;h(new F(new Jt(4,.4,6.5),H)).position.set(O,x-.2,dt),n.add(new ce(O-2,x-.5,dt-3.25,O+2,x,dt+3.25,{tag:"stair"})),s.spots.street.push(new C(i+Math.cos(D)*26,o,r+Math.sin(D)*26));for(let q=0;q<64;q++){let W=q/64*Math.PI*2,nt=W-w;if(nt=Math.atan2(Math.sin(nt),Math.cos(nt)),Math.abs(nt)<.12)continue;let gt=i+Math.cos(W)*(m-.3),j=r+Math.sin(W)*(m-.3);h(new F(Y,I)).position.set(gt,x+.55,j),q%2===0&&Et(gt,j,x)}let vt=h(new F(new _e(m-.3,.05,6,80,Math.PI*2-.3),I));vt.rotation.x=-Math.PI/2,vt.rotation.z=-(w+.15),vt.position.set(i,x+1.1,r);let pt=i-2,wt=r-3,Yt=15,Ht=10,Ft=4.2,Bt=3.6,lt=new kt({color:"#fbfaf7",roughness:.6}),Tt=new kt({color:"#8a5a36",roughness:.7}),xt=new kt({color:"#8fd0ff",emissive:"#2a6fa8",emissiveIntensity:.25,roughness:.1,metalness:.2,transparent:!0,opacity:.55});xt.userData.noToon=!0;let yt=(q,W,nt,gt,j,it,Mt,N=!0)=>{let ut=h(new F(new Jt(gt-q,j-W,it-nt),Mt));return ut.position.set((q+gt)/2,(W+j)/2,(nt+it)/2),N&&n.add(new ce(q,W,nt,gt,j,it,{tag:"villa"})),ut},_t=pt-Yt/2,L=pt+Yt/2,z=wt-Ht/2,Z=wt+Ht/2,at=.35,U=x;yt(_t,U,z,L,U+Ft,z+at,lt),yt(_t,U,z,_t+at,U+Ft,Z,lt),yt(L-at,U,z,L,U+Ft,Z,lt),yt(_t,U,Z-at,pt-1.4,U+1,Z,lt),yt(pt+1.4,U,Z-at,L,U+1,Z,lt),yt(_t,U+3,Z-at,L,U+Ft,Z,lt),yt(_t,U+1,Z-at*.6,pt-1.4,U+3,Z-at*.4,xt,!0),yt(pt+1.4,U+1,Z-at*.6,L,U+3,Z-at*.4,xt,!0),yt(_t,U+Ft,z,L,U+Ft+.3,Z,lt);let T=_t+1.5,$=L-1.5,et=U+Ft+.3;yt(T,et,z,$,et+Bt,z+at,lt),yt(T,et,z,T+at,et+Bt,Z-1,lt),yt($-at,et,z,$,et+Bt,Z-1,lt),yt(T,et,Z-1-at,pt-1.2,et+Bt,Z-1,lt),yt(pt+1.2,et,Z-1-at,$,et+Bt,Z-1,lt),yt(pt-1.2,et+2.6,Z-1-at,pt+1.2,et+Bt,Z-1,lt),yt(T-.6,et+Bt,z-.6,$+.6,et+Bt+.35,Z-.4,lt),yt(T-.6,et+Bt+.35,Z-.6,$+.6,et+Bt+.55,Z-.4,Tt,!1),s.spots.roof.push(new C(pt,et+Bt+.35,wt-1));let Q=Z+2.4;yt(pt-4,et-.3,Z-1,pt+4,et,Q,Tt),yt(pt-4,et,Q-.1,pt+4,et+1.05,Q,xt),yt(pt-4,et,Z,pt-3.9,et+1.05,Q,xt),yt(pt+3.9,et,Z,pt+4,et+1.05,Q,xt),s.spots.roof.push(new C(pt,et,Z+1)),yt(_t+1,U,z+1,_t+4.5,U+.8,z+2.2,new kt({color:"#5b7bd5"}),!1),yt(pt-1,U,wt-.6,pt+1,U+.75,wt+.6,Tt,!1),yt(L-4.5,U,z+1,L-1,U+.6,z+3.2,new kt({color:"#f2b5c8"}),!1);let tt=h(new F(new he(1.5,18,8,0,Math.PI*2,0,Math.PI/2),Fe({color:"#c04cd8"})));tt.scale.y=.55,tt.position.set(L+2.5,x+.4,Z+1);let Pt=n.add(new ce(L+1,x,Z-.5,L+4,x+.6,Z+2.5,{tag:"trampoline",data:{mesh:tt}}));s.trampolines.push(Pt);let St=i+9,At=r+8;yt(St-3.5,x,At-2.2,St+3.5,x+.35,At+2.2,lt,!0),h(new F(new Jt(6.4,.05,3.8),new kt({color:"#3fc3e8",emissive:"#1a8ab0",emissiveIntensity:.35,roughness:.1}))).position.set(St,x+.37,At);let S=(q,W)=>{let nt=h(new F(new Gt(.18,.28,5,8),Tt));nt.position.set(q,x+2.5,W),nt.rotation.z=.12;for(let j=0;j<7;j++){let it=h(new F(new Ve(.45,3.2,4),new kt({color:"#3f9a3a"}))),Mt=j/7*Math.PI*2;it.position.set(q+.3+Math.cos(Mt)*1.2,x+5,W+Math.sin(Mt)*1.2),it.rotation.set(Math.sin(Mt)*1.2,0,-Math.cos(Mt)*1.2)}h(new F(new Gt(.7,.5,.9,10),new kt({color:"#c76b3c"}))).position.set(q,x+.45,W),n.add(new ce(q-.6,x,W-.6,q+.6,x+4.5,W+.6))};S(i+14,r+1),S(i+3,r+14),S(i-13,r+6);for(let q of[-1.5,1.5])yt(St+q-.5,x,At+3,St+q+.5,x+.45,At+5,new kt({color:"#ffd166"}),!1);s.spots.square.push(new C(i+6,x,r+12));for(let q=0;q<18;q++){let W=q/18*Math.PI*2+.3,nt=28+q%3*5,gt=2.5+q*7%5,j=h(new F(new Gt(.5,.9,gt,6),c)),it=i+Math.cos(W)*nt,Mt=r+Math.sin(W)*nt;j.position.set(it,o+gt/2-.3,Mt),j.rotation.set(Math.sin(q)*.25,q,Math.cos(q)*.25),n.add(new ce(it-.7,o-1,Mt-.7,it+.7,o+gt-.4,Mt+.7))}let B=new Or("#dce8ff",2.5,90,1.5);return B.position.set(i,o+30,r),d.add(B),{top:x,stairStart:[i+Math.cos(D)*21,r+Math.sin(D)*21]}}var Pl=["#c8553d","#3f72b5","#5d8a3a","#8b5a3c","#b8433a","#d08a2e","#6b4f9e"];function Rd(s,t,e){let n=s.scene,i=s.collision,r=Rl(t.seed^1540483477),o=(U,T)=>e.height(U,T),a=new Nt,l={timber:ud(),stone:fd(),shingle:dd(),dirt:pd(),grass:s.tex.grass,cobble:s.tex.cobble};{let U=e.nx*Te+900,T=e.nz*Te+900,$=e.x0+e.nx*Te/2,et=e.z0+e.nz*Te/2,Q=new Ke(U,T,Math.round(U/4),Math.round(T/4));Q.rotateX(-Math.PI/2),Q.translate($,0,et);let tt=Q.attributes.position,Pt=Q.attributes.uv,St=[],At=new Nt("#7fc24f"),R=new Nt("#a9d45a"),S=new Nt("#4f9a3e"),B=new Nt("#c9b98c"),q=new Nt("#a49c8c"),W=new Nt("#e0d19a"),nt=new Nt("#6d8f86"),gt=new Nt("#c6d66a");for(let it=0;it<tt.count;it++){let Mt=tt.getX(it),N=tt.getZ(it),ut=o(Mt,N);tt.setY(it,ut),Pt.setXY(it,Mt/7,N/7);let ht=Math.hypot(o(Mt+2,N)-o(Mt-2,N),o(Mt,N+2)-o(Mt,N-2))/4,Rt=.5+.5*Math.sin(Mt*.045+Math.sin(N*.03)*2)*Math.cos(N*.05);ut<-.4?a.copy(W).lerp(nt,Math.min(1,-ut/7)):e.isVillage(Mt,N)?a.copy(B).lerp(At,.25):e.isGreen(Mt,N)?a.copy(S):a.copy(At).lerp(R,Rt*.7),ut>14&&a.lerp(gt,Math.min(1,(ut-14)/20)*.5),ht>.55&&a.lerp(q,Math.min(1,(ht-.55)*2.5)),St.push(a.r,a.g,a.b)}Q.setAttribute("color",new te(St,3)),Q.computeVertexNormals();let j=new F(Q,Fe({vertexColors:!0,map:l.grass}));j.receiveShadow=!0,n.add(j),s.groundSize=[U,T,$,et]}let c=(U,T,$,et,Q)=>{for(let tt=0;tt+3<U.length;tt+=2){let Pt=U[tt],St=U[tt+1],At=U[tt+2],R=U[tt+3],S=At-Pt,B=R-St,q=Math.hypot(S,B)||1,W=-B/q*T/2,nt=S/q*T/2,gt=S/q*T*.25,j=B/q*T*.25,it=Math.max(1,Math.ceil(q/3));for(let Mt=0;Mt<it;Mt++){let N=Mt/it,ut=(Mt+1)/it,ht=Pt+S*N-(Mt===0?gt:0),Rt=St+B*N-(Mt===0?j:0),Ct=Pt+S*ut+(Mt===it-1?gt:0),Lt=St+B*ut+(Mt===it-1?j:0),qt=[[ht+W,Rt+nt],[ht-W,Rt-nt],[Ct-W,Lt-nt],[Ct+W,Lt+nt]],ee=Q.P.length/3;for(let[Dt,jt]of qt)Q.P.push(Dt,o(Dt,jt)+$,jt),Q.U.push(Dt/et,jt/et);Q.I.push(ee,ee+2,ee+1,ee,ee+3,ee+2)}}},f=(U,T)=>{if(!U.P.length)return;let $=new xe;$.setAttribute("position",new te(U.P,3)),$.setAttribute("uv",new te(U.U,2)),$.setIndex(U.I),$.computeVertexNormals();let et=new F($,T);et.receiveShadow=!0,n.add(et)},d={P:[],U:[],I:[]},h={P:[],U:[],I:[]},u=[];for(let U of t.roads){let[T,$,,et,Q]=U;if($){u.push(U);continue}/platz|hof/i.test(Q||"")?c(et,T,.08,5,h):c(et,T,.07,6,d)}let p={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};f(d,Fe({map:l.dirt,color:"#c9a46e",...p})),f(h,Fe({map:l.cobble,color:"#e4dccb",...p}));let x={timber:new Sn,stone:new Sn,roof:new Sn,wood:new Sn},m={timber:Fe({map:l.timber,vertexColors:!0}),stone:Fe({map:l.stone,vertexColors:!0}),roof:Fe({map:l.shingle,vertexColors:!0,side:we}),wood:Fe({map:s.tex.wood,vertexColors:!0})},g=(U,T,$,et,Q,tt)=>{let Pt=0;for(let St=0,At=T.length-2;St<T.length;At=St,St+=2){let R=T[At],S=T[At+1],B=T[St],q=T[St+1],W=Math.hypot(B-R,q-S);U.quad([B,$,q],[R,$,S],[R,et,S],[B,et,q],[(Pt+W)/Q,$/tt],[Pt/Q,$/tt],[Pt/Q,et/tt],[(Pt+W)/Q,et/tt]),Pt+=W}},y=(U,T,$,et=4)=>{let Q=[];for(let Pt=0;Pt<T.length;Pt+=2)Q.push(new It(T[Pt],T[Pt+1]));let tt;try{tt=Gn.triangulateShape(Q,[])}catch{tt=[]}for(let[Pt,St,At]of tt){let R=[T[Pt*2],$,T[Pt*2+1]],S=[T[St*2],$,T[St*2+1]],B=[T[At*2],$,T[At*2+1]],q=(S[2]-R[2])*(B[0]-R[0])-(S[0]-R[0])*(B[2]-R[2]);U.tri(R,S,B,[R[0]/et,R[2]/et],[S[0]/et,S[2]/et],[B[0]/et,B[2]/et],q<0)}},_=(U,T)=>{for(let $=0,et=U.length-2;$<U.length;et=$,$+=2){let Q=U[et],tt=U[et+1],Pt=U[$],St=U[$+1],At=Math.hypot(Pt-Q,St-tt),R=Math.max(1,Math.floor(At/2.2));for(let S=0;S<R;S+=2){let B=S/R,q=Math.min(1,(S+1)/R),W=Q+(Pt-Q)*B,nt=tt+(St-tt)*B,gt=Q+(Pt-Q)*q,j=tt+(St-tt)*q;x.stone.box(Math.min(W,gt)-.35,T,Math.min(nt,j)-.35,Math.max(W,gt)+.35,T+1.1,Math.max(nt,j)+.35,{su:3,faces:"nsewt"})}}},v=U=>{let T=1/0,$=-1/0;for(let et=0;et<U.length;et+=2){let Q=o(U[et],U[et+1]);T=Math.min(T,Q),$=Math.max($,Q)}return[T,$]},E=[];for(let U of t.buildings){let[T,$,et,Q]=U;if(et===5){let[tt,Pt]=v(Q),St=tt-.6,At=Pt+T;x.timber.setColor(["#ffffff","#fff6e8","#f3f7ff","#fff0f0"][Math.floor(r()*4)]),g(x.timber,Q,St,At,3,3),x.stone.setColor("#cfc8b8"),g(x.stone,Q,St,Pt+.7,3,3);let R=[[Q[0],Q[1]],[Q[2],Q[3]],[Q[4],Q[5]],[Q[6],Q[7]]],S=Math.hypot(R[1][0]-R[0][0],R[1][1]-R[0][1]),B=Math.hypot(R[2][0]-R[1][0],R[2][1]-R[1][1]),[q,W,nt,gt]=S>=B?[0,1,2,3]:[1,2,3,0],j=Math.min(S,B),it=j*.6,Mt=.6,N=(ve,fn,Ni)=>{let es=ve[0]-fn,co=ve[1]-Ni,Xs=Math.hypot(es,co)||1;return[ve[0]+es/Xs*Mt,ve[1]+co/Xs*Mt]},ut=(R[0][0]+R[2][0])/2,ht=(R[0][1]+R[2][1])/2,Rt=R.map(ve=>N(ve,ut,ht)),Ct=[(Rt[q][0]+Rt[gt][0])/2,(Rt[q][1]+Rt[gt][1])/2],Lt=[(Rt[W][0]+Rt[nt][0])/2,(Rt[W][1]+Rt[nt][1])/2],qt=At+it;x.roof.setColor(Pl[Math.floor(r()*Pl.length)]);let ee=Math.max(S,B);x.roof.quad([Rt[q][0],At,Rt[q][1]],[Rt[W][0],At,Rt[W][1]],[Lt[0],qt,Lt[1]],[Ct[0],qt,Ct[1]],[0,0],[ee/3,0],[ee/3,j/3],[0,j/3]),x.roof.quad([Rt[nt][0],At,Rt[nt][1]],[Rt[gt][0],At,Rt[gt][1]],[Ct[0],qt,Ct[1]],[Lt[0],qt,Lt[1]],[0,0],[ee/3,0],[ee/3,j/3],[0,j/3]),x.timber.setColor("#fff6e8");let Dt=[(R[q][0]+R[gt][0])/2,(R[q][1]+R[gt][1])/2],jt=[(R[W][0]+R[nt][0])/2,(R[W][1]+R[nt][1])/2];if(x.timber.tri([R[gt][0],At,R[gt][1]],[R[q][0],At,R[q][1]],[Dt[0],qt-.3,Dt[1]],[0,0],[j/3,0],[j/6,it/3]),x.timber.tri([R[W][0],At,R[W][1]],[R[nt][0],At,R[nt][1]],[jt[0],qt-.3,jt[1]],[0,0],[j/3,0],[j/6,it/3]),r()<.5){let ve=.3+r()*.4,fn=Ct[0]+(Lt[0]-Ct[0])*ve,Ni=Ct[1]+(Lt[1]-Ct[1])*ve;x.stone.setColor("#b9b1a2"),x.stone.box(fn-.45,At+it*.4,Ni-.45,fn+.45,qt+1.2,Ni+.45,{su:3,faces:"nsewt"})}let ae=At+it*.5,Vt=i.add(new bn(Q,St,ae,{tag:"house"})),ye=Al(Q,Vt);if(ye){let ve=new C(ye[0],ae,ye[1]);s.spots.roof.push(ve),E.push(ve)}}else{let tt=$,Pt=T;if(et===1){let[B,q]=v(Q);tt=B-.6,Pt=q+T}let St=et===1||et===7;x.stone.setColor(St?"#e8e2d4":["#d9d3c4","#cfd6c0","#e0d8c8"][Math.floor(r()*3)]),g(x.stone,Q,tt,Pt,3,3),x.stone.setColor("#c9c2b2"),y(x.stone,Q,Pt,3);let At=Math.max(Math.hypot(Q[2]-Q[0],Q[3]-Q[1]),Math.hypot(Q[4]-Q[2],Q[5]-Q[3])),R=et===6&&Pt-tt>9;(St||R)&&(x.stone.setColor("#ddd6c6"),_(Q,Pt));let S=i.add(new bn(Q,tt,Pt,{tag:"house"}));if(St){s.spots.tower.push(new C((Q[0]+Q[4])/2,Pt,(Q[1]+Q[5])/2));let B=(Q[0]+Q[4])/2,q=(Q[1]+Q[5])/2;x.wood.setColor("#5a4030"),x.wood.box(B-.08,Pt,q-.08,B+.08,Pt+5,q+.08,{faces:"nsew"}),x.roof.setColor(Pl[Math.floor(r()*Pl.length)]),x.roof.tri([B,Pt+5,q],[B,Pt+3.8,q],[B+2.4,Pt+4.4,q],[0,0],[0,1],[1,.5])}else if(R&&At>8){let B=Al(Q,S);B&&s.spots.roof.push(new C(B[0],Pt,B[1]))}}}for(let[U,,,T]of u){let $=Math.max(U,6),et=T[0],Q=T[1],tt=T[2],Pt=T[3],St=tt-et,At=Pt-Q,R=Math.hypot(St,At)||1,S=-At/R*$/2,B=St/R*$/2,q=St/R*3,W=At/R*3,nt=Math.max(o(et,Q),o(tt,Pt),0)+.15,gt=nt-1.4,j=[et-q+S,Q-W+B,et-q-S,Q-W-B,tt+q-S,Pt+W-B,tt+q+S,Pt+W+B],it=no(j)<0?[j[6],j[7],j[4],j[5],j[2],j[3],j[0],j[1]]:j;x.stone.setColor("#d8d0bf"),y(x.stone,it,nt,3),g(x.stone,it,gt,nt,3,3),i.add(new bn(it,gt,nt,{tag:"bridge"}));for(let Mt of[1,-1]){let N=et-q+S*Mt,ut=Q-W+B*Mt,ht=tt+q+S*Mt,Rt=Pt+W+B*Mt,Ct=-S*Mt/($/2)*.5,Lt=-B*Mt/($/2)*.5,qt=no([N,ut,ht,Rt,ht+Ct,Rt+Lt,N+Ct,ut+Lt])<0?[N+Ct,ut+Lt,ht+Ct,Rt+Lt,ht,Rt,N,ut]:[N,ut,ht,Rt,ht+Ct,Rt+Lt,N+Ct,ut+Lt];x.stone.setColor("#cbc3b2"),g(x.stone,qt,nt,nt+1.1,3,3),y(x.stone,qt,nt+1.1,3),i.add(new bn(qt,nt,nt+1.1,{tag:"house"}))}for(let Mt of[.33,.66]){let N=et+St*Mt,ut=Q+At*Mt;x.stone.setColor("#bdb5a4"),x.stone.box(N-2,-10,ut-2,N+2,gt,ut+2,{su:3,faces:"nsew"})}for(let Mt=.2;Mt<1;Mt+=.3)s.spots.bridge.push(new C(et+St*Mt,nt,Q+At*Mt))}t.selenit&&(s.selenit=wd(s,t.selenit));let b=(U,T)=>t.selenit&&Math.hypot(U-t.selenit.x,T-t.selenit.z)<40,M=(U,T)=>{if(e.isWater(U,T))return!1;let $=i.query(U,T,1.5,[]);for(let et of $)if(et.tag!=="bridge"&&et.containsXZ(U,T,1.2))return!1;return!0};for(let[U,T,,$,et]of t.roads)if(!(T||U<3))for(let Q=0;Q+3<$.length;Q+=2){let tt=$[Q],Pt=$[Q+1],St=$[Q+2],At=$[Q+3],R=Math.hypot(St-tt,At-Pt);for(let S=2;S<R;S+=11){let B=tt+(St-tt)*S/R,q=Pt+(At-Pt)*S/R;if(!M(B,q))continue;let W=new C(B,o(B,q),q);/platz|hof/i.test(et||"")&&s.spots.square.push(W),s.spots.street.push(W)}}for(let U of s.spots.street)for(let[T,$]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(U.x+T,U.z+$)){s.spots.bank.push(U);break}s.spots.arcade=s.spots.street.filter((U,T)=>T%3===0);for(let[U,T]of t.fountains){let $=o(U,T);x.stone.setColor("#d6cfbf"),x.stone.box(U-1.8,$-.3,T-1.8,U+1.8,$+.8,T+1.8,{su:3,faces:"nsewt"}),x.stone.box(U-.3,$+.8,T-.3,U+.3,$+2.6,T+.3,{su:3,faces:"nsewt"}),i.add(new ce(U-1.8,$-.3,T-1.8,U+1.8,$+.8,T+1.8,{tag:"fountain"}));let et=new F(new Dn(1.5,20),Fe({color:"#6fd3ea"}));et.rotation.x=-Math.PI/2,et.position.set(U,$+.82,T),n.add(et)}for(let U of Object.keys(x)){let T=new F(x[U].build(),m[U]);T.castShadow=T.receiveShadow=!0,n.add(T)}let w=new he(1.7,20,10,0,Math.PI*2,0,Math.PI/2);w.scale(1,.55,1);let D=new Gt(.55,.75,.9,12);D.translate(0,-.1,0);let P=new he(.22,8,6),H=Fe({color:"#f4ecd8"}),k=Fe({color:"#ffffff"}),Y=["#e8443a","#ff8a3d","#c04cd8","#3f8fe8","#ffcf3a"],I=(U,T)=>{let $=o(U,T),et=new ie,Q=new F(w,Fe({color:Y[s.trampolines.length%Y.length]}));Q.position.y=.55;for(let St=0;St<6;St++){let At=St*1.05+r(),R=.6+r()*.7,S=new F(P,k);S.position.set(Math.cos(At)*R,.9*Math.sqrt(Math.max(0,1-(R/1.7)**2))-.1,Math.sin(At)*R),S.scale.y=.4,Q.add(S)}let tt=new F(D,H);et.add(tt,Q),et.position.set(U,$,T),et.traverse(St=>{St.castShadow=!0}),n.add(et);let Pt=i.add(new ce(U-1.5,$,T-1.5,U+1.5,$+.6,T+1.5,{tag:"trampoline",data:{mesh:Q}}));s.trampolines.push(Pt)},K=[],G=U=>K.every(T=>T.distanceTo(U)>35);for(let U of s.spots.street){if(s.trampolines.length>=70)break;if(!G(U)||!(E.some(tt=>Math.hypot(tt.x-U.x,tt.z-U.z)<18)||s.spots.tower.some(tt=>Math.hypot(tt.x-U.x,tt.z-U.z)<16)))continue;let $=r()*6.28,et=U.x+Math.cos($)*3.5,Q=U.z+Math.sin($)*3.5;M(et,Q)&&(I(et,Q),K.push(U))}for(let U=0;U<400&&s.trampolines.length<110;U++){let T=(r()-.5)*760,$=(r()-.5)*520,et=new C(T,o(T,$),$);!G(et)||!M(T,$)||e.isVillage(T,$)||(I(T,$),K.push(et))}let V=[],ct=[],J=[],rt=new Uint8Array(e.nx*e.nz);for(let[U,,,T]of t.roads){let $=U/2+1.5;for(let et=0;et+3<T.length;et+=2){let Q=T[et],tt=T[et+1],Pt=T[et+2],St=T[et+3],At=Math.hypot(Pt-Q,St-tt),R=Math.ceil(At/1.5);for(let S=0;S<=R;S++){let B=Q+(Pt-Q)*S/R,q=tt+(St-tt)*S/R;for(let W=-$;W<=$;W+=Te)for(let nt=-$;nt<=$;nt+=Te){let gt=e.cell(B+nt,q+W);gt>=0&&(rt[gt]=1)}}}}let mt=(U,T)=>{let $=e.cell(U,T);return $>=0&&rt[$]===1};for(let U=0;U<3e4&&V.length+ct.length<2600;U++){let T=e.x0+r()*e.nx*Te,$=e.z0+r()*e.nz*Te;if(!e.isGreen(T,$)&&r()>.05||e.isVillage(T,$)||o(T,$)<-.3||!M(T,$)||mt(T,$)||b(T,$))continue;let Q=.8+r()*.8;(o(T,$)>10||r()<.35?ct:V).push([T,$,Q])}for(let U=0;U<4e3&&J.length<260;U++){let T=(r()-.5)*800,$=(r()-.5)*560;e.isVillage(T,$)||o(T,$)<-.3||!M(T,$)||mt(T,$)||b(T,$)||J.push([T,$,.6+r()*2.2])}let Ut=new oe,Et=new He,O=new C,dt=new C,bt=new C(0,1,0),vt=(U,T,$,et,Q)=>{let tt=new Ge(U,T,$.length);$.forEach((Pt,St)=>{et(Pt),Ut.compose(dt,Et,O),tt.setMatrixAt(St,Ut),Q&&tt.setColorAt(St,a.set(Q(St)))}),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt)},pt=new Gt(.28,.45,3.4,7);pt.translate(0,1.7,0);let wt=new _n(2.4,1),Yt=wt.clone();Yt.translate(0,4.6,0);let Ht=wt.clone();Ht.scale(.75,.75,.75),Ht.translate(1.5,3.9,.6);let Ft=wt.clone();Ft.scale(.7,.7,.7),Ft.translate(-1.3,4.1,-.8);let Bt=Td([Yt,Ht,Ft]),lt=["#5fb444","#73c74b","#4ea83c","#8ccf4f","#69b84a"],Tt=([U,T,$])=>{dt.set(U,o(U,T)-.2,T),O.set($,$,$),Et.setFromAxisAngle(bt,r()*6.28)};vt(pt,Fe({color:"#7a5434"}),V,Tt),vt(Bt,Fe({color:"#ffffff"}),V,Tt,U=>lt[U%lt.length]);let xt=new Gt(.22,.35,2,6);xt.translate(0,1,0);let yt=new Ve(2.4,3.6,8);yt.translate(0,3.2,0);let _t=new Ve(1.9,3,8);_t.translate(0,5,0);let L=new Ve(1.3,2.6,8);L.translate(0,6.6,0);let z=Td([yt,_t,L]),Z=([U,T,$])=>{dt.set(U,o(U,T)-.2,T),O.set($,$*(1+r()*.3),$),Et.setFromAxisAngle(bt,r()*6.28)};vt(xt,Fe({color:"#6a4a30"}),ct,Z),vt(z,Fe({color:"#ffffff"}),ct,Z,U=>["#2f7d4a","#3a8a50","#2a6f45"][U%3]);for(let[U,T,$]of[...V,...ct])i.add(new ce(U-.4*$,o(U,T)-1,T-.4*$,U+.4*$,o(U,T)+3*$,T+.4*$));let at=new Sr(1,0);vt(at,Fe({color:"#ffffff"}),J,([U,T,$])=>{dt.set(U,o(U,T)-$*.25,T),O.set($*(1+r()*.5),$*(.6+r()*.4),$),Et.setFromEuler(new sn(r(),r()*6,r()))},U=>["#b9b4a8","#a8a397","#c4c0b4"][U%3]);for(let[U,T,$]of J)$>1.2&&i.add(new ce(U-$*.8,o(U,T)-1,T-$*.8,U+$*.8,o(U,T)+$*.55,T+$*.8,{tag:"rock"}));s.grassField=SM(n,e,(U,T)=>!mt(U,T))}function Td(s){let t=[],e=[],n=[];for(let r of s){let o=r.index?r.toNonIndexed():r,a=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let l=0;l<o.attributes.position.count;l++)n.push(a+l)}let i=new xe;return i.setAttribute("position",new te(t,3)),i.setAttribute("normal",new te(e,3)),i.setIndex(n),i}function SM(s,t,e){let o=new Ve(.09,.75,3);o.translate(0,.37,0);let a=Fe({color:"#ffffff"}),l=new Ge(o,a,7e3);l.frustumCulled=!1;let c=Rl(99),f=[],d=new Nt;for(let _=0;_<7e3;_++)f.push([c()*68,c()*68,.35+c()*.5,c()*6.28,(c()-.5)*.5]),l.setColorAt(_,d.set(["#8fd45a","#a6dc62","#76c24c","#b9e070"][_%4]));s.add(l);let h=new oe,u=new He,p=new C,x=new C,m=new sn,g=1/0,y=1/0;return{update(_,v){if(!(Math.hypot(_.x-g,_.z-y)<1.5&&Math.floor(v*4)===this._t)){this._t=Math.floor(v*4),g=_.x,y=_.z;for(let E=0;E<7e3;E++){let[b,M,w,D,P]=f[E],H=_.x+((b-_.x)%68+68*1.5)%68-68/2,k=_.z+((M-_.z)%68+68*1.5)%68-68/2,Y=t.height(H,k),I=w;(Y<-.3||t.isVillage(H,k)||!e(H,k))&&(I=.001);let K=Math.sin(v*1.8+H*.3+k*.2)*.12;m.set(P+K,D,K*.6),u.setFromEuler(m),x.set(H,Y-.05,k),p.set(I,I,I),h.compose(x,u,p),l.setMatrixAt(E,h)}l.instanceMatrix.needsUpdate=!0}}}}var Un=null,Ie=-6.5,pi=245,ro=95,Ad=420,bM=300;function so(s,t){return s<=pi?Math.min(Math.abs(t+ro),Math.abs(t-ro)):Math.abs(Math.hypot(s-pi,t)-ro)}function io(s,t){return s<=pi?Math.abs(t)<ro:Math.hypot(s-pi,t)<ro}function wM(s){return s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)}function jn(s,t){if(Un)return Un.height(s,t);let e=so(s,t),n;e<12?n=-9:e<17?n=-9+(e-12)/5*3:e<26?n=-6+wM((e-17)/9)*6:n=0;let i=Math.max(Math.abs(s)-385,Math.abs(t)-255,0);return i>0&&(n=Math.max(n,0)+i*.7+Math.sin(s*.05)*Math.min(i,4)),n}function Nl(s,t){if(Un&&Un.terrain)return[2,0];if(Un)return Md(s,t);if(s<=pi)return t>0?[2,0]:[-2,0];let e=s-pi,n=t,i=Math.hypot(e,n)||1;return[-n/i*2*-1,e/i*2*-1]}function Th(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Il=["#ffffff","#f3ead2","#efe0c0","#e8eed8","#f6e3d3","#e9dcc6","#f2f0e2","#eadfb8"],Ll=["#ffffff","#f0d8d0","#e6c4b4","#ffe8de","#d8b8a8"],Ii=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],Dl=class{constructor(t,e=null){this.scene=t,Un=e?new Tl(e):null,this.map=Un,this.collision=new bl(jn),this.spots={street:[],arcade:[],roof:[],bridge:[],bank:[],square:[],tower:[]},this.trampolines=[],this.animated=[],this.r=Th(1291),this.tex={facade:id(),shop:sd(),roof:rd(),cobble:od(),grass:ad(),wood:wl()},this.mat={facade:new de({map:this.tex.facade,vertexColors:!0}),shop:new de({map:this.tex.shop,vertexColors:!0}),roof:new de({map:this.tex.roof,vertexColors:!0}),stone:new de({vertexColors:!0,side:we})},this.b={facade:new Sn,shop:new Sn,roof:new Sn,stone:new Sn},this.fantasy=!!(e&&e.style==="fantasy"),this.buildSky(),Un?(this.buildWater(),this.fantasy?Rd(this,e,Un):_d(this,e,Un)):(this.buildTerrain(),this.buildTown(),this.buildTowers(),this.buildMuenster(),this.buildBridges(),this.buildFountainsAndProps(),this.buildOuterHouses(),this.buildTrees()),this.finishMeshes()}buildSky(){let t=this.scene,e=this.fantasy;t.background=new Nt(e?"#9fd4fa":"#8fd0ff"),t.fog=e?new Ts("#d3ecf8",170,950):new Ts("#bfe3ff",260,1100);let n=new he(2e3,32,16),i=new Nn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new Nt(e?"#3d8ee8":"#2f8cff")},bottom:{value:new Nt(e?"#eef8ff":"#d9f0ff")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0); }"});this.sky=new F(n,i),this.sky.renderOrder=-10,t.add(this.sky);let r=e?new Ls("#eef7ff","#8fb06a",1.5):new Ls("#dff1ff","#9a8f6a",1.25);t.add(r);let o=new kr(e?"#fff0d4":"#fff4dc",e?2.2:2.4);o.position.set(-120,220,140),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let a=o.shadow.camera;a.left=-90,a.right=90,a.top=90,a.bottom=-90,a.near=10,a.far=600,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,t.add(o),t.add(o.target),this.sun=o,this.sunOffset=o.position.clone();let l=new F(new Dn(60,32),new Se({color:"#fff7c2",fog:!1}));l.position.copy(this.sunOffset).normalize().multiplyScalar(1800),l.lookAt(0,0,0),t.add(l);let c=new Sn,f=Th(77),d=90,h=0;for(let m=0;m<d;m++){let g=-.25*Math.PI+m/d*1.5*Math.PI,y=-.25*Math.PI+(m+1)/d*1.5*Math.PI,_=m===0?80+f()*120:h,v=70+f()*170+(Math.sin(m*.4)+1)*60;h=v;let E=1500,b=[Math.sin(g)*E,-20,Math.cos(g)*E],M=[Math.sin(y)*E,-20,Math.cos(y)*E],w=[b[0],_,b[2]],D=[M[0],v,M[2]];c.setColor(e?"#8d9cd0":"#7c93b8"),c.quad(b,M,[M[0],Math.min(_,v)*.55,M[2]],[b[0],Math.min(_,v)*.55,b[2]]),c.setColor("#f4f8ff"),c.quad([b[0],Math.min(_,v)*.55,b[2]],[M[0],Math.min(_,v)*.55,M[2]],D,w)}let u=new F(c.build(),new Se({vertexColors:!0,fog:!1,side:we}));t.add(u);let p=[[-.75,1350,300,380,"peak",3],[-.5,1300,280,420,"peak",4],[-.24,1150,300,600,"eiger",5],[.02,1200,330,620,"moench",6],[.3,1220,380,680,"jungfrau",7],[.58,1320,300,450,"peak",8],[.82,1380,280,400,"peak",9]];for(let[m,g,y,_,v,E]of p)t.add(TM(-Math.sin(m)*g,Math.cos(m)*g,y,_,v,E));let x=cd();this.clouds=[];for(let m=0;m<28;m++){let g=new Gi(new Ei({map:x,transparent:!0,depthWrite:!1,fog:!1,opacity:.95})),y=120+this.r()*160;g.scale.set(y,y*.5,1),g.position.set((this.r()-.5)*2400,220+this.r()*160,(this.r()-.5)*2400),t.add(g),this.clouds.push(g)}}buildTerrain(){let t=Ad*2+200,e=bM*2+200,n=new Ke(t,e,260,190);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=[],o=new Nt("#7cc456"),a=new Nt("#a4d65e"),l=new Nt("#c9b98a"),c=new Nt("#bdb49c"),f=new Nt("#7b8f6a"),d=new Nt;for(let D=0;D<i.count;D++){let P=i.getX(D),H=i.getZ(D),k=jn(P,H);i.setY(D,k);let Y=so(P,H);Y<17?d.copy(f).lerp(l,Math.max(0,(Y-12)/5)):Y<26?d.copy(l).lerp(o,(Y-17)/9):io(P,H)?d.copy(c):d.copy(o).lerp(a,.5+.5*Math.sin(P*.03)*Math.cos(H*.04)),r.push(d.r,d.g,d.b)}n.setAttribute("color",new te(r,3)),n.computeVertexNormals();let h=n.attributes.uv;for(let D=0;D<h.count;D++)h.setXY(D,i.getX(D)/12,i.getZ(D)/12);let u=new F(n,new de({vertexColors:!0,map:this.tex.grass}));u.receiveShadow=!0,this.scene.add(u);let p=this.tex.cobble,x=new de({map:p,color:"#e8e2d2",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=pi+Ad+100,g=new Ke(m,138,1,1);g.rotateX(-Math.PI/2),g.translate(pi-m/2,.02,0);let y=new Dn(69,48,-Math.PI/2,Math.PI);y.rotateX(-Math.PI/2),y.translate(pi,.02,0);for(let D of[g,y]){let P=D.attributes.position,H=D.attributes.uv;for(let Y=0;Y<P.count;Y++)H.setXY(Y,P.getX(Y)/6,P.getZ(Y)/6);let k=new F(D,x);k.receiveShadow=!0,this.scene.add(k)}let _=document.createElement("canvas");_.width=_.height=128;let v=_.getContext("2d");v.fillStyle="#ffffff",v.fillRect(0,0,128,128);for(let D=0;D<60;D++){v.strokeStyle=`rgba(160,230,240,${.3+Math.random()*.4})`,v.lineWidth=1+Math.random()*2;let P=Math.random()*128,H=Math.random()*128;v.beginPath(),v.moveTo(H,P),v.quadraticCurveTo(H+10,P-3,H+22,P),v.stroke()}let E=new xn(_);E.wrapS=E.wrapT=Ln,E.colorSpace=De,this.waterTex=E;let b=new Ke(t,e);b.rotateX(-Math.PI/2);let M=b.attributes.uv;for(let D=0;D<M.count;D++)M.setXY(D,M.getX(D)*t/14,M.getY(D)*e/14);let w=new F(b,new qi({color:"#3cc3c9",map:E,transparent:!0,opacity:.88,shininess:90,specular:"#ffffff"}));w.material.userData.noToon=!0,this.fantasy&&(w.material.color.set("#4cc6dc"),w.material.opacity=.82),w.position.y=Ie,this.scene.add(w)}buildWater(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);for(let l=0;l<60;l++){e.strokeStyle=`rgba(160,220,230,${.3+Math.random()*.4})`,e.lineWidth=1+Math.random()*2;let c=Math.random()*128,f=Math.random()*128;e.beginPath(),e.moveTo(f,c),e.quadraticCurveTo(f+10,c-3,f+22,c),e.stroke()}let n=new xn(t);n.wrapS=n.wrapT=Ln,n.colorSpace=De,this.waterTex=n;let i=6e3,r=new Ke(i,i);r.rotateX(-Math.PI/2);let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*i/14,o.getY(l)*i/14);let a=new F(r,new qi({color:"#3fa7b5",map:n,transparent:!0,opacity:.9,shininess:90,specular:"#ffffff"}));a.material.userData.noToon=!0,this.fantasy&&(a.material.color.set("#4cc6dc"),a.material.opacity=.82),a.position.y=Ie,this.scene.add(a)}buildTown(){let t=[{front:9,dir:1,depth:11.5},{front:-9,dir:-1,depth:11.5},{front:32,dir:-1,depth:11.5},{front:-32,dir:1,depth:11.5},{front:44,dir:1,depth:16},{front:-44,dir:-1,depth:16}];this.alleys=[-200,-110,-30,40,110,175,235];let e=-255,n=300,i=this.r;for(let r of t){let o=e;for(;o<n;){let a=7+Math.floor(i()*7),l=this.alleys.find(f=>f+3>o&&f-3<o+a);if(l!==void 0)if(o<l-3-2.5)a=l-3-o;else{o=l+3;continue}if(r.front===44&&o+a>40&&o<142){o=142;continue}let c=Math.min(o+a,n);this.townHouse(o,c,r),o=c}}for(let r=-240;r<290;r+=9)if(this.onPlateau(r,0)){this.spots.street.push(new C(r,0,(i()-.5)*10));for(let o of[38,-38])this.onPlateau(r,o)&&this.spots.street.push(new C(r,0,o+(i()-.5)*6))}for(let r of this.alleys)for(let o=-60;o<=60;o+=10)this.onPlateau(r,o)&&this.spots.street.push(new C(r,0,o))}onPlateau(t,e,n=0){for(let[i,r]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]])if(jn(t+i,e+r)<-.01||!io(t+i,e+r))return!1;return!0}townHouse(t,e,n){let i=this.r,{front:r,dir:o,depth:a}=n,l=r+o*a,c=Math.min(r,l),f=Math.max(r,l);if(!this.onPlateau(t,c)||!this.onPlateau(e,c)||!this.onPlateau(t,f)||!this.onPlateau(e,f))return;let d=3.6,h=3.5,u=i()<.15?2:i()<.6?3:4,p=3.1,x=d+u*p,m=.85+i()*.2,g=new Nt(Il[Math.floor(i()*Il.length)]),y=e-t,_=y/Math.max(1,Math.round(y/3.4)),v=a/Math.max(1,Math.round(a/3.4)),E=this.b;E.facade.setColor(g),E.facade.box(t,d,c,e,x,f,{su:_,suz:v,sv:p,vOff:d,ux0:t,uz0:c,faces:"nsew"});let b=o>0?r:r-h,M=o>0?r+h:r;E.stone.setColor(g.clone().multiplyScalar(.92)),E.stone.box(t,d-.05,b,e,d,M,{faces:"b"});let w=o>0?r+h:c,D=o>0?f:r-h;E.shop.setColor(g),E.shop.box(t,0,w,e,d,D,{su:y,sv:d,ux0:t,uz0:w,suz:D-w,faces:o>0?"n":"s"}),E.facade.setColor(g),E.facade.box(t,0,w,e,d,D,{su:_,suz:v,sv:p,vOff:0,ux0:t,uz0:c,faces:(o>0?"s":"n")+"ew"}),E.stone.setColor(g.clone().multiplyScalar(.95)),E.stone.box(t,0,b,t+.01,d,M,{faces:"e"}),E.stone.box(e-.01,0,b,e,d,M,{faces:"w"});let P=Math.max(1,Math.round(y/5.5)),H=.9,k=g.clone().multiplyScalar(.88),Y=o>0?r:r-H,I=o>0?r+H:r;for(let V=0;V<=P;V++){let ct=t+y*V/P,J=Math.max(t,ct-H/2),rt=Math.min(e,ct+H/2);if(E.stone.setColor(k),E.stone.box(J,0,Y,rt,d,I,{faces:"nsewt"}),this.collision.add(new ce(J,0,Y,rt,d,I)),V<P){let mt=rt,Ut=t+y*(V+1)/P-H/2;E.stone.setColor(k),E.stone.archFill(mt,Math.min(Ut,e),r,2.5,d,.85,H,o,"x"),this.spots.arcade.push(new C((mt+Ut)/2,0,r+o*(h*.55)))}}E.stone.setColor(k),E.stone.box(t,d+0,r-(o>0?.25:-0),e,d+.35,r+(o>0?0:.25),{faces:o>0?"nt":"st"});let K=new Nt(Ll[Math.floor(i()*Ll.length)]);E.roof.setColor(K);let G=E.roof.gableRoof(t,c,e,f,x,m,"z",.7);if(E.facade.setColor(g),E.facade.gableEnds(t,c,e,f,x,m,"z",v,p,d),i()<.6){let V=t+1+i()*(y-3),ct=(c+f)/2+(i()-.5)*a*.4,J=x+(a/2-Math.abs(ct-(c+f)/2))*m;E.stone.setColor("#b5a58a"),E.stone.box(V,J-1,ct-.5,V+1,J+1.6,ct+.5,{faces:"nsewt"})}if(y>8&&i()<.7){let V=t+y/2-1.3,ct=t+y/2+1.3,J=r+o*1.2,rt=x+1.2*m,mt=Math.min(J,J+o*2.2),Ut=Math.max(J,J+o*2.2);E.facade.setColor(g),E.facade.box(V,rt-.3,mt,ct,rt+2.2,Ut,{su:2.6,sv:2.8,vOff:rt-.45,ux0:V,faces:o>0?"new":"sew"}),E.roof.setColor(K),E.roof.gableRoof(V,mt,ct,Ut,rt+2.2,.7,"x",.25)}this.collision.add(new ce(t,d,c,e,G,f,{roof:{axis:"z",center:(c+f)/2,half:a/2,eave:x,slope:m},tag:"house"})),this.collision.add(new ce(t,0,w,e,d,D,{tag:"house"})),this.spots.roof.push(new C((t+e)/2,G,(c+f)/2))}buildTowers(){let t=(e,n,i,r,o)=>{let a=e-6,l=e+6,c=-10,f=10,d=7,h=3.5,u=n,p=this.b.stone;p.setColor(i),p.box(a,0,c,l,d+.01,-h,{faces:"nsewt"}),p.box(a,0,h,l,d+.01,f,{faces:"nsewt"}),p.archFill(-h,h,a,d-1.6,d,1.4,12,1,"z"),p.box(a,d,c,l,u*.45,f,{faces:"nsewb"}),p.setColor(r),p.box(a,u*.45,c,l,u,f,{faces:"nsewt"}),this.collision.add(new ce(a,0,c,l,d,-h,{tag:"tower"})),this.collision.add(new ce(a,0,h,l,d,f,{tag:"tower"})),this.collision.add(new ce(a,d,c,l,u,f,{tag:"tower"}));let x=this.b.roof;x.setColor("#d9a090");let m=6.5;p.setColor(i);for(let[E,b]of[[a,c],[l-1,c],[a,f-1],[l-1,f-1]])p.box(E,u,b,E+1,u+m,b+1,{faces:"nsew"}),this.collision.add(new ce(E,u,b,E+1,u+m,b+1));p.box(a,u+m,c,l,u+m+.6,f,{faces:"nsewb"}),p.box(a,u,c,a+.3,u+1.1,f,{faces:"nsewt"}),p.box(l-.3,u,c,l,u+1.1,f,{faces:"nsewt"}),p.box(a,u,c,l,u+1.1,c+.3,{faces:"nsewt"}),p.box(a,u,f-.3,l,u+1.1,f,{faces:"nsewt"}),this.collision.add(new ce(a,u+m,c,l,u+m+.6,f)),u+=m+.6;let g=[e,u+14,0],y=[[a-.5,u,c-.5],[l+.5,u,c-.5],[l+.5,u,f+.5],[a-.5,u,f+.5]];for(let E=0;E<4;E++)x.tri(y[(E+1)%4],y[E],g,[0,0],[6,0],[3,7]);this.spots.tower.push(new C(e,u-m-.6,0));let _=new F(new Dn(3,32),new de({map:hd()}));for(let E of[-1,1]){let b=_.clone();b.position.set(e+E*6.05,(u-m)*.7,0),b.rotation.y=E*Math.PI/2,this.scene.add(b)}let v=new F(new he(.8,16,12),new kt({color:"#ffd23f",metalness:.7,roughness:.3}));v.position.set(e,u+14.5,0),this.scene.add(v)};t(-60,34,"#d8cfae","#d96c3f","Zytglogge"),t(-150,30,"#d8cfae","#e8d7a8","K\xE4figturm")}buildMuenster(){let t=this.b.stone,e=new Nt("#c9c4a2"),n=78,i=138,r=46,o=64,a=20;this.b.facade.setColor(e),t.setColor(e),t.box(n,0,r,i,a,o,{faces:"nsewt"});for(let m=n+4;m<i;m+=7)t.box(m,0,r-1.5,m+1.4,a-4,r,{faces:"nsewt"}),t.box(m,0,o,m+1.4,a-4,o+1.5,{faces:"nsewt"});let l=["#4361ee","#f72585","#ffd60a","#4cc9f0"];for(let m=n+6.5;m<i-2;m+=7)t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,r-.02,5,14,3,.01,-1,"x",6),t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,o+.02,5,14,3,.01,1,"x",6);this.b.roof.setColor("#9aa7a0");let c=this.b.roof.gableRoof(n,r,i,o,a,1.1,"z",.5);t.setColor(e),t.gableEnds(n,r,i,o,a,1.1,"z"),this.collision.add(new ce(n,0,r,i,c,o,{roof:{axis:"z",center:(r+o)/2,half:(o-r)/2,eave:a,slope:1.1},tag:"house"})),this.spots.roof.push(new C(108,c,55));let f=63,d=78,h=47.5,u=62.5;t.setColor(e),t.box(f,0,h,d,48,u,{faces:"nsewt"}),t.setColor("#5a4632"),t.archFill(h+4,u-4,f-.02,.01,9,8,.01,-1,"z",8),this.collision.add(new ce(f,0,h,d,48,u,{tag:"tower"}));let p=new F(new Gt(5.5,6.5,18,8),new de({color:e}));p.position.set((f+d)/2,57,(h+u)/2),p.castShadow=!0,this.scene.add(p);let x=new F(new Ve(5.5,32,8),new de({color:"#b9b394"}));x.position.set((f+d)/2,82,(h+u)/2),x.castShadow=!0,this.scene.add(x),this.collision.add(new ce(f+2,48,h+2,d-2,66,u-2,{tag:"tower"})),this.spots.tower.push(new C(f+1.5,48,h+1.5)),this.spots.tower.push(new C(d-1.5,48,u-1.5));for(let m=44;m<60;m+=5)for(let g=48;g<64;g+=5)this.spots.square.push(new C(m,0,g));for(let m=80;m<140;m+=8)this.spots.square.push(new C(m,0,67))}bridge(t,e,n,i,r){let o=this.b.stone,a=new Nt("#cbbf9c"),l=r/2,c=(u,p,x,m,g,y,_="nsewtb")=>{t==="z"?o.box(i+x,p,u,i+y,g,m,{faces:_}):o.box(u,p,i+x,m,g,i+y,{faces:_})},f=(u,p,x,m,g,y,_)=>{t==="z"?this.collision.add(new ce(i+x,p,u,i+y,g,m,_)):this.collision.add(new ce(u,p,i+x,m,g,i+y,_))};o.setColor(a),c(e,-1.6,-l,n,.05,l),f(e,-1.6,-l,n,.05,l,{tag:"bridge"}),o.setColor("#bcb08c"),c(e,.05,-l,n,1.1,-l+.4,"nsewt"),c(e,.05,l-.4,n,1.1,l,"nsewt"),f(e,0,-l,n,1.1,-l+.4),f(e,0,l-.4,n,1.1,l);let d=n-e,h=Math.max(2,Math.round(d/16));o.setColor(a.clone().multiplyScalar(.9));for(let u=1;u<h;u++){let p=e+d*u/h,x=t==="z"?jn(i,p):jn(p,i);x>-.5||(c(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3,"nsewt"),f(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3))}for(let u=0;u<h;u++){let p=e+d*u/h+1.5,x=e+d*(u+1)/h-1.5,m=(p+x)/2,g=Math.max(t==="z"?jn(i,m):jn(m,i),-9);if(!(g>-1))for(let y of[-l+.3,l-.3])o.archFill(p,x,i+y,g+2,-1.6,Math.max(1,-g-5),.01,1,t==="z"?"z":"x",12)}for(let u=e+4;u<n;u+=14)for(let p of[-l+.2,l-.2]){let x=t==="z"?[i+p,0,u]:[u,0,i+p];o.setColor("#2f4858"),o.box(x[0]-.12,1.1,x[2]-.12,x[0]+.12,4.2,x[2]+.12,{faces:"nsew"}),o.setColor("#ffe58f"),o.box(x[0]-.35,4.2,x[2]-.35,x[0]+.35,4.9,x[2]+.35)}for(let u=e+6;u<n-4;u+=10)this.spots.bridge.push(t==="z"?new C(i+(this.r()-.5)*4,.05,u):new C(u,.05,i+(this.r()-.5)*4))}buildBridges(){this.bridge("z",-126,-64,-110,11),this.bridge("z",64,126,-30,12),this.bridge("x",302,372,0,10),this.bridge("z",-126,-64,175,8);for(let t=-300;t<240;t+=14)for(let e of[-110,110,-80,80]){let n=jn(t,e);n>-6&&n<-2&&this.spots.bank.push(new C(t,n,e))}for(let t=-300;t<240;t+=12)for(let e of[-140,140])this.spots.bank.push(new C(t,0,e))}buildFountainsAndProps(){let t=this.b.stone;[-215,-125,-95,5,72,150,215].forEach((a,l)=>{let c=l%2?4:-4,f=new F(new Gt(2.4,2.6,.9,8),new de({color:"#cfc5a3"}));f.position.set(a,.45,c),f.castShadow=f.receiveShadow=!0,this.scene.add(f);let d=new F(new Gt(2.1,2.1,.05,8),new qi({color:"#5fd3e0",shininess:80}));d.position.set(a,.8,c),this.scene.add(d),t.setColor("#3f7f5f"),t.box(a-.35,.9,c-.35,a+.35,5,c+.35,{faces:"nsew"});let h=new ie,u=Ii[l%Ii.length],p=Ii[(l+3)%Ii.length],x=new F(new Gt(.45,.6,1.6,10),new de({color:u}));x.position.y=.8;let m=new F(new he(.4,14,10),new de({color:"#ffd9b3"}));m.position.y=1.9;let g=new F(new Ve(.45,.8,10),new de({color:p}));g.position.y=2.5;let y=new F(new Jt(.05,.6,.9),new de({color:p}));y.position.set(.6,2.2,.4),h.add(x,m,g,y),h.position.set(a,5,c),h.traverse(_=>{_.castShadow=!0}),this.scene.add(h),this.collision.add(new ce(a-2.3,0,c-2.3,a+2.3,.9,c+2.3,{tag:"fountain"})),this.collision.add(new ce(a-.5,.9,c-.5,a+.5,7.5,c+.5))});let n=[[-230,6],[-180,-6],[-135,7],[-80,-6],[-15,6],[25,-6],[55,5],[95,-6],[130,6],[190,-6],[255,5],[-200,38],[-110,-38],[-30,38],[40,-38],[110,38],[175,-38],[-175,-36],[70,36],[-200,0],[110,0]],i=new Gt(1.4,1.4,.15,24),r=new Gt(1.5,1.2,.5,24,1,!0);n.forEach(([a,l],c)=>{let f=new ie,d=new F(i,new de({color:Ii[c%Ii.length]}));d.position.y=.55;let h=new F(r,new de({color:"#2b2d42",side:we}));h.position.y=.25,f.add(d,h),f.position.set(a,0,l),f.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),this.scene.add(f);let u=this.collision.add(new ce(a-1.4,0,l-1.4,a+1.4,.6,l+1.4,{tag:"trampoline",data:{mesh:d}}));this.trampolines.push(u)}),[[-230,-10],[-235,18],[46,50],[54,58],[-245,-5]].forEach(([a,l],c)=>{t.setColor("#8b5e34"),t.box(a-1.6,0,l-1,a+1.6,1,l+1,{faces:"nsewt"});for(let[f,d]of[[-1.5,-.9],[1.4,-.9],[-1.5,.8],[1.4,.8]])t.box(a+f,1,l+d,a+f+.1,2.4,l+d+.1,{faces:"nsew"});t.setColor(Ii[c%Ii.length]),t.box(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2),this.collision.add(new ce(a-1.6,0,l-1,a+1.6,1,l+1)),this.collision.add(new ce(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2))});for(let a=-240;a<270;a+=30)for(let l of[8.5,-8.5]){if(!this.onPlateau(a,l))continue;t.setColor("#5b4636"),t.box(a-.08,9,l-.08+(l>0?-2.2:0),a+.08,9.16,l+.08+(l>0?0:2.2),{faces:"nsewtb"});let c=l>0?l-2.2:l+2.2;t.setColor("#e63946"),t.quad([a,9,c],[a,9,c+(l>0?1.1:-1.1)],[a,6.6,c+(l>0?1.1:-1.1)],[a,6.6,c]),t.setColor("#ffd166"),t.quad([a+.01,9,c+(l>0?.55:-.55)],[a+.01,9,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?.55:-.55)])}}buildOuterHouses(){let t=this.r,e=0,n=0;for(this.outerHouses=[];e<55&&n<2e3;){n++;let i=(t()-.5)*2*370,r=(t()<.5?-1:1)*(130+t()*110),o=t()<.3?375+t()*5:i,a=10+t()*10,l=9+t()*6,c=o-a/2,f=r-l/2,d=o+a/2,h=r+l/2,u=!0;for(let[E,b]of[[c,f],[d,f],[c,h],[d,h]])(Math.abs(jn(E,b))>.01||io(E,b)||so(E,b)<30)&&(u=!1);for(let[E,b]of[[-110,-130],[-30,130],[175,-130],[380,0]])Math.hypot(o-E,r-b)<26&&(u=!1);for(let E of this.outerHouses)Math.abs(E[0]-o)<(a+E[2])/2+6&&Math.abs(E[1]-r)<(l+E[3])/2+6&&(u=!1);if(!u)continue;this.outerHouses.push([o,r,a,l]),e++;let x=(2+Math.floor(t()*2))*3.1,m=.8,g=new Nt(Il[Math.floor(t()*Il.length)]),y=a/Math.max(1,Math.round(a/3.4)),_=l/Math.max(1,Math.round(l/3.4));this.b.facade.setColor(g),this.b.facade.box(c,0,f,d,x,h,{su:y,suz:_,sv:3.1,ux0:c,uz0:f,faces:"nsew"}),this.b.roof.setColor(Ll[Math.floor(t()*Ll.length)]);let v=this.b.roof.gableRoof(c,f,d,h,x,m,"z",.6);this.b.facade.gableEnds(c,f,d,h,x,m,"z",_,3.1,0),this.collision.add(new ce(c,0,f,d,v,h,{roof:{axis:"z",center:r,half:l/2,eave:x,slope:m},tag:"house"})),this.spots.roof.push(new C(o,v,r))}}buildTrees(){let t=this.r,e=[],n=0;for(;e.length<420&&n<6e3;){n++;let p=(t()-.5)*2*410,x=(t()-.5)*2*290,m=jn(p,x),g=so(p,x);if(g<17||io(p,x)&&g>25&&!(p<-262)||p<-262&&Math.abs(x)<60&&io(p,x)&&t()<.6)continue;let y=!0;for(let _ of this.outerHouses)Math.abs(_[0]-p)<_[2]/2+3&&Math.abs(_[1]-x)<_[3]/2+3&&(y=!1);for(let[_,v,E,b]of[[-110,-95,8,40],[-30,95,8,40],[337,0,40,8],[175,-95,6,40]])Math.abs(p-_)<E&&Math.abs(x-v)<b&&(y=!1);y&&e.push([p,m,x,.8+t()*.7])}let i=new Gt(.25,.4,3,6);i.translate(0,1.5,0);let r=new _n(2.6,1);r.translate(0,4.6,0);let o=new Ge(i,new de({color:"#7a5434"}),e.length),a=new Ge(r,new de({color:"#ffffff",flatShading:!0}),e.length),l=new oe,c=new He,f=new C,d=new C,h=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"],u=new Nt;e.forEach(([p,x,m,g],y)=>{d.set(p,x-.2,m),f.set(g,g,g),c.setFromAxisAngle(new C(0,1,0),t()*6.28),l.compose(d,c,f),o.setMatrixAt(y,l),a.setMatrixAt(y,l),a.setColorAt(y,u.set(h[y%h.length])),this.collision.add(new ce(p-.4*g,x-1,m-.4*g,p+.4*g,x+3*g,m+.4*g))}),o.castShadow=a.castShadow=!0,a.receiveShadow=!0,this.scene.add(o,a)}finishMeshes(){for(let t of Object.keys(this.b)){let e=new F(this.b[t].build(),this.mat[t]);e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e)}this.b=null}update(t,e,n){this.waterTex.offset.x=n*.05%1,this.waterTex.offset.y=Math.sin(n*.3)*.02;for(let i of this.clouds)i.position.x+=t*4,i.position.x>1300&&(i.position.x=-1300);this.sun.position.copy(e).add(this.sunOffset),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grassField&&this.grassField.update(e,n)}isInWater(t,e,n){return Un?e<Ie+.1&&Un.isWater(t,n):e<Ie+.1&&so(t,n)<17}};function TM(s,t,e,n,i,r){let o=Th(r*101+7),a=22,l=48,c=[2,3,5,7,11].map(G=>[G,(o()-.5)*(i==="moench"?.08:.22),o()*Math.PI*2]),f=Math.hypot(s,t),d=[-s/f,-t/f],h=[-d[1],d[0]],u=i==="jungfrau"?1.7:i==="moench"?1.35:i==="eiger"?1.25:1.2+o()*.5,p=(G,V)=>{let ct=Math.cos(V),J=Math.sin(V),rt;i==="moench"?rt=Math.pow(Math.cos(G*Math.PI/2),1.25):i==="jungfrau"?(rt=Math.pow(1-G,1.05)*(1-.18*Math.max(0,J)*G),rt=Math.max(rt,.82*Math.pow(Math.max(0,1-Math.hypot(G*J+.45,G*ct)/.55),.9))):i==="eiger"?(rt=Math.pow(1-G,.95),rt*=1-.32*Math.max(0,ct)*Math.min(1,G*1.6),rt*=1+.18*Math.max(0,-J)*G):rt=Math.pow(1-G,1.15+o()*.01);let mt=0;for(let[Ut,Et,O]of c)mt+=Et*Math.sin(Ut*V+O);return Math.max(0,rt*(1+mt*G))},x=[],m=[],g=[],y=[],_=(G,V,ct,J)=>{x.push(s+h[0]*G+d[0]*V,ct,t+h[1]*G+d[1]*V),m.push(1,1,1),y.push(J)};_(0,0,n-30,0);for(let G=1;G<=a;G++){let V=G/a;for(let ct=0;ct<l;ct++){let J=ct/l*Math.PI*2,rt=e*V*(1+.12*Math.sin(3*J+r)*V);_(Math.sin(J)*rt*u,Math.cos(J)*rt,n*p(V,J)-30,Math.cos(J))}}for(let G=0;G<l;G++)g.push(0,1+(G+1)%l,1+G);for(let G=1;G<a;G++)for(let V=0;V<l;V++){let ct=1+(G-1)*l+V,J=1+(G-1)*l+(V+1)%l,rt=ct+l,mt=J+l;g.push(ct,J,rt,J,mt,rt)}let v=new xe;v.setAttribute("position",new te(x,3)),v.setIndex(g),v.computeVertexNormals();let E=v.attributes.normal,b=v.attributes.position,M=new C(-.4,.8,.45).normalize(),w=new Nt("#f7faff"),D=new Nt("#8a90a0"),P=new Nt("#5a6070"),H=new Nt("#86a67c"),k=new Nt("#bcd0e6"),Y=i==="moench"?.25:i==="jungfrau"?.3:i==="eiger"?.55:.45,I=new Nt;for(let G=0;G<b.count;G++){let V=(b.getY(G)+30)/n,ct=E.getY(G),J=ct<(i==="eiger"?.7:.5),rt=i==="eiger"&&y[G]>.3;V>Y+(J?.2:0)+(rt?.25:0)+(o()-.5)*.1?I.copy(w):V<.1?I.copy(H):I.copy(J||rt?P:D);let mt=.6+.4*Math.max(0,E.getX(G)*M.x+ct*M.y+E.getZ(G)*M.z);I.multiplyScalar(mt).lerp(k,.3),m[G*3]=I.r,m[G*3+1]=I.g,m[G*3+2]=I.b}v.setAttribute("color",new te(m,3));let K=new F(v,new Se({vertexColors:!0,fog:!1}));return K.userData.noToon=!0,K}function RM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Cd=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function AM(s){let t=(n,i)=>{let r=Math.sin(n*127.1+i*311.7+s*.001)*43758.5453;return r-Math.floor(r)},e=(n,i)=>{let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=a*a*(3-2*a),f=l*l*(3-2*l),d=t(r,o),h=t(r+1,o),u=t(r,o+1),p=t(r+1,o+1);return(d*(1-c)+h*c)*(1-f)+(u*(1-c)+p*c)*f};return(n,i)=>{let r=0,o=.5,a=1;for(let l=0;l<4;l++)r+=e(n*a,i*a)*o,a*=2.03,o*=.5;return r/.9375}}var CM=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2},Rh=s=>{if(CM(s)>=0)return s;let t=[];for(let e=s.length-2;e>=0;e-=2)t.push(s[e],s[e+1]);return t},Qi=(s,t,e,n,i=0)=>{let r=Math.cos(i),o=Math.sin(i),a=[];for(let[l,c]of[[-e,-n],[e,-n],[e,n],[-e,n]])a.push(+(s+l*r-c*o).toFixed(2),+(t+l*o+c*r).toFixed(2));return Rh(a)},PM=(s,t,e,n,i,r)=>{let o=i-e,a=r-n,l=o*o+a*a||1,c=Math.max(0,Math.min(1,((s-e)*o+(t-n)*a)/l));return Math.hypot(s-e-o*c,t-n-a*c)},Pd={x:390,z:270};function Id(s,t={}){let e=!!t.selenit,n=RM(s),i=AM(s%1e5),r=Pd.x,o=Pd.z,a=(n()-.5)*140;e&&(a=(a<0?-1:1)*(175+Math.abs(a)*.3));let l=30+n()*40,c=.006+n()*.004,f=n()*6.28,d=10+n()*15,h=.017+n()*.01,u=n()*6.28,p=22,x=L=>a+l*Math.sin(L*c+f)+d*Math.sin(L*h+u),m=(L,z)=>{let Z=l*c*Math.cos(L*c+f)+d*h*Math.cos(L*h+u);return Math.abs(z-x(L))/Math.sqrt(1+Z*Z)},g=(L,z)=>Math.max(0,i(L/170+11,z/170+7)*46-16),y=[];for(let L=0;L<800&&y.length<6;L++){let z=(n()-.5)*2*(r-90),Z=(n()-.5)*2*(o-80);m(z,Z)<p+70||e&&Math.hypot(z,Z)<190||y.some(at=>Math.hypot(at.x-z,at.z-Z)<185)||y.push({x:z,z:Z,R:55+n()*25,h:Math.min(6,g(z,Z))})}let _=null,v=-1;for(let L=0;L<600;L++){let z=(n()-.5)*2*(r-70),Z=(n()-.5)*2*(o-70);if(m(z,Z)<p+80||y.some(U=>Math.hypot(U.x-z,U.z-Z)<U.R+90)||e&&Math.hypot(z,Z)<170)continue;let at=g(z,Z);at>v&&(v=at,_={x:z,z:Z,h:Math.min(18,at)})}_||(_={x:r-120,z:-o+110,h:6});let E=[...y.map(L=>({x:L.x,z:L.z,R:L.R+10,h:L.h})),{x:_.x,z:_.z,R:52,h:_.h}],b=e?{x:0,z:0,h:Math.min(5,g(0,0))}:null;b&&E.push({x:0,z:0,R:45,h:b.h});let M=(L,z)=>{let Z=g(L,z);Z*=Cd(p+4,p+70,m(L,z));for(let U of E){let T=Math.hypot(L-U.x,z-U.z);T<U.R+45&&(Z=U.h+(Z-U.h)*Cd(U.R,U.R+45,T))}let at=Math.max(Math.abs(L)-r,Math.abs(z)-o,0);return Z+(at<40?at*.9:36+(at-40)*.1)},w=[],D=[],P=[],H=[],k=[],Y=[];e&&Y.push([0,0,40]);let I=[],K=(L,z,Z)=>Y.every(([at,U,T])=>Math.hypot(at-L,U-z)>T+Z)&&I.every(([at,U,T,$,et])=>PM(L,z,at,U,T,$)>Z*.75+et/2+.6),G=(L,z,Z)=>{D.push([z,0,0,L.map(at=>+at.toFixed(2)),Z]);for(let at=0;at+3<L.length;at+=2)I.push([L[at],L[at+1],L[at+2],L[at+3],z])},V=(L,z,Z,at,U)=>{let T=Math.hypot(at,U)/2;if(!K(L,z,T)||m(L,z)<p+12)return!1;Y.push([L,z,T]);let $=5+n()*3.5+(n()<.2?3:0);return w.push([$,0,5,Qi(L,z,at/2,U/2,Z)]),!0};y.forEach((L,z)=>{G([L.x-13,L.z,L.x+13,L.z],10,"Dorfplatz"),G([L.x,L.z-13,L.x,L.z+13],10,"Dorfplatz"),G([L.x-13,L.z-13*.6,L.x+13,L.z-13*.6],8,"Dorfplatz"),G([L.x-13,L.z+13*.6,L.x+13,L.z+13*.6],8,"Dorfplatz"),H.push([+(L.x+5).toFixed(1),+(L.z+5).toFixed(1)]),Y.push([L.x,L.z,14]);let at=4+Math.floor(n()*3),U=n()*6.28;L.lanes=[];for(let Q=0;Q<at;Q++){let tt=U+Q/at*6.28+(n()-.5)*.4,Pt=[];for(let St=13;St<=L.R+8;St+=12)Pt.push(L.x+Math.cos(tt)*St+(n()-.5)*2,L.z+Math.sin(tt)*St+(n()-.5)*2);G(Pt,5,"Gasse"),L.lanes.push([tt,Pt])}let T=[],$=L.R*.62;for(let Q=0;Q<=18;Q++){let tt=Q/18*6.28;T.push(L.x+Math.cos(tt)*$,L.z+Math.sin(tt)*$)}G(T,4.5,"Ringgasse");for(let[Q,tt]of L.lanes)for(let Pt=21;Pt<L.R;Pt+=11+n()*4)for(let St of[1,-1]){let At=7+n()*4,R=6.5+n()*3.5,S=2.5+1.2+R/2,B=L.x+Math.cos(Q)*Pt-Math.sin(Q)*S*St,q=L.z+Math.sin(Q)*Pt+Math.cos(Q)*S*St;V(B,q,Q,At,R)}for(let Q=0;Q<26;Q++){let tt=Q/26*6.28,Pt=Q%2?1:-1,St=7+n()*3,At=6.5+n()*3,R=2.25+1.2+At/2;V(L.x+Math.cos(tt)*($+R*Pt),L.z+Math.sin(tt)*($+R*Pt),tt+Math.PI/2,St,At)}for(let Q=0;Q<30;Q++){let tt=n()*6.28,Pt=L.R*(.8+n()*.3),St=L.x+Math.cos(tt)*Pt,At=L.z+Math.sin(tt)*Pt;if(K(St,At,5)){Y.push([St,At,5]),w.push([17+n()*8,0,1,Qi(St,At,3.2,3.2,tt)]),L.tower=[St,At];break}}let et=[];for(let Q=0;Q<16;Q++){let tt=Q/16*6.28;et.push(L.x+Math.cos(tt)*(L.R+6),L.z+Math.sin(tt)*(L.R+6))}k.push(Rh(et.map(Q=>+Q.toFixed(1)))),L.name=z});{let{x:L,z}=_,Z=34,at=1.6,U=(T,$,et,Q)=>w.push([_.h+11,_.h-2,6,Qi(T,$,et,Q)]);U(L,z-Z,Z,at),U(L-Z,z,at,Z),U(L+Z,z,at,Z),U(L-Z/2-3,z+Z,Z/2-3,at),U(L+Z/2+3,z+Z,Z/2-3,at);for(let[T,$]of[[-1,-1],[1,-1],[-1,1],[1,1]])w.push([_.h+19,_.h-2,7,Qi(L+T*Z,z+$*Z,4.5,4.5)]);w.push([_.h+26,_.h-2,7,Qi(L,z-8,9,9)]),G([L-22,z+14,L+22,z+14],9,"Burghof"),G([L,z+6,L,z+Z+30],6,"Burgweg"),Y.push([L,z,Z+6])}let ct=[...y.map(L=>[L.x,L.z,L.R]),[_.x,_.z+34+30,0]],J=[],rt=[0];for(;rt.length<ct.length;){let L=1/0,z=null;for(let Z of rt)for(let at=0;at<ct.length;at++){if(rt.includes(at))continue;let U=Math.hypot(ct[Z][0]-ct[at][0],ct[Z][1]-ct[at][1]);U<L&&(L=U,z=[Z,at])}J.push(z),rt.push(z[1])}ct.length>3&&J.push([0,ct.length-2]);let mt=[],Ut=(L,z,Z,at,U,T)=>{let $=Math.hypot(Z-L,at-z),et=Math.max(2,Math.round($/4)),Q=-(at-z)/$,tt=(Z-L)/$,Pt=(n()-.5)*$*.18,St=n()*6.28,At=[];for(let W=0;W<=et;W++){let nt=W/et,gt=Math.sin(nt*Math.PI)*Pt+Math.sin(nt*9+St)*3*Math.sin(nt*Math.PI);At.push([L+(Z-L)*nt+Q*gt,z+(at-z)*nt+tt*gt])}let R=[],S=!1,B=null,q=()=>{if(R.length>=2){let W=[];for(let nt=0;nt<R.length;nt+=2)W.push(...R[nt]);(R.length-1)%2&&W.push(...R[R.length-1]),G(W,U,T)}R=[]};for(let W of At){let nt=m(W[0],W[1])<p+3;if(nt&&!S&&(q(),S=!0),!nt&&S&&(S=!1,B)){let gt=[B[0],B[1],W[0],W[1]];D.push([7,1,1,gt.map(j=>+j.toFixed(2)),"Alte Br\xFCcke"]),mt.push(gt)}nt||(R.push(W),B=W)}q()};for(let[L,z]of J){let[Z,at,U]=ct[L],[T,$,et]=ct[z],Q=Math.hypot(T-Z,$-at),tt=(T-Z)/Q,Pt=($-at)/Q;Ut(Z+tt*U*.9,at+Pt*U*.9,T-tt*et*.9,$-Pt*et*.9,5,"Pfad")}if(!mt.length){let L=(n()-.5)*160;Ut(L,x(L)-110,L+20,x(L+20)+110,6,"Pfad")}for(let L of[1,-1]){let z=[];for(let at=-r+10;at<=r-10;at+=8)z.push(at,x(at)+L*(p+9));let Z=[];for(let at=0;at<z.length;at+=2)K(z[at],z[at+1],1)?Z.push(z[at],z[at+1]):(Z.length>=4&&G(Z,4,"Uferweg"),Z=[]);Z.length>=4&&G(Z,4,"Uferweg")}let Et=[];for(let L=0;L<400&&Et.length<12;L++){let z=(n()-.5)*2*(r-40),Z=(n()-.5)*2*(o-40);if(m(z,Z)<p+20||!K(z,Z,14)||e&&Math.hypot(z,Z)<80)continue;let at=M(z,Z),U=n()*3.14;for(let T=0;T<3+Math.floor(n()*4);T++){let $=z+(n()-.5)*18,et=Z+(n()-.5)*18;n()<.55?w.push([at+3+n()*7,at-2,6,Qi($,et,1.1,1.1,U)]):w.push([at+2+n()*3.5,at-2,6,Qi($,et,4+n()*3,.8,U+(n()<.5?0:1.57))])}Y.push([z,Z,14]),Et.push([z,Z])}let O=[];for(let L=0;L<300&&O.length<14;L++){let z=(n()-.5)*2*r,Z=(n()-.5)*2*o,at=28+n()*45;if(m(z,Z)<p+10||e&&Math.hypot(z,Z)<60+at||y.some(T=>Math.hypot(T.x-z,T.z-Z)<T.R+at)||Math.hypot(_.x-z,_.z-Z)<60+at)continue;let U=[];for(let T=0;T<14;T++){let $=T/14*6.28,et=at*(.7+n()*.4);U.push(+(z+Math.cos($)*et).toFixed(1),+(Z+Math.sin($)*et).toFixed(1))}P.push(Rh(U)),O.push([z,Z,at])}let dt=[],bt=[];for(let L=-560;L<=560;L+=8)dt.push(L,+(x(L)-p).toFixed(2)),bt.push(L,+(x(L)+p).toFixed(2));let vt=[[...dt,...(()=>{let L=[];for(let z=bt.length-2;z>=0;z-=2)L.push(bt[z],bt[z+1]);return L})()]],pt=[...y].sort((L,z)=>Math.hypot(L.x,L.z)-Math.hypot(z.x,z.z)),wt=L=>pt[L%pt.length],Yt=(L,z,Z)=>{let at=Math.hypot(L,z)||1;return[L-L/at*Z,z-z/at*Z]},Ht=(L,z,Z=230,at=100)=>({start:Yt(L,z,at),region:{c:[L,z],r:Z},boss:[L,z]}),Ft=mt[Math.floor(mt.length/2)]||[0,x(0)-30,0,x(0)+30],Bt=[(Ft[0]+Ft[2])/2,(Ft[1]+Ft[3])/2],lt=Math.abs(Bt[0])>150?-Bt[0]*.6:Bt[0]>0?Bt[0]-200:Bt[0]+200,Tt=Et.length?Et[Math.floor(n()*Et.length)]:[0,0],xt=O.length?O.reduce((L,z)=>z[2]>L[2]?z:L):[0,0],yt=wt(2).tower||[wt(2).x,wt(2).z],_t=[Ht(wt(0).x,wt(0).z),{...Ht(Bt[0],Bt[1],240,90),start:(()=>{let L=Ft[0]-Ft[2],z=Ft[1]-Ft[3],Z=Math.hypot(L,z)||1;return[Bt[0]+L/Z*75,Bt[1]+z/Z*75]})()},Ht(wt(1).x,wt(1).z,220),e?{...Ht(0,0,240,70)}:Ht(yt[0],yt[1],230),Ht(lt,x(lt)+p+9,300),Ht(Tt[0],Tt[1],260,110),Ht(xt[0],xt[1],260,110),Ht(_.x,_.z+20,300,140)];return{style:"fantasy",seed:s,buildings:w,roads:D,water:vt,green:P,village:k,tram:[],fountains:H,names:{},credit:"",terrain:M,riverDist:m,riverZ:x,riverHW:p,castle:_,villages:y,anchors:_t,selenit:b}}var Hl=["#ff5964","#ffe74c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6","#ffffff"],Ul=class{constructor(t){this.max=2500;let e=new Ke(.22,.14);this.mesh=new Ge(e,new de({side:we}),this.max),this.mesh.instanceMatrix.setUsage(Bs),this.mesh.frustumCulled=!1,t.add(this.mesh),this.p=[];let n=new Nt;for(let i=0;i<this.max;i++)this.p.push({alive:!1,pos:new C,vel:new C,rot:new sn,spin:new C,life:0,kind:0,scale:1,grow:0}),this.mesh.setColorAt(i,n.set(Hl[i%Hl.length]));this.next=0,this.puffMax=400,this.puffMesh=new Ge(new _n(.5,1),new de({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}),this.puffMax),this.puffMesh.instanceMatrix.setUsage(Bs),this.puffMesh.frustumCulled=!1,t.add(this.puffMesh),this.puffs=[];for(let i=0;i<this.puffMax;i++)this.puffs.push({alive:!1,pos:new C,vel:new C,life:0,max:1,size:1,grav:0}),this.puffMesh.setColorAt(i,n.set("#ffffff"));this.nextPuff=0,this._m=new oe,this._q=new He,this._s=new C,this._zero=new oe().makeScale(0,0,0);for(let i=0;i<this.max;i++)this.mesh.setMatrixAt(i,this._zero);for(let i=0;i<this.puffMax;i++)this.puffMesh.setMatrixAt(i,this._zero)}confetti(t,e=80,n=9,i=null){let r=new Nt;for(let o=0;o<e;o++){let a=this.next;this.next=(this.next+1)%this.max;let l=this.p[a];l.alive=!0,l.pos.copy(t);let c=Math.random()*Math.PI*2,f=Math.random()*.9+.1;l.vel.set(Math.cos(c)*n*f,n*(.5+Math.random()*.9),Math.sin(c)*n*f),l.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),l.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),l.life=3+Math.random()*2,l.scale=1+Math.random()*.8,i?this.mesh.setColorAt(a,r.set(i[o%i.length])):this.mesh.setColorAt(a,r.set(Hl[Math.random()*Hl.length|0]))}this.mesh.instanceColor.needsUpdate=!0}puff(t,e,n=1,i=.6,r="#ffffff",o=0){let a=this.nextPuff;this.nextPuff=(this.nextPuff+1)%this.puffMax;let l=this.puffs[a];l.alive=!0,l.pos.copy(t),l.vel.copy(e),l.life=i,l.max=i,l.size=n,l.grav=o,this.puffMesh.setColorAt(a,new Nt(r)),this.puffMesh.instanceColor.needsUpdate=!0}dust(t,e=6,n="#e8e0cc"){for(let i=0;i<e;i++)this.puff(t,new C((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),.4+Math.random()*.4,.5,n)}splash(t){for(let e=0;e<14;e++)this.puff(t,new C((Math.random()-.5)*4,4+Math.random()*5,(Math.random()-.5)*4),.25+Math.random()*.3,.9,"#bff3ff",14)}update(t,e){let n=this._m,i=this._q,r=this._s;for(let o=0;o<this.max;o++){let a=this.p[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.mesh.setMatrixAt(o,this._zero);continue}a.vel.y-=9*t,a.vel.multiplyScalar(1-2.2*t),a.vel.x+=Math.sin(a.life*7+o)*3*t,a.pos.addScaledVector(a.vel,t);let l=e(a.pos.x,a.pos.z,a.pos.y);a.pos.y<l+.02&&(a.pos.y=l+.02,a.vel.set(0,0,0),a.spin.multiplyScalar(.8)),a.rot.x+=a.spin.x*t,a.rot.y+=a.spin.y*t,a.rot.z+=a.spin.z*t,i.setFromEuler(a.rot);let c=a.scale*Math.min(1,a.life*2);r.set(c,c,c),n.compose(a.pos,i,r),this.mesh.setMatrixAt(o,n)}this.mesh.instanceMatrix.needsUpdate=!0,i.identity();for(let o=0;o<this.puffMax;o++){let a=this.puffs[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.puffMesh.setMatrixAt(o,this._zero);continue}a.vel.y-=a.grav*t,a.vel.multiplyScalar(1-1.5*t),a.pos.addScaledVector(a.vel,t);let l=a.life/a.max,c=a.size*(.4+(1-l)*1.2)*Math.min(1,l*3);r.set(c,c,c),n.compose(a.pos,i,r),this.puffMesh.setMatrixAt(o,n)}this.puffMesh.instanceMatrix.needsUpdate=!0}};var Be={kiesel:{name:"Kiesel",icon:"\u{1FAA8}",color:"#b5b5b5",trail:null,desc:"unbegrenzt"},eis:{name:"Eisstein",icon:"\u{1F9CA}",color:"#9be7ff",trail:"#d8f6ff",desc:"friert 2 s ein"},klebe:{name:"Klebestein",icon:"\u{1F36F}",color:"#f2a33a",trail:"#ffd08a",desc:"halb so schnell"},magnet:{name:"Magnetstein",icon:"\u{1F9F2}",color:"#e63946",trail:"#ff9aa2",desc:"zielsuchend"}},Li=["kiesel","eis","klebe","magnet"],Ld=2,Dd=1,Nd=6,Hd=28,Ud=5;var IM=4.5,Gs=14,LM=18;function Fd(s,t,e,n,i=Gs){let r=t.x,o=t.z,a=Math.hypot(r,o);if(e!==0&&a>.01){let l=e*LM;t.x+=-o/a*l*n,t.z+=r/a*l*n;let c=Math.hypot(t.x,t.z);t.x*=a/c,t.z*=a/c}t.y-=i*n,s.addScaledVector(t,n)}var Fl=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.list=[],this.stoneGeo=new he(.11,8,6),this.stoneMat=new kt({color:"#b5b5b5",roughness:.8}),this.foamGeo=new he(.26,12,8),this.foamMats=["#ff70a6","#ff9f1c","#c77dff","#70d6ff"].map(r=>new kt({color:r,roughness:.6})),this.trailGeo=new xe,this.kindMats={};for(let r of Object.keys(Be))this.kindMats[r]=new kt({color:Be[r].color,roughness:r==="eis"?.1:.7,emissive:r==="kiesel"?"#000000":Be[r].color,emissiveIntensity:.35});this.energyGeo=new yn(.06,.7,2,6),this.energyGeo.rotateX(Math.PI/2),this.energyMats={blitz:new Se({color:"#bff8ff"}),pistolR:new Se({color:"#ff7be3"}),pistolL:new Se({color:"#7ff0ff"}),hyper:new Se({color:"#ffd84a"}),mini:new Se({color:"#ffb347"})},this.homing=null,this.assist=null}spawn(t,e,n,i=0,r=Gs){let o=t==="player",a=new F(o?this.stoneGeo:this.foamGeo,o?this.stoneMat:this.foamMats[Math.random()*this.foamMats.length|0]);a.castShadow=!0,a.position.copy(e),this.scene.add(a);let l={owner:t,pos:e.clone(),vel:n.clone(),curve:i,grav:r,mesh:a,life:6,start:e.clone(),dead:!1,trailT:0,damage:1};return this.list.push(l),l}setEnergy(t,e,n){t.mesh.geometry=this.energyGeo,t.mesh.material=this.energyMats[e],t.mesh.castShadow=!1,t.energy=!0,t.bounces=n,t.life=1.4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setGrenade(t,e){this.grenadeGeo||(this.grenadeGeo=new he(.16,10,8),this.grenadeGeo.scale(1,1.2,1),this.grenadeMat=new de({color:"#4f6b2e"})),t.mesh.geometry=this.grenadeGeo,t.mesh.material=this.grenadeMat,t.rocket=!0,t.grenade=!0,t.bounces=6,t.life=e,t.trailColor="#ffd166"}setRocket(t){this.rocketGeo||(this.rocketGeo=new yn(.09,.45,3,8),this.rocketGeo.rotateX(Math.PI/2),this.rocketMat=new Se({color:"#ff7bf2"})),t.mesh.geometry=this.rocketGeo,t.mesh.material=this.rocketMat,t.mesh.castShadow=!1,t.rocket=!0,t.trailColor="#d9d4cc",t.life=4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setFart(t){this.fartGeo||(this.fartGeo=new he(.32,10,8),this.fartMat=new de({color:"#9bd65a",emissive:"#4f7a1e",emissiveIntensity:.4,transparent:!0,opacity:.85})),t.mesh.geometry=this.fartGeo,t.mesh.material=this.fartMat,t.mesh.castShadow=!1,t.fart=!0,t.trailColor="#b5e07a"}setStone(t,e){t.stone=e,t.mesh.material=this.kindMats[e],e!=="kiesel"&&(t.mesh.scale.setScalar(1.4),t.trailColor=Be[e].trail)}update(t,e){let i=t/4;for(let r of this.list){if(r.dead)continue;r.life-=t;let o=r.stone==="magnet"&&this.homing,a=!o&&r.owner==="player"&&this.assist;if(o||a){let l=o?this.homing(r):this.assist(r);if(l){let c=r.vel.length(),f=r.vel.clone().normalize(),d=l.clone().sub(r.pos).normalize(),h=f.angleTo(d),u=(o?Ud:IM)*t;if(h>1e-4){let p=Math.min(1,u/h);f.lerp(d,p).normalize(),r.vel.copy(f.multiplyScalar(c))}}}for(let l=0;l<4&&!r.dead;l++){let c=r.pos.x,f=r.pos.y,d=r.pos.z;if(Fd(r.pos,r.vel,r.curve,i,r.grav),e(r)){r.dead=!0;break}let h=this.world.collision,u=h.pointBlocked(r.pos.x,r.pos.y,r.pos.z);if(u&&r.bounces>0&&u.tag!=="trampoline"){let p=h.pointBlocked(r.pos.x,f,d),x=h.pointBlocked(c,r.pos.y,d),m=h.pointBlocked(c,f,r.pos.z);p&&(r.vel.x=-r.vel.x),x&&(r.vel.y=-r.vel.y),m&&(r.vel.z=-r.vel.z),!p&&!x&&!m&&r.vel.multiplyScalar(-1),r.grenade&&(r.vel.multiplyScalar(.45),r.vel.length()<1.5&&(r.vel.set(0,0,0),r.grav=0)),r.pos.set(c,f,d),r.bounces--,r.mesh.lookAt(r.pos.clone().add(r.vel)),Math.random()<.5&&this.particles.puff(r.pos,new C(0,.5,0),.12,.25,"#bff8ff");continue}if(u){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.dust(r.pos,5),r.owner==="player"&&this.audio.thud(0),u.tag==="trampoline"&&u.data&&(u.data.mesh.userData.wobble=1);break}if(r.pos.y<Ie&&this.world.isInWater(r.pos.x,r.pos.y,r.pos.z)){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.splash(new C(r.pos.x,Ie,r.pos.z));break}}if(r.life<=0&&!r.dead&&(r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r)),r.mesh.position.copy(r.pos),!r.energy&&r.owner==="player"&&(r.curve!==0||r.sniper||r.trailColor)&&(r.trailT-=t,r.trailT<=0)){r.trailT=r.sniper?.008:.03;let l=r.sniper?"#ffffff":r.trailColor||(r.curve>0?"#ffd166":"#8ecae6");this.particles.puff(r.pos,new C(0,.3,0),r.sniper?.08:r.fart?.35:r.rocket?.3:.12,r.sniper?.25:r.fart?.7:r.rocket?.8:.35,l)}}for(let r=this.list.length-1;r>=0;r--)this.list[r].dead&&(this.scene.remove(this.list[r].mesh),this.list.splice(r,1))}clear(){for(let t of this.list)this.scene.remove(t.mesh);this.list.length=0}},Bl=class{constructor(t){this.n=70,this.dots=new Ge(new he(.07,6,4),new Se({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!0}),this.n),this.dots.frustumCulled=!1,this.dots.instanceMatrix.setUsage(Bs);let e=new Nt;for(let n=0;n<this.n;n++)this.dots.setColorAt(n,e.set("#ffffff"));t.add(this.dots),this.ring=new F(new hi(.55,.8,32),new Se({color:"#ffe74c",transparent:!0,opacity:.9,side:we,depthTest:!1})),this.ring.renderOrder=5,t.add(this.ring),this.visible=!1,this.m=new oe,this.zero=new oe().makeScale(0,0,0),this.hitEnemy=null,this.setVisible(!1)}setVisible(t){this.visible=t,this.dots.visible=t,this.ring.visible=t}update(t,e,n,i,r,o,a=Gs){let l=t.clone(),c=e.clone(),f=1/60,d=0,h=0,u=null;this.hitEnemy=null;let p=new Nt,x=1/4;for(h=0;h<300;h++){for(let y=0;y<4;y++)Fd(l,c,n,f*x,a);let m=r(l);if(m){u=l.clone(),this.hitEnemy=m;break}if(i.collision.pointBlocked(l.x,l.y,l.z)||l.y<Ie&&i.isInWater(l.x,l.y,l.z)){u=l.clone();break}if(h%3===0&&d<this.n){let _=((h/3-o*8)%4+4)%4<1?1.5:1;this.m.makeScale(_,_,_).setPosition(l),this.dots.setMatrixAt(d,this.m),this.dots.setColorAt(d,p.set(n===0?"#ffffff":n>0?"#ffd166":"#8ecae6")),d++}}for(let m=d;m<this.n;m++)this.dots.setMatrixAt(m,this.zero);if(this.dots.instanceMatrix.needsUpdate=!0,this.dots.instanceColor&&(this.dots.instanceColor.needsUpdate=!0),u){this.ring.visible=this.visible,this.ring.position.copy(u);let m=i.collision.groundAt(u.x,u.z,u.y+.3,.5).h;Math.abs(m-u.y)<.5?(this.ring.position.y=m+.08,this.ring.rotation.set(-Math.PI/2,0,0)):this.ring.lookAt(t),this.ring.material.color.set(this.hitEnemy?"#ff3d3d":"#ffe74c");let g=this.hitEnemy?1.3+Math.sin(o*12)*.2:1;this.ring.scale.set(g,g,g)}else this.ring.visible=!1;return u}};function Vs(s){return new kt({color:s,roughness:.32,metalness:0})}function Ue(s,t=.75,e={}){return new kt({color:s,roughness:t,...e})}function oo(s,t,e){let n=new ie;return n.position.set(s,t,e),n}function Bd(){let s=new ie,t=new ie;s.add(t);let e=Ue("#f1c27d",.6),n=Ue("#1f5fbf",.85),i=Ue("#ffcd00",.6),r=Ue("#6b5a45"),o=Ue("#4a3020",.7),a=Ue("#f0cf6a",.75),l=Ue("#5a3a22",.6),c=Ue("#e0b84a",.3,{metalness:.7}),f=Ue("#123f8c",.9,{side:we}),d=bt=>{let vt=oo(bt,.9,0),pt=new F(new yn(.11,.42,4,8),r);pt.position.y=-.33;let wt=new F(new Gt(.13,.14,.36,10),o);wt.position.y=-.7;let Yt=new F(new he(.13,10,8),o);Yt.scale.set(1,.6,1.4),Yt.position.set(0,-.84,.08);let Ht=new F(new _e(.14,.035,6,14),o);return Ht.rotation.x=Math.PI/2,Ht.position.y=-.52,vt.add(pt,wt,Yt,Ht),vt},h=d(-.14),u=d(.14),p=new F(new Gt(.28,.34,.66,16),n);p.position.y=1.28;let x=new F(new Gt(.35,.46,.34,16,1,!0),n);x.position.y=.86;let m=new F(new _e(.46,.025,6,24),i);m.rotation.x=Math.PI/2,m.position.y=.69;let g=new F(new _e(.2,.05,8,18),i);g.rotation.x=Math.PI/2,g.position.y=1.6;let y=new F(new Gt(.355,.355,.09,16),l);y.position.y=1;let _=new F(new Jt(.12,.1,.04),c);_.position.set(0,1,.35);let v=new F(new Jt(.16,.18,.12),l);v.position.set(-.3,.9,.18),v.rotation.y=-.5;let E=new F(new Jt(.07,.8,.02),l);E.position.set(0,1.3,.3),E.rotation.z=.7;let b=bt=>{let vt=oo(bt,1.52,0),pt=new F(new yn(.09,.3,4,8),n);pt.position.y=-.2;let wt=new F(new yn(.075,.26,4,8),e);wt.position.y=-.48;let Yt=new F(new he(.09,10,8),l);return Yt.position.y=-.66,vt.add(pt,wt,Yt),vt},M=b(-.38),w=b(.38),D=new F(new he(.27,20,16),e);D.position.y=1.88,D.scale.set(1,1.05,1);let P=new F(new he(.29,18,12,0,Math.PI*2,0,Math.PI*.52),a);P.position.set(0,1.9,-.02),P.rotation.x=-.25;let H=new F(new he(.27,14,10),a);H.scale.set(1,1,.7),H.position.set(0,1.84,-.1);let k=new Ve(.07,.22,6),Y=[];for(let bt=-2;bt<=2;bt++){let vt=new F(k,a);vt.position.set(bt*.08,2.08,.2),vt.rotation.set(1.9,0,bt*.25),Y.push(vt)}let I=new Se({color:"#2a1d14"}),K=new F(new he(.035,8,6),I),G=K.clone();K.position.set(-.095,1.9,.245),G.position.set(.095,1.9,.245);let V=new Jt(.09,.02,.02),ct=new F(V,a),J=new F(V,a);ct.position.set(-.095,1.96,.245),J.position.set(.095,1.96,.245);let rt=new F(new he(.035,8,6),e);rt.position.set(0,1.85,.27);let mt=new F(new _e(.05,.012,4,10,Math.PI),I);mt.position.set(0,1.79,.245),mt.rotation.z=Math.PI;let Ut=new Ke(.5,.85,2,6);Ut.translate(0,-.42,0);let Et=new F(Ut,f),O=oo(0,1.62,-.3);O.add(Et),O.rotation.x=.12;let dt=new F(new he(.16,10,8),l);return dt.position.set(.25,.95,-.3),t.add(h,u,p,x,m,g,y,_,v,E,M,w,D,P,H,...Y,K,G,ct,J,rt,mt,O,dt),s.traverse(bt=>{bt.isMesh&&(bt.castShadow=!0)}),s.userData={inner:t,legL:h,legR:u,armL:M,armR:w,cape:O,flashMats:[n,e]},s}function Od(s={}){let t=new ie,e=new ie;t.add(e);let n=Ue(s.skin||"#e9b48f",.6),i=Ue(s.cloth||"#5d6b3f",.85),r=Ue(s.pants||"#3d4530",.85),o=Ue("#2b2420",.7),a=Ue(s.helmet||"#56603a",.55),l=Ue("#3a2c1e",.7),c=I=>{let K=oo(I,.62,0),G=new F(new yn(.1,.34,4,8),r);G.position.y=-.26;let V=new F(new Jt(.2,.16,.3),o);return V.position.set(0,-.56,.05),K.add(G,V),K},f=c(-.13),d=c(.13),h=new F(new Gt(.25,.27,.62,12),i);h.position.y=.95;let u=new F(new Gt(.275,.275,.08,12),l);u.position.y=.68;let p=I=>{let K=oo(I,1.2,0),G=new F(new yn(.075,.36,4,8),i);G.position.y=-.24;let V=new F(new he(.08,8,6),Ue("#3a3a32",.8));return V.position.y=-.48,K.add(G,V),K},x=p(-.36),m=p(.36);x.rotation.z=-.35,m.rotation.z=.35;let g=new F(new Gt(.08,.09,.12,8),n);g.position.y=1.31;let y=new F(new he(.21,16,12),n);y.scale.set(1,1.08,1),y.position.y=1.5;let _=new Se({color:"#1d1d1d"}),v=new F(new he(.03,8,6),_),E=v.clone();v.position.set(-.075,1.53,.19),E.position.set(.075,1.53,.19);let b=new F(new Jt(.2,.025,.02),Ue("#3a2a1e"));b.position.set(0,1.585,.2);let M=new ie,w=new F(new he(.25,16,10,0,Math.PI*2,0,Math.PI/2),a),D=new F(new Gt(.3,.3,.035,18),a);if(M.add(w,D),M.position.y=1.6,s.plume){let I=new F(new Ve(.07,.35,8),Ue(s.plume,.6));I.position.y=.38,M.add(I)}let P=new ie,H=new F(new Gt(.035,.035,.3,8),Ue("#2f2f2f",.8)),k=new F(new yn(.08,.45,4,10),Ue(s.foam||"#ff7b3a",.7));k.position.y=-.36,P.add(H,k),P.position.set(0,-.56,.12),P.rotation.x=1.25,m.add(P),e.add(f,d,h,u,x,m,g,y,v,E,b,M);let Y=(s.chambers||[]).map(I=>{let K=new kt({color:I.color||"#c9b26b",roughness:.3}),G=new F(new he(I.r*.92,20,14),K);G.position.set(I.pos[0],I.pos[1]+.15,I.pos[2]),G.scale.set(1,.95,.85);let V=new F(new _e(I.r*.9,I.r*.08,6,24),Ue("#2b2b2b",.5));return V.rotation.x=Math.PI/2,G.add(V),e.add(G),{mesh:G,mat:K,local:new C(I.pos[0],I.pos[1]+.15,I.pos[2]),r:I.r,hp:I.hp||1,maxHp:I.hp||1,alive:!0,wobble:0}});return t.traverse(I=>{I.isMesh&&(I.castShadow=!0)}),t.userData={inner:e,legL:f,legR:d,armL:x,armR:m,hat:M,chambers:Y,flashMats:Y.map(I=>I.mat)},t}function zd(s="#ffbe0b"){let t=new ie,e=new F(new _e(1.6,.45,12,32),Vs(s));e.rotation.x=Math.PI/2,e.scale.set(1.5,1,1),e.position.y=.45;let n=new F(new Gt(1.7,1.7,.1,24),Vs("#333333"));n.scale.set(1.5,1,1),n.position.y=.15;let i=new F(new _e(1.6,.47,6,32,Math.PI*2),Vs("#ffffff"));return i.rotation.x=Math.PI/2,i.scale.set(1.5,1,.15),i.position.y=.45,t.add(e,n,i),t.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),t}function kd(){let s=new ie,t=new F(new he(4,28,18),Vs("#c77dff"));t.scale.set(2.4,1,1),t.position.y=6;let e=new F(new _e(4.02,.25,8,40),Vs("#ffe74c"));e.rotation.y=Math.PI/2,e.position.y=6;let n=Vs("#ff70a6");for(let[r,o]of[[0,0],[0,Math.PI/2]]){let a=new F(new Jt(2.5,3.2,.3),n);a.position.set(-9,6,0),a.rotation.x=o,s.add(a)}let i=new F(new Jt(3.2,.9,2),Ue("#8b5e34"));i.position.y=.45,s.add(t,e,i);for(let r of[-1.4,1.4])for(let o of[-.9,.9]){let a=new xe().setFromPoints([new C(r,.9,o),new C(r*1.5,2.5,o*1.5)]);s.add(new Wi(a,new bi({color:"#333"})))}return s.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),s.userData={hull:t},s}function Gd(s,t=1){return new kt({color:s,emissive:s,emissiveIntensity:t,roughness:.3})}function Vd(){let s=new ie,t=new kt({color:"#8a5a2b",roughness:.8}),e=new kt({color:"#8fd14f",roughness:.4}),n=new kt({color:"#c9a227",metalness:.7,roughness:.3}),i=new F(new Gt(.08,.11,.6,12,1,!0),t);i.rotation.x=Math.PI/2,i.position.z=.3,i.material.side=we;let r=new F(new _e(.1,.025,6,14),n);r.position.z=.6;let o=new F(new he(.17,14,10),e);o.scale.set(1,.85,1.2),o.position.z=-.08;let a=new F(new _e(.11,.02,6,14),n);a.position.z=.03;let l=new F(new Jt(.06,.16,.08),t);return l.position.set(0,-.14,.12),l.rotation.x=-.3,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function Wd(){let s=new ie,t=new kt({color:"#ffd54a",metalness:.8,roughness:.25,emissive:"#7a5600",emissiveIntensity:.4}),e=new kt({color:"#ffffff",emissive:"#7df9ff",emissiveIntensity:2.2}),n=new F(new Jt(.1,.13,.36),t);n.position.z=.1;let i=new F(new Gt(.04,.05,.3,10),t);i.rotation.x=Math.PI/2,i.position.set(0,.02,.38);let r=new F(new Gt(.03,.03,.32,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.075,.12);let o=["#ff4d6d","#ffd23f","#4cd964","#3ec5ff","#b06bff"].map((l,c)=>{let f=new F(new _e(.06,.012,6,14),new kt({color:l,emissive:l,emissiveIntensity:1.5}));return f.position.set(0,.02,.27+c*.05),f}),a=new F(new Jt(.07,.18,.09),t);return a.position.set(0,-.12,-.02),a.rotation.x=-.25,s.add(n,i,r,...o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Ol(){return{shell:new kt({color:"#1c1f2b",metalness:.6,roughness:.3}),gold:new kt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),glow:new kt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8})}}function Ah(s=!1){let t=new ie,{shell:e,gold:n}=Ol(),i=s?new kt({color:"#ff8a2a",emissive:"#ff4a00",emissiveIntensity:1.8}):Ol().glow,r=new F(new Jt(.1,.15,.7),e);r.position.z=.1;let o=new F(new Gt(.03,.04,1.4,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.1);let a=new F(new Jt(.1,.07,.16),n);a.position.set(0,.02,1.82);let l=new F(new Gt(.065,.065,.55,14),e);l.rotation.x=Math.PI/2,l.position.set(0,.17,.12);let c=new F(new Dn(.062,16),i);c.position.set(0,.17,.4);let f=[-.12,.36].map(g=>{let y=new F(new _e(.07,.014,6,16),n);return y.position.set(0,.17,g),y}),d=[-.055,.055].map(g=>{let y=new F(new Jt(.012,.02,.65),i);return y.position.set(g,0,.1),y}),h=[.7,1,1.3].map(g=>{let y=new F(new _e(.045,.012,6,14),n);return y.position.set(0,.02,g),y}),u=new F(new Jt(.09,.16,.36),e);u.position.set(0,-.02,-.4);let p=new F(new Jt(.1,.18,.04),n);p.position.set(0,-.02,-.6);let x=new F(new Jt(.07,.17,.09),e);x.position.set(0,-.14,-.05),x.rotation.x=-.25;let m=[-1,1].map(g=>{let y=new F(new Gt(.012,.012,.3,5),e);return y.position.set(g*.06,-.13,.62),y.rotation.z=g*.35,y});if(t.add(r,o,a,l,c,...f,...d,...h,u,p,x,...m),s){let g=new F(new Gt(.11,.11,.14,14),i);g.rotation.z=Math.PI/2,g.position.set(0,-.13,.22);let y=new F(new Ve(.05,.12,10),i);y.rotation.x=Math.PI/2,y.position.set(0,.02,1.96),t.add(g,y)}return t.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),t}function Xd(){let s=new ie,{shell:t,gold:e,glow:n}=Ol(),i=new F(new Gt(.1,.1,1.2,14),t);i.rotation.x=Math.PI/2,i.position.z=.25;let r=new F(new Gt(.13,.1,.16,14),e);r.rotation.x=Math.PI/2,r.position.z=.88;let o=new F(new _e(.115,.02,6,18),n);o.position.z=.96;let a=new F(new Ve(.08,.28,12),n);a.rotation.x=Math.PI/2,a.position.z=1.08;let l=new F(new Gt(.1,.14,.14,14),e);l.rotation.x=Math.PI/2,l.position.z=-.38;let c=[0,.3,.6].map(h=>{let u=new F(new _e(.105,.015,6,18),n);return u.position.z=h,u}),f=new F(new Jt(.05,.1,.16),t);f.position.set(.11,.1,.35);let d=new F(new Jt(.07,.17,.09),t);return d.position.set(0,-.17,.05),d.rotation.x=-.25,s.add(i,r,o,a,l,...c,f,d),s.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),s}function qd(){let s=new ie,t=new kt({color:"#e8542a",roughness:.5}),e=new kt({color:"#26282c",roughness:.6}),n=new kt({color:"#9aa0a8",metalness:.5,roughness:.4}),i=new F(new Jt(.9,.42,1.3),t);i.position.y=.36;let r=new F(new Jt(.8,.05,1.1),e);r.position.y=.6;let o=new F(new Gt(.26,.26,.3,16),e);o.rotation.z=Math.PI/2,o.position.set(.55,.36,.1);let a=[0,1,2,3].map(x=>{let m=new F(new Jt(.04,.5,.06),n);return m.position.set(.62+x*0,.36,-.12+x*.12),m}),l=new F(new _e(.22,.03,6,20),n);l.rotation.y=Math.PI/2,l.position.set(-.47,.36,.05);let c=new ie;c.position.set(-.47,.36,.05),c.rotation.y=Math.PI/2;for(let x=0;x<5;x++){let m=new F(new Jt(.05,.36,.02),e);m.rotation.z=x/5*Math.PI,c.add(m)}let f=new F(new Gt(.11,.14,1.3,14),t);f.rotation.x=Math.PI/2-.5,f.position.set(0,.22,-1.1);let d=new F(new Gt(.13,.11,.12,14),e);d.rotation.x=Math.PI/2-.5,d.position.set(0,-.05,-1.65);let h=new F(new _e(.2,.035,6,14,Math.PI),e);h.position.set(0,.62,.55),h.rotation.y=Math.PI/2;let u=new F(new he(.06,8,6),e);u.position.set(-.47,.55,.45);let p=new F(new Jt(.3,.16,.35),n);return p.position.set(.3,.12,.45),s.add(i,r,o,...a,l,c,f,d,h,u,p),s.userData.fan=c,s.userData.nozzleLocal=new C(0,-.1,-1.7),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Yd(){let s=new ie,t=new kt({color:"#2f5fb0",roughness:.7}),e=new kt({color:"#c9ccd2",metalness:.7,roughness:.3}),n=new kt({color:"#ffcf4a",emissive:"#a87400",emissiveIntensity:.3}),i=new F(new Gt(.55,.55,.07,28),t),r=new F(new _e(.55,.045,8,32),e);r.rotation.x=Math.PI/2;let o=new F(new he(.14,16,10,0,Math.PI*2,0,Math.PI/2),e);o.position.y=.035,s.add(i,r,o);for(let a=0;a<8;a++){let l=a/8*Math.PI*2,c=new F(new Jt(.06,.02,.22),n);c.position.set(Math.sin(l)*.3,.045,Math.cos(l)*.3),c.rotation.y=l,s.add(c)}return s.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),s}function Ch(s=!1){let t=new ie,e=s?Ol():null,n=e?e.shell:new kt({color:"#2b2f36",metalness:.7,roughness:.3}),i=e?e.gold:new kt({color:"#8d96a3",metalness:.8,roughness:.25}),r=e?e.glow:new kt({color:"#ff8a1f",emissive:"#ff6a00",emissiveIntensity:.6}),o=new F(new Jt(.2,.22,.5),n);o.position.z=.05;let a=new F(new Jt(.16,.18,.22),r);a.position.set(-.16,-.04,0);let l=new F(new _e(.08,.018,6,14,Math.PI),n);l.position.set(0,.13,.05),l.rotation.y=Math.PI/2;let c=new F(new Jt(.07,.17,.09),n);c.position.set(0,-.16,-.08),c.rotation.x=-.25;let f=new ie;f.position.z=.3;for(let d=0;d<6;d++){let h=d/6*Math.PI*2,u=new F(new Gt(.022,.022,.8,8),i);u.rotation.x=Math.PI/2,u.position.set(Math.cos(h)*.06,Math.sin(h)*.06,.4),f.add(u)}for(let d of[.1,.55,.78]){let h=new F(new Gt(.095,.095,.05,14),n);h.rotation.x=Math.PI/2,h.position.z=d,f.add(h)}return t.add(o,a,l,c,f),t.userData.spin=f,t.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),t}function $d(){let s=new ie,t=new kt({color:"#1c1f2b",metalness:.6,roughness:.3}),e=new kt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),n=new kt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8}),i=new F(new Jt(.11,.16,.62),t);i.position.z=.12;let r=new F(new Gt(.035,.045,1,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,.9);let o=new F(new Gt(.06,.05,.12,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.42);let a=[.55,.75,.95].map(x=>{let m=new F(new _e(.055,.014,6,16),n);return m.position.set(0,.02,x),m}),l=new F(new Gt(.05,.05,.42,12),t);l.rotation.x=Math.PI/2,l.position.set(0,.15,.12);let c=new F(new Dn(.048,14),n);c.position.set(0,.15,.335);let f=new F(new Jt(.012,.02,.55),e);f.position.set(-.058,0,.12);let d=f.clone();d.position.x=.058;let h=new F(new Jt(.09,.14,.3),t);h.position.set(0,-.03,-.32);let u=new F(new Jt(.07,.17,.09),t);u.position.set(0,-.14,-.02),u.rotation.x=-.25;let p=new F(new Jt(.06,.16,.1),n);return p.position.set(0,-.13,.2),s.add(i,r,o,...a,l,c,f,d,h,u,p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Zd(){let s=new ie,t=new kt({color:"#e9eef5",metalness:.4,roughness:.25}),e=new kt({color:"#202833",metalness:.6,roughness:.35}),n=Gd("#3ee8ff",1.4),i=new F(new Jt(.16,.2,.75),t);i.position.z=.15;let r=new F(new Jt(.1,.06,.6),e);r.position.set(0,.13,.15);let o=new F(new Gt(.05,.065,.5,12),e);o.rotation.x=Math.PI/2,o.position.z=.75;let a=new F(new _e(.085,.022,8,18),n);a.position.z=.62;let l=a.clone();l.position.z=.78;let c=a.clone();c.position.z=.94;let f=new F(new Jt(.012,.05,.6),n);f.position.set(-.085,0,.15);let d=f.clone();d.position.x=.085;let h=new F(new Gt(.06,.06,.2,12),n);h.position.set(0,-.15,.05);let u=new F(new Jt(.08,.2,.1),e);u.position.set(0,-.14,-.12),u.rotation.x=-.3;let p=new F(new Jt(.12,.16,.3),t);return p.position.set(0,-.03,-.35),s.add(i,r,o,a,l,c,f,d,h,u,p),s.userData.muzzle=new C(0,0,1.02),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Ph(s="#ff4fd8"){let t=new ie,e=new kt({color:"#f2f4f8",metalness:.4,roughness:.25}),n=new kt({color:"#232a35",metalness:.6,roughness:.35}),i=Gd(s,1.5),r=new F(new Jt(.1,.13,.36),e);r.position.z=.1;let o=new F(new Gt(.035,.045,.12,10),i);o.rotation.x=Math.PI/2,o.position.z=.32;let a=new F(new _e(.06,.015,8,16),i);a.position.z=.22;let l=new F(new Jt(.012,.05,.28),i);l.position.set(0,.085,.1);let c=new F(new Jt(.07,.16,.09),n);return c.position.set(0,-.11,-.02),c.rotation.x=-.25,t.add(r,o,a,l,c),t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}function Kd(){let s=new ie,t=new kt({color:"#2b2f3a",metalness:.5,roughness:.4}),e=new kt({color:"#c9a227",metalness:.8,roughness:.3}),n=new kt({color:"#c7b6ff",emissive:"#8b5cff",emissiveIntensity:1.6,metalness:.3,roughness:.2}),i=new F(new Gt(.03,.035,1.7,8),t);i.rotation.x=Math.PI/2,i.position.z=.55;let r=new F(new he(.05,10,8),e);r.position.z=-.3;let o=new F(new Gt(.05,.05,.1,10),e);o.rotation.x=Math.PI/2,o.position.z=1.38;let a=new F(new _e(.42,.045,6,20,Math.PI*.62),n);return a.scale.set(1,1,.35),a.rotation.set(0,Math.PI/2,0),a.position.set(0,-.42,1.38),s.add(i,r,o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Jd(){let s=new ie,t=new kt({color:"#dfe6ee",metalness:.85,roughness:.25}),e=new kt({color:"#c9a227",metalness:.7,roughness:.35}),n=new kt({color:"#2f6f9f",roughness:.8}),i=new F(new Gt(.035,.035,.2,8),n);i.rotation.x=Math.PI/2;let r=new F(new he(.05,10,8),e);r.position.z=-.12;let o=new F(new Jt(.3,.05,.05),e);o.position.z=.11;let a=new F(new Jt(.07,.018,.85),t);a.position.z=.56;let l=new F(new Ve(.05,.14,4),t);return l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.scale.set(1,1,.26),l.position.z=1.05,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function jd(){let s=new ie,t=new kt({color:"#8a5a2b",roughness:.8}),e=new F(new Gt(.035,.04,.28,8),t);e.position.y=-.14;let n=new F(new Gt(.03,.035,.24,8),t);n.position.set(-.07,.09,0),n.rotation.z=.5;let i=n.clone();i.position.x=.07,i.rotation.z=-.5,s.add(e,n,i);let r=new C(-.13,.19,0),o=new C(.13,.19,0),a=new xe().setFromPoints([r,new C(0,.19,0),o]),l=new Wi(a,new bi({color:"#ff3d7f",linewidth:2}));s.add(l);let c=new F(new he(.06,8,6),new kt({color:"#5b3a1e"}));c.position.set(0,.19,0),s.add(c);let f=new F(new he(.07,8,6),new kt({color:"#9c9c9c",roughness:.9}));return c.add(f),s.userData={band:l,bandGeo:a,pouch:c,tipL:r,tipR:o,stone:f},s.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),s}function Qd(s,t){let e=s.userData,n=-.05-t*.55;e.pouch.position.set(0,.19-t*.05,n);let i=e.bandGeo.attributes.position.array;i[3]=0,i[4]=.19-t*.05,i[5]=n,e.bandGeo.attributes.position.needsUpdate=!0,e.stone.visible=t>.02}function tp(s){let t=new ie,e=[];for(let v=0;v<=24;v++){let E=v/24,b=E*Math.PI,M=Math.max(Math.sin(b)*6.2*(.7+.3*E),E<.35?1:.01),w=-Math.cos(b)*7.5;e.push(new It(M,w))}let n=new Dr(e,32),i=new F(n,new kt({map:ld(s),roughness:.55,side:we}));i.position.y=13.5,t.add(i);let r=new kt({map:wl(),roughness:.9}),o=new F(new Jt(2.4,1.2,2.4),r);o.position.y=.6,t.add(o);let a=new F(new _e(1.7,.1,6,4),new kt({color:"#6b4423"}));a.rotation.x=Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=1.2,t.add(a);let l=new bi({color:"#4a3b2a"});for(let[v,E]of[[-1.15,-1.15],[1.15,-1.15],[1.15,1.15],[-1.15,1.15]]){let b=new xe().setFromPoints([new C(v,1.2,E),new C(v*1.8,6.4,E*1.8)]);t.add(new Wi(b,l))}let c=new F(new Gt(.35,.35,.5,12),new kt({color:"#9aa0a6",metalness:.7,roughness:.3}));c.position.y=4.2,t.add(c);let f=new F(new Ve(.4,1.6,10),new Se({color:"#ffb703",transparent:!0,opacity:.85}));f.position.y=5.2,f.visible=!1,t.add(f);let d=DM(1.3);d.position.set(0,1,-1.6),t.add(d);let h=d.userData.fan,u=new kt({color:"#4a5560",metalness:.8,roughness:.35}),p=new ie;p.position.set(0,1.45,1.35);let x=new F(new Gt(.28,.34,.3,14),u),m=new ie;m.position.y=.25;let g=new F(new Gt(.13,.17,1.6,14),u);g.rotation.x=Math.PI/2,g.position.z=.7;let y=new F(new _e(.16,.05,8,16),new kt({color:"#ffd23f",metalness:.6,roughness:.4}));y.position.z=1.5;let _=new F(new he(.24,12,10),u);return m.add(g,y,_),p.add(x,m),t.add(p),t.traverse(v=>{v.isMesh&&(v.castShadow=!0)}),t.userData={env:i,flame:f,blower:d,fan:h,cannon:p,cannonPitch:m,muzzleLocal:new C(0,0,1.6),nozzleLocal:new C(0,1,-5.2)},t}function ep(){let s=new Cs;s.moveTo(0,-.35),s.bezierCurveTo(-.1,-.2,-.45,-.05,-.4,.18),s.bezierCurveTo(-.35,.4,-.08,.4,0,.22),s.bezierCurveTo(.08,.4,.35,.4,.4,.18),s.bezierCurveTo(.45,-.05,.1,-.2,0,-.35);let t=new Lr(s,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});t.center();let e=new F(t,new kt({color:"#ff2e63",roughness:.3,emissive:"#5a0010"}));e.castShadow=!0;let n=new ie;return n.add(e),e.position.y=1,e.scale.setScalar(1.3),n}function DM(s=1){let t=new ie,e=new kt({color:"#d7261e",roughness:.45}),n=new kt({color:"#1e1e1e",roughness:.5}),i=new kt({color:"#3a3a3a",roughness:.6}),r=new F(new Jt(.5,.55,.9),e),o=new F(new Gt(.33,.33,.52,20),e);o.rotation.z=Math.PI/2,o.position.set(0,-.08,.15);let a=new F(new Gt(.2,.2,.54,16),i);a.rotation.z=Math.PI/2,a.position.copy(o.position);let l=new F(new _e(.28,.06,8,16,Math.PI*1.1),e);l.rotation.y=Math.PI/2,l.position.set(0,.25,.35);let c=new F(new Gt(.07,.07,.36,10),n);c.rotation.x=Math.PI/2,c.position.set(0,.52,.38);let f=new F(new Jt(.42,.18,.5),n);f.position.set(0,-.36,.42);let d=new F(new Gt(.1,.15,2.2,16),n);d.rotation.x=Math.PI/2,d.position.z=-1.5;let h=new F(new Gt(.17,.17,.12,16),n);h.rotation.x=Math.PI/2,h.position.z=-.45;let u=new F(new _e(.11,.03,6,16),n);u.position.z=-2.6;let p=new F(new Jt(.56,.3,.05),new kt({color:"#555"}));return p.rotation.y=Math.PI/2,p.position.copy(o.position),t.add(r,o,a,l,c,f,d,h,u,p),t.scale.setScalar(s),t.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),t.userData={fan:p,nozzle:new C(0,0,-2.7)},t}var NM=30,HM=10.5,UM=9.5,FM=48,BM=64,ao=.3,OM=.45,zM=2.2,Ih=.55,zl=class{constructor(t,e,n,i){this.world=e,this.audio=n,this.particles=i,this.model=Bd(),t.add(this.model),this.sling=jd(),this.model.userData.armR.add(this.sling),this.sling.position.set(0,-.72,.06),this.sword=Jd(),this.model.userData.armR.add(this.sword),this.sword.position.set(0,-.72,.08),this.sword.rotation.x=.52,this.weapon="sword",this.rifle=Zd(),this.rifle.position.set(0,-.7,.02),this.rifle.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rifle),this.hyper=$d(),this.hyper.position.set(0,-.7,.02),this.hyper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hyper),this.fartGun=Vd(),this.fartGun.position.set(0,-.7,.04),this.fartGun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.fartGun),this.hsniper=Ah(),this.hsniper.position.set(0,-.7,.02),this.hsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hsniper),this.bsniper=Ah(!0),this.bsniper.position.set(0,-.7,.02),this.bsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.bsniper),this.rpg=Xd(),this.rpg.position.set(0,-.7,.02),this.rpg.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rpg),this.giga=Wd(),this.giga.position.set(0,-.7,.04),this.giga.rotation.x=Math.PI/2,this.model.userData.armR.add(this.giga),this.minigun=Ch(),this.minigun.position.set(0,-.7,.02),this.minigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.minigun),this.hminigun=Ch(!0),this.hminigun.position.set(0,-.7,.02),this.hminigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hminigun),this.miniSpin=0,this.shieldMesh=Yd(),this.shieldMesh.position.set(0,-.72,.12),this.shieldMesh.scale.setScalar(1.15),this.shieldMesh.rotation.x=Math.PI,this.model.userData.armL.add(this.shieldMesh),this.shieldMesh.visible=!1,this.shield=!1,this.pistolR=Ph("#ff4fd8"),this.pistolL=Ph("#3ee8ff");for(let[r,o]of[[this.pistolR,"armR"],[this.pistolL,"armL"]])r.position.set(0,-.7,.04),r.rotation.x=Math.PI/2,this.model.userData[o].add(r);this.scythe=Kd(),this.model.userData.armR.add(this.scythe),this.scythe.position.set(0,-.72,.06),this.scythe.rotation.x=.4,this.dashT=0,this.fireT=0,this.swingT=0,this.maxHearts=6,this.pos=new C,this.vel=new C,this.reset(new C,0)}reset(t,e){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.grounded=!1,this.jumps=0,this.hearts=this.maxHearts,this.hurtT=0,this.regenT=0,this.swimming=!1,this.dashT=0,this.prone=!1,this.balloon=null,this.animT=0,this.dizzy=0,this.squash=0,this.model.visible=!0,this.model.rotation.set(0,e,0),this.model.userData.inner.scale.set(1,1,1)}get alive(){return this.hearts>0}center(t=new C){return t.set(this.pos.x,this.pos.y+1.2,this.pos.z)}handPos(t=new C){return this.sling.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.sling.matrixWorld).add(new C(0,.2,0))}hit(t=1){return this.hurtT>0||this.hearts<=0?!1:(this.hearts=Math.max(0,this.hearts-t),this.hurtT=1,this.squash=1,!0)}dash(t,e,n,i){this.vel.set(t,Math.max(this.vel.y,e),n),this.dashT=i,this.grounded=!1,this.jumps=1,this.squash=.5}heal(t=1){this.hearts=Math.min(this.maxHearts,this.hearts+t)}update(t,e,n,i,r){let o=this.model.userData;if(this.hurtT>0&&(this.hurtT-=t),this.hearts<=0){this.dizzy+=t;let P=this.dizzy;this.model.rotation.y+=t*Math.max(0,10-P*6),this.model.rotation.x=Math.min(Math.PI/2,Math.max(0,P-1.2)*3),Math.random()<.3&&this.particles.puff(new C(this.pos.x+Math.sin(P*8)*.5,this.pos.y+2.3,this.pos.z+Math.cos(P*8)*.5),new C(0,.5,0),.12,.5,"#ffe74c"),this.model.position.copy(this.pos);return}if(this.balloon||this.ride){this.crouch=!1,this.grounded=!0,this.vel.set(0,0,0),this.animatePose(t,0,i,r,n);return}let a=-Math.sin(n),l=-Math.cos(n),c=Math.cos(n),f=-Math.sin(n),d=c*e.moveX+a*e.moveY,h=f*e.moveX+l*e.moveY,u=Math.hypot(d,h);u>1&&(d/=u,h/=u);let p=e.sprint?14:9;this.prone&&(this.swimming||!this.grounded)&&(this.prone=!1),(i||r>0)&&(p=6.5),this.swimming&&(p=4.5),this.prone&&(p=2.2),this.shield&&(p=Math.min(p,5)),this.crouch=!!e.crouch&&!this.swimming&&!this.prone,this.crouch&&(p=Math.min(p,3.5));let x=this.grounded||this.swimming?45:14,m=d*p,g=h*p;if(this.dashT>0)this.dashT-=t,Math.random()<.6&&this.particles.puff(this.pos.clone().add(new C(0,1,0)),new C(0,.2,0),.3,.35,"#b7a3ff");else{let P=Math.hypot(this.vel.x,this.vel.z)>p+1?x*.45:x;this.vel.x+=Math.max(-P*t,Math.min(P*t,m-this.vel.x)),this.vel.z+=Math.max(-P*t,Math.min(P*t,g-this.vel.z))}e.jump&&this.prone&&(this.prone=!1,e={...e,jump:!1}),e.jump&&(this.grounded||this.swimming?(this.vel.y=this.swimming?8:HM,this.grounded=!1,this.jumps=1,this.audio.jump()):this.jumps<2&&(this.vel.y=UM,this.jumps=2,this.audio.jump(),this.particles.dust(this.pos,6,"#ffffff"))),this.swimming||(this.vel.y-=NM*t);let y=this.vel.y,_=this.pos.x,v=this.pos.y,E=this.pos.z,b=this.crouch&&this.grounded&&this.vel.y<=0;if(this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-415,Math.min(415,this.pos.x)),this.pos.z=Math.max(-295,Math.min(295,this.pos.z)),this.world.collision.resolveCylinder(this.pos,OM,zM,this.vel,Ih),b){let P=this.world.collision,H=(k,Y)=>{let I=P.groundAt(k,Y,v,Ih).h;return I<v-.7?!1:!(I<Ie&&this.world.isInWater(k,Ie-.3,Y))};H(this.pos.x,this.pos.z)||(H(this.pos.x,E)?(this.pos.z=E,this.vel.z=0):H(_,this.pos.z)?(this.pos.x=_,this.vel.x=0):(this.pos.x=_,this.pos.z=E,this.vel.x=0,this.vel.z=0))}let M=this.grounded,w=this.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y,Ih),D=M?.6:.02;if(this.vel.y<=0&&this.pos.y<=w.h+D?(this.pos.y=w.h,w.collider&&w.collider.tag==="trampoline"?(this.vel.y=e.jumpHeld?BM:FM,this.grounded=!1,this.jumps=1,this.audio.boing(),w.collider.data.mesh.userData.wobble=1,this.squash=.8):(!M&&y<-8&&(this.audio.land(),this.particles.dust(this.pos,5),this.squash=Math.min(1,-y/30)),this.vel.y=0,this.grounded=!0,this.jumps=0)):this.pos.y>w.h+D&&(this.grounded=!1),this.swimming=!1,this.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)){let P=Ie-.9;if(this.pos.y<P+.3){!this.wasSwimming&&this.vel.y<-4&&(this.particles.splash(new C(this.pos.x,Ie,this.pos.z)),this.audio.splash(0)),this.swimming=!0,this.pos.y+=(P+Math.sin(this.animT*3)*.08-this.pos.y)*Math.min(1,t*6),this.vel.y<0&&(this.vel.y*=.8);let[H,k]=Nl(this.pos.x,this.pos.z);this.pos.x+=H*t,this.pos.z+=k*t,this.grounded=!1,this.jumps=0}}this.wasSwimming=this.swimming,i||r>0||this.prone?this.yaw=mi(this.yaw,n+Math.PI,Math.min(1,t*18)):u>.1&&(this.yaw=mi(this.yaw,Math.atan2(d,h),Math.min(1,t*12))),this.animatePose(t,Math.hypot(this.vel.x,this.vel.z),i,r,n)}animatePose(t,e,n,i,r){let o=this.model.userData;this.animT+=t*(2+e*1.6);let a=this.grounded&&!this.balloon?Math.sin(this.animT)*Math.min(1,e/6)*.9:0;o.legL.rotation.x=a,o.legR.rotation.x=-a,o.armL.rotation.x=-a*.6,!this.grounded&&!this.swimming&&!this.balloon&&(o.legL.rotation.x=-.5,o.legR.rotation.x=.3);let l=this.weapon==="blitz"||this.weapon==="pistols"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="minigun"||this.weapon==="hmini"||this.weapon==="bsniper";if(this.sword.visible=this.weapon==="sword",this.scythe.visible=this.weapon==="scythe",this.sling.visible=this.weapon!=="sword"&&this.weapon!=="scythe"&&!l,this.rifle.visible=this.weapon==="blitz",this.hyper.visible=this.weapon==="ear",this.fartGun.visible=this.weapon==="fart",this.giga.visible=this.weapon==="giga",this.hsniper.visible=this.weapon==="hsniper",this.rpg.visible=this.weapon==="rpg",this.minigun.visible=this.weapon==="minigun",this.hminigun.visible=this.weapon==="hmini",this.bsniper.visible=this.weapon==="bsniper",this.minigun.userData.spin.rotation.z+=this.miniSpin*t,this.hminigun.userData.spin.rotation.z+=this.miniSpin*t,this.miniSpin=Math.max(0,this.miniSpin-t*40),this.pistolR.visible=this.pistolL.visible=this.weapon==="pistols",this.fireT=Math.max(0,this.fireT-t),this.swingT>0){this.swingT=Math.max(0,this.swingT-t);let u=1-this.swingT/ao,p=u<.25?u/.25:1-(u-.25)/.75*.4;o.armR.rotation.set(-2.7+(u<.25?0:(u-.25)/.75)*2.3-(u<.25?(1-p)*.3:0),0,.25-u*.4)}else this.weapon==="sword"||this.weapon==="scythe"?(o.armR.rotation.set(a*.6-.35,0,.12),o.armL.rotation.z=-.12):l&&(n||this.fireT>0)?(o.armR.rotation.set(-Math.PI/2+.05,0,.05),this.weapon==="pistols"?o.armL.rotation.set(-Math.PI/2+.05,0,-.05):o.armL.rotation.set(-Math.PI/2+.3,0,-.45)):n||i>0?(o.armR.rotation.set(-Math.PI/2+.1,0,.1),o.armL.rotation.set(-Math.PI/2+.2,0,-.2)):(o.armR.rotation.set(a*.6,0,.12),o.armL.rotation.z=-.12);this.shieldMesh.visible=this.shield,this.shield&&o.armL.rotation.set(-Math.PI/2+.1,0,-.25);let c=this.prone?1:0;if(this.lieK=(this.lieK||0)+(c-(this.lieK||0))*Math.min(1,t*10),this.crouchK=(this.crouchK||0)+((this.crouch?1:0)-(this.crouchK||0))*Math.min(1,t*12),o.inner.rotation.x=this.lieK*Math.PI/2+this.crouchK*.35,o.inner.position.y=this.lieK*.3-this.crouchK*.25,this.prone){o.armR.rotation.set(-Math.PI+.08,0,.12),o.armL.rotation.set(-Math.PI+.25,0,-.3);let u=Math.sin(this.animT*1.5)*Math.min(1,e/2)*.35;o.legL.rotation.x=u,o.legR.rotation.x=-u}Qd(this.sling,i),this.squash=Math.max(0,this.squash-t*4);let f=Math.sin(this.squash*Math.PI)*.18;o.inner.scale.set(1+f,1-f,1+f);let d=this.hurtT>0&&Math.floor(this.hurtT*14)%2===0;for(let u of o.flashMats)u.emissive.setRGB(d?.5:0,d?.4:0,d?.1:0);let h=Math.hypot(this.vel.x,this.vel.z);o.cape.rotation.x=.12+Math.min(.9,h*.08+(this.grounded?0:.4))+Math.sin(this.animT*1.3)*.05,this.model.position.copy(this.pos),this.model.rotation.set(0,this.yaw,0)}};function mi(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*e}var kM=.55,GM=1.4,Ws=["#c9b26b","#d98c3a","#b84a3a","#8a9a5b","#d9c48a","#a3763d","#9b5d8a","#c2563d"],np=["#56603a","#6b5d3f","#4a5560","#5e4b3a","#3f4a3a"],ip=["#5d6b3f","#7a6a48","#55606b","#6b5440","#4b5a48"],VM={kleinwichtel:{scale:.6,speed:5.2,range:0,cd:[9,9],shots:1,heartMul:.5,stars:1},wichtel:{scale:1,speed:3.2,range:42,cd:[2.2,3.6],shots:1,heartMul:1,stars:1},flitzer:{scale:.8,speed:6.5,range:36,cd:[1.6,2.6],shots:1,heartMul:.7,stars:1},dicker:{scale:1.35,speed:2,range:46,cd:[3,4.2],shots:3,heartMul:1.8,stars:2},spaeher:{scale:.9,speed:3.6,range:70,cd:[1.8,2.8],shots:1,heartMul:.8,stars:2},boss:{scale:2.3,speed:2.6,range:90,cd:[1.1,1.9],shots:5,heartMul:2,stars:10}};function WM(){let s=document.createElement("canvas");s.width=256,s.height=64;let t=new xn(s);t.colorSpace=De;let e=new Gi(new Ei({map:t,transparent:!0,depthTest:!1}));return e.renderOrder=10,e.scale.set(2.4,.6,1),e.userData={c:s,tex:t,last:-1},e}function XM(s,t,e){let n=s.userData,i=t*1e3+e;if(n.last===i)return;n.last=i;let r=n.c.getContext("2d");r.clearRect(0,0,256,64);let o=(a,l,c,f)=>{r.beginPath(),r.moveTo(a,l+c*.3),r.bezierCurveTo(a,l,a-c*.5,l,a-c*.5,l+c*.3),r.bezierCurveTo(a-c*.5,l+c*.6,a,l+c*.8,a,l+c),r.bezierCurveTo(a,l+c*.8,a+c*.5,l+c*.6,a+c*.5,l+c*.3),r.bezierCurveTo(a+c*.5,l,a,l,a,l+c*.3),r.fillStyle=f,r.fill(),r.lineWidth=3,r.strokeStyle="#ffffff",r.stroke()};if(e<=8){let l=e*30;for(let c=0;c<e;c++){let f=128-l/2+c*30+13;o(f,14,26,c<Math.ceil(t)?c<Math.floor(t)?"#ff2e63":"#ff9eb5":"rgba(60,60,60,0.5)")}}else{o(80,10,40,"#ff2e63"),r.font="bold 40px sans-serif",r.fillStyle="#ffffff",r.strokeStyle="#000",r.lineWidth=6;let a=`${Math.ceil(t)}/${e}`;r.strokeText(a,108,46),r.fillText(a,108,46)}n.tex.needsUpdate=!0}var kl=class{constructor(t,e,n,i={}){this.game=t,this.type=e,this.cfg=VM[e],this.isBoss=e==="boss",this.mega=this.isBoss&&!!i.mega;let r=t.scaling;this.damage=r.enemyDamage*(this.isBoss?1.5:e==="dicker"?1.25:e==="kleinwichtel"?.5:1),this.accuracy=r.accuracy;let o=Math.random,a=Math.max(1,Math.round(r.enemyHearts*this.cfg.heartMul)),l;if(this.isBoss){let c=i.chambers||3;l=[{pos:[0,.85,.15],r:.62},{pos:[0,1.05,-.5],r:.5},{pos:[-.62,1.2,0],r:.36},{pos:[.62,1.2,0],r:.36},{pos:[0,2.25,0],r:.33},{pos:[0,.45,-.45],r:.35}].slice(0,c).map((d,h)=>({...d,color:this.mega?["#ffd23f","#2b2b2b"][h%2]:Ws[h*3%Ws.length],hp:a*(this.mega?2:1)}))}else l=[{pos:[0,.82,0],r:.6,hp:a,color:Ws[o()*Ws.length|0]}];this.root=Od({chambers:l,helmet:this.mega?"#1a1a1a":this.isBoss?"#b8962e":np[o()*np.length|0],cloth:this.mega?"#2a2a2e":this.isBoss?"#6b1f2a":ip[o()*ip.length|0],pants:this.mega?"#141416":void 0,plume:this.mega?"#ffd23f":this.isBoss?"#e63946":null,foam:this.mega?"#ff2f2f":void 0}),this.scale=this.cfg.scale*(i.scale||1),this.root.scale.setScalar(this.scale),this.u=this.root.userData,this.chambers=this.u.chambers,this.maxHearts=this.chambers.reduce((c,f)=>c+f.maxHp,0),t.scene.add(this.root),this.ice=new F(new Jt(1.6,2.5,1.6),new kt({color:"#bdf0ff",transparent:!0,opacity:.45,roughness:.05,metalness:.1})),this.ice.position.y=1.15,this.ice.visible=!1,this.root.add(this.ice),this.frozenT=0,this.slowT=0,this.hp=WM(),t.scene.add(this.hp),this.isBoss&&(this.hp.visible=!1),this.pos=n.clone(),this.home=n.clone(),this.vel=new C,this.yaw=o()*Math.PI*2,this.mode=i.mode||"walk",this.cooldown=1.5+o()*2,this.state="idle",this.t=o()*10,this.flinch=0,this.fleeT=0,this.removed=!1,this.strafe=o()<.5?1:-1,this.minionT=8,this.opts=i,this.mode==="boat"?(this.vehicle=zd(Ws[o()*Ws.length|0]),t.scene.add(this.vehicle),this.riverS=i.riverS??0,this.riverDir=1):this.mode==="fly"&&(this.vehicle=kd(),t.scene.add(this.vehicle),this.flyCenter=n.clone(),this.flyR=i.flyR||45,this.flyH=i.flyH||38,this.flyA=0)}get alive(){return this.state!=="flee"&&this.state!=="gone"}get hearts(){return this.chambers.reduce((t,e)=>t+Math.max(0,e.hp),0)}chamberWorld(t,e){return t.mesh.getWorldPosition(e)}testHit(t,e=.7){if(!this.alive||t.distanceToSquared(this.pos)>64*this.scale*this.scale)return null;let n=this._tmp||(this._tmp=new C),i=this.root.worldToLocal(n.copy(t)),r=()=>{let f=null,d=1/0,h=new C;for(let u of this.chambers){if(!u.alive)continue;let p=this.chamberWorld(u,h).distanceToSquared(t);p<d&&(d=p,f=u)}return f},o=e/this.scale,a=i.x,l=i.y-1.32,c=i.z;if(a*a+l*l+c*c<(.3+o)*(.3+o)){let f=r();return f?{chamber:f,zone:"head"}:null}if(i.y>-.1&&i.y<.42&&Math.hypot(i.x,i.z)<.32+o){let f=r();return f?{chamber:f,zone:"legs"}:null}for(let f of this.chambers){if(!f.alive)continue;this.chamberWorld(f,n);let d=f.r*this.scale*f.mesh.scale.x+e;if(n.distanceToSquared(t)<d*d)return{chamber:f,zone:"body"}}return null}applyHit(t,e,n){let i=this.game;this.mega&&(e*=.5),t.hp-=e,t.wobble=1,this.flinch=.35,this.state="fight";let r=this.chamberWorld(t,new C),o=r.distanceTo(i.player.pos);if(t.hp<=0)t.alive=!1,t.mesh.visible=!1,i.particles.confetti(r,this.isBoss?140:90,this.isBoss?12:9,[t.mat.color.getStyle(),"#ffffff","#ffe74c","#ff70a6","#35a7ff"]),i.audio.pop(o),i.input.rumble(.4,.8,140),this.chambers.some(a=>a.alive)||this.defeat(n);else{i.audio.squeak(o),i.audio.hiss(o);for(let a=0;a<6;a++)i.particles.puff(r,new C((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3),.2,.5)}if(n){let a=n.clone().setY(0).normalize().multiplyScalar(this.isBoss?1:4);this.vel.x+=a.x,this.vel.z+=a.z}}defeat(){this.state="flee",this.fleeT=this.isBoss?3:2.2,this.hp.visible=!1,this.game.onEnemyDefeated(this)}update(t){let e=this.game,n=e.player;if(this.t+=t,this.state==="gone")return;for(let d of this.chambers){if(!d.alive)continue;let h=.55+.45*Math.max(0,d.hp)/d.maxHp;d.wobble=Math.max(0,d.wobble-t*3);let u=Math.sin(d.wobble*20)*d.wobble*.15;d.mesh.scale.set(h*(1+u),h*.92*(1-u),h*(1+u))}let i=new C().subVectors(n.pos,this.pos),r=i.length(),o=Math.hypot(i.x,i.z);if(this.state==="flee"){this.fleeT-=t;let d=Math.atan2(-i.x,-i.z);if(this.yaw=mi(this.yaw,d,t*8),this.mode==="walk"||this.mode==="static"){this.pos.x+=Math.sin(this.yaw)*7*t,this.pos.z+=Math.cos(this.yaw)*7*t,e.world.collision.resolveCylinder(this.pos,.5*this.scale,1.6*this.scale,null,.5);let h=e.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6);h.h<this.pos.y-.1?this.pos.y=Math.max(h.h,this.pos.y-9*t):this.pos.y=h.h}else this.mode==="fly"&&(this.pos.y+=t*6,this.vehicle.position.copy(this.pos).add(new C(0,-.2,0)),this.vehicle.userData.hull.scale.y=Math.max(.2,this.vehicle.userData.hull.scale.y-t*.3));if(this.u.armL.rotation.z=-2.6+Math.sin(this.t*25)*.3,this.u.armR.rotation.z=2.6-Math.sin(this.t*25)*.3,this.animateLegs(t,7),this.fleeT<=0){for(let h=0;h<18;h++)e.particles.puff(this.pos.clone().add(new C(0,1,0)),new C((Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6),.6,.8);this.remove();return}this.sync();return}if(this.frozenT>0){this.frozenT-=t,this.ice.visible=!0,this.sync();return}if(this.ice.visible=!1,this.blindT>0){if(this.blindT-=t,!this.stars){this.stars=new ie;let h=new Se({color:"#fff35c"});for(let u=0;u<4;u++){let p=new F(new Nr(.11,0),h);p.position.set(Math.cos(u*Math.PI/2)*.42,0,Math.sin(u*Math.PI/2)*.42),this.stars.add(p)}this.stars.position.y=1.85,this.root.add(this.stars)}this.stars.visible=!0,this.stars.rotation.y+=t*7,this.windT=0;let d=this.state;this.state="idle",this.mode==="walk"&&this.walk(t*1.6,i,o),this.state=d,this.yaw+=Math.sin(this.t*9)*t*3,this.u.armL.rotation.z=-1.2+Math.sin(this.t*12)*.4,this.u.armR.rotation.z=1.2-Math.sin(this.t*12)*.4,this.sync();return}this.stars&&this.stars.visible&&(this.stars.visible=!1,this.u.armL.rotation.z=-.5,this.u.armR.rotation.z=.5);let a=1;this.slowT>0&&(this.slowT-=t,a=.5,Math.random()<.15&&e.particles.puff(this.pos.clone().add(new C((Math.random()-.5)*.8*this.scale,.2,(Math.random()-.5)*.8*this.scale)),new C(0,-.5,0),.18,.6,"#f2a33a"));let l=t*a,c=this.isBoss?110:60;r<c&&n.alive&&(this.state="fight"),this.mode==="walk"?this.walk(l,i,o):this.mode==="static"?this.state==="fight"?this.yaw=mi(this.yaw,Math.atan2(i.x,i.z),l*5):this.yaw+=l*.3:this.mode==="boat"?this.boat(l,i):this.mode==="fly"&&this.fly(l,i),this.flinch>0&&(this.flinch-=t);let f=this.mode==="walk";if(f&&this.state==="fight"&&n.alive){this.meleeCd=(this.meleeCd||0)-l;let d=this.meleeReach(),h=Math.abs(n.pos.y-this.pos.y);if(this.windT>0){if(this.windT-=l,this.u.armR.rotation.x=-2.8,this.windT<=0){if(this.throwT=1,this.meleeCd=GM/e.scaling.fireRate,o<d+.4&&h<1.8*this.scale){e.hurtPlayer(this.damage,n.center());let u=new C(i.x,0,i.z).normalize().multiplyScalar(7);n.vel.x+=u.x,n.vel.z+=u.z,n.vel.y+=4}e.audio.squeak(r)}}else this.meleeCd<=0&&o<d&&h<1.8*this.scale&&this.flinch<=0&&(this.windT=kM)}if(this.state==="fight"&&n.alive&&!f&&(this.cooldown-=l*(this.flinch>0?.3:1),this.cooldown<=0&&r<this.cfg.range*(e.scaling.rangeMul||1)&&(this.tryShoot(r)?this.cooldown=this.cfg.cd[0]+Math.random()*(this.cfg.cd[1]-this.cfg.cd[0]):this.cooldown=.5,this.cooldown/=e.scaling.fireRate),this.isBoss&&this.opts.minions&&(this.minionT-=t,this.minionT<=0&&(this.minionT=14,e.enemies.filter(d=>d.alive&&!d.isBoss).length<6))))for(let d=0;d<2;d++){let h=this.pos.clone().add(new C((Math.random()-.5)*8,0,(Math.random()-.5)*8));this.mode!=="walk"&&h.copy(e.world.spots.street[Math.random()*e.world.spots.street.length|0]),h.y=e.world.collision.groundAt(h.x,h.z,h.y+3,3).h,e.spawnEnemy("flitzer",h)}this.throwT=Math.max(0,(this.throwT||0)-t*3),this.windT>0||(this.u.armR.rotation.x=-this.throwT*2.5),this.sync()}meleeReach(){return 1.3+.55*this.scale}animateLegs(t,e){let n=Math.sin(this.t*(4+e*1.5))*Math.min(1,e/3)*.8;this.u.legL.rotation.x=n,this.u.legR.rotation.x=-n}walk(t,e,n){let i=this.game,r=0,o=0,a=this.cfg.speed*(i.scaling.speedMul||1);if(this.state==="fight"){let h=e.x/(n||1),u=e.z/(n||1),p=this.meleeReach()*.8,x=0;n>p?x=1:n<p*.5&&(x=-.5),Math.sin(this.t*.4)>.9&&(this.strafe*=-1);let m=n>6?this.strafe*.35:0;r=h*x+-u*m,o=u*x+h*m,this.yaw=mi(this.yaw,Math.atan2(e.x,e.z),t*6);let g=this.home.x-this.pos.x,y=this.home.z-this.pos.z;Math.hypot(g,y)>(this.isBoss?40:30)&&(r=g,o=y)}else{let h=Math.sin(this.t*.3+this.home.x)*Math.PI;r=Math.cos(h)*.3,o=Math.sin(h)*.3;let u=this.home.x-this.pos.x,p=this.home.z-this.pos.z;Math.hypot(u,p)>6&&(r=u*.1,o=p*.1),Math.hypot(r,o)>.05&&(this.yaw=mi(this.yaw,Math.atan2(r,o),t*3))}let l=Math.hypot(r,o);l>1&&(r/=l,o/=l);let c=this.state==="fight"?a:a*.4;this.vel.x+=(r*c-this.vel.x)*Math.min(1,t*5),this.vel.z+=(o*c-this.vel.z)*Math.min(1,t*5),this.vel.y-=30*t,this.pos.addScaledVector(this.vel,t);let f=i.world.collision;f.resolveCylinder(this.pos,.55*this.scale,1.7*this.scale,this.vel,.5);let d=f.groundAt(this.pos.x,this.pos.z,this.pos.y,.55);if(this.pos.y<=d.h+.3&&this.vel.y<=0&&(this.pos.y=d.h,this.vel.y=0),i.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)&&this.pos.y<Ie){this.pos.y=Ie-.4+Math.sin(this.t*2)*.1,this.vel.y=0;let[h,u]=Nl(this.pos.x,this.pos.z);this.pos.x+=h*t,this.pos.z+=u*t,this.home.copy(this.pos)}this.animateLegs(t,Math.hypot(this.vel.x,this.vel.z))}boat(t,e){let n=this.opts;this.riverS+=t*5*this.riverDir,this.riverS>(n.sMax??120)&&(this.riverDir=-1),this.riverS<(n.sMin??-120)&&(this.riverDir=1);let i=n.side??95,r=Math.sin(this.t*.5)*5;this.pos.set(this.riverS,Ie+.4,i+r),this.vehicle.position.set(this.pos.x,Ie-.1+Math.sin(this.t*2)*.1,this.pos.z),this.vehicle.rotation.y=this.riverDir>0?Math.PI/2:-Math.PI/2,this.vehicle.rotation.z=Math.sin(this.t*1.7)*.05,this.yaw=mi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}fly(t,e){this.flyA+=t*(this.isBoss?.12:.18);let n=this.flyCenter;this.pos.set(n.x+Math.cos(this.flyA)*this.flyR,this.flyH+Math.sin(this.t*.7)*4,n.z+Math.sin(this.flyA)*this.flyR*.7),this.vehicle.position.set(this.pos.x,this.pos.y-.2,this.pos.z),this.vehicle.rotation.y=-this.flyA,this.yaw=mi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}tryShoot(t){let e=this.game,n=e.world.collision,i=this.pos.clone().add(new C(0,1.3*this.scale+.6,0)),r=e.player.center(),o=Math.min(1.2,t/25);r.addScaledVector(e.player.vel.clone().setY(0),o*.6);let a=(.6+t*.045)*this.accuracy,l=[Math.max(.5,t/20),Math.max(1,t/11),Math.max(1.6,t/7)];for(let c of l){let f=r.clone().add(new C((Math.random()-.5)*a,(Math.random()-.5)*a*.5,(Math.random()-.5)*a)),d=new C().subVectors(f,i).divideScalar(c);d.y+=.5*Gs*c;let h=!0;for(let p=1;p<10;p++){let x=c*p/10,m=i.x+d.x*x,g=i.y+d.y*x-.5*Gs*x*x,y=i.z+d.z*x;if(n.pointBlocked(m,g,y)){h=!1;break}}if(!h)continue;let u=this.cfg.shots;for(let p=0;p<u;p++){let x=d.clone();if(u>1){let g=(p-(u-1)/2)*.09,y=Math.cos(g),_=Math.sin(g);x.set(d.x*y-d.z*_,d.y,d.x*_+d.z*y)}let m=e.projectiles.spawn("enemy",i,x,0);m.damage=this.damage}return e.audio.enemyShoot(t),this.throwT=1,!0}return!1}sync(){this.root.position.copy(this.pos),this.mode==="boat"&&(this.root.position.y=this.vehicle.position.y+.15),this.mode==="fly"&&(this.root.position.y=this.vehicle.position.y+.1),this.root.rotation.y=this.yaw;let t=this.flinch>0?Math.sin(this.flinch*30)*.1:0;this.u.inner.rotation.z=t,this.u.inner.position.y=Math.abs(Math.sin(this.t*3))*.05,this.hp.position.set(this.pos.x,this.root.position.y+(this.isBoss?3.2:2.3)*this.scale,this.pos.z),XM(this.hp,this.hearts,this.maxHearts),this.root.updateMatrixWorld(!0)}remove(){if(this.removed)return;this.removed=!0,this.state="gone";let t=this.game.scene;t.remove(this.root),t.remove(this.hp),this.vehicle&&t.remove(this.vehicle)}};var Gl=class{constructor(t){this.game=t,this.model=qd(),t.scene.add(this.model),this.pos=new C,this.vel=new C,this.yaw=0,this.occupied=!1,this.t=0,this.ring=new F(new hi(1.3,1.6,32),new Se({color:"#ff8a1f",transparent:!0,opacity:.8,side:we})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}place(t,e,n,i){let r=this.game.world.collision.groundAt(t,n,e+2,4);this.pos.set(t,r.h,n),this.vel.set(0,0,0),this.yaw=i}floor(){let t=this.game,e=t.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.6,.8).h;return t.world.isInWater(this.pos.x,Ie-.5,this.pos.z)&&(e=Math.max(e,Ie)),e}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=!1;if(this.occupied&&e){let f=-Math.sin(n),d=-Math.cos(n),h=Math.cos(n),u=-Math.sin(n),p=h*e.moveX+f*e.moveY,x=u*e.moveX+d*e.moveY,m=Math.hypot(p,x);m>1&&(p/=m,x/=m);let g=e.sprint?30:18,y=Math.min(1,t*3);this.vel.x+=(p*g-this.vel.x)*y,this.vel.z+=(x*g-this.vel.z)*y,o=m>.1;let _=n+Math.PI-this.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),this.yaw+=_*Math.min(1,t*6);let v=e.ascend?10:e.descend?-10:0;this.vel.y+=(v-this.vel.y)*Math.min(1,t*4),e.ascend&&(o=!0)}else this.vel.x*=1-Math.min(1,t*4),this.vel.z*=1-Math.min(1,t*4),this.vel.y-=30*t;this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-410,Math.min(410,this.pos.x)),this.pos.z=Math.max(-290,Math.min(290,this.pos.z)),this.pos.y>140&&(this.pos.y=140,this.vel.y=Math.min(0,this.vel.y)),r.resolveCylinder(this.pos,.8,2.6,this.vel,.6);let a=this.floor()+(this.occupied?.5:0);this.pos.y<a&&(this.pos.y=a,this.vel.y<0&&(this.vel.y=0));let l=this.occupied?Math.sin(this.t*7)*.04:0;this.model.position.set(this.pos.x,this.pos.y+l,this.pos.z),this.model.rotation.set(this.occupied?-Math.hypot(this.vel.x,this.vel.z)*.006:0,this.yaw,this.occupied?Math.sin(this.t*5)*.03:0);let c=this.model.userData;if(c.fan.rotation.z+=t*(this.occupied?70:0),this.occupied&&(i.audio.blowerSound(!0,o?1:.5),Math.random()<.8)){this.model.updateMatrixWorld(!0);let f=c.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld);i.particles.puff(f,new C((Math.random()-.5)*3,-6,(Math.random()-.5)*3),.35,.4,"#f1faee"),Math.random()<.12&&i.particles.confetti(f,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3}seat(t){return t.set(this.model.position.x,this.model.position.y+.62,this.model.position.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var sp=[["#ff5964","#ffe74c","#35a7ff","#6bf178"],["#ff9f1c","#ffffff","#c77dff","#2ec4b6"],["#e63946","#ffd166","#ffffff","#06d6a0"]],Vl=class{constructor(t,e,n,i=0){this.game=t,this.model=tp(sp[i%sp.length]),t.scene.add(this.model);let r=t.world.collision.groundAt(e,n,200,300).h;this.pos=new C(e,r,n),this.vel=new C,this.yaw=0,this.battery=1,this.occupied=!1,this.t=Math.random()*10,this.burnT=0,this.ring=new F(new hi(2.4,2.9,40),new Se({color:"#ffe74c",transparent:!0,opacity:.8,side:we})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}aimCannon(t){let e=this.model.userData,n=Math.atan2(t.x,t.z);e.cannon.rotation.y=n-this.model.rotation.y,e.cannonPitch.rotation.x=-Math.asin(Math.max(-.95,Math.min(.95,t.y)))}muzzleWorld(){let t=this.model.userData;return t.cannonPitch.updateWorldMatrix(!0,!1),t.muzzleLocal.clone().applyMatrix4(t.cannonPitch.matrixWorld)}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=this.model.userData,a=!1,l=!1;if(this.occupied){let x=-Math.sin(n),m=-Math.cos(n),g=Math.cos(n),y=-Math.sin(n),_=g*e.moveX+x*e.moveY,v=y*e.moveX+m*e.moveY,E=Math.hypot(_,v);if(E>1&&(_/=E,v/=E),E>.1&&this.battery>0){a=!0,this.vel.x+=_*13*t,this.vel.z+=v*13*t;let M=Math.atan2(_,v)-this.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),this.yaw+=M*Math.min(1,t*3),this.battery=Math.max(0,this.battery-t/90*E)}e.ascend&&this.battery>0?(l=!0,this.vel.y=Math.min(7,this.vel.y+10*t),this.battery=Math.max(0,this.battery-t/160)):e.descend?this.vel.y=Math.max(-7,this.vel.y-10*t):this.vel.y+=((this.battery>0?-.4:-1.8)-this.vel.y)*Math.min(1,t*1.5)}else this.vel.x*=1-t*1.5,this.vel.z*=1-t*1.5,this.vel.y+=(-2-this.vel.y)*Math.min(1,t*2);let c=1-t*.6;this.vel.x*=c,this.vel.z*=c;let f=Math.hypot(this.vel.x,this.vel.z);f>15&&(this.vel.x*=15/f,this.vel.z*=15/f),this.pos.addScaledVector(this.vel,t),this.pos.y>130&&(this.pos.y=130,this.vel.y=Math.min(0,this.vel.y)),this.pos.x=Math.max(-400,Math.min(400,this.pos.x)),this.pos.z=Math.max(-280,Math.min(280,this.pos.z));let d=new C(this.pos.x,this.pos.y+6,this.pos.z);r.resolveCylinder(d,5.5,14,this.vel,0),this.pos.x=d.x,this.pos.z=d.z,r.resolveCylinder(this.pos,1.5,1.3,this.vel,.6);let u=r.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6).h;i.world.isInWater(this.pos.x,Ie-.5,this.pos.z)&&(u=Math.max(u,Ie)),this.grounded=!1,this.pos.y<=u&&(this.pos.y=u,this.vel.y<0&&(this.vel.y=0),this.vel.x*=1-t*3,this.vel.z*=1-t*3,this.grounded=!0),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw;let p=this.grounded?0:Math.sin(this.t*.9)*.03;if(this.model.rotation.z=p-(a?.04:0),o.env.rotation.y+=t*.05,o.flame.visible=l&&Math.random()<.9,o.flame.scale.setScalar(.8+Math.random()*.5),o.fan.rotation.x+=t*(a?60:2),this.burnT-=t,l&&this.burnT<=0&&(i.audio.burner(),this.burnT=.35),this.occupied&&i.audio.blowerSound(a,1),a&&Math.random()<.7){let x=o.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld),m=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(10);i.particles.puff(x,m.add(new C((Math.random()-.5)*2,(Math.random()-.5)*2,0)),.35,.5,"#f1faee"),Math.random()<.15&&i.particles.confetti(x,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3,this.model.updateMatrixWorld(!0)}seat(t){return t.set(this.pos.x,this.pos.y+.25,this.pos.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var Wl=class{constructor(t,e){this.cam=t,this.col=e,this.yaw=0,this.pitch=-.15,this.forward=new C(0,0,-1),this.dist=6,this.shoulder=.9,this.fov=65,this.pivot=new C,this.shake=0}update(t,e,n,i,r=1){let o=(i==="scope"?.55:i==="aim"?1.5:2.8)*r;this.yaw-=n.lookX*o*t,this.pitch-=n.lookY*o*.75*t;let a=i==="scope"?.25:i==="aim"?.6:1;this.yaw-=n.mouseLookX*a,this.pitch-=n.mouseLookY*a,this.pitch=Math.max(-1.25,Math.min(1.1,this.pitch));let l=6.2,c=.75,f=1.75,d=65;i==="aim"&&(l=3.2,c=1,d=55),i==="scope"&&(l=.4,c=.25,d=16,f=1.8),i==="balloon"&&(l=17,c=0,f=4,d=68),this.prone&&i!=="balloon"&&(f=i==="scope"?.55:.85,i!=="scope"&&(l=Math.min(l,4.5))),this.heightS=(this.heightS??f)+(f-(this.heightS??f))*Math.min(1,t*8),f=this.heightS;let h=Math.min(1,t*9);this.dist+=(l-this.dist)*h,this.shoulder+=(c-this.shoulder)*h,this.fov+=(d-this.fov)*Math.min(1,t*12),this.pivot.set(e.x,e.y+f,e.z);let u=Math.cos(this.pitch),p=Math.sin(this.pitch),x=new C(-Math.sin(this.yaw)*u,p,-Math.cos(this.yaw)*u),m=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this.pivot.clone().addScaledVector(m,this.shoulder),y=g.clone().addScaledVector(x,-this.dist),_=this.col.segmentFree(g.x,g.y,g.z,y.x,y.y,y.z,14),v=Math.max(.3,this.dist*_-.25),E=g.clone().addScaledVector(x,-v),b=this.col.terrain(E.x,E.z);E.y<b+.4&&(E.y=b+.4),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),E.x+=(Math.random()-.5)*this.shake*.4,E.y+=(Math.random()-.5)*this.shake*.4),this.cam.position.copy(E),this.cam.lookAt(E.clone().add(x)),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix()),this.forward=x}};var rp=["","I","II","III","IV","V","VI","VII"],Lh=[{name:"Dorfplatz",boss:"Dorfvogt Ruedi",intro:"Die Soldaten haben das gr\xF6sste Dorf besetzt. Lass ihre Gummi-R\xFCstungen platzen!",spots:["street","street","square"]},{name:"Alte Br\xFCcke",boss:"Br\xFCckenwart B\xE4nz",intro:"Auf der alten Steinbr\xFCcke wird es eng. F\xE4llst du in den Fluss \u2013 schwimmen geht!",spots:["bridge","bank","street"],bridge:!0},{name:"\xDCber den D\xE4chern",boss:"Dachdecker Dario",intro:"Sp\xE4her auf den D\xE4chern! Spring auf die Sprungpilze, um nach oben zu kommen.",spots:["roof","roof","street"],forceSpaeher:3},{name:"Wachturm",boss:"Turmw\xE4chter Toni",intro:"Rund um den alten Wachturm hat sich eine Soldaten-Armee verschanzt.",spots:["street","roof","street"]},{name:"Flussufer",boss:"Kapit\xE4nin K\xE4thi",intro:"Am Flussufer wimmelt es von Soldaten. Schnapp dir den Ballon mit Bordgesch\xFCtz!",spots:["bank","street","bridge"],balloon:!0},{name:"Ruinenfeld",boss:"Steinriese Max",intro:"Zwischen den alten Ruinen lauert der Steinriese mit seinen Soldaten.",spots:["street","street","roof"]},{name:"Waldlichtung",boss:"Pilzk\xF6nigin Fritzi",intro:"Tief im Wald tanzen die Soldaten um die Sprungpilze. Der Ballon hilft!",spots:["street","street","roof"],balloon:!0},{name:"Festung",boss:"Gummik\xF6nig Kuno",intro:"Das grosse Finale in der Festung auf dem H\xFCgel. Der K\xF6nig ruft st\xE4ndig Verst\xE4rkung!",spots:["street","square","roof"],minions:!0,bonusChambers:1}],ts=null;function op(s){ts=s}function Dh(s){let t=s<=50?s:50+10*Math.log2(s/50);return{enemyHearts:1+(t-1)/3,enemyDamage:Math.min(3,.5*(1+Math.floor((t-1)/5))),accuracy:Math.max(.7,2-t*.026),fireRate:1+t*.008,speedMul:Math.min(1.5,1+t*.006),rangeMul:1+t*.004}}function lo(s){let t=(s-1)%Lh.length,e=Math.floor((s-1)/Lh.length)+1,n=Lh[t],i=Math.min(40,10+Math.floor(s*.5)),r=["wichtel"];s>=3&&r.push("flitzer"),s>=4&&r.push("spaeher"),s>=6&&r.push("dicker");let o=Math.min(6,3+Math.floor(Math.min(e-1,10)/2)+(n.bonusChambers||0)+(t===3||t===5?1:0)),a=!!n.balloon||s%3===0;return{L:s,theme:t,round:e,name:`${n.name}${e>1?" "+(e<rp.length?rp[e]:e):""}`,mega:s%10===0,bossName:s%10===0?"General Goliath \u{1F480}":n.boss+(e>1?` (${e}. Runde)`:""),intro:n.intro,start:ts?ts[t].start:[0,0],region:ts?ts[t].region:{c:[0,0],r:300},spots:n.spots,count:i,small:Math.min(25,6+Math.floor(s*.4)),types:r,forceSpaeher:n.forceSpaeher||0,boss:{near:ts?ts[t].boss:[0,0],bridge:!!n.bridge,minions:!!n.minions||s%10===0,chambers:s%10===0?6:o,mega:s%10===0},balloon:a,hearts:Math.min(8,2+Math.floor(s/10)),seed:s*7919}}var ap="finalnight-save-v1";function lp(){let s={unlocked:1,stars:0,sniper:!1,ar:!1,blitz:!1,pistols:!1,scythe:!1,ear:!1,allies:0,giga:!1,fart:!1,hsniper:!1,rpg:!1,minigun:!1,hmini:!1,bsniper:!1,ammo:0,stones:{eis:0,klebe:0,magnet:0},extraHearts:0,stonePower:0,sniperPower:0,best:{},music:!0,world:"fantasy",totalStars:0};try{let t=JSON.parse(localStorage.getItem(ap)||"{}");return{...s,...t,stones:{...s.stones,...t.stones||{}}}}catch{return s}}function cp(s){try{localStorage.setItem(ap,JSON.stringify(s))}catch{}}var Xl=[{id:"sniper",name:"Sniper-Schleuder",icon:"\u{1F3AF}",desc:"Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad \u2191 / Taste 3.",cost:()=>1e3,owned:s=>s.sniper,can:s=>!s.sniper,buy:s=>{s.sniper=!0,s.ammo+=100}},{id:"ar",name:"AR \u2013 Schnellfeuer-Schleuder",icon:"\u26A1",desc:"Automatisch, 8 Schuss/s: 1 Sekunde draufhalten l\xE4sst die R\xFCstung jedes Soldaten platzen. Inkl. 100 Schuss. D-Pad \u2191 / Taste 4.",cost:()=>1e3,owned:s=>s.ar,can:s=>!s.ar,buy:s=>{s.ar=!0,s.ammo+=100}},{id:"blitz",name:"Blitzkanone",icon:"\u{1F329}\uFE0F",desc:"Energiegewehr: 2 Treffer pro Soldat (Boss 10). Blitze prallen von W\xE4nden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.",cost:()=>4e3,owned:s=>s.blitz,can:s=>!s.blitz,buy:s=>{s.blitz=!0}},{id:"pistols",name:"Energie-Pistolen",icon:"\u{1F4A0}",desc:"Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Soldat (Boss 10). Sch\xFCsse prallen ab und blenden. Braucht keine Munition. Taste 6.",cost:()=>7e3,owned:s=>s.pistols,can:s=>!s.pistols,buy:s=>{s.pistols=!0}},{id:"scythe",name:"Boost-Sense",icon:"\u{1F319}",desc:"Nahkampf wie das Schwert (5 Hiebe, Boss 10), etwas mehr Reichweite. Zielen-Taste = Boost: schleudert dich in Blickrichtung (nach oben schauen = h\xF6her), trifft Gegner im Vorbeiflug. Taste 7.",cost:()=>3e3,owned:s=>s.scythe,can:s=>!s.scythe,buy:s=>{s.scythe=!0}},{id:"ammo",name:"Munition \xD71000",icon:"\u{1F4E6}",desc:"1000 Schuss f\xFCr Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.",cost:()=>200,level:s=>`Vorrat ${s.ammo}`,can:s=>s.sniper||s.ar,buy:s=>{s.ammo+=1e3}},{id:"eis",name:"Eissteine \xD720",icon:"\u{1F9CA}",desc:"Friert getroffene Soldaten 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.",cost:()=>40,level:s=>`Vorrat ${s.stones.eis}`,can:()=>!0,buy:s=>{s.stones.eis+=20}},{id:"klebe",name:"Klebesteine \xD720",icon:"\u{1F36F}",desc:"Harz klebt: Soldaten laufen und werfen 6 s lang nur halb so schnell.",cost:()=>30,level:s=>`Vorrat ${s.stones.klebe}`,can:()=>!0,buy:s=>{s.stones.klebe+=20}},{id:"magnet",name:"Magnetsteine \xD720",icon:"\u{1F9F2}",desc:"Lenken im Flug ins n\xE4chste Ziel ein \u2013 praktisch gegen Flitzer.",cost:()=>50,level:s=>`Vorrat ${s.stones.magnet}`,can:()=>!0,buy:s=>{s.stones.magnet+=20}},{id:"heart",name:"Herzcontainer",icon:"\u2764\uFE0F",desc:"+1 maximales Herz (max. 20 Herzen).",cost:s=>15*(s.extraHearts+1),level:s=>`${6+s.extraHearts}/20`,can:s=>s.extraHearts<14,buy:s=>{s.extraHearts++}},{id:"stone",name:"Level-2-Steine",icon:"\u{1FAA8}",desc:"Soldaten platzen nach 1 statt 2 Sch\xFCssen, Bosse nach 5 statt 10 (gilt auch f\xFCr Eis-, Klebe-, Magnetsteine).",cost:()=>100,owned:s=>s.stonePower>0,can:s=>s.stonePower===0,buy:s=>{s.stonePower=1}},{id:"fart",name:"Furzkanone",icon:"\u{1F4A8}",desc:"Wie die Steinschleuder (2 Schuss pro Soldat, Boss 10, Zielfernrohr, Dauerfeuer), aber sie schiesst gr\xFCne Furzwolken \u2013 mit Sound. Taste 0.",cost:()=>500,owned:s=>s.fart,can:s=>!s.fart,buy:s=>{s.fart=!0}},{id:"hsniper",name:"Hyper-Sniper",icon:"\u{1F52D}",desc:"Sniper im Hyper-Skin: jeder Treffer = 1 Schuss pro Soldat (Boss 3). Riesiges Zielfernrohr, extrem schnelle Kugel, keine Munition. Taste \u2212 oder Z.",cost:()=>5e3,owned:s=>s.hsniper,can:s=>!s.hsniper,buy:s=>{s.hsniper=!0}},{id:"rpg",name:"Hyper-RPG",icon:"\u{1F9E8}",desc:"Raketenwerfer im Hyper-Skin: die Rakete explodiert und l\xE4sst alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Raketen. Keine Munition. Taste = oder X.",cost:()=>8e3,owned:s=>s.rpg,can:s=>!s.rpg,buy:s=>{s.rpg=!0}},{id:"minigun",name:"Minigun",icon:"\u{1F300}",desc:"Sechs drehende L\xE4ufe, 30 Schuss pro Sekunde, schnurgerade. Soldat: 3 Treffer, Boss: 40 Treffer. Keine Munition. Taste B.",cost:()=>3e3,owned:s=>s.minigun,can:s=>!s.minigun,buy:s=>{s.minigun=!0}},{id:"ear",name:"Energie-AR \u201EHypersniper\u201C",icon:"\u2734\uFE0F",desc:"Das st\xE4rkste Gewehr: Energie-Dauerfeuer (12/s), jeder Treffer schaltet einen Soldaten aus (1 Schuss), Bosse 5 Sch\xFCsse. Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 8.",cost:()=>1e4,owned:s=>s.ear,can:s=>!s.ear,buy:s=>{s.ear=!0}},{id:"bsniper",name:"Raketen-Sniper",icon:"\u{1F4A5}",desc:"Sniper mit Serienfeuer (5 Schuss/s), jeder Schuss explodiert wie eine RPG-Rakete: alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Treffer. Zielfernrohr, keine Munition. Taste L.",cost:()=>2e4,owned:s=>s.bsniper,can:s=>!s.bsniper,buy:s=>{s.bsniper=!0}},{id:"hmini",name:"Hyper-Minigun",icon:"\u{1F4AB}",desc:"Die Minigun im Hyper-Skin: 30 Schuss pro Sekunde, jeder Treffer schaltet einen Soldaten aus (1 Schuss). Boss: 5 Treffer. Keine Munition. Taste H.",cost:()=>4e4,owned:s=>s.hmini,can:s=>!s.hmini,buy:s=>{s.hmini=!0}},{id:"giga",name:"Giga-Pistole",icon:"\u{1F531}",desc:"Unendlich viele Schuss pro Sekunde: ein Dauerstrahl, der alles im Fadenkreuz sofort trifft. Jeder Soldat: 1 Schuss. Boss: 2 Sekunden draufhalten. Taste 9.",cost:()=>4e4,owned:s=>s.giga,can:s=>!s.giga,buy:s=>{s.giga=!0}}];function Nh(s){return 1+.5*s.stonePower}var hp=50;var up=s=>{let t=document.createElement("div");return t.innerHTML=s.trim(),t.firstChild},Di=class{constructor(t,e,n=1){this.items=t,this.onSelect=e,this.cols=n,this.i=0,t.forEach((i,r)=>{i.addEventListener("mouseenter",()=>{this.i=r,this.render()}),i.addEventListener("click",()=>{this.i=r,this.render(),this.onSelect(r)})}),this.render()}render(){this.items.forEach((e,n)=>e.classList.toggle("sel",n===this.i));let t=this.items[this.i];t&&t.scrollIntoView&&t.scrollIntoView({block:"nearest"})}handle(t){let e=this.items.length,n=!1;return t.menuDown&&(this.i=Math.min(e-1,this.i+this.cols),n=!0),t.menuUp&&(this.i=Math.max(0,this.i-this.cols),n=!0),this.cols>1&&t.menuRight&&(this.i=Math.min(e-1,this.i+1),n=!0),this.cols>1&&t.menuLeft&&(this.i=Math.max(0,this.i-1),n=!0),n?(this.render(),"move"):t.confirm?(this.onSelect(this.i),"select"):null}},ql=class{constructor(t){this.game=t,this.root=document.getElementById("ui"),this.screens={},this.nav=null,this.toastT=0,this.bannerT=0,this.buildHud()}screen(t,e){this.screens[t]&&this.screens[t].remove();let n=up(`<div class="screen ${e.cls}">${e.body}</div>`);return this.root.appendChild(n),this.screens[t]=n,n}hideAll(){for(let t in this.screens)this.screens[t].classList.remove("show");this.nav=null}show(t){this.current=t,this.hideAll(),this.screens[t]&&this.screens[t].classList.add("show")}handleNav(t){if(!this.nav)return null;let e=this.nav.handle(t);return e&&this.game.audio.click(),e}title(){this.screen("title",{cls:"title",body:`
      <div class="logo">FINALNIGHT</div>
      <div class="subtitle">Ein Steinschleuder-Abenteuer in der Altstadt</div>
      <div class="press">Dr\xFCcke <b>A</b> / <b>Enter</b> / Klick</div>
      <div class="hint" id="padinfo"></div>
      <div class="hint" style="font-size:12px;opacity:.7">Jeder Start = neue Zufallswelt</div>`}),this.show("title"),this.screens.title.addEventListener("click",()=>this.game.onTitleConfirm())}mainMenu(){let t=this.game.save,e=[["play",`Spielen \u2013 Level ${Math.min(t.unlocked,1e4)}`],["levels","Levelauswahl"],["shop","Shop"],["controls","Steuerung"],["music",`Musik: ${t.music?"an":"aus"}`],["world",`\u{1F30D} Welt: ${(t.world||"fantasy")==="selenit"?"2 \u2013 Selenitturm":"1 \u2013 Zufallswelt"}`],["fullscreen","Vollbild"]];window.finalnightDesktop&&e.push(["quit","Beenden"]);let n=this.screen("menu",{cls:"menu",body:`<h1>FINALNIGHT</h1>
      <div class="stars" style="font-size:22px;margin-bottom:14px">\u2B50 ${t.stars} Final Stars</div>
      ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}
      <div class="hint">A = Ausw\xE4hlen \xB7 B = Zur\xFCck</div>`});this.show("menu"),this.nav=new Di([...n.querySelectorAll(".btn")],i=>this.game.menuAction(e[i][0]))}levelSelect(t=null){let e=this.game.save,n=50,i=Math.ceil(1e4/n);t===null&&(t=Math.floor((Math.min(e.unlocked,1e4)-1)/n)),t=Math.max(0,Math.min(i-1,t));let r=t*n+1,o=Math.min(1e4,r+n-1),a=`<div class="lv pg" data-pg="${t-1}">\u25C0<small>zur\xFCck</small></div>`;for(let h=r;h<=o;h++){let u=h>e.unlocked,p=e.best[h]!==void 0;a+=`<div class="lv ${u?"locked":""} ${p?"done":""}">${u?"\u{1F512}":h}<small>${u?"":lo(h).name.split(" ")[0]}</small></div>`}a+=`<div class="lv pg" data-pg="${t+1}">\u25B6<small>weiter</small></div>`;let l=this.screen("levels",{cls:"menu",body:`<h1>Levelauswahl</h1><div class="hint">Level ${r}\u2013${o} von ${1e4} \xB7 Seite ${t+1}/${i}</div><div class="grid">${a}</div><div class="hint" id="lvinfo"></div><div class="hint">B = Zur\xFCck</div>`});this.show("levels");let c=l.querySelector("#lvinfo"),f=[...l.querySelectorAll(".lv")];this.nav=new Di(f,h=>{let u=f[h].dataset.pg;if(u!==void 0){this.levelSelect(+u);return}let p=r+h-1;p<=e.unlocked&&this.game.startLevel(p)},10);let d=this.nav.render.bind(this.nav);this.nav.render=()=>{d();let h=f[this.nav.i];if(h.dataset.pg!==void 0){c.innerHTML=h.dataset.pg<t?"Vorherige 50 Level":"N\xE4chste 50 Level";return}let u=r+this.nav.i-1,p=lo(u);c.innerHTML=u<=e.unlocked?`<b>Level ${u}: ${p.name}</b> \u2013 Boss: ${p.bossName}${e.best[u]!==void 0?` \xB7 Bestzeit ${Hh(e.best[u])}`:""}`:"Noch gesperrt"},this.nav.i=Math.max(1,Math.min(n,Math.min(e.unlocked,1e4)-r+1)),this.nav.render()}shop(t){let e=this.game.save,n=this.screen("shop",{cls:"menu",body:`<h1>Shop</h1><div class="stars" style="font-size:24px;margin-bottom:10px">\u2B50 ${e.stars} Final Stars</div>
      ${Xl.map(r=>{let o=r.owned&&r.owned(e),a=r.can(e),l=o?"gekauft \u2714":a?`\u2B50 ${r.cost(e)}`:"\u2014";return`<div class="shopitem ${a?"":"dis"}"><div class="ic">${r.icon}</div><div><div class="nm">${r.name} ${r.level?`<small>(${r.level(e)})</small>`:""}</div><div class="ds">${r.desc}</div></div><div class="pr">${l}</div></div>`}).join("")}
      <div class="btn">Zur\xFCck</div>
      <div class="hint" id="shopmsg">Final Stars bekommst du f\xFCr geplatzte Gegner, Bosse und geschaffte Levels.</div><div class="hint">Kaufen: Linksklick \xB7 K oder A \xB7 \u{1F3AE} A \u2014 T = Shop verlassen</div>`});this.show("shop");let i=[...n.querySelectorAll(".shopitem, .btn")];this.nav=new Di(i,r=>{if(r>=Xl.length){t();return}let o=Xl[r],a=n.querySelector("#shopmsg");if(!o.can(e)){a.textContent="Nicht verf\xFCgbar.";return}let l=o.cost(e);if(e.stars<l){a.textContent=`Dir fehlen noch ${l-e.stars} Final Stars.`;return}e.stars-=l,o.buy(e),this.game.persist(),this.game.audio.pickup();let c=this.nav.i;this.shop(t),this.nav.i=c,this.nav.render(),this.screens.shop.querySelector("#shopmsg").textContent=`${o.name} gekauft!`})}controls(){let t=this.screen("controls",{cls:"menu",body:`<h1>Steuerung</h1>
      <div class="controls">
        <b>Aktion</b><b>Xbox-Controller</b><b>Tastatur / Maus</b>
        <span>Laufen</span><span>Linker Stick</span><span>W A S D</span>
        <span>Kamera</span><span>Rechter Stick</span><span>Maus / Pfeiltasten</span>
        <span>Springen / Doppelsprung</span><span>A</span><span>Leertaste</span>
        <span>Rennen</span><span>Linker Stick dr\xFCcken / X</span><span>Strg</span>
        <span>Ducken (f\xE4llt nirgends runter)</span><span>Rechten Stick dr\xFCcken</span><span>Shift</span>
        <span>Laubbl\xE4ser hinstellen</span><span>D-Pad \u2192</span><span>O</span>
        <span>Auf Laubbl\xE4ser steigen / ab</span><span>Y</span><span>F</span>
        <span>Schwert: Hieb (5 \xB7 Boss 10)</span><span>RT</span><span>Linke Maustaste</span>
        <span>Schleuder: Schuss (gerade)</span><span>RT</span><span>Linke Maustaste</span>
        <span>Zielfernrohr (Schleuder / Sniper) \xB7 Sense-Boost</span><span>LT</span><span>Rechte Maustaste</span>
        <span>Handgranate</span><span>RB</span><span>G</span>
        <span>Schild (halten)</span><span>LB</span><span>C</span>
        <span>Hinlegen / Aufstehen</span><span>B</span><span>M</span>
        <span>Waffe wechseln</span><span>D-Pad \u2191</span><span>1 Schwert \xB7 2 Schleuder \xB7 3 Sniper \xB7 4 AR \xB7 5 Blitz \xB7 6 Pistolen \xB7 7 Sense \xB7 8 Energie-AR \xB7 9 Giga \xB7 0 Furz \xB7 \u2212 Hyper-Sniper \xB7 = RPG \xB7 B Minigun \xB7 H Hyper-Minigun \xB7 L Raketen-Sniper \xB7 Tab \xB7 Mausrad</span>
        <span>Steinrad (Steinsorte)</span><span>D-Pad \u2193 halten + rechter Stick</span><span>V halten + Pfeile/Maus</span>
        <span>Ballon ein-/aussteigen</span><span>Y</span><span>F</span>
        <span>Ballon: Bordgesch\xFCtz</span><span>RT halten</span><span>Linke Maustaste</span>
        <span>Ballon steigen / sinken</span><span>A / B</span><span>Leertaste / C</span>
        <span>Pause</span><span>Men\xFC-Taste</span><span>Esc / P</span>
        <span>Musik an/aus</span><span>View-Taste</span><span>N</span>
      </div>
      <div class="hint">Trampoline schleudern dich auf die D\xE4cher \u2013 A halten f\xFCr extra H\xF6he!</div>
      <div class="btn" style="margin-top:16px">Zur\xFCck</div>`});this.show("controls"),this.nav=new Di([...t.querySelectorAll(".btn")],()=>this.game.toMenu())}pause(){let t=[["resume","Weiter"],["restart","Level neu starten"],["controls","Steuerung"],["menu","Hauptmen\xFC"]],e=this.screen("pause",{cls:"menu",body:`<h1>Pause</h1>${t.map(([,n])=>`<div class="btn">${n}</div>`).join("")}`});this.show("pause"),this.nav=new Di([...e.querySelectorAll(".btn")],n=>this.game.pauseAction(t[n][0]))}result(t){let e=t.won?[["next",t.L>=1e4?"Zum Hauptmen\xFC":`Weiter zu Level ${t.L+1}`],["shop","Shop"],["retry","Nochmal"],["menu","Hauptmen\xFC"]]:[["retry","Nochmal versuchen"],["shop","Shop"],["menu","Hauptmen\xFC"]],n=this.screen("result",{cls:"menu",body:t.won?`<h1>${t.L>=1e4?"FINALNIGHT GESCHAFFT!":"Level geschafft!"}</h1>
        <h2>${t.bossName} ist geplatzt! \u{1F389}</h2>
        <div style="font-size:20px;line-height:1.6;margin-bottom:14px;text-align:center">
          Zeit: <b>${Hh(t.time)}</b>${t.newBest?' <span class="stars">Neue Bestzeit!</span>':""}<br>
          Gegner geplatzt: <b>${t.popped}</b><br>
          ${t.lines.map(i=>`${i[0]}: <span class="stars">+${i[1]} \u2B50</span>`).join("<br>")}<br>
          <b>Total: <span class="stars">+${t.stars} \u2B50</span></b> (jetzt ${this.game.save.stars})
        </div>${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`:`<h1>Schwindlig!</h1><h2>Dir sind die Herzen ausgegangen.</h2>
        <div style="font-size:19px;margin-bottom:14px">Gesammelte Sterne bleiben dir: <span class="stars">+${t.stars} \u2B50</span>. Tipp: Im Shop gibt es mehr Herzen.</div>
        ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`});this.show("result"),this.nav=new Di([...n.querySelectorAll(".btn")],i=>this.game.resultAction(e[i][0]))}buildHud(){this.hud=up(`<div id="hud">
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
      <div class="wheel">${Li.map((e,n)=>`<div class="seg s${n}" data-k="${e}"><div class="ic">${Be[e].icon}</div><div class="nm">${Be[e].name}</div><div class="ct"></div></div>`).join("")}<div class="hub">Steinrad</div></div>
      <div class="prompt"></div>
      <div class="toast"></div>
      <div class="banner"><div class="t1"></div><div class="t2"></div><div class="t3"></div></div>
      <div class="mini"></div>
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(e);this.h={hearts:t(".hearts"),lv:t(".lvname"),stars:t(".starcount"),enemies:t(".enemies"),time:t(".time"),boss:t(".bossbar"),bname:t(".bname"),bfill:t(".bossbar .fill"),tfill:t(".tfill"),cfill:t(".cfill"),clabel:t(".clabel"),weapon:t(".weapon"),battery:t(".battery"),bat:t(".battery .fill"),prompt:t(".prompt"),toast:t(".toast"),banner:t(".banner"),b1:t(".banner .t1"),b2:t(".banner .t2"),b3:t(".banner .t3"),scope:t(".scope"),bmark:t(".bossmark"),barrow:t(".bossmark .barrow"),blabel:t(".bossmark .blabel"),hurt:t(".hurt"),cross:t(".cross"),mini:t(".mini"),aim:t(".aimbox"),wheel:t(".wheel"),segs:[...this.hud.querySelectorAll(".wheel .seg")]},this._lastHearts=""}showHud(t){this.hud.classList.toggle("show",t)}toast(t,e=1.6){this.h.toast.textContent=t,this.h.toast.style.opacity=1,this.toastT=e}banner(t,e,n,i=5){this.h.b1.textContent=t,this.h.b2.textContent=e,this.h.b3.textContent=n,this.h.banner.style.opacity=1,this.bannerT=i}hurtFlash(){this.h.hurt.style.opacity=1,setTimeout(()=>{this.h.hurt.style.opacity=0},160)}updateHud(t,e){let n=this.h,i=`${e.hearts}/${e.maxHearts}`;if(i!==this._lastHearts){this._lastHearts=i;let a="";for(let l=0;l<e.maxHearts;l++){let c=e.hearts-l;a+=c>=1?'<span class="h">\u2764\uFE0F</span>':c>=.5?'<span class="h">\u{1F494}</span>':'<span class="h e">\u{1F90D}</span>',l%10===9&&(a+="<br>")}n.hearts.innerHTML=a}n.lv.textContent=e.levelName,n.stars.textContent=`\u2B50 ${e.stars}`,n.enemies.textContent=`Soldaten: ${e.enemiesLeft}`,n.time.textContent=Hh(e.time),n.boss.style.display=e.boss?"block":"none",e.boss&&(n.bname.textContent=`\u{1F451} ${e.boss.name}`,n.bfill.style.width=`${100*e.boss.hearts/e.boss.max}%`),n.tfill.style.width=`${e.tension*100}%`;let r=e.curve;if(n.cfill.style.left=r<0?`${50+r*50}%`:"50%",n.cfill.style.width=`${Math.abs(r)*50}%`,n.cfill.style.background=r<0?"#8ecae6":"#ffd166",n.clabel.textContent=r===0?"Kurve: gerade":`Kurve: ${r<0?"\u25C0 links":"rechts \u25B6"} ${Math.round(Math.abs(r)*100)}%`,n.weapon.textContent=(e.weapon==="bsniper"?"\u{1F4A5} Raketen-Sniper (5/s \xB7 Explosion 7 m \xB7 Boss 4)":e.weapon==="hmini"?"\u{1F4AB} Hyper-Minigun (30/s \xB7 1 Schuss \xB7 Boss 5)":e.weapon==="minigun"?"\u{1F300} Minigun (30/s \xB7 3 Treffer \xB7 Boss 40)":e.weapon==="hsniper"?"\u{1F52D} Hyper-Sniper (1 Schuss \xB7 Boss 3)":e.weapon==="rpg"?"\u{1F9E8} Hyper-RPG (Explosion 7 m \xB7 Boss 4)":e.weapon==="giga"?"\u{1F531} Giga-Pistole (\u221E Schuss/s \xB7 1 Schuss \xB7 Boss 2 s)":e.weapon==="fart"?"\u{1F4A8} Furzkanone (2 Schuss \xB7 Boss 10)":e.weapon==="ear"?"\u2734\uFE0F Energie-AR (1 Schuss \xB7 Boss 5 \xB7 Zielfernrohr)":e.weapon==="scythe"?"\u{1F319} Boost-Sense (5 Hiebe \xB7 Boss 10 \xB7 Zielen = Boost)":e.weapon==="blitz"?"\u{1F329}\uFE0F Blitzkanone (2 Treffer \xB7 Boss 10 \xB7 prallt ab \xB7 blendet)":e.weapon==="pistols"?"\u{1F4A0} Energie-Pistolen (100/s \xB7 2 Treffer \xB7 Boss 10)":e.weapon==="cannon"?"\u{1F4A5} Bordgesch\xFCtz (1 Schuss \xB7 Boss 10)":e.weapon==="sword"?"\u{1F5E1}\uFE0F Schwert (5 Hiebe \xB7 Boss 10)":e.weapon==="sniper"?"\u{1F3AF} Sniper (Kopf 1 \xB7 Bauch 2 \xB7 Bein 5)":e.weapon==="ar"?"\u26A1 AR (1 s draufhalten)":`\u{1FA83} Schleuder (Zielfernrohr \xB7 ${e.dmg>1?1:2} Schuss)`)+(e.ammo!==null?` \xB7 \u{1F4E6} ${e.ammo}`:"")+(e.weapon==="sling"?` \xB7 ${Be[e.stone].icon} ${Be[e.stone].name}${e.stoneCount!==null?" \xD7"+e.stoneCount:""}`:""),n.cfill.parentElement.parentElement.style.display="none",n.wheel.style.display=e.wheel?"block":"none",e.wheel)for(let a of n.segs){let l=a.dataset.k;a.classList.toggle("sel",l===e.wheel),a.classList.toggle("empty",l!=="kiesel"&&e.stones[l]<=0),a.querySelector(".ct").textContent=l==="kiesel"?"\u221E":`\xD7${e.stones[l]}`}n.scope.style.display=e.scope?"block":"none";let o=e.bossMark;o&&!e.scope?(n.bmark.style.display="flex",n.bmark.style.left=`${o.x*100}%`,n.bmark.style.top=`${o.y*100}%`,n.barrow.style.display=o.inside?"none":"block",n.barrow.style.transform=`rotate(${o.ang}rad)`,n.blabel.textContent=`\u{1F451} Boss ${o.dist} m`):n.bmark.style.display="none",n.cross.style.display=e.scope?"none":"block",n.aim.style.display=e.scope?"none":"flex",n.battery.style.display=e.battery!==null?"block":"none",e.battery!==null&&(n.bat.style.width=`${e.battery*100}%`),e.prompt?(n.prompt.style.display="block",n.prompt.textContent=e.prompt):n.prompt.style.display="none",n.mini.textContent=e.device==="touch"?"":e.device==="gamepad"?"\u{1F3AE} Controller":"\u2328\uFE0F Tastatur/Maus \u2013 Klick ins Bild f\xFCr Maussteuerung",this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(n.toast.style.opacity=0)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&(n.banner.style.opacity=0))}};function Hh(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${String(e).padStart(2,"0")}`}var qM=160,YM=0,fp=1.1,$M={head:1,body:.5,legs:.2},ZM=8,KM=.2,JM=1/30,jM=180,QM=3,t_=40,e_=.4,n_=2.6,dp={normal:[2,1],boss:[10,5]},pp=110,Uh=.3,XS=Math.cos(7*Math.PI/180);var i_=95,s_=.3,r_=10,o_=Math.cos(8*Math.PI/180),a_=.25,l_=.01,c_={blitz:150,pistols:120},mp={normal:2,boss:10},h_=3,u_=1.5,Fh={normal:5,boss:10,small:2},f_=1.2,d_=6,p_=5,m_=1.8,g_=.9,gp=300,x_=3,y_=1,M_=70,__=7,v_=4,E_=2,qS=Math.cos(5*Math.PI/180),S_=80,b_=.085,w_=220,xp=5,yp=3.3,T_=.9,Mp=34,R_=.35,A_=120,C_=0,P_=.125;function I_(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Bh=class{constructor(){let t=document.getElementById("game");this.renderer=new yl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ra,this.scene=new pr,this.camera=new nn(65,window.innerWidth/window.innerHeight,.1,4e3),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}),this.save=lp(),this.input=new El(t),this.audio=new Sl,this.audio.musicOn=this.save.music;let e=new URLSearchParams(location.search).get("seed");this.worldSeed=e?+e>>>0:Math.random()*1e9>>>0,this.buildWorld(this.save.world||"fantasy",this.worldSeed),this.particles=new Ul(this.scene),this.projectiles=new Fl(this.scene,this.world,this.particles,this.audio),this.projectiles.onRocket=n=>this.explodeRocket(n),this.preview=new Bl(this.scene),this.projectiles.homing=n=>this.magnetTarget(n),this.stone="kiesel",this.wheelOpen=!1,this.wheelSel="kiesel",this.player=new zl(this.scene,this.world,this.audio,this.particles),this.player.model.visible=!1,this.cam=new Wl(this.camera,this.world.collision),this.ui=new ql(this),this.scaling=Dh(1),this.enemies=[],this.balloons=[],this.pickups=[],this.state="title",this.weapon="sword",this.tension=0,this.curve=0,this.fireHeld=!1,this.sniperCd=0,this.time=0,this.clock=new Gr,t.addEventListener("click",()=>{this.audio.init(),this.state==="playing"&&this.input.lastDevice!=="touch"&&this.input.requestPointerLock()}),document.getElementById("loading").remove(),this.ui.title(),this.loop()}persist(){cp(this.save)}buildWorld(t,e){if(this._worldObjs)for(let r of this._worldObjs)this.scene.remove(r);let n=new Set(this.scene.children),i=Id(e,{selenit:t==="selenit"});op(i.anchors),this.world=new Dl(this.scene,i),this._worldObjs=this.scene.children.filter(r=>!n.has(r)),this.worldKind=t,this.worldSeed=e,this.projectiles&&(this.projectiles.world=this.world),this.player&&(this.player.world=this.world),this.cam&&(this.cam.col=this.world.collision)}onTitleConfirm(){this.state==="title"&&(this.audio.init(),this.audio.setMusic(this.save.music),this.toMenu())}toMenu(){this.state="menu",this.clearLevel(),this.ui.showHud(!1),this.input.releasePointerLock(),this.ui.mainMenu(),this.menuBack=null}menuAction(t){t==="play"?this.startLevel(Math.min(this.save.unlocked,1e4)):t==="levels"?(this.ui.levelSelect(),this.menuBack=()=>this.toMenu()):t==="shop"?(this.ui.shop(()=>this.toMenu()),this.menuBack=()=>this.toMenu()):t==="controls"?(this.ui.controls(),this.menuBack=()=>this.toMenu()):t==="music"?(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.mainMenu(),this.ui.nav.i=4,this.ui.nav.render()):t==="world"?(this.save.world=(this.save.world||"fantasy")==="fantasy"?"selenit":"fantasy",this.persist(),this.buildWorld(this.save.world,Math.random()*1e9>>>0),this.ui.mainMenu(),this.ui.nav.i=5,this.ui.nav.render()):t==="fullscreen"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):t==="quit"&&window.finalnightDesktop&&window.finalnightDesktop.quit()}pauseAction(t){t==="resume"?this.resume():t==="restart"?this.startLevel(this.level.L):t==="controls"?(this.ui.controls(),this.ui.nav.onSelect=()=>this.ui.pause(),this.menuBack=()=>this.ui.pause()):t==="menu"&&this.toMenu()}resultAction(t){let e=this.level.L;if(t==="next")e>=1e4?this.toMenu():this.startLevel(e+1);else if(t==="retry")this.startLevel(e);else if(t==="menu")this.toMenu();else if(t==="shop"){let n=()=>{this.ui.result(this.lastResult),this.menuBack=null};this.ui.shop(n),this.menuBack=n}}pause(){this.ammoDirty&&(this.persist(),this.ammoDirty=!1),this.state="paused",this.audio.stretch(0),this.audio.blowerSound(!1),this.input.releasePointerLock(),this.ui.pause(),this.menuBack=()=>this.resume()}resume(){this.state="playing",this.ui.hideAll(),this.menuBack=null}clearLevel(){for(let t of this.enemies)t.remove();for(let t of this.balloons)t.remove();this.blower&&(this.blower.remove(),this.blower=null),this.player&&(this.player.ride=null);for(let t of this.pickups)this.scene.remove(t.mesh);this.enemies=[],this.balloons=[],this.pickups=[],this.projectiles.clear(),this.preview.setVisible(!1),this.boss=null,this.player.model.visible=!1,this.audio.stretch(0),this.audio.blowerSound(!1)}startLevel(t){this.clearLevel(),this.audio.init();let e=lo(t);this.level=e,this.scaling=Dh(t);let n=I_(e.seed),i=this.world,r=(y,_,v=i.spots.street)=>{let E=null,b=1/0;for(let M of v){let w=(M.x-y)**2+(M.z-_)**2;w<b&&(b=w,E=M)}return E?E.clone():new C(y,0,_)},o=r(e.start[0],e.start[1]);o.y=i.collision.groundAt(o.x,o.z,5,6).h;let a=e.region.c,l=Math.atan2(-(a[0]-o.x),-(a[1]-o.z)),c=l,f=-1/0;for(let y=0;y<24;y++){let _=l+y/24*Math.PI*2,v=-Math.sin(_),E=-Math.cos(_),M=i.collision.segmentFree(o.x,o.y+1.6,o.z,o.x+v*40,o.y+1.6,o.z+E*40,20)*40+Math.cos(_-l)*8;M>f&&(f=M,c=_)}this.player.maxHearts=6+this.save.extraHearts,this.player.reset(o,c+Math.PI),this.player.model.visible=!0,this.cam.yaw=c,this.cam.pitch=-.12,this.tension=0,this.curve=0,this.weapon="sword",this.sniperCd=0,this.swordCd=0,this.levelTime=0,this.levelStars=0,this.popped=0,this.damageTaken=!1,this.winT=0,this.loseT=0;let d=y=>Math.hypot(y.x-a[0],y.z-a[1])<=e.region.r,h=[],u=y=>{let _=(i.spots[y]||[]).filter(E=>d(E)&&E.distanceTo(o)>30&&h.every(b=>b.distanceTo(E)>7));if(!_.length)return null;let v=_[n()*_.length|0].clone();return h.push(v),v};for(let y=0;y<e.count;y++){let _=y<e.forceSpaeher?"spaeher":e.types[n()*e.types.length|0],v=e.spots[y%e.spots.length];_==="spaeher"&&(v=n()<.8?"roof":"tower");let E=u(v)||u("street");if(!E)continue;this.spawnEnemy(_,E,{mode:"walk"})}for(let y=0;y<e.small;y++){let _=u("street")||u("arcade");if(!_)break;this.spawnEnemy("kleinwichtel",_,{mode:"walk"})}let p=e.boss,x=r(p.near[0],p.near[1],p.bridge&&i.spots.bridge.length?i.spots.bridge:i.spots.street),m={mode:"walk",chambers:p.chambers,minions:!!p.minions,mega:!!p.mega,scale:p.mega?1.45:1};if(x.y=i.collision.groundAt(x.x,x.z,x.y+2,3).h,this.boss=this.spawnEnemy("boss",x,m),e.balloon){let y=i.spots.street.filter(v=>{let E=v.distanceTo(o);return E>12&&E<60}),_=y.length?y[0]:o.clone().add(new C(8,0,0));this.balloons.push(new Vl(this,_.x,_.z,t))}for(let y=0;y<e.hearts;y++){let _=u("street");if(!_)break;let v=ep();v.position.copy(_),this.scene.add(v),this.pickups.push({mesh:v,pos:_})}let g=2+Math.floor(t/8);for(let y=0;y<g;y++){let _=u(y%2?"roof":"arcade")||u("street");if(!_)break;let v=["eis","klebe","magnet"][n()*3|0],E=new ie,b=new kt({color:Be[v].color,emissive:Be[v].color,emissiveIntensity:.4,roughness:.4});for(let M=0;M<6;M++){let w=new F(new _n(.22,0),b);w.position.set((Math.random()-.5)*.6,.2+(M>3?.25:0),(Math.random()-.5)*.6),w.castShadow=!0,E.add(w)}E.position.copy(_),this.scene.add(E),this.pickups.push({mesh:E,pos:_,stone:v,amount:5})}this.stone="kiesel",this.wheelOpen=!1,this.state="playing",this.ui.hideAll(),this.ui.showHud(!0),this.ui.banner(`Level ${t} / ${1e4}`,e.name,`${e.intro}  Boss: ${e.bossName}`,6),this.menuBack=null}spawnEnemy(t,e,n={}){let i=new kl(this,t,e,n);return this.enemies.push(i),i}onEnemyDefeated(t){this.popped++;let e=this.level.L,n=t.isBoss?500:t.cfg.stars+Math.floor(e/10);if(this.levelStars+=n,this.save.stars+=n,this.save.totalStars+=n,this.persist(),t.isBoss){this.ui.toast(`${this.level.bossName.split(" (")[0]} ist geplatzt! +${n} \u2B50`,3),this.particles.confetti(t.pos.clone().add(new C(0,3,0)),400,16),this.audio.win(),this.winT=3.2,this.input.rumble(1,1,500);for(let i of this.enemies)i!==t&&i.alive&&i.defeat()}else this.ui.toast(`PLOPP! +${n} \u2B50`,1.2)}finishLevel(t){this.ammoDirty&&(this.persist(),this.ammoDirty=!1);let e=this.level.L,n=[["Gegner & Boss",this.levelStars]],i=0,r=!1;if(t){let o=hp;n.push(["Level geschafft",o]),i+=o,this.damageTaken||(n.push(["Ohne einen Treffer",5]),i+=5),this.save.unlocked=Math.max(this.save.unlocked,Math.min(1e4,e+1)),(this.save.best[e]===void 0||this.levelTime<this.save.best[e])&&(this.save.best[e]=this.levelTime,r=!0),this.save.stars+=i,this.save.totalStars+=i,this.persist()}this.state="result",this.audio.stretch(0),this.audio.blowerSound(!1),this.preview.setVisible(!1),this.ui.showHud(!1),this.input.releasePointerLock(),this.lastResult={won:t,L:e,time:this.levelTime,popped:this.popped,stars:this.levelStars+i,lines:n,newBest:r,bossName:this.level.bossName},this.ui.result(this.lastResult)}updatePlaying(t,e){let n=this.player;if(e.wheel&&n.alive&&this.weapon==="sling"){this.wheelOpen||(this.wheelOpen=!0,this.wheelSel=this.stone,this.wheelVec={x:0,y:0},this.audio.click()),this.wheelVec.x=this.wheelVec.x*.7+e.wheelX,this.wheelVec.y=this.wheelVec.y*.7+e.wheelY;let h=this.wheelVec.x,u=this.wheelVec.y;if(Math.hypot(h,u)>.5){let p=Math.atan2(h,-u),x=(Math.round(p/(Math.PI/2))%4+4)%4,m=Li[x];m!==this.wheelSel&&(this.wheelSel=m,this.audio.click())}t*=.25,e={...e,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,fire:this.fireHeld,jump:!1}}else if(this.wheelOpen){this.wheelOpen=!1;let h=this.wheelSel;h==="kiesel"||this.save.stones[h]>0?(this.stone=h,this.ui.toast(`${Be[h].icon} ${Be[h].name}`,1)):this.ui.toast(`Keine ${Be[h].name}e \u2013 Shop oder Steinhaufen suchen`,1.6)}if(this.levelTime+=t,e.stoneCycle&&this.weapon==="sling"){let h=Li.indexOf(this.stone);for(let u=0;u<Li.length;u++){h=(h+1)%Li.length;let p=Li[h];if(p==="kiesel"||this.save.stones[p]>0){this.stone=p;break}}this.ui.toast(`${Be[this.stone].icon} ${Be[this.stone].name}`,1),this.audio.click()}if(e.pause){this.pause();return}if(e.toggleMusic&&(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.toast(`Musik ${this.save.music?"an":"aus"}`)),e.weaponSwitch||e.weapon1||e.weapon2||e.weapon3||e.weapon4||e.weapon5||e.weapon6||e.weapon7||e.weapon8||e.weapon9||e.weapon0||e.weaponHS||e.weaponRPG||e.weaponMini||e.weaponHMini||e.weaponBS){let h=["sword","sling"];this.save.sniper&&h.push("sniper"),this.save.ar&&h.push("ar"),this.save.blitz&&h.push("blitz"),this.save.pistols&&h.push("pistols"),this.save.scythe&&h.push("scythe"),this.save.ear&&h.push("ear"),this.save.giga&&h.push("giga"),this.save.fart&&h.push("fart"),this.save.hsniper&&h.push("hsniper"),this.save.rpg&&h.push("rpg"),this.save.minigun&&h.push("minigun"),this.save.hmini&&h.push("hmini"),this.save.bsniper&&h.push("bsniper");let u=this.weapon;e.weapon1?u="sword":e.weapon2?u="sling":e.weapon3?u="sniper":e.weapon4?u="ar":e.weapon5?u="blitz":e.weapon6?u="pistols":e.weapon7?u="scythe":e.weapon8?u="ear":e.weapon9?u="giga":e.weapon0?u="fart":e.weaponHS?u="hsniper":e.weaponRPG?u="rpg":e.weaponMini?u="minigun":e.weaponHMini?u="hmini":e.weaponBS?u="bsniper":u=h[(h.indexOf(this.weapon)+1)%h.length],h.includes(u)?u!==this.weapon&&(this.weapon=u,this.tension=0,this.ui.toast({sniper:"\u{1F3AF} Sniper-Schleuder",ar:"\u26A1 AR \u2013 Schnellfeuer",sword:"\u{1F5E1}\uFE0F Schwert",sling:"\u{1FA83} Steinschleuder",blitz:"\u{1F329}\uFE0F Blitzkanone",pistols:"\u{1F4A0} Energie-Pistolen",scythe:"\u{1F319} Boost-Sense",ear:"\u2734\uFE0F Energie-AR (Hypersniper)",giga:"\u{1F531} Giga-Pistole",fart:"\u{1F4A8} Furzkanone",hsniper:"\u{1F52D} Hyper-Sniper",rpg:"\u{1F9E8} Hyper-RPG",minigun:"\u{1F300} Minigun",hmini:"\u{1F4AB} Hyper-Minigun",bsniper:"\u{1F4A5} Raketen-Sniper"}[u],1),this.audio.click()):this.ui.toast({ar:"AR im Shop kaufen (1000 \u2B50)",sniper:"Sniper im Shop kaufen (1000 \u2B50)",blitz:"Blitzkanone im Shop kaufen (4000 \u2B50)",pistols:"Energie-Pistolen im Shop kaufen (7000 \u2B50)",scythe:"Boost-Sense im Shop kaufen (3000 \u2B50)",ear:"Energie-AR im Shop kaufen (10000 \u2B50)",giga:"Giga-Pistole im Shop kaufen (40000 \u2B50)",fart:"Furzkanone im Shop kaufen (500 \u2B50)",hsniper:"Hyper-Sniper im Shop kaufen (5000 \u2B50)",rpg:"Hyper-RPG im Shop kaufen (8000 \u2B50)",minigun:"Minigun im Shop kaufen (3000 \u2B50)",hmini:"Hyper-Minigun im Shop kaufen (40000 \u2B50)",bsniper:"Raketen-Sniper im Shop kaufen (20000 \u2B50)"}[u],1.5)}let i=n.alive&&this.winT<=0,r=i&&e.aim&&this.weapon!=="scythe",o=r&&(this.weapon==="sniper"||this.weapon==="sling"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="bsniper");if(this.tension&&(this.tension=0,this.audio.stretch(0)),this.slingCd=(this.slingCd||0)-t,i&&!n.balloon&&(this.weapon==="sling"||this.weapon==="fart")&&e.fire&&this.slingCd<=0&&this.shootSling(o,this.weapon==="fart"),this.gigaBeam&&(this.gigaBeam.visible=!1),i&&!n.balloon&&this.weapon==="giga"&&e.fire&&this.fireGiga(t),e.prone&&i&&!n.balloon&&(n.prone?n.prone=!1:n.grounded&&!n.swimming&&(n.prone=!0,n.dashT=0,this.ui.toast("Hingelegt \u{1F6CC}",1))),this.cam.prone=n.prone,n.shield=i&&!!e.shield&&!n.balloon&&!n.ride&&!n.prone&&!n.swimming,this.grenadeCd=(this.grenadeCd||0)-t,i&&!n.balloon&&e.grenade&&this.grenadeCd<=0&&this.throwGrenade(),this.hyperCd=(this.hyperCd||0)-t,i&&!n.balloon&&(this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="bsniper")&&e.fire&&this.hyperCd<=0&&this.shootHyper(this.weapon),this.sniperCd-=t,i&&!n.balloon&&this.weapon==="sniper"&&e.fire&&!this.fireHeld&&this.sniperCd<=0&&this.useAmmo()&&this.shootSniper(o),this.arCd=(this.arCd||0)-t,i&&!n.balloon&&this.weapon==="ar"&&e.fire&&this.arCd<=0&&(this.arCd=P_,this.useAmmo()&&this.shootAR()),this.cannonCd=(this.cannonCd||0)-t,i&&n.balloon&&(n.balloon.aimCannon(this.cam.forward),e.fire&&this.cannonCd<=0&&this.shootCannon()),this.energyCd=(this.energyCd||0)-t,i&&!n.balloon&&(this.weapon==="blitz"||this.weapon==="pistols")&&e.fire){let h=this.weapon==="blitz"?a_:l_,u=0;for(;this.energyCd<=0&&u<12;)this.shootEnergy(this.weapon),this.energyCd+=h,u++;this.energyCd<0&&(this.energyCd=0)}if(this.earCd=(this.earCd||0)-t,i&&!n.balloon&&this.weapon==="ear"&&e.fire){let h=0;for(;this.earCd<=0&&h<3;)this.shootEnergy("ear"),this.earCd+=b_,h++;this.earCd<0&&(this.earCd=0)}if(this.miniCd=(this.miniCd||0)-t,i&&!n.balloon&&(this.weapon==="minigun"||this.weapon==="hmini")&&e.fire){n.miniSpin=40;let h=0;for(;this.miniCd<=0&&h<4;)this.shootMini(),this.miniCd+=JM,h++;this.miniCd<0&&(this.miniCd=0)}this.swordCd=(this.swordCd||0)-t,i&&this.weapon==="sword"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(),i&&this.weapon==="scythe"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(yp),this.dashCd=(this.dashCd||0)-t,i&&this.weapon==="scythe"&&e.aim&&!this.aimHeld&&this.dashCd<=0&&!n.balloon&&!n.swimming&&this.scytheDash(),n.dashT>0&&this.dashHits(),this.aimHeld=e.aim,this.fireHeld=e.fire;let a=null;if(i&&e.placeBlower&&!n.balloon&&!n.ride){this.blower||(this.blower=new Gl(this));let h=-Math.sin(this.cam.yaw),u=-Math.cos(this.cam.yaw);this.blower.place(n.pos.x+h*2.6,n.pos.y,n.pos.z+u*2.6,this.cam.yaw+Math.PI),this.audio.pickup(),this.ui.toast("\u{1F32C}\uFE0F Laubbl\xE4ser hingestellt \u2013 F / Y zum Draufsteigen",2)}if(i&&n.ride&&e.interact?(n.ride.occupied=!1,n.pos.copy(n.ride.pos).add(new C(Math.cos(this.cam.yaw)*1.6,1,-Math.sin(this.cam.yaw)*1.6)),n.vel.copy(n.ride.vel),n.vel.y=Math.max(0,n.vel.y),n.grounded=!1,n.ride=null,this.audio.blowerSound(!1),this.ui.toast("Abgestiegen",1),e.interact=!1):i&&!n.ride&&!n.balloon&&this.blower&&Math.hypot(this.blower.pos.x-n.pos.x,this.blower.pos.z-n.pos.z)<2.6&&Math.abs(this.blower.pos.y-n.pos.y)<2.5&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: Auf den Laubbl\xE4ser steigen`,e.interact&&(n.ride=this.blower,this.blower.occupied=!0,n.prone=!1,this.audio.pickup(),this.ui.toast("\u{1F32C}\uFE0F Laubbl\xE4ser-Ritt! Leertaste/A = hoch, C/B = runter, Strg/L3 = schneller, F/Y = absteigen",3.5),e.interact=!1)),n.ride&&(a=null),i&&n.balloon){if(a=null,e.interact){let h=n.balloon;h.occupied=!1,n.balloon=null;let u=new C(Math.cos(h.yaw),0,-Math.sin(h.yaw)).multiplyScalar(2.2);n.pos.copy(h.pos).add(u),n.pos.y+=1.2,n.vel.copy(h.vel),n.grounded=!1,this.audio.blowerSound(!1),this.ui.toast("Ausgestiegen",1)}}else if(i&&!n.ride){let h=this.balloons.find(u=>!u.occupied&&Math.hypot(u.pos.x-n.pos.x,u.pos.z-n.pos.z)<4.2&&Math.abs(u.pos.y-n.pos.y)<3);h&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: In den Heissluftballon steigen`,e.interact&&(h.occupied=!0,n.balloon=h,this.audio.pickup(),this.ui.toast("\u{1F388} Laubbl\xE4ser an! A = steigen, B = sinken, RT = Bordgesch\xFCtz",3)))}let l=n.balloon?o?"scope":"balloon":o?"scope":r||this.tension>0?"aim":"normal",c=n.balloon?e:null;for(let h of this.balloons)h.update(t,h===n.balloon?c:null,this.cam.yaw);n.balloon&&n.balloon.seat(n.pos),this.blower&&this.blower.update(t,n.ride?e:null,this.cam.yaw),n.ride&&n.ride.seat(n.pos),n.weapon=this.weapon,this.input.touch.setContext({weapon:n.balloon?"cannon":this.weapon,balloon:!!n.balloon}),n.update(t,i?e:{...e,moveX:0,moveY:0,jump:!1},this.cam.yaw,r&&!o||n.shield,this.tension),n.model.visible=l!=="scope",this.cam.update(t,n.pos,e,l,1);let f=i&&!o&&!["sword","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper"].includes(this.weapon)&&(r||this.tension>0);if(this.preview.setVisible(f),f){let{origin:h,vel:u,curve:p,grav:x}=this.launchParams(this.weapon==="sling"?this.tension:1);this.preview.update(h,u,p,this.world,m=>this.enemies.find(g=>g.testHit(m,.05)),this.time,x)}this.projectiles.update(t,h=>{if(h.owner==="player"){for(let p of this.enemies){let x=p.testHit(h.pos);if(x){let m=x.chamber,g=h.pos.distanceTo(h.start),y;if(h.weapon==="sniper")y=m.maxHp*$M[x.zone]+1e-4,x.zone==="head"?this.ui.toast("KOPFTREFFER! \u{1F3AF}",1.2):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1);else{if(h.weapon==="rpg"||h.weapon==="grenade"||h.weapon==="bsniper")return this.explodeRocket(h),!0;if(h.weapon==="hsniper"){let _=1;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*x_/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4,g>55&&this.ui.toast(`Hyper-Treffer! ${Math.round(g)} m`,1)}else if(h.weapon==="hmini"){let _=1;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*xp/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4}else if(h.weapon==="minigun"){let _=QM;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*t_/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4}else if(h.weapon==="ear"){let _=1;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*xp/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4}else if(h.weapon==="blitz"||h.weapon==="pistols"){let _=mp.normal;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*mp.boss/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4,p.blindT=p.isBoss?u_:h_}else if(h.weapon==="cannon"){let _=1;if(p.isBoss){let v=p.chambers.length,E=p.chambers.indexOf(m),b=M=>Math.round(M*r_/v);_=Math.max(1,b(E+1)-b(E))}y=m.maxHp/_+1e-4}else if(h.weapon==="ar")y=m.maxHp/ZM+1e-4;else{let _=this.save.stonePower>0?1:0,v=dp.normal[_];if(p.isBoss){let E=p.chambers.length,b=p.chambers.indexOf(m),M=dp.boss[_],w=D=>Math.round(D*M/E);v=Math.max(1,w(b+1)-w(b))}y=m.maxHp/v+1e-4,h.curve!==0&&Math.abs(h.curve)>.2?this.ui.toast("Kurvenschuss!",1):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1)}}if(p.applyHit(m,y,h.vel),h.fart)for(let _=0;_<10;_++)this.particles.puff(h.pos,new C((Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3),.5,1,"#a7d86a");return p.alive&&h.stone==="eis"&&(p.frozenT=p.isBoss?Dd:Ld,this.ui.toast("Eingefroren! \u{1F9CA}",1),this.particles.puff(h.pos,new C(0,1,0),.6,.6,"#d8f6ff")),p.alive&&h.stone==="klebe"&&(p.slowT=Nd,this.ui.toast("Klebt! \u{1F36F}",1)),!0}}return!1}let u=n.center(this._pc||(this._pc=new C));if(n.balloon&&(u.y=n.balloon.pos.y+1.4),n.alive&&n.shield&&h.pos.distanceToSquared(u)<1.4){let p=-Math.sin(this.cam.yaw),x=-Math.cos(this.cam.yaw),m=h.pos.x-u.x,g=h.pos.z-u.z,y=Math.hypot(m,g)||1;if((m*p+g*x)/y>.17)return this.shieldBlock(h.pos),!0}return n.alive&&h.pos.distanceToSquared(u)<.7?(this.hurtPlayer(h.damage,h.pos),!0):!1});for(let h of this.enemies)h.update(t);this.enemies=this.enemies.filter(h=>!h.removed);for(let h of this.pickups)if(!h.taken){if(h.mesh.rotation.y+=t*2,h.mesh.position.y=h.pos.y+Math.sin(this.time*3+h.pos.x)*.15,h.stone){n.alive&&h.pos.distanceTo(n.pos)<1.8&&(h.taken=!0,this.scene.remove(h.mesh),this.save.stones[h.stone]+=h.amount,this.persist(),this.audio.pickup(),this.ui.toast(`+${h.amount} ${Be[h.stone].icon} ${Be[h.stone].name}e`,1.5));continue}n.alive&&h.pos.distanceTo(n.pos)<1.8&&n.hearts<n.maxHearts&&(h.taken=!0,this.scene.remove(h.mesh),n.heal(1),this.audio.pickup(),this.ui.toast("+1 \u2764\uFE0F",1))}if(this.winT>0&&(this.winT-=t,this.winT<=0)){this.finishLevel(!0);return}if(this.loseT>0&&(this.loseT-=t,this.loseT<=0)){this.finishLevel(!1);return}let d=this.boss&&this.boss.alive;this.ui.updateHud(t,{hearts:n.hearts,maxHearts:n.maxHearts,levelName:`Level ${this.level.L}: ${this.level.name}`,stars:this.save.stars,enemiesLeft:this.enemies.filter(h=>h.alive&&!h.isBoss).length,time:this.levelTime,boss:d?{name:this.level.bossName,hearts:this.boss.hearts,max:this.boss.maxHearts}:null,tension:this.weapon==="sling"?Math.max(0,1-(this.slingCd||0)/Uh):this.weapon==="sniper"?Math.max(0,1-this.sniperCd/fp):0,curve:this.curve,ammo:n.balloon||["sling","sword","blitz","pistols","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper"].includes(this.weapon)?null:this.save.ammo,stone:this.stone,stoneCount:this.stone==="kiesel"?null:this.save.stones[this.stone],stones:this.save.stones,wheel:this.wheelOpen?this.wheelSel:null,weapon:n.balloon?"cannon":this.weapon,dmg:this.save.stonePower>0?2:1,bossMark:this.bossMarker(),scope:o,battery:n.balloon?n.balloon.battery:null,prompt:a,device:this.input.lastDevice})}bossMarker(){let t=this.boss;if(!t||!t.alive)return null;let e=t.pos.clone();e.y+=3.2*t.scale;let n=Math.round(e.distanceTo(this.player.pos));e.project(this.camera);let i=e.x,r=e.y,o=e.z>1;o&&(i=-i,r=-r);let a=!o&&Math.abs(i)<.92&&Math.abs(r)<.88,l=0;if(!a){let c=Math.max(Math.abs(i)/.92,Math.abs(r)/.85,1e-6);o&&c<1,i/=c,r/=c,l=Math.atan2(-r,i)}return{x:(i+1)/2,y:(1-r)/2,dist:n,inside:a,ang:l}}assistDir(t,e){return e.clone().normalize()}launchParams(t){let e=this.player,n=this.cam.forward.clone();if(this.weapon==="ar"){let r=e.balloon?e.balloon.pos.clone().add(new C(0,2,0)):this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(A_),curve:0,grav:C_}}if(this.weapon==="sniper"){let r=this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(qM),curve:0,grav:YM}}return{origin:this.cam.cam.position.clone().addScaledVector(n,1),vel:n.multiplyScalar(pp),curve:0,grav:0}}shootSling(t,e=!1){let{origin:i,vel:r,grav:o}=this.launchParams(1);if(r.copy(this.assistDir(i,r.clone().normalize()).multiplyScalar(pp)),e){r.normalize().multiplyScalar(S_);let l=this.projectiles.spawn("player",i,r,0,0);l.damage=Nh(this.save),l.weapon="fart",this.projectiles.setFart(l),this.slingCd=Uh,this.audio.fart(0),this.particles.puff(i,r.clone().multiplyScalar(.02),.5,.6,"#b5e07a"),this.input.rumble(.3,.3,120);return}let a=this.projectiles.spawn("player",i,r,0,o);a.damage=Nh(this.save),this.slingCd=Uh,this.stone!=="kiesel"&&(this.save.stones[this.stone]>0&&(this.save.stones[this.stone]--,this.ammoDirty=!0,this.projectiles.setStone(a,this.stone)),this.save.stones[this.stone]<=0&&(this.ui.toast(`${Be[this.stone].name}e leer \u2013 zur\xFCck zum Kiesel`,1.4),this.stone="kiesel")),this.audio.shoot(1),this.input.rumble(.2,.5,90),this.cam.shake=.15}swingSword(t=n_){let e=this.player;this.swordCd=e_,e.swingT=ao,this.audio.shoot(.35);let n=null,i=1/0;for(let r of this.enemies){if(!r.alive||r.state==="flee")continue;let o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a)-.55*r.scale,c=e.pos.y+1-(r.pos.y+1.1*r.scale);l>t||Math.abs(c)>1.6*r.scale+.8||l<i&&(i=l,n=r)}n&&(e.yaw=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z),this.meleeHit(n),this.input.rumble(.6,.6,120),this.cam.shake=.25)}meleeHit(t){let e=this.player,n=new C(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize().multiplyScalar(8),i=t.chambers.find(o=>o.alive);if(!i)return;let r=t.type==="kleinwichtel"?Fh.small:Fh.normal;if(t.isBoss){let o=t.chambers.length,a=t.chambers.indexOf(i),l=c=>Math.round(c*Fh.boss/o);r=Math.max(1,l(a+1)-l(a))}t.applyHit(i,i.maxHp/r+1e-4,n)}scytheDash(){let t=this.player,e=this.cam.forward,n=Math.hypot(e.x,e.z)||1,i=Math.max(7,Math.min(24,7+e.y*30));t.dash(e.x/n*Mp,i,e.z/n*Mp,R_),this.dashCd=T_,this.dashHit=new Set,t.swingT=ao,this.audio.zap("blitz"),this.particles.puff(t.pos.clone().add(new C(0,1,0)),new C(-e.x,.3,-e.z),.5,.4,"#b7a3ff"),this.input.rumble(.4,.7,120),this.cam.shake=Math.max(this.cam.shake,.15)}dashHits(){let t=this.player;for(let e of this.enemies){if(!e.alive||this.dashHit.has(e))continue;let n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)-.55*e.scale,i=t.pos.y+1-(e.pos.y+1.1*e.scale);n>yp||Math.abs(i)>1.6*e.scale+1.2||(this.dashHit.add(e),this.meleeHit(e),this.audio.shoot(.35))}}shootCannon(){let t=this.player.balloon;this.cannonCd=s_;let e=t.muzzleWorld(),i=this.cam.cam.position.clone().addScaledVector(this.cam.forward,90).sub(e).normalize(),r=null,o=o_,a=new C;for(let c of this.enemies)if(c.alive)for(let f of c.chambers){if(!f.alive)continue;c.chamberWorld(f,a);let d=a.clone().sub(e),h=d.length();if(h>200)continue;let u=d.divideScalar(h).dot(i);u>o&&(o=u,r=a.clone())}r&&i.copy(r.sub(e).normalize());let l=this.projectiles.spawn("player",e,i.multiplyScalar(i_),0,0);l.weapon="cannon",l.mesh.scale.setScalar(2.2),this.audio.shoot(1),this.audio.tone(70,.25,"sine",.35,35),this.particles.puff(e,i.clone().normalize().multiplyScalar(3),.5,.4,"#ffffff"),this.input.rumble(.5,.5,90),this.cam.shake=Math.max(this.cam.shake,.18)}shootEnergy(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n);if(t==="ear"){let a=this.projectiles.spawn("player",i,r.multiplyScalar(w_),0,0);a.weapon="ear",this.projectiles.setEnergy(a,"hyper",0),e.fireT=.4,this.audio.zap("ear"),this.input.rumble(.15,.4,40),this.cam.shake=Math.max(this.cam.shake,.05);return}let o=this.projectiles.spawn("player",i,r.multiplyScalar(c_[t]),0,0);o.weapon=t,this.pistolSide=!this.pistolSide,this.projectiles.setEnergy(o,t==="blitz"?"blitz":this.pistolSide?"pistolR":"pistolL",3),e.fireT=.4,this.audio.zap(t),t==="blitz"?(this.input.rumble(.3,.6,70),this.cam.shake=Math.max(this.cam.shake,.1)):this.input.rumble(.05,.25,20)}shootMini(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.2),i=this.assistDir(n,e),r=this.projectiles.spawn("player",n,i.multiplyScalar(jM),0,0);r.weapon=this.weapon==="hmini"?"hmini":"minigun",this.projectiles.setEnergy(r,r.weapon==="hmini"?"hyper":"mini",0),t.fireT=.4,this.miniSnd=(this.miniSnd||0)+1,this.miniSnd%2===0&&this.audio.shoot(.25),this.input.rumble(.25,.45,40),this.cam.shake=Math.max(this.cam.shake,.06)}throwGrenade(){let t=this.player;this.grenadeCd=f_;let e=this.cam.forward,n=t.pos.clone().add(new C(0,1.8,0)).addScaledVector(new C(e.x,0,e.z).normalize(),.6),i=new C(e.x,Math.max(e.y,-.2)+.35,e.z).normalize(),r=this.projectiles.spawn("player",n,i.multiplyScalar(24).add(new C(t.vel.x*.5,0,t.vel.z*.5)),0,22);r.weapon="grenade",this.projectiles.setGrenade(r,m_),t.swingT=ao,this.audio.jump(),this.input.rumble(.2,.3,80)}shootHyper(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n,250);this.spawnHyper(t,i,r),this.hyperCd=t==="rpg"?y_:t==="bsniper"?KM:g_,e.fireT=.5,this.input.rumble(.5,.9,140),this.cam.shake=Math.max(this.cam.shake,t==="rpg"?.3:.2)}spawnHyper(t,e,n){if(t==="bsniper"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(gp),0,0);i.weapon="bsniper",this.projectiles.setRocket(i),this.audio.sniperShot()}else if(t==="rpg"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(M_),0,0);i.weapon="rpg",this.projectiles.setRocket(i),this.audio.rocket()}else{let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(gp),0,0);i.weapon="hsniper",i.sniper=!0,this.projectiles.setEnergy(i,"hyper",0),this.audio.sniperShot()}}explodeRocket(t){t.exploded||(t.exploded=!0,t.weapon==="grenade"?this.explode(t.pos.clone(),d_,p_):this.explode(t.pos.clone(),__,v_))}explode(t,e,n){for(let r of this.enemies){if(!r.alive)continue;let o=Math.hypot(r.pos.x-t.x,r.pos.z-t.z),a=Math.abs(r.pos.y+r.scale-t.y);if(o>e+.5*r.scale||a>e)continue;let l=new C(r.pos.x-t.x,0,r.pos.z-t.z).normalize().multiplyScalar(10);if(!r.isBoss){for(let f of r.chambers)f.alive&&r.alive&&r.applyHit(f,f.maxHp+1,l);continue}let c=r.chambers.reduce((f,d)=>f+d.maxHp,0)/n+1e-4;for(let f of r.chambers){if(!f.alive||c<=0)continue;let d=Math.min(c,f.hp+1e-4);c-=d,r.applyHit(f,d,l)}}for(let r=0;r<26;r++)this.particles.puff(t,new C((Math.random()-.5)*14,Math.random()*9,(Math.random()-.5)*14),.6+Math.random()*.7,.8,["#ffcf4a","#ff7bf2","#ff8c2b","#ffffff","#9a958c"][r%5]);this.particles.confetti(t,60,10,["#ffcf4a","#ff7bf2","#ffffff"]);let i=t.distanceTo(this.player.pos);this.audio.boom(i),this.cam.shake=Math.max(this.cam.shake,Math.max(.1,.6-i*.01)),this.input.rumble(.8,1,250)}gigaTarget(t,e,n=250){let i=null,r=1/0,o=new C,a=this.world.collision;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,o);let f=o.clone().sub(t),d=f.length(),h=f.dot(e);d>n||d>=r||h<=0||Math.sqrt(Math.max(0,d*d-h*h))>c.r*l.scale||a.segmentFree(t.x,t.y,t.z,o.x,o.y,o.z,30)<.97||(r=d,i={e:l,c,w:o.clone()})}return i}gigaHit(t,e,n){let{e:i,c:r}=t;if(!i.isBoss){i.applyHit(r,r.maxHp+1,n);return}if(i.gigaAcc=(i.gigaAcc||0)+e,i.gigaAcc<.1)return;let o=i.chambers.reduce((a,l)=>a+l.maxHp,0);i.applyHit(r,o/E_*i.gigaAcc+1e-4,n),i.gigaAcc=0}fireGiga(t){let e=this.player,n=this.cam.forward.clone(),i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.gigaTarget(i,n),o;if(r)this.gigaHit(r,t,n.clone().multiplyScalar(6)),o=r.w;else{let f=this.world.collision.segmentFree(i.x,i.y,i.z,i.x+n.x*250,i.y+n.y*250,i.z+n.z*250,60);o=i.clone().addScaledVector(n,250*f)}if(!this.gigaBeam){let f=new Gt(.05,.05,1,6,1,!0);f.translate(0,.5,0),f.rotateX(Math.PI/2),this.gigaBeam=new F(f,new Se({color:"#bff8ff",transparent:!0,opacity:.85})),this.gigaBeam.material.userData.noToon=!0,this.scene.add(this.gigaBeam)}e.giga.updateWorldMatrix(!0,!1);let a=new C(0,.02,.55).applyMatrix4(e.giga.matrixWorld),l=this.gigaBeam;l.visible=!0,l.position.copy(a),l.lookAt(o);let c=.6+Math.random()*.8;l.scale.set(c,c,a.distanceTo(o)),l.material.color.setHSL(this.time*2%1,1,.75),Math.random()<.4&&this.particles.puff(o,new C(0,.5,0),.2,.3,"#ffffff"),e.fireT=.4,this.audio.giga(),this.input.rumble(.1,.3,30)}shieldBlock(t){this.audio.click(),this.particles.puff(t,new C(0,1.5,0),.4,.35,"#cfe3ff"),this.input.rumble(.3,.2,60),this.shieldBlocks=(this.shieldBlocks||0)+1}hurtPlayer(t,e){let n=this.player;return!n.alive||!n.hit(t)?!1:(this.damageTaken=!0,this.audio.hurt(),this.ui.hurtFlash(),this.input.rumble(.8,.4,200),this.cam.shake=.6,this.particles.puff(e,new C(0,2,0),.6,.5,"#ffc2d1"),n.alive||(this.loseT=3,this.audio.lose(),this.preview.setVisible(!1)),!0)}magnetTarget(t,e=Hd,n=.35){let i=null,r=e*e,o=t.vel.clone().normalize(),a=new C;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,a);let f=a.distanceToSquared(t.pos);f<r&&a.clone().sub(t.pos).normalize().dot(o)>n&&(r=f,i=a.clone())}return i}useAmmo(){return this.save.ammo>0?(this.save.ammo--,this.ammoDirty=!0,!0):((!this.noAmmoT||this.time>this.noAmmoT)&&(this.ui.toast("Keine Munition! Shop: 1000 Schuss = 200 \u2B50",1.5),this.audio.click(),this.noAmmoT=this.time+1.5),!1)}shootAR(){let{origin:t,vel:e,grav:n}=this.launchParams(1),i=this.projectiles.spawn("player",t,e,0,n);i.weapon="ar",this.audio.shoot(.4),this.input.rumble(.15,.3,50),this.cam.shake=Math.max(this.cam.shake,.08)}shootSniper(t){let{origin:e,vel:n,grav:i}=this.launchParams(1),r=this.projectiles.spawn("player",e,n,0,i);r.weapon="sniper",r.sniper=!0,this.sniperCd=fp,this.audio.shoot(1),this.audio.tone(90,.3,"sine",.4,40),this.input.rumble(.6,.6,140),this.cam.shake=t?.1:.3}updateAttract(t){let e=this.time*.05,n=new C(-20,0,0);this.camera.position.set(n.x+Math.cos(e)*150,70,n.z+Math.sin(e)*120),this.camera.lookAt(n.x,10,n.z),this.camera.fov!==60&&(this.camera.fov=60,this.camera.updateProjectionMatrix())}loop(){requestAnimationFrame(()=>this.loop());let t=Math.min(.05,this.clock.getDelta());this.time+=t,this.input.touch.setVisible(this.state==="playing");let e=this.input.update();if(this.state==="title"){let i=document.getElementById("padinfo");i&&(i.textContent=this.input.padConnected?`\u{1F3AE} Controller verbunden: ${this.input.padName.slice(0,40)}`:"Kein Controller erkannt \u2013 Xbox-Controller per USB/Bluetooth verbinden und eine Taste dr\xFCcken."),(e.confirm||this.input.padConnected&&e.anyKey)&&this.onTitleConfirm(),this.updateAttract(t)}else if(this.state==="playing")this.updatePlaying(t,e);else{this.state!=="paused"&&this.updateAttract(t);let i=this.ui.handleNav(e);!i&&e.buy&&this.ui.current==="shop"&&this.ui.nav&&(this.ui.nav.onSelect(this.ui.nav.i),i="select"),!i&&(e.back||e.shopExit&&this.ui.current==="shop")&&this.menuBack?this.menuBack():this.state==="paused"&&e.pause&&this.resume()}let n=this.state==="playing"||this.state==="paused"?this.player.pos:new C(-20,0,0);if(this.world.update(t,n,this.time),this.state!=="paused"){this.particles.update(t,(i,r,o)=>this.world.collision.groundAt(i,r,o,.2).h);for(let i of this.world.trampolines){let r=i.data.mesh,o=r.userData.wobble||0;o>0&&(r.userData.wobble=Math.max(0,o-t*2.5),r.scale.y=1-Math.sin(o*25)*o*3,r.position.y=.55-Math.sin(o*25)*o*.25)}}if(this.toonT=(this.toonT||0)-1,this.toonT<=0){this.toonT=20,Sd(this.scene),Cl(this.player.model);for(let i of this.enemies)i.root&&Cl(i.root);for(let i of this.balloons)i.group&&Cl(i.group)}this.renderer.render(this.scene,this.camera)}};window.addEventListener("load",()=>{setTimeout(()=>{try{window.game=new Bh}catch(s){let t=document.getElementById("loading");throw t&&(t.textContent="Fehler beim Start: "+s.message),s}},30)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
