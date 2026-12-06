(()=>{var wu=0,Cc=1,Tu=2;var zr=1,wa=2,Ls=3,Ri=0,ze=1,we=2,qi=0,Ds=1,Pc=2,Ic=3,Lc=4,Ru=5;var Yi=100,Au=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,Dc=204,Nc=205,Fu=206,Hu=207,Bu=208,Ou=209,zu=210,ku=211,Gu=212,Vu=213,Wu=214,zo=0,ko=1,Go=2,Ms=3,Vo=4,Wo=5,Xo=6,qo=7,kr=0,Xu=1,qu=2,Yn=0,Uc=1,Fc=2,Hc=3,Bc=4,Oc=5,zc=6,kc=7;var Gc=300,$i=301,Ns=302,Ta=303,Ra=304,oi=1e3,Rn=1001,Yo=1002,Be=1003,Yu=1004;var Gr=1005;var ln=1006,Aa=1007;var hi=1008;var hn=1009,Vc=1010,Wc=1011,Us=1012,Ca=1013,zn=1014,Ln=1015,kn=1016,Pa=1017,Ia=1018,Zi=1020,Xc=35902,qc=35899,Yc=1021,$c=1022,vn=1023,ai=1026,ui=1027,La=1028,Da=1029,Ai=1030,Na=1031;var Ua=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Fa=35840,Ha=35841,Ba=35842,Oa=35843,za=36196,ka=37492,Ga=37496,Va=37488,Wa=37489,Yr=37490,Xa=37491,qa=37808,Ya=37809,$a=37810,Za=37811,Ka=37812,Ja=37813,ja=37814,Qa=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,$r=36285,ul=36286;var rr=2300,$o=2301,Bo=2302,yc=2303,_c=2400,Mc=2401,vc=2402;var $u=3200;var Ki=0,Zu=1,fi="",He="srgb",or="srgb-linear",ar="linear",ve="srgb";var Oo=7680;var Ku=519,Ju=512,ju=513,Qu=514,Zc=515,tf=516,ef=517,Kc=518,Jc=519,jc=35044,Fs=35048;var Qc="300 es",An=2e3,vs=2001;function yp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){let s=lr("canvas");return s.style.display="block",s}var Vh={},Es=null;function cr(...s){let t="THREE."+s.shift();Es?Es("log",t,...s):console.log(t,...s)}function sf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=sf(s);let t="THREE."+s.shift();if(Es)Es("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ne(...s){s=sf(s);let t="THREE."+s.shift();if(Es)Es("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nr(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,ee(...s))}function rf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var of={[zo]:zo,[Go]:Xo,[Vo]:Vo,[Ms]:Wo,[ko]:ko,[Xo]:Go,[qo]:qo,[Wo]:Ms},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,Zo=180/Math.PI;function Ci(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Mp(s,t){return(s%t+t)%t}function ql(s,t,e){return(1-e)*s+e*t}function af(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(s,t){if(t.constructor===Float32Array)return s;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cf(s,t){if(t.constructor===Float32Array)return s;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var rh=class rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var Ct=rh,Oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],h=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==u||f!==p){let m=l*h+c*u+f*p+d*x;m<0&&(h=-h,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=y,c*=y,f*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=r[o],h=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+f*d+l*u-c*h,t[e+1]=l*p+f*h+c*d-a*u,t[e+2]=c*p+f*u+a*h-l*d,t[e+3]=f*p-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),d=a(r/2),h=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=i+l*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var C=oh,Yl=new C,Wh=new Oe,ah=class ah{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],v=i[4],M=i[7],E=i[2],b=i[5],_=i[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*v+l*b,r[6]=o*g+a*M+l*_,r[1]=c*x+f*y+d*E,r[4]=c*m+f*v+d*b,r[7]=c*g+f*M+d*_,r[2]=h*x+u*y+p*E,r[5]=h*m+u*v+p*b,r[8]=h*g+u*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*o-a*c,h=a*l-f*r,u=c*r-o*l,p=e*d+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var re=ah,$l=new re,Xh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let s={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[or]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),s}var ge=vp();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var es,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=lr("canvas")),es.width=t.width,es.height=t.height;let i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Zl(i[o].image)):r.push(Zl(i[o]))}else r=Zl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Sp=0,Kl=new C,cn=class s extends Wn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=ln,o=hi,a=vn,l=hn,c=s.DEFAULT_ANISOTROPY,f=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ci(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Gc;cn.DEFAULT_ANISOTROPY=1;var lh=class lh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(u+1)/2,E=(g+1)/2,b=(f+h)/4,_=(d+x)/4,w=(p+m)/4;return v>M&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=_/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(h-f)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;var Ce=lh,Jo=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ba=class ba{constructor(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m)}set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=u*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=p*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=x-h*d,e[8]=p*d+u,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=o*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,wp)}lookAt(t,e,n){let i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(n,dn),gi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(n,dn)),gi.normalize(),co.crossVectors(dn,gi),i[0]=gi.x,i[4]=co.x,i[8]=dn.x,i[1]=gi.y,i[5]=co.y,i[9]=dn.y,i[2]=gi.z,i[6]=co.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],E=n[15],b=i[0],_=i[4],w=i[8],D=i[12],P=i[1],U=i[5],G=i[9],X=i[13],L=i[2],Y=i[6],K=i[10],q=i[14],xt=i[3],tt=i[7],at=i[11],dt=i[15];return r[0]=o*b+a*P+l*L+c*xt,r[4]=o*_+a*U+l*Y+c*tt,r[8]=o*w+a*G+l*K+c*at,r[12]=o*D+a*X+l*q+c*dt,r[1]=f*b+d*P+h*L+u*xt,r[5]=f*_+d*U+h*Y+u*tt,r[9]=f*w+d*G+h*K+u*at,r[13]=f*D+d*X+h*q+u*dt,r[2]=p*b+x*P+m*L+g*xt,r[6]=p*_+x*U+m*Y+g*tt,r[10]=p*w+x*G+m*K+g*at,r[14]=p*D+x*X+m*q+g*dt,r[3]=y*b+v*P+M*L+E*xt,r[7]=y*_+v*U+M*Y+E*tt,r[11]=y*w+v*G+M*K+E*at,r[15]=y*D+v*X+M*q+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*h,v=a*u-c*d,M=a*h-l*d,E=o*u-c*f,b=o*h-l*f,_=o*d-a*f;return e*(x*y-m*v+g*M)-n*(p*y-m*E+g*b)+i*(p*v-x*E+g*_)-r*(p*M-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,v=e*l-i*o,M=e*c-r*o,E=n*l-i*a,b=n*c-r*a,_=i*c-r*l,w=f*x-d*p,D=f*m-h*p,P=f*g-u*p,U=d*m-h*x,G=d*g-u*x,X=h*g-u*m,L=y*X-v*G+M*U+E*P-b*D+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return t[0]=(a*X-l*G+c*U)*Y,t[1]=(i*G-n*X-r*U)*Y,t[2]=(x*_-m*b+g*E)*Y,t[3]=(h*b-d*_-u*E)*Y,t[4]=(l*P-o*X-c*D)*Y,t[5]=(e*X-i*P+r*D)*Y,t[6]=(m*M-p*_-g*v)*Y,t[7]=(f*_-h*M+u*v)*Y,t[8]=(o*G-a*P+c*w)*Y,t[9]=(n*P-e*G-r*w)*Y,t[10]=(p*b-x*M+g*y)*Y,t[11]=(d*M-f*b-u*y)*Y,t[12]=(a*D-o*U-l*w)*Y,t[13]=(e*U-n*D+i*w)*Y,t[14]=(x*v-p*E-m*y)*Y,t[15]=(f*E-d*v+h*y)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,d=a+a,h=r*c,u=r*f,p=r*d,x=o*f,m=o*d,g=a*d,y=l*c,v=l*f,M=l*d,E=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*E,i[1]=(u+M)*E,i[2]=(p-v)*E,i[3]=0,i[4]=(u-M)*b,i[5]=(1-(h+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+v)*_,i[9]=(m-y)*_,i[10]=(1-(h+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ns.set(i[0],i[1],i[2]).length(),a=ns.set(i[4],i[5],i[6]).length(),l=ns.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,f=1/a,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=f,Un.elements[5]*=f,Un.elements[6]*=f,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=An,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===An)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=An,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===An)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===vs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ba.prototype.isMatrix4=!0;var le=ba,ns=new C,Un=new le,bp=new C(0,0,0),wp=new C(1,1,1),gi=new C,co=new C,dn=new C,Yh=new le,$h=new Oe,nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,Zh=new C,is=new Oe,Qn=new le,ho=new C,Xs=new C,Rp=new C,Ap=new Oe,Kh=new C(1,0,0),Jh=new C(0,1,0),jh=new C(0,0,1),Qh={type:"added"},Cp={type:"removed"},ss={type:"childadded",child:null},Jl={type:"childremoved",child:null},Ye=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new nn,n=new Oe,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Xs,ho,this.up):Qn.lookAt(ho,Xs,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Qn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),ss.child=t,this.dispatchEvent(ss),ss.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Jl.child=t,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new C(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function jl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Mp(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jl(o,r,t+1/3),this.g=jl(o,r,t),this.b=jl(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ge.workingToColorSpace(en.copy(this),t),Math.round(ue(en.r*255,0,255))*65536+Math.round(ue(en.g*255,0,255))*256+Math.round(ue(en.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=He){ge.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(uo);let n=ql(xi.h,uo.h,e),i=ql(xi.s,uo.s,e),r=ql(xi.l,uo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Dt;Dt.NAMES=hf;var ws=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new C,ti=new C,Ql=new C,ei=new C,rs=new C,os=new C,tu=new C,tc=new C,ec=new C,nc=new C,ic=new Ce,sc=new Ce,rc=new Ce,si=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fn.subVectors(i,e),ti.subVectors(n,e),Ql.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ti),l=Fn.dot(Ql),c=ti.dot(ti),f=ti.dot(Ql),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-a*f)*h,p=(o*f-a*l)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),ti.subVectors(t,e),Fn.cross(ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Fn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;rs.subVectors(i,n),os.subVectors(r,n),tc.subVectors(t,n);let l=rs.dot(tc),c=os.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,i);let f=rs.dot(ec),d=os.dot(ec);if(f>=0&&d<=f)return e.copy(i);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(rs,o);nc.subVectors(t,r);let u=rs.dot(nc),p=os.dot(nc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(os,a);let m=f*p-u*d;if(m<=0&&d-f>=0&&u-p>=0)return tu.subVectors(r,i),a=(d-f)/(d-f+(u-p)),e.copy(i).addScaledVector(tu,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),po.subVectors(this.max,qs),as.subVectors(t.a,qs),ls.subVectors(t.b,qs),cs.subVectors(t.c,qs),yi.subVectors(ls,as),_i.subVectors(cs,ls),Fi.subVectors(as,cs);let e=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!oc(e,as,ls,cs,po)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,as,ls,cs,po))?!1:(mo.crossVectors(yi,_i),e=[mo.x,mo.y,mo.z],oc(e,as,ls,cs,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new C,new C,new C,new C,new C,new C,new C,new C],Hn=new C,fo=new Xn,as=new C,ls=new C,cs=new C,yi=new C,_i=new C,Fi=new C,qs=new C,po=new C,mo=new C,Hi=new C;function oc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hi.fromArray(s,r);let a=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),f=n.dot(Hi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Fe=new C,go=new Ct,Ip=0,Cn=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.array)}};var dr=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=new Xn,Ys=new C,ac=new C,li=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(ac)),this.expandByPoint(Ys.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dp=0,Tn=new le,lc=new Ye,hs=new C,pn=new Xn,$s=new Xn,qe=new C,_e=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(pn.min,$s.min),pn.expandByPoint(qe),qe.addVectors(pn.max,$s.max),pn.expandByPoint(qe)):(pn.expandByPoint($s.min),pn.expandByPoint($s.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)qe.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),qe.add(hs)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;let f=new C,d=new C,h=new C,u=new Ct,p=new Ct,x=new Ct,m=new C,g=new C;function y(D,P,U){c[D]=c[P]=c[U]=1,f.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,U),d.sub(f),h.sub(f),p.sub(u),x.sub(u);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(G),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(G),a[D].add(m),a[P].add(m),a[U].add(m),l[D].add(g),l[P].add(g),l[U].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,P=v.length;D<P;++D){let U=v[D],G=U.start,X=U.count;for(let L=G,Y=G+X;L<Y;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new C,E=new C,b=new C,_=new C;function w(D){b.fromBufferAttribute(i,D),_.copy(b);let P=a[D];M.copy(P),M.sub(b.multiplyScalar(b.dot(P))).normalize(),E.crossVectors(_,P);let G=E.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,G)}for(let D=0,P=n.count;D<P;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,f=new C,d=new C;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[u++]}return new Cn(h,f,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var on=new C,mr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.data.array)}},cc=new C,Np=new C,Up=new re,Bn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(cc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),i=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,gn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Ds,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},us,Zs=new C,fs=new C,ds=new C,ps=new Ct,Ks=new Ct,uf=new le,xo=new C,Js=new C,yo=new C,nu=new Ct,hc=new Ct,iu=new Ct,zi=class extends Ye{constructor(t=new vi){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qo(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new mr(n,3,0,!1)),us.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ds.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;_o(xo.set(-.5,-.5,0),ds,o,fs,i,r),_o(Js.set(.5,-.5,0),ds,o,fs,i,r),_o(yo.set(.5,.5,0),ds,o,fs,i,r),nu.set(0,0),hc.set(1,0),iu.set(1,1);let a=t.ray.intersectTriangle(xo,Js,yo,!1,Zs);if(a===null&&(_o(Js.set(-.5,.5,0),ds,o,fs,i,r),hc.set(0,1),a=t.ray.intersectTriangle(xo,yo,Js,!1,Zs),a===null))return;let l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:si.getInterpolation(Zs,xo,Js,yo,nu,hc,iu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function _o(s,t,e,n,i,r){ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ks.x=r*ps.x-i*ps.y,Ks.y=i*ps.x+r*ps.y):Ks.copy(ps),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(uf)}var ii=new C,uc=new C,Mo=new C,vo=new C,gr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uc.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=vo.dot(this.direction),l=-vo.dot(Mo),c=vo.lengthSq(),f=Math.abs(1-o*o),d,h,u,p;if(f>0)if(d=o*l-a,h=o*a-l,p=r*f,d>=0)if(h>=-p)if(h<=p){let x=1/f;d*=x,h*=x,u=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uc).addScaledVector(Mo,h),u}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=t.x-o.x,h=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),E=Math.abs(c),b=Math.abs(f),_,w,D,P,U,G,X,L,Y,K,q,xt;if(M>=E&&M>=b?(D=l,G=d,Y=p,xt=g,l>=0?(_=c,w=f,P=h,U=u,X=x,L=m,K=y,q=v):(_=f,w=c,P=u,U=h,X=m,L=x,K=v,q=y)):E>=b?(D=c,G=h,Y=x,xt=y,c>=0?(_=f,w=l,P=u,U=d,X=m,L=p,K=v,q=g):(_=l,w=f,P=d,U=u,X=p,L=m,K=g,q=v)):(D=f,G=u,Y=m,xt=v,f>=0?(_=l,w=c,P=d,U=h,X=p,L=x,K=g,q=y):(_=c,w=l,P=h,U=d,X=x,L=p,K=y,q=g)),D===0)return null;let tt=_/D,at=w/D,dt=1/D,Ut=P-tt*G,_t=U-at*G,B=X-tt*Y,lt=L-at*Y,pt=K-tt*xt,yt=q-at*xt,mt=pt*lt-yt*B,bt=Ut*yt-_t*pt,Gt=B*_t-lt*Ut;if(i){if(mt<0||bt<0||Gt<0)return null}else if((mt<0||bt<0||Gt<0)&&(mt>0||bt>0||Gt>0))return null;let Ft=mt+bt+Gt;if(Ft===0)return null;let Wt=dt*(mt*G+bt*Y+Gt*xt);return(Ft>0?Wt<0:Wt>0)?null:this.at(Wt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new le,Bi=new gr,Eo=new li,ru=new C,So=new C,bo=new C,wo=new C,fc=new C,To=new C,ou=new C,Ro=new C,O=class extends Ye{constructor(t=new _e,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],d=r[l];f!==0&&(fc.fromBufferAttribute(d,t),o?To.addScaledVector(fc,f):To.addScaledVector(fc.sub(e),f))}e.add(To)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Eo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Eo,ru)===null||Bi.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,E=v;M<E;M+=3){let b=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);i=Ao(this,g,t,n,c,f,d,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);i=Ao(this,o,t,n,c,f,d,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,E=v;M<E;M+=3){let b=M,_=M+1,w=M+2;i=Ao(this,g,t,n,c,f,d,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;i=Ao(this,o,t,n,c,f,d,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Hp(s,t,e,n,i,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ri,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:s}}function Ao(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,So),s.getVertexPosition(l,bo),s.getVertexPosition(c,wo);let f=Hp(s,t,e,n,So,bo,wo,ou);if(f){let d=new C;si.getBarycoord(ou,So,bo,wo,d),i&&(f.uv=si.getInterpolatedAttribute(i,a,l,c,d,new Ct)),r&&(f.uv1=si.getInterpolatedAttribute(r,a,l,c,d,new Ct)),o&&(f.normal=si.getInterpolatedAttribute(o,a,l,c,d,new C),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};si.getNormal(So,bo,wo,h.normal),f.face=h,f.barycoord=d}return f}var ki=class extends cn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Be,f=Be,d,h){super(null,o,a,l,c,f,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends Cn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new le,au=new le,Co=[],lu=new Xn,Bp=new le,js=new O,Qs=new li,Je=class extends O{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),lu.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Qs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),au.multiplyMatrices(n,ms),js.matrixWorld=au,js.raycast(t,Co);for(let o=0,a=Co.length;o<a;o++){let l=Co[o];l.instanceId=r,l.object=this,e.push(l)}Co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(i*this.count),i,this.count,La,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new li,Op=new Ct(.5,.5),Po=new C,Ei=class{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-o,u-f,g-p,E-y).normalize(),i[1].setComponents(c+o,u+f,g+p,E+y).normalize(),i[2].setComponents(c+a,u+d,g+x,E+v).normalize(),i[3].setComponents(c-a,u-d,g-x,E-v).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,u-h,g-m,E-M).normalize();else if(i[4].setComponents(c-l,u-h,g-m,E-M).normalize(),e===An)i[5].setComponents(c+l,u+h,g+m,E+M).normalize();else if(e===vs)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=Op.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Po.x=i.normal.x>0?t.max.x:t.min.x,Po.y=i.normal.y>0?t.max.y:t.min.y,Po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new le,ta=class s{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ei),n[i].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ei),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Si=class extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ea=new C,na=new C,hu=new le,tr=new gr,Io=new li,dc=new C,uu=new C,Gi=class extends Ye{constructor(t=new _e,e=new Si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ea.fromBufferAttribute(e,i-1),na.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ea.distanceTo(na);t.setAttribute("lineDistance",new Qt(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;hu.copy(i).invert(),tr.copy(t.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=f.getX(x),y=f.getX(x+1),v=Lo(this,t,tr,l,g,y,x);v&&e.push(v)}if(this.isLineLoop){let x=f.getX(p-1),m=f.getX(u),g=Lo(this,t,tr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=Lo(this,t,tr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Lo(this,t,tr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(ea.fromBufferAttribute(a,i),na.fromBufferAttribute(a,r),e.distanceSqToSegment(ea,na,dc,uu)>n)return;dc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var yr=class extends cn{constructor(t=[],e=$i,n,i,r,o,a,l,c,f){super(t,e,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qn=class extends cn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends cn{constructor(t,e,n=zn,i,r,o,a=Be,l=Be,c,f=ai,d=1){if(f!==ai&&f!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends ci{constructor(t,e=zn,n=$i,i,r,o=Be,a=Be,l,c=ai){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function p(x,m,g,y,v,M,E,b,_,w,D){let P=M/_,U=E/w,G=M/2,X=E/2,L=b/2,Y=_+1,K=w+1,q=0,xt=0,tt=new C;for(let at=0;at<K;at++){let dt=at*U-X;for(let Ut=0;Ut<Y;Ut++){let _t=Ut*P-G;tt[x]=_t*y,tt[m]=dt*v,tt[g]=L,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[g]=b>0?1:-1,f.push(tt.x,tt.y,tt.z),d.push(Ut/_),d.push(1-at/w),q+=1}}for(let at=0;at<w;at++)for(let dt=0;dt<_;dt++){let Ut=h+dt+Y*at,_t=h+dt+Y*(at+1),B=h+(dt+1)+Y*(at+1),lt=h+(dt+1)+Y*at;l.push(Ut,_t,lt),l.push(_t,B,lt),xt+=6}a.addGroup(u,xt,D),u+=xt,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xn=class s extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],f=e/2,d=Math.PI/2*t,h=e,u=2*d+h,p=n*2+r,x=i+1,m=new C,g=new C;for(let y=0;y<=p;y++){let v=0,M=0,E=0,b=0;if(y<=n){let D=y/n,P=D*Math.PI/2;M=-f-t*Math.cos(P),E=t*Math.sin(P),b=-t*Math.cos(P),v=D*d}else if(y<=n+r){let D=(y-n)/r;M=-f+D*e,E=t,b=0,v=d+D*h}else{let D=(y-n-r)/n,P=D*Math.PI/2;M=f+t*Math.sin(P),E=t*Math.cos(P),b=t*Math.sin(P),v=d+h+D*d}let _=Math.max(0,Math.min(1,v/u)),w=0;y===0?w=.5/i:y===p&&(w=-.5/i);for(let D=0;D<=i;D++){let P=D/i,U=P*Math.PI*2,G=Math.sin(U),X=Math.cos(U);g.x=-E*X,g.y=M,g.z=E*G,a.push(g.x,g.y,g.z),m.set(-E*X,b,E*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+w,_)}if(y>0){let D=(y-1)*x;for(let P=0;P<i;P++){let U=D+P,G=D+P+1,X=y*x+P,L=y*x+P+1;o.push(U,G,X),o.push(G,L,X)}}}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pn=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,f=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xt=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],d=[],h=[],u=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function y(){let M=new C,E=new C,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let D=[],P=w/r,U=P*(e-t)+t;for(let G=0;G<=i;G++){let X=G/i,L=X*l+a,Y=Math.sin(L),K=Math.cos(L);E.x=U*Y,E.y=-P*n+m,E.z=U*K,d.push(E.x,E.y,E.z),M.set(Y,_,K).normalize(),h.push(M.x,M.y,M.z),u.push(X,1-P),D.push(p++)}x.push(D)}for(let w=0;w<i;w++)for(let D=0;D<r;D++){let P=x[D][w],U=x[D+1][w],G=x[D+1][w+1],X=x[D][w+1];(t>0||D!==0)&&(f.push(P,U,X),b+=3),(e>0||D!==r-1)&&(f.push(U,G,X),b+=3)}c.addGroup(g,b,0),g+=b}function v(M){let E=p,b=new Ct,_=new C,w=0,D=M===!0?t:e,P=M===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*P,0),h.push(0,P,0),u.push(.5,.5),p++;let U=p;for(let G=0;G<=i;G++){let L=G/i*l+a,Y=Math.cos(L),K=Math.sin(L);_.x=D*K,_.y=m*P,_.z=D*Y,d.push(_.x,_.y,_.z),h.push(0,P,0),b.x=Y*.5+.5,b.y=K*.5*P+.5,u.push(b.x,b.y),p++}for(let G=0;G<i;G++){let X=E+G,L=U+G;M===!0?f.push(L,L+1,X):f.push(L+1,L,X),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class s extends Xt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),f(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new C,M=new C,E=new C;for(let b=0;b<e.length;b+=3)u(e[b+0],v),u(e[b+1],M),u(e[b+2],E),l(v,M,E,y)}function l(y,v,M,E){let b=E+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let D=y.clone().lerp(M,w/b),P=v.clone().lerp(M,w/b),U=b-w;for(let G=0;G<=U;G++)G===0&&w===b?_[w][G]=D:_[w][G]=D.clone().lerp(P,G/U)}for(let w=0;w<b;w++)for(let D=0;D<2*(b-w)-1;D++){let P=Math.floor(D/2);D%2===0?(h(_[w][P+1]),h(_[w+1][P]),h(_[w][P])):(h(_[w][P+1]),h(_[w+1][P+1]),h(_[w+1][P]))}}function c(y){let v=new C;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function f(){let y=new C;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(M,1-E)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],E=o[y+4],b=Math.max(v,M,E),_=Math.min(v,M,E);b>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function u(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let y=new C,v=new C,M=new C,E=new C,b=new Ct,_=new Ct,w=new Ct;for(let D=0,P=0;D<r.length;D+=9,P+=6){y.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),b.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),E.copy(y).add(v).add(M).divideScalar(3);let U=m(E);x(b,P+0,y,U),x(_,P+2,v,U),x(w,P+4,M,U)}}function x(y,v,M,E){E<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},vr=class s extends Ts{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let f=n[i],h=n[i+1]-f,u=(o-f)/h;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],o=[],a=new C,l=new le;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends Rs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,u*=f,i(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var fu=new C,du=new C,pc=new th,mc=new th,gc=new th,sa=class extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%r]:(du.subVectors(i[0],i[1]).add(i[0]),c=du);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(fu.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),pc.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,p,x,m),mc.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,p,x,m),gc.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),mc.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),gc.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function zp(s,t){let e=1-s;return e*e*t}function kp(s,t){return 2*(1-s)*s*t}function Gp(s,t){return s*s*t}function ir(s,t,e,n){return zp(s,t)+kp(s,e)+Gp(s,n)}function Vp(s,t){let e=1-s;return e*e*e*t}function Wp(s,t){let e=1-s;return 3*e*e*s*t}function Xp(s,t){return 3*(1-s)*s*s*t}function qp(s,t){return s*s*s*t}function sr(s,t,e,n,i){return Vp(s,t)+Wp(s,e)+Xp(s,n)+qp(s,i)}var Er=class extends yn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,i.x,r.x,o.x,a.x),sr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends yn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,i.x,r.x,o.x,a.x),sr(t,i.y,r.y,o.y,a.y),sr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends yn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends yn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends yn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,i.x,r.x,o.x),ir(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends yn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,i.x,r.x,o.x),ir(t,i.y,r.y,o.y),ir(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(pu(a,l.x,c.x,f.x,d.x),pu(a,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:sa,CubicBezierCurve:Er,CubicBezierCurve3:ra,EllipseCurve:Rs,LineCurve:Sr,LineCurve3:oa,QuadraticBezierCurve:br,QuadraticBezierCurve3:aa,SplineCurve:wr}),la=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ec[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Tr=class extends la{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new br(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Er(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Rs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends Tr{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Tr().fromJSON(i))}return this}};function Yp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ff(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=jp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let f=a,d=l;for(let h=e;h<i;h+=e){let u=s[h],p=s[h+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>d&&(d=p)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return Rr(r,o,e,a,l,c,0),o}function ff(s,t,e,n,i){let r;if(i===cm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=mu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=mu(o/n|0,s[o],s[o+1],r);return r&&Cs(r,r.next)&&(Cr(r),r=r.next),r}function Vi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&im(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Zp(s,n,i,r):$p(s)){t.push(l.i,s.i,c.i),Cr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Kp(Vi(s),t),Rr(s,t,e,n,i,r,2)):o===2&&Jp(s,t,e,n,i,r):Rr(Vi(s),t,e,n,i,r,1);break}}}function $p(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=d&&p.y<=u&&er(i,a,r,l,o,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Le(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,f=i.y,d=r.y,h=o.y,u=Math.min(a,l,c),p=Math.min(f,d,h),x=Math.max(a,l,c),m=Math.max(f,d,h),g=Sc(u,p,t,e,n),y=Sc(x,m,t,e,n),v=s.prevZ,M=s.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&er(a,f,l,d,c,h,v.x,v.y)&&Le(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&er(a,f,l,d,c,h,M.x,M.y)&&Le(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&er(a,f,l,d,c,h,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&er(a,f,l,d,c,h,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Cs(n,i)&&pf(n,e,e.next,i)&&Ar(n,i)&&Ar(i,n)&&(t.push(n.i,e.i,i.i),Cr(e),Cr(e.next),e=s=i),e=e.next}while(e!==s);return Vi(e)}function Jp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&om(o,a)){let l=mf(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Rr(o,t,e,n,i,r,0),Rr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function jp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ff(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(rm(c))}i.sort(Qp);for(let r=0;r<i.length;r++)e=tm(i[r],e);return e}function Qp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function tm(s,t){let e=em(s,t);if(!e)return t;let n=mf(e,s);return Vi(n,n.next),Vi(e,e.next)}function em(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Cs(s,e))return e;do{if(Cs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&df(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ar(e,s)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&nm(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function nm(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function im(s,t,e,n){let i=s;do i.z===0&&(i.z=Sc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sm(i)}function sm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Sc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function rm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function df(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function er(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&df(s,t,e,n,i,r,o,a)}function om(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!am(s,t)&&(Ar(s,t)&&Ar(t,s)&&lm(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Cs(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cs(s,t){return s.x===t.x&&s.y===t.y}function pf(s,t,e,n){let i=No(Le(s,t,e)),r=No(Le(s,t,n)),o=No(Le(e,n,s)),a=No(Le(e,n,t));return!!(i!==r&&o!==a||i===0&&Do(s,e,t)||r===0&&Do(s,n,t)||o===0&&Do(e,s,n)||a===0&&Do(e,t,n))}function Do(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function No(s){return s>0?1:s<0?-1:0}function am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ar(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function lm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function mf(s,t){let e=bc(s.i,s.x,s.y),n=bc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mu(s,t,e,n){let i=bc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wc=class{static triangulate(t,e,n=2){return Yp(t,e,n)}},On=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];gu(t),xu(n,t);let o=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,xu(n,e[l]);let a=wc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Pr=class s extends _e{constructor(t=new As([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:hm,v,M=!1,E,b,_,w;if(g){v=g.getSpacedPoints(f),M=!0,h=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,ct),b=new C,_=new C,w=new C}h||(m=0,u=0,p=0,x=0);let D=a.extractPoints(c),P=D.shape,U=D.holes;if(!On.isClockWise(P)){P=P.reverse();for(let ct=0,wt=U.length;ct<wt;ct++){let I=U[ct];On.isClockWise(I)&&(U[ct]=I.reverse())}}function X(ct){let I=10000000000000001e-36,V=ct[0];for(let W=1;W<=ct.length;W++){let $=W%ct.length,rt=ct[$],Pt=rt.x-V.x,k=rt.y-V.y,H=Pt*Pt+k*k,T=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(V.x),Math.abs(V.y)),ft=I*T*T;if(H<=ft){ct.splice($,1),W--;continue}V=rt}}X(P),U.forEach(X);let L=U.length,Y=P;for(let ct=0;ct<L;ct++){let wt=U[ct];P=P.concat(wt)}function K(ct,wt,I){return wt||ne("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(wt,I)}let q=P.length;function xt(ct,wt,I){let V,W,$,rt=ct.x-wt.x,Pt=ct.y-wt.y,k=I.x-ct.x,H=I.y-ct.y,T=rt*rt+Pt*Pt,ft=rt*H-Pt*k;if(Math.abs(ft)>Number.EPSILON){let Z=Math.sqrt(T),Mt=Math.sqrt(k*k+H*H),nt=wt.x-Pt/Z,Nt=wt.y+rt/Z,Rt=I.x-H/Mt,gt=I.y+k/Mt,A=((Rt-nt)*H-(gt-Nt)*k)/(rt*H-Pt*k);V=nt+rt*A-ct.x,W=Nt+Pt*A-ct.y;let S=V*V+W*W;if(S<=2)return new Ct(V,W);$=Math.sqrt(S/2)}else{let Z=!1;rt>Number.EPSILON?k>Number.EPSILON&&(Z=!0):rt<-Number.EPSILON?k<-Number.EPSILON&&(Z=!0):Math.sign(Pt)===Math.sign(H)&&(Z=!0),Z?(V=-Pt,W=rt,$=Math.sqrt(T)):(V=rt,W=Pt,$=Math.sqrt(T/2))}return new Ct(V/$,W/$)}let tt=[];for(let ct=0,wt=Y.length,I=wt-1,V=ct+1;ct<wt;ct++,I++,V++)I===wt&&(I=0),V===wt&&(V=0),tt[ct]=xt(Y[ct],Y[I],Y[V]);let at=[],dt,Ut=tt.concat();for(let ct=0,wt=L;ct<wt;ct++){let I=U[ct];dt=[];for(let V=0,W=I.length,$=W-1,rt=V+1;V<W;V++,$++,rt++)$===W&&($=0),rt===W&&(rt=0),dt[V]=xt(I[V],I[$],I[rt]);at.push(dt),Ut=Ut.concat(dt)}let _t;if(m===0)_t=On.triangulateShape(Y,U);else{let ct=[],wt=[];for(let I=0;I<m;I++){let V=I/m,W=u*Math.cos(V*Math.PI/2),$=p*Math.sin(V*Math.PI/2)+x;for(let rt=0,Pt=Y.length;rt<Pt;rt++){let k=K(Y[rt],tt[rt],$);bt(k.x,k.y,-W),V===0&&ct.push(k)}for(let rt=0,Pt=L;rt<Pt;rt++){let k=U[rt];dt=at[rt];let H=[];for(let T=0,ft=k.length;T<ft;T++){let Z=K(k[T],dt[T],$);bt(Z.x,Z.y,-W),V===0&&H.push(Z)}V===0&&wt.push(H)}}_t=On.triangulateShape(ct,wt)}let B=_t.length,lt=p+x;for(let ct=0;ct<q;ct++){let wt=h?K(P[ct],Ut[ct],lt):P[ct];M?(_.copy(E.normals[0]).multiplyScalar(wt.x),b.copy(E.binormals[0]).multiplyScalar(wt.y),w.copy(v[0]).add(_).add(b),bt(w.x,w.y,w.z)):bt(wt.x,wt.y,0)}for(let ct=1;ct<=f;ct++)for(let wt=0;wt<q;wt++){let I=h?K(P[wt],Ut[wt],lt):P[wt];M?(_.copy(E.normals[ct]).multiplyScalar(I.x),b.copy(E.binormals[ct]).multiplyScalar(I.y),w.copy(v[ct]).add(_).add(b),bt(w.x,w.y,w.z)):bt(I.x,I.y,d/f*ct)}for(let ct=m-1;ct>=0;ct--){let wt=ct/m,I=u*Math.cos(wt*Math.PI/2),V=p*Math.sin(wt*Math.PI/2)+x;for(let W=0,$=Y.length;W<$;W++){let rt=K(Y[W],tt[W],V);bt(rt.x,rt.y,d+I)}for(let W=0,$=U.length;W<$;W++){let rt=U[W];dt=at[W];for(let Pt=0,k=rt.length;Pt<k;Pt++){let H=K(rt[Pt],dt[Pt],V);M?bt(H.x,H.y+v[f-1].y,v[f-1].x+I):bt(H.x,H.y,d+I)}}}pt(),yt();function pt(){let ct=i.length/3;if(h){let wt=0,I=q*wt;for(let V=0;V<B;V++){let W=_t[V];Gt(W[2]+I,W[1]+I,W[0]+I)}wt=f+m*2,I=q*wt;for(let V=0;V<B;V++){let W=_t[V];Gt(W[0]+I,W[1]+I,W[2]+I)}}else{for(let wt=0;wt<B;wt++){let I=_t[wt];Gt(I[2],I[1],I[0])}for(let wt=0;wt<B;wt++){let I=_t[wt];Gt(I[0]+q*f,I[1]+q*f,I[2]+q*f)}}n.addGroup(ct,i.length/3-ct,0)}function yt(){let ct=i.length/3,wt=0;mt(Y,wt),wt+=Y.length;for(let I=0,V=U.length;I<V;I++){let W=U[I];mt(W,wt),wt+=W.length}n.addGroup(ct,i.length/3-ct,1)}function mt(ct,wt){let I=ct.length;for(;--I>=0;){let V=I,W=I-1;W<0&&(W=ct.length-1);for(let $=0,rt=f+m*2;$<rt;$++){let Pt=q*$,k=q*($+1),H=wt+V+Pt,T=wt+W+Pt,ft=wt+W+k,Z=wt+V+k;Ft(H,T,ft,Z)}}}function bt(ct,wt,I){l.push(ct),l.push(wt),l.push(I)}function Gt(ct,wt,I){Wt(ct),Wt(wt),Wt(I);let V=i.length/3,W=y.generateTopUV(n,i,V-3,V-2,V-1);qt(W[0]),qt(W[1]),qt(W[2])}function Ft(ct,wt,I,V){Wt(ct),Wt(wt),Wt(V),Wt(wt),Wt(I),Wt(V);let W=i.length/3,$=y.generateSideWallUV(n,i,W-6,W-3,W-2,W-1);qt($[0]),qt($[1]),qt($[3]),qt($[1]),qt($[2]),qt($[3])}function Wt(ct){i.push(l[ct*3+0]),i.push(l[ct*3+1]),i.push(l[ct*3+2])}function qt(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ec[i.type]().fromJSON(i)),new s(n,t.options)}},hm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[i*3],u=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-d),new Ct(h,1-p),new Ct(x,1-g)]:[new Ct(a,1-l),new Ct(f,1-d),new Ct(u,1-p),new Ct(m,1-g)]}};function um(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class s extends Ts{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ir=class s extends _e{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,d=new C,h=new Ct,u=new C,p=new C,x=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let v=n+y*f*i,M=Math.sin(v),E=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*E,o.push(d.x,d.y,d.z),h.x=y/e,h.y=b/(t.length-1),a.push(h.x,h.y);let _=l[3*b+0]*M,w=l[3*b+1],D=l[3*b+0]*E;c.push(_,w,D)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,E=M,b=M+t.length,_=M+t.length+1,w=M+1;r.push(E,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Lr=class s extends Ts{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ze=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,d=t/a,h=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*h-o;for(let v=0;v<c;v++){let M=v*d-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;u.push(v,M,b),u.push(M,E,b)}this.setIndex(u),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wi=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],f=[],d=t,h=(e-t)/i,u=new C,p=new Ct;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,f.push(p.x,p.y)}d+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,M=y+n+1,E=y+n+2,b=y+1;a.push(v,M,b),a.push(M,E,b)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fe=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new C,h=new C,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let D=w/e,P=i+D*r;d.x=-b*Math.cos(P),d.y=E,d.z=b*Math.sin(P),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(D+_,1-v),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=f[g][y+1],M=f[g][y],E=f[g+1][y],b=f[g+1][y+1];(g!==0||o>0)&&u.push(v,M,b),(g!==n-1||l<Math.PI)&&u.push(M,E,b)}this.setIndex(u),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ee=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],d=[],h=new C,u=new C,p=new C;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),f.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ji(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(yu(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(yu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function sn(s){let t={};for(let e=0;e<s.length;e++){let n=Ji(s[e]);for(let i in n)t[i]=n[i]}return t}function yu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var gf={clone:Ji,merge:sn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xi=class extends gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends gn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var de=class extends gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Uo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var bi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends bi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,a=2*e-n;break;case vc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,l=2*n-e;break;case vc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let E=0;E!==a;++E)r[E]=g*o[f+E]+y*o[c+E]+v*o[l+E]+M*o[d+E];return r}},da=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*f;return r}},pa=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends bi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*h+p*2,y=d[g],v=d[g+1],M=t*h+p*2,E=f[M],b=f[M+1],_=gm(n,e,y,E,i);r[p]=xf(_,x,v,b,m)}return r}};function xf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function mm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function gm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=xf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=mm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Uo(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Uo(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Uo(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&_p(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Uo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function _u(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Mu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=$o;var wi=class extends Mn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=rr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};ga.prototype.ValueTypeName="color";var xa=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};xa.prototype.ValueTypeName="number";var ya=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=rr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};_a.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new Ma,va=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ps=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new le,vu=new C,Eu=new C,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new C,Ho=new Oe,Vn=new C,Fr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Ho,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Ho,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fo,Ho,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Ho,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mi=new C,Su=new Ct,bu=new Ct,an=class extends Fr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,bu),e.subVectors(bu,Su)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hr=class extends Fr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends Ea{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=-90,ys=1,Is=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(xs,ys,t,e);i.layers=this.layers,this.add(i);let r=new an(xs,ys,t,e);r.layers=this.layers,this.add(r);let o=new an(xs,ys,t,e);o.layers=this.layers,this.add(o);let a=new an(xs,ys,t,e);a.layers=this.layers,this.add(a);let l=new an(xs,ys,t,e);l.layers=this.layers,this.add(l);let c=new an(xs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sa=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",xm=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",ym="[^"+nh.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",ih),Mm=/(WCOD+)?/.source.replace("WCOD",ym),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Sm=new RegExp("^"+_m+Mm+vm+Em+"$"),bm=["material","materials","bones","map"],Rc=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Rc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var Or=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ee("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var ch=class ch{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};ch.prototype.isMatrix2=!0;var Ac=ch;function sh(s,t,e,n){let i=wm(n);switch(e){case Yc:return s*t;case La:return s*t/i.components*i.byteLength;case Da:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case Na:return s*t*2/i.components*i.byteLength;case $c:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case Ua:return s*t*4/i.components*i.byteLength;case Vr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Oa:return Math.max(s,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(s,8)*Math.max(t,8)/2;case za:case ka:case Va:case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Yr:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $r:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(s){switch(s){case hn:case Vc:return{byteLength:1,components:1};case Us:case Wc:case kn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case zn:case Ca:case Ln:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Rm(s){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let f=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,f);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){let p=d[h],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];s.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Am,alphahash_pars_fragment:Cm,alphamap_fragment:Pm,alphamap_pars_fragment:Im,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Hm,begin_vertex:Bm,beginnormal_vertex:Om,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:$m,color_pars_vertex:Zm,color_vertex:Km,common:Jm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:_0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:v0,lights_phong_fragment:E0,lights_phong_pars_fragment:S0,lights_physical_fragment:b0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:R0,lights_fragment_end:A0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:N0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:H0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:yg,tonemapping_fragment:_g,tonemapping_pars_fragment:Mg,transmission_fragment:vg,transmission_pars_fragment:Eg,uv_pars_fragment:Sg,uv_pars_vertex:bg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Rg,background_frag:Ag,backgroundCube_vert:Cg,backgroundCube_frag:Pg,cube_vert:Ig,cube_frag:Lg,depth_vert:Dg,depth_frag:Ng,distance_vert:Ug,distance_frag:Fg,equirect_vert:Hg,equirect_frag:Bg,linedashed_vert:Og,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:$g,meshphong_vert:Zg,meshphong_frag:Kg,meshphysical_vert:Jg,meshphysical_frag:jg,meshtoon_vert:Qg,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},zt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Zn={basic:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:sn([zt.common,zt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:sn([zt.lights,zt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Zn.physical={uniforms:sn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var dl={r:0,b:0,g:0},ax=new le,kf=new re;kf.set(-1,0,0,0,1,0,0,0,1);function lx(s,t,e,n,i,r){let o=new Dt(0),a=i===!0?0:1,l,c,f=null,d=0,h=null;function u(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(y){let v=!1,M=u(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,v){let M=u(v);M&&M.isCubeTexture?(c===void 0&&(c=new O(new te(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ji(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=ge.getTransfer(M.colorSpace)!==ve,(f!==M||d!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new O(new Ze(2,2),new In({name:"BackgroundMaterial",uniforms:Ji(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(dl,eh(s)),e.buffers.color.setClear(dl.r,dl.g,dl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function cx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(U,G,X,L,Y){let K=!1,q=d(U,L,X,G);r!==q&&(r=q,c(r.object)),K=u(U,L,X,Y),K&&p(U,L,X,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(U,G,X,L),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function f(U){return s.deleteVertexArray(U)}function d(U,G,X,L){let Y=L.wireframe===!0,K=n[G.id];K===void 0&&(K={},n[G.id]=K);let q=U.isInstancedMesh===!0?U.id:0,xt=K[q];xt===void 0&&(xt={},K[q]=xt);let tt=xt[X.id];tt===void 0&&(tt={},xt[X.id]=tt);let at=tt[Y];return at===void 0&&(at=h(l()),tt[Y]=at),at}function h(U){let G=[],X=[],L=[];for(let Y=0;Y<e;Y++)G[Y]=0,X[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:L,object:U,attributes:{},index:null}}function u(U,G,X,L){let Y=r.attributes,K=G.attributes,q=0,xt=X.getAttributes();for(let tt in xt)if(xt[tt].location>=0){let dt=Y[tt],Ut=K[tt];if(Ut===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(Ut=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(Ut=U.instanceColor)),dt===void 0||dt.attribute!==Ut||Ut&&dt.data!==Ut.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function p(U,G,X,L){let Y={},K=G.attributes,q=0,xt=X.getAttributes();for(let tt in xt)if(xt[tt].location>=0){let dt=K[tt];dt===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor));let Ut={};Ut.attribute=dt,dt&&dt.data&&(Ut.data=dt.data),Y[tt]=Ut,q++}r.attributes=Y,r.attributesNum=q,r.index=L}function x(){let U=r.newAttributes;for(let G=0,X=U.length;G<X;G++)U[G]=0}function m(U){g(U,0)}function g(U,G){let X=r.newAttributes,L=r.enabledAttributes,Y=r.attributeDivisors;X[U]=1,L[U]===0&&(s.enableVertexAttribArray(U),L[U]=1),Y[U]!==G&&(s.vertexAttribDivisor(U,G),Y[U]=G)}function y(){let U=r.newAttributes,G=r.enabledAttributes;for(let X=0,L=G.length;X<L;X++)G[X]!==U[X]&&(s.disableVertexAttribArray(X),G[X]=0)}function v(U,G,X,L,Y,K,q){q===!0?s.vertexAttribIPointer(U,G,X,Y,K):s.vertexAttribPointer(U,G,X,L,Y,K)}function M(U,G,X,L){x();let Y=L.attributes,K=X.getAttributes(),q=G.defaultAttributeValues;for(let xt in K){let tt=K[xt];if(tt.location>=0){let at=Y[xt];if(at===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),at!==void 0){let dt=at.normalized,Ut=at.itemSize,_t=t.get(at);if(_t===void 0)continue;let B=_t.buffer,lt=_t.type,pt=_t.bytesPerElement,yt=lt===s.INT||lt===s.UNSIGNED_INT||at.gpuType===Ca;if(at.isInterleavedBufferAttribute){let mt=at.data,bt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Gt=at.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ft=0;Ft<tt.locationSize;Ft++)g(tt.location+Ft,mt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ft=0;Ft<tt.locationSize;Ft++)m(tt.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Ft=0;Ft<tt.locationSize;Ft++)v(tt.location+Ft,Ut/tt.locationSize,lt,dt,bt*pt,(Gt+Ut/tt.locationSize*Ft)*pt,yt)}else{if(at.isInstancedBufferAttribute){for(let mt=0;mt<tt.locationSize;mt++)g(tt.location+mt,at.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let mt=0;mt<tt.locationSize;mt++)m(tt.location+mt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let mt=0;mt<tt.locationSize;mt++)v(tt.location+mt,Ut/tt.locationSize,lt,dt,Ut*pt,Ut/tt.locationSize*mt*pt,yt)}}else if(q!==void 0){let dt=q[xt];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(tt.location,dt);break;case 3:s.vertexAttrib3fv(tt.location,dt);break;case 4:s.vertexAttrib4fv(tt.location,dt);break;default:s.vertexAttrib1fv(tt.location,dt)}}}}y()}function E(){D();for(let U in n){let G=n[U];for(let X in G){let L=G[X];for(let Y in L){let K=L[Y];for(let q in K)f(K[q].object),delete K[q];delete L[Y]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let X in G){let L=G[X];for(let Y in L){let K=L[Y];for(let q in K)f(K[q].object),delete K[q];delete L[Y]}}delete n[U.id]}function _(U){for(let G in n){let X=n[G];for(let L in X){let Y=X[L];if(Y[U.id]===void 0)continue;let K=Y[U.id];for(let q in K)f(K[q].object),delete K[q];delete Y[U.id]}}}function w(U){for(let G in n){let X=n[G],L=U.isInstancedMesh===!0?U.id:0,Y=X[L];if(Y!==void 0){for(let K in Y){let q=Y[K];for(let xt in q)f(q[xt].object),delete q[xt];delete Y[K]}delete X[L],Object.keys(X).length===0&&delete n[G]}}}function D(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function hx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ux(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==hn&&_!==Ln&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ee("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:b}}function fx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Bn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=f(p,h,v,u);for(let E=0;E!==v;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=u;v!==x;++v,M+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Jr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new yr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:qi});r.uniforms.tEquirect.value=e;let o=new O(i,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=ln),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},_f=256,dx=3,px=20,Gf=256,Vf=16,mx=3,gx=new C,xx=new Dt,ml=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new O(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=gx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(xx));let m=new Is(n,i,f);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,af(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Ns?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-dx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=_x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-mx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mf(s,t,e){return new Jr(s,{minFilter:hi,generateMipmaps:t,type:kn,colorSpace:or,depthBuffer:e})}function jr(s,t,e){return new In({name:s,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:ze,blending:qi,depthTest:!1,depthWrite:!1})}function yx(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function _x(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function Mx(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function vf(){return jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(){return jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ta||u===Ra)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Jr(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===Ta||u===Ra,x=u===$i||u===Ns;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ml(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ml(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,u){return u===Ta?h.mapping=$i:u===Ra&&(h.mapping=Ns),h}function l(h){let u=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ex(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&nr("WebGLRenderer: "+n+" extension not supported."),i}}}function Sx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?pr:dr,M=new v(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,D=0;w<y;w+=3){let P=_[w+0],U=_[w+1],G=_[w+2];E[D++]=P,E[D++]=U,E[D++]=U,E[D++]=G,E[D++]=G,E[D++]=P}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let D=_+0,P=_+1,U=_+2;E[w++]=D,E[w++]=P,E[w++]=P,E[w++]=U,E[w++]=U,E[w++]=D}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function bx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,u){u!==0&&(s.drawElementsInstanced(n,h,r,d*o,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function wx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tx(s,t,e){let n=new WeakMap,i=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*d),_=new hr(b,M,E,d);_.type=Ln,_.needsUpdate=!0;let w=v*4;for(let P=0;P<d;P++){let U=m[P],G=g[P],X=y[P],L=M*E*4*P;for(let Y=0;Y<U.count;Y++){let K=Y*w;u===!0&&(i.fromBufferAttribute(U,Y),b[L+K+0]=i.x,b[L+K+1]=i.y,b[L+K+2]=i.z,b[L+K+3]=0),p===!0&&(i.fromBufferAttribute(G,Y),b[L+K+4]=i.x,b[L+K+5]=i.y,b[L+K+6]=i.z,b[L+K+7]=0),x===!0&&(i.fromBufferAttribute(X,Y),b[L+K+8]=i.x,b[L+K+9]=i.y,b[L+K+10]=i.z,b[L+K+11]=X.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Ct(M,E)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Rx(s,t,e,n,i){let r=new WeakMap;function o(c){let f=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Ax={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function Cx(s,t,e,n,i,r){let o=new mn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new _e;f.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new O(f,d),u=new Hr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let _=0;_<v.length;_++){let w=v[_];w.setSize&&w.setSize(E,b)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;let b=o.width,_=o.height;v.length>0&&a===null&&(a=new mn(b,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(b,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&v.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ci(b,_),r===!0&&(c.format=ui,c.type=Zi)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<v.length;D++){let P=v[D];P.setSize&&P.setSize(b,_),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,b){if(m||E.toneMapping===Yn&&v.length===0)return!1;if(y=b,b!==null){let _=b.width,w=b.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(E,b){E.toneMapping=g,m=!0;let _=o,w=a;for(let D=0;D<v.length;D++){let P=v[D];P.enabled!==!1&&(P.render(E,w,_,b),P.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},ge.getTransfer(p)===ve&&(d.defines.SRGB_TRANSFER="");let D=Ax[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}var Wf=new cn,Xf=new ci(1,1),qf=new _r(1),Yf=new hr,$f=new jo,Zf=new yr,Sf=[],bf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Rf=new Float32Array(4);function Bs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sf[i];if(r===void 0&&(r=new Float32Array(i),Sf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xl(s,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Px(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function Nx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;Rf.set(n),s.uniformMatrix2fv(this.addr,!1,Rf),Ge(e,n)}}function Ux(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;Tf.set(n),s.uniformMatrix3fv(this.addr,!1,Tf),Ge(e,n)}}function Fx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;wf.set(n),s.uniformMatrix4fv(this.addr,!1,wf),Ge(e,n)}}function Hx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function kx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function Vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function yl(s){return s.version===0&&(s.compareFunction=Jc,s.needsUpdate=!0),s}function Xx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=yl(Xf):r=Wf,e.setTexture2D(t||r,i)}function qx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$f,i)}function Yx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=yl(qf):r=Zf,e.setTextureCube(t||r,i)}function $x(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yf,i)}function Zx(s){switch(s){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Hx;case 35667:case 35671:return Bx;case 35668:case 35672:return Ox;case 35669:case 35673:return zx;case 5125:return kx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}function Kx(s,t){s.uniform1fv(this.addr,t)}function Jx(s,t){let e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function jx(s,t){let e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function Qx(s,t){let e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function ty(s,t){let e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ey(s,t){let e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ny(s,t){let e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iy(s,t){s.uniform1iv(this.addr,t)}function sy(s,t){s.uniform2iv(this.addr,t)}function ry(s,t){s.uniform3iv(this.addr,t)}function oy(s,t){s.uniform4iv(this.addr,t)}function ay(s,t){s.uniform1uiv(this.addr,t)}function ly(s,t){s.uniform2uiv(this.addr,t)}function cy(s,t){s.uniform3uiv(this.addr,t)}function hy(s,t){s.uniform4uiv(this.addr,t)}function uy(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=yl(Xf):o=Wf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function fy(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||$f,r[o])}function dy(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=yl(qf):o=Zf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function py(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Yf,r[o])}function my(s){switch(s){case 5126:return Kx;case 35664:return Jx;case 35665:return jx;case 35666:return Qx;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Af(s,t){s.seq.push(t),s.map[t.id]=t}function gy(s,t,e){let n=s.name,i=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Af(e,c===void 0?new fh(a,s,t):new dh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new ph(a),Af(e,d)),e=d}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);gy(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Cf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var xy=37297,yy=0;function _y(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pf=new re;function My(s){ge._getMatrix(Pf,ge.workingColorSpace,s);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case ar:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function If(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_y(s.getShaderSource(t),a)}else return r}function vy(s,t){let e=My(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ey={[Uc]:"Linear",[Fc]:"Reinhard",[Hc]:"Cineon",[Bc]:"ACESFilmic",[zc]:"AgX",[kc]:"Neutral",[Oc]:"Custom"};function Sy(s,t){let e=Ey[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new C;function by(){ge.getLuminanceCoefficients(pl);let s=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Ty(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ry(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Kr(s){return s!==""}function Lf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(s){return s.replace(Ay,Cy)}function Cy(s,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(s){return s.replace(Py,Iy)}function Iy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ly={[zr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Dy(s){return Ly[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[Ns]:"ENVMAP_MODE_REFRACTION"};function Uy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[kr]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function Hy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[s.combine]||"ENVMAP_BLENDING_NONE"}function By(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Dy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Uy(e),d=Hy(e),h=wy(e),u=Ty(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(x=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?he.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),o=mh(o),o=Lf(o,e),o=Df(o,e),a=mh(a),a=Lf(a,e),a=Df(a,e),o=Nf(o),a=Nf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,M=Cf(i,i.VERTEX_SHADER,y),E=Cf(i,i.FRAGMENT_SHADER,v);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",G=i.getShaderInfoLog(M)||"",X=i.getShaderInfoLog(E)||"",L=U.trim(),Y=G.trim(),K=X.trim(),q=!0,xt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let tt=If(i,M,"vertex"),at=If(i,E,"fragment");ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+tt+`
`+at)}else L!==""?ee("WebGLProgram: Program Info Log:",L):(Y===""||K==="")&&(xt=!1);xt&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:Y,prefix:x},fragmentShader:{log:K,prefix:m}})}i.deleteShader(M),i.deleteShader(E),_=new Hs(i,p),w=Ry(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,xy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Oy=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function zy(s){return s===Ai||s===Yr||s===$r}function ky(s,t,e,n,i,r){let o=new ur,a=new gh,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,P,U,G){let X=P.fog,L=U.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||Y,K),xt=h[_.type],tt=n.precision;_.precision!==null&&(tt=n.getMaxPrecision(_.precision),tt!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",tt,"instead."));let at=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,dt=at!==void 0?at.length:0,Ut=0;L.morphAttributes.position!==void 0&&(Ut=1),L.morphAttributes.normal!==void 0&&(Ut=2),L.morphAttributes.color!==void 0&&(Ut=3);let _t,B,lt,pt;if(xt){let Ot=Zn[xt];_t=Ot.vertexShader,B=Ot.fragmentShader}else{_t=_.vertexShader,B=_.fragmentShader;let Ot=a.getVertexShaderStage(_),ce=a.getFragmentShaderStage(_);a.update(_,Ot,ce),lt=Ot.id,pt=ce.id}let yt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),bt=U.isInstancedMesh===!0,Gt=U.isBatchedMesh===!0,Ft=!!_.map,Wt=!!_.matcap,qt=!!q,ct=qt&&q.isPMREMTexture===!0,wt=!!_.aoMap,I=!!_.lightMap,V=!!_.bumpMap&&_.wireframe===!1,W=!!_.normalMap,$=!!_.displacementMap,rt=!!_.emissiveMap,Pt=!!_.metalnessMap,k=!!_.roughnessMap,H=_.anisotropy>0,T=_.clearcoat>0,ft=_.diffuseRoughness>0,Z=_.dispersion>0,Mt=_.retroreflectivity>0,nt=_.iridescence>0,Nt=_.sheen>0,Rt=_.transmission>0,gt=H&&!!_.anisotropyMap,A=T&&!!_.clearcoatMap,S=T&&!!_.clearcoatNormalMap,F=T&&!!_.clearcoatRoughnessMap,ht=ft&&!!_.diffuseRoughnessMap,it=nt&&!!_.iridescenceMap,St=nt&&!!_.iridescenceThicknessMap,vt=Nt&&!!_.sheenColorMap,st=Nt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,Et=!!_.specularColorMap,N=!!_.specularIntensityMap,ut=Rt&&!!_.transmissionMap,j=Rt&&!!_.thicknessMap,At=!!_.gradientMap,Tt=!!_.alphaMap,Lt=_.alphaTest>0,Vt=!!_.alphaHash,ie=!!_.extensions,It=Yn;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(It=s.toneMapping);let jt=ct?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ae={shaderID:xt,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:B,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:tt,batching:Gt,batchingColor:Gt&&U._colorsTexture!==null,instancing:bt,instancingColor:bt&&U.instanceColor!==null,instancingMorph:bt&&U.morphTexture!==null,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Wt,envMap:qt,envMapMode:qt&&q.mapping,envMapPMREM:ct,envMapMaxLod:ct?jt.length-1:null,envMapSize:ct?jt[0].width:null,aoMap:wt,lightMap:I,bumpMap:V,normalMap:W,displacementMap:$,emissiveMap:rt,normalMapObjectSpace:W&&_.normalMapType===Zu,normalMapTangentSpace:W&&_.normalMapType===Ki,packedNormalMap:W&&_.normalMapType===Ki&&zy(_.normalMap.format),metalnessMap:Pt,roughnessMap:k,anisotropy:H,anisotropyMap:gt,clearcoat:T,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:ft,diffuseRoughnessMap:ht,dispersion:Z,retroreflection:Mt,iridescence:nt,iridescenceMap:it,iridescenceThicknessMap:St,sheen:Nt,sheenColorMap:vt,sheenRoughnessMap:st,specularMap:Q,specularColorMap:Et,specularIntensityMap:N,transmission:Rt,transmissionMap:ut,thicknessMap:j,gradientMap:At,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Lt,alphaHash:Vt,combine:_.combine,mapUv:Ft&&u(_.map.channel),aoMapUv:wt&&u(_.aoMap.channel),lightMapUv:I&&u(_.lightMap.channel),bumpMapUv:V&&u(_.bumpMap.channel),normalMapUv:W&&u(_.normalMap.channel),displacementMapUv:$&&u(_.displacementMap.channel),emissiveMapUv:rt&&u(_.emissiveMap.channel),metalnessMapUv:Pt&&u(_.metalnessMap.channel),roughnessMapUv:k&&u(_.roughnessMap.channel),anisotropyMapUv:gt&&u(_.anisotropyMap.channel),clearcoatMapUv:A&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(_.sheenRoughnessMap.channel),specularMapUv:Q&&u(_.specularMap.channel),specularColorMapUv:Et&&u(_.specularColorMap.channel),specularIntensityMapUv:N&&u(_.specularIntensityMap.channel),transmissionMapUv:ut&&u(_.transmissionMap.channel),thicknessMapUv:j&&u(_.thicknessMap.channel),alphaMapUv:Tt&&u(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(W||H),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Ft||Tt),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&W===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===we,flipSided:_.side===ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=h[_.type],D;if(w){let P=Zn[w];D=gf.clone(P.uniforms)}else D=_.uniforms;return D}function v(_,w){let D=f.get(w);return D!==void 0?++D.usedTimes:(D=new By(s,w,_,i),c.push(D),f.set(w,D)),D}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:b}}function Gy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Vy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ff(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,p,x,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(h,u,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(h,u,p,x,m,g){let y=a(h,u,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function f(h,u){e.length>1&&e.sort(h||Vy),n.length>1&&n.sort(u||Ff),i.length>1&&i.sort(u||Ff)}function d(){for(let h=t,u=s.length;h<u;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:f}}function Wy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Hf,s.set(n,[o])):i>=r.length?(o=new Hf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Dt};break;case"SpotLight":e={position:new C,direction:new C,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function qy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Yy=0;function $y(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Zy(s){let t=new Xy,e=qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let i=new C,r=new le,o=new le;function a(c){let f=0,d=0,h=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,E=0,b=0,_=0,w=0,D=0,P=0;c.sort($y);for(let G=0,X=c.length;G<X;G++){let L=c[G],Y=L.color,K=L.intensity,q=L.distance,xt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ai?xt=L.shadow.map.texture:xt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=Y.r*K,d+=Y.g*K,h+=Y.b*K;else if(L.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(L.sh.coefficients[tt],K);P++}else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[p]=dt,n.sunShadowMap[p]=xt;let Ut=at.getViewportCount();for(let _t=0;_t<Ut;_t++)n.sunShadowMatrix[x+_t]=at.getMatrix(_t),n.sunShadowCascade[x+_t]=at._cascadeData[_t];x+=Ut,p++}n.sun[u]=tt,u++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.directionalShadow[m]=dt,n.directionalShadowMap[m]=xt,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=tt,m++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(Y).multiplyScalar(K),tt.distance=q,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,n.spot[y]=tt;let at=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,at.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[y]=at.matrix,L.castShadow){let dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.spotShadow[y]=dt,n.spotShadowMap[y]=xt,_++}y++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(Y).multiplyScalar(K),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=tt,v++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,dt.shadowCameraNear=at.camera.near,dt.shadowCameraFar=at.camera.far,n.pointShadow[g]=dt,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=tt,g++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(K),tt.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[M]=tt,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let U=n.hash;(U.sunLength!==u||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==v||U.hemiLength!==M||U.numSunShadows!==p||U.numDirectionalShadows!==E||U.numPointShadows!==b||U.numSpotShadows!==_||U.numSpotMaps!==w||U.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,U.sunLength=u,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=v,U.hemiLength=M,U.numSunShadows=p,U.numDirectionalShadows=E,U.numPointShadows=b,U.numSpotShadows=_,U.numSpotMaps=w,U.numLightProbes=P,n.version=Yy++)}function l(c,f){let d=0,h=0,u=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Bf(s){let t=new Zy(s),e=[],n=[],i=[];function r(d){f.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ky(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Bf(s),t.set(i,[a])):r>=o.length?(a=new Bf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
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
}`,Qy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],t_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Of=new le,Zr=new C,uh=new C;function e_(s,t,e){let n=new Ei,i=new Ct,r=new Ct,o=new Ce,a=new ha,l=new ua,c={},f=e.maxTextureSize,d={[Ri]:ze,[ze]:Ri,[we]:we},h=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Jy,fragmentShader:jy}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let g=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===wa&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(qi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=g!==this.type;X&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=b.length;L<Y;L++){let K=b[L],q=K.shadow;if(q===void 0){ee("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let xt=q.getFrameExtents();i.multiply(xt),r.copy(q.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/xt.x),i.x=r.x*xt.x,q.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/xt.y),i.y=r.y*xt.y,q.mapSize.y=r.y));let tt=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=tt,q.map===null||X===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ls){if(K.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new mn(i.x,i.y,{format:Ai,type:kn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new ci(i.x,i.y,Ln),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=ai,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Be,q.map.depthTexture.magFilter=Be}else K.isPointLight?(q.map=new Jr(i.x),q.map.depthTexture=new _r(i.x,zn)):(q.map=new mn(i.x,i.y),q.map.depthTexture=new ci(i.x,i.y,zn)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=ai,this.type===zr?(q.map.depthTexture.compareFunction=tt?Kc:Zc,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Be,q.map.depthTexture.magFilter=Be);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let at=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,w);let dt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Ut=0;Ut<at;Ut++){let _t=q.getCamera(Ut);if(K.isPointLight){let B=q.camera,lt=q.matrix,pt=K.distance||B.far;pt!==B.far&&(B.far=pt,B.updateProjectionMatrix()),Zr.setFromMatrixPosition(K.matrixWorld),B.position.copy(Zr),uh.copy(B.position),uh.add(Qy[Ut]),B.up.copy(t_[Ut]),B.lookAt(uh),B.updateMatrixWorld(),lt.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Of.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Of,B.coordinateSystem,B.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(q.map),s.clear());let B=q.getViewport(Ut);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),G.viewport(o)}n=q.getFrustum(Ut),M(_,w,_t,K,dt,this.type)}q.isPointLightShadow!==!0&&this.type===Ls&&y(q,w),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,P,U)};function y(b,_){let w=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(i.x,i.y,{format:Ai,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,h,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,u,x,null)}function v(b,_,w,D){let P=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=P.uuid,X=_.uuid,L=c[G];L===void 0&&(L={},c[G]=L);let Y=L[X];Y===void 0&&(Y=P.clone(),L[X]=Y,_.addEventListener("dispose",E)),P=Y}if(P.visible=_.visible,P.wireframe=_.wireframe,D===Ls?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=s.properties.get(P);G.light=w}return P}function M(b,_,w,D,P,U){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Ls)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=t.update(b),Y=b.material;if(Array.isArray(Y)){let K=L.groups;for(let q=0,xt=K.length;q<xt;q++){let tt=K[q],at=Y[tt.materialIndex];if(at&&at.visible){let dt=v(b,at,D,U);b.onBeforeShadow(s,b,_,w,L,dt,tt),s.renderBufferDirect(w,null,L,dt,b,tt),b.onAfterShadow(s,b,_,w,L,dt,tt)}}}else if(Y.visible){let K=v(b,Y,D,U);b.onBeforeShadow(s,b,_,w,L,K,null),s.renderBufferDirect(w,null,L,K,b,null),b.onAfterShadow(s,b,_,w,L,K,null)}}let X=b.children;for(let L=0,Y=X.length;L<Y;L++)M(X[L],_,w,D,P,U)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function n_(s,t){function e(){let N=!1,ut=new Ce,j=null,At=new Ce(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!N&&(s.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){N=Tt},setClear:function(Tt,Lt,Vt,ie,It){It===!0&&(Tt*=ie,Lt*=ie,Vt*=ie),ut.set(Tt,Lt,Vt,ie),At.equals(ut)===!1&&(s.clearColor(Tt,Lt,Vt,ie),At.copy(ut))},reset:function(){N=!1,j=null,At.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,j=null,At=null,Tt=null;return{setReversed:function(Lt){if(ut!==Lt){let Vt=t.get("EXT_clip_control");Lt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ut=Lt;let ie=Tt;Tt=null,this.setClear(ie)}},getReversed:function(){return ut},setTest:function(Lt){Lt?mt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Lt){j!==Lt&&!N&&(s.depthMask(Lt),j=Lt)},setFunc:function(Lt){if(ut&&(Lt=of[Lt]),At!==Lt){switch(Lt){case zo:s.depthFunc(s.NEVER);break;case ko:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case Xo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Tt!==Lt&&(Tt=Lt,ut&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){N=!1,j=null,At=null,Tt=null,ut=!1}}}function i(){let N=!1,ut=null,j=null,At=null,Tt=null,Lt=null,Vt=null,ie=null,It=null;return{setTest:function(jt){N||(jt?mt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!N&&(s.stencilMask(jt),ut=jt)},setFunc:function(jt,ae,Ot){(j!==jt||At!==ae||Tt!==Ot)&&(s.stencilFunc(jt,ae,Ot),j=jt,At=ae,Tt=Ot)},setOp:function(jt,ae,Ot){(Lt!==jt||Vt!==ae||ie!==Ot)&&(s.stencilOp(jt,ae,Ot),Lt=jt,Vt=ae,ie=Ot)},setLocked:function(jt){N=jt},setClear:function(jt){It!==jt&&(s.clearStencil(jt),It=jt)},reset:function(){N=!1,ut=null,j=null,At=null,Tt=null,Lt=null,Vt=null,ie=null,It=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,E=null,b=null,_=null,w=new Dt(0,0,0),D=0,P=!1,U=null,G=null,X=null,L=null,Y=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,xt=0,tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=xt>=1):tt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=xt>=2);let at=null,dt={},Ut=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),B=new Ce().fromArray(Ut),lt=new Ce().fromArray(_t);function pt(N,ut,j,At){let Tt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(N,Lt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<j;Vt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(ut+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Lt}let yt={};yt[s.TEXTURE_2D]=pt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),o.setFunc(Ms),V(!1),W(Cc),mt(s.CULL_FACE),wt(qi);function mt(N){f[N]!==!0&&(s.enable(N),f[N]=!0)}function bt(N){f[N]!==!1&&(s.disable(N),f[N]=!1)}function Gt(N,ut){return h[N]!==ut?(s.bindFramebuffer(N,ut),h[N]=ut,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ft(N,ut){let j=p,At=!1;if(N){j=u.get(ut),j===void 0&&(j=[],u.set(ut,j));let Tt=N.textures;if(j.length!==Tt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,Vt=Tt.length;Lt<Vt;Lt++)j[Lt]=s.COLOR_ATTACHMENT0+Lt;j.length=Tt.length,At=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,At=!0);At&&s.drawBuffers(j)}function Wt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let qt={[Yi]:s.FUNC_ADD,[Au]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};qt[Pu]=s.MIN,qt[Iu]=s.MAX;let ct={[Lu]:s.ZERO,[Du]:s.ONE,[Nu]:s.SRC_COLOR,[Dc]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Bu]:s.DST_COLOR,[Fu]:s.DST_ALPHA,[Uu]:s.ONE_MINUS_SRC_COLOR,[Nc]:s.ONE_MINUS_SRC_ALPHA,[Ou]:s.ONE_MINUS_DST_COLOR,[Hu]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[Gu]:s.ONE_MINUS_CONSTANT_COLOR,[Vu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function wt(N,ut,j,At,Tt,Lt,Vt,ie,It,jt){if(N===qi){m===!0&&(bt(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),N!==Ru){if(N!==g||jt!==P){if((y!==Yi||E!==Yi)&&(s.blendEquation(s.FUNC_ADD),y=Yi,E=Yi),jt)switch(N){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFunc(s.ONE,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ic:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}v=null,M=null,b=null,_=null,w.set(0,0,0),D=0,g=N,P=jt}return}Tt=Tt||ut,Lt=Lt||j,Vt=Vt||At,(ut!==y||Tt!==E)&&(s.blendEquationSeparate(qt[ut],qt[Tt]),y=ut,E=Tt),(j!==v||At!==M||Lt!==b||Vt!==_)&&(s.blendFuncSeparate(ct[j],ct[At],ct[Lt],ct[Vt]),v=j,M=At,b=Lt,_=Vt),(ie.equals(w)===!1||It!==D)&&(s.blendColor(ie.r,ie.g,ie.b,It),w.copy(ie),D=It),g=N,P=!1}function I(N,ut){N.side===we?bt(s.CULL_FACE):mt(s.CULL_FACE);let j=N.side===ze;ut&&(j=!j),V(j),N.blending===Ds&&N.transparent===!1?wt(qi):wt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(N){U!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),U=N)}function W(N){N!==wu?(mt(s.CULL_FACE),N!==G&&(N===Cc?s.cullFace(s.BACK):N===Tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),G=N}function $(N){N!==X&&(q&&s.lineWidth(N),X=N)}function rt(N,ut,j){N?(mt(s.POLYGON_OFFSET_FILL),(L!==ut||Y!==j)&&(L=ut,Y=j,o.getReversed()&&(ut=-ut,j=-j),s.polygonOffset(ut,j))):bt(s.POLYGON_OFFSET_FILL)}function Pt(N){N?mt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function k(N){N===void 0&&(N=s.TEXTURE0+K-1),at!==N&&(s.activeTexture(N),at=N)}function H(N,ut,j){j===void 0&&(at===null?j=s.TEXTURE0+K-1:j=at);let At=dt[j];At===void 0&&(At={type:void 0,texture:void 0},dt[j]=At),(At.type!==N||At.texture!==ut)&&(at!==j&&(s.activeTexture(j),at=j),s.bindTexture(N,ut||yt[N]),At.type=N,At.texture=ut)}function T(){let N=dt[at];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Z(){try{s.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function nt(){try{s.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Nt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function gt(){try{s.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function A(){try{s.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function S(){try{s.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function F(){try{s.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function ht(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function it(N,ut){d[N]!==ut&&(s.pixelStorei(N,ut),d[N]=ut)}function St(N){B.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function vt(N){lt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function st(N,ut){let j=c.get(ut);j===void 0&&(j=new WeakMap,c.set(ut,j));let At=j.get(N);At===void 0&&(At=s.getUniformBlockIndex(ut,N.name),s.uniformBlockBinding(ut,At,At),j.set(N,At))}function Q(N,ut,j){let Tt=c.get(ut).get(N);l[Tt]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,Tt,j),l[Tt]=j)}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},d={},at=null,dt={},h={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,E=null,b=null,_=null,w=new Dt(0,0,0),D=0,P=!1,U=null,G=null,X=null,L=null,Y=null,B.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:bt,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:Wt,setBlending:wt,setMaterial:I,setFlipSided:V,setCullFace:W,setLineWidth:$,setPolygonOffset:rt,setScissorTest:Pt,activeTexture:k,bindTexture:H,unbindTexture:T,compressedTexImage2D:ft,compressedTexImage3D:Z,texImage2D:S,texImage3D:F,pixelStorei:it,getParameter:ht,updateUBOMapping:st,uniformBlockBinding:Q,texStorage2D:gt,texStorage3D:A,texSubImage2D:Mt,texSubImage3D:nt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Rt,scissor:St,viewport:vt,reset:Et}}function i_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):lr("canvas")}function y(A,S,F){let ht=1,it=gt(A);if((it.width>F||it.height>F)&&(ht=F/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let St=Math.floor(ht*it.width),vt=Math.floor(ht*it.height);h===void 0&&(h=g(St,vt));let st=S?g(St,vt):h;return st.width=St,st.height=vt,st.getContext("2d").drawImage(A,0,0,St,vt),ee("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+St+"x"+vt+")."),st}else return"data"in A&&ee("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function v(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,S,F,ht,it,St=!1){if(A!==null){if(s[A]!==void 0)return s[A];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=S;if(S===s.RED&&(F===s.FLOAT&&(st=s.R32F),F===s.HALF_FLOAT&&(st=s.R16F),F===s.UNSIGNED_BYTE&&(st=s.R8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.R16_EXT),F===s.SHORT&&vt&&(st=vt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.R8UI),F===s.UNSIGNED_SHORT&&(st=s.R16UI),F===s.UNSIGNED_INT&&(st=s.R32UI),F===s.BYTE&&(st=s.R8I),F===s.SHORT&&(st=s.R16I),F===s.INT&&(st=s.R32I)),S===s.RG&&(F===s.FLOAT&&(st=s.RG32F),F===s.HALF_FLOAT&&(st=s.RG16F),F===s.UNSIGNED_BYTE&&(st=s.RG8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.RG16_EXT),F===s.SHORT&&vt&&(st=vt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RG8UI),F===s.UNSIGNED_SHORT&&(st=s.RG16UI),F===s.UNSIGNED_INT&&(st=s.RG32UI),F===s.BYTE&&(st=s.RG8I),F===s.SHORT&&(st=s.RG16I),F===s.INT&&(st=s.RG32I)),S===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RGB8UI),F===s.UNSIGNED_SHORT&&(st=s.RGB16UI),F===s.UNSIGNED_INT&&(st=s.RGB32UI),F===s.BYTE&&(st=s.RGB8I),F===s.SHORT&&(st=s.RGB16I),F===s.INT&&(st=s.RGB32I)),S===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),F===s.UNSIGNED_INT&&(st=s.RGBA32UI),F===s.BYTE&&(st=s.RGBA8I),F===s.SHORT&&(st=s.RGBA16I),F===s.INT&&(st=s.RGBA32I)),S===s.RGB&&(F===s.UNSIGNED_SHORT&&vt&&(st=vt.RGB16_EXT),F===s.SHORT&&vt&&(st=vt.RGB16_SNORM_EXT),F===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),S===s.RGBA){let Q=St?ar:ge.getTransfer(it);F===s.FLOAT&&(st=s.RGBA32F),F===s.HALF_FLOAT&&(st=s.RGBA16F),F===s.UNSIGNED_BYTE&&(st=Q===ve?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.RGBA16_EXT),F===s.SHORT&&vt&&(st=vt.RGBA16_SNORM_EXT),F===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(A,S){let F;return A?S===null||S===zn||S===Zi?F=s.DEPTH24_STENCIL8:S===Ln?F=s.DEPTH32F_STENCIL8:S===Us&&(F=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===Zi?F=s.DEPTH_COMPONENT24:S===Ln?F=s.DEPTH_COMPONENT32F:S===Us&&(F=s.DEPTH_COMPONENT16),F}function w(A,S){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==Be&&A.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function D(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),x.register(A,S,S)}function P(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function U(A){X(A.target)}function G(A){L(A.target)}function X(A){A.removeEventListener("dispose",U),P(A),K(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&d.delete(A)}function L(A){A.removeEventListener("dispose",G),P(A),xt(A)}function Y(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):X(S))}p.clear(),d.clear()}function K(A){let S=n.get(A);if(S.__webglInit===void 0)return;let F=A.source,ht=u.get(F);if(ht){let it=ht[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(A),Object.keys(ht).length===0&&u.delete(F)}n.remove(A)}function q(A){let S=n.get(A);s.deleteTexture(S.__webglTexture);let F=A.source,ht=u.get(F);delete ht[S.__cacheKey],o.memory.textures--}function xt(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&X(F),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let St=0;St<S.__webglFramebuffer[it].length;St++)s.deleteFramebuffer(S.__webglFramebuffer[it][St]);else s.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)s.deleteFramebuffer(S.__webglFramebuffer[it]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=A.textures;for(let it=0,St=ht.length;it<St;it++){let vt=n.get(ht[it]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(ht[it])}n.remove(A)}let tt=0;function at(){tt=0}function dt(){return tt}function Ut(A){tt=A}function _t(){let A=tt;return A>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),tt+=1,A}function B(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function lt(A,S){let F=n.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let ht=A.image;if(ht===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{I(F,A,S);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function pt(A,S){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){I(F,A,S);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function yt(A,S){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){I(F,A,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function mt(A,S){let F=n.get(A);if(A.version>0&&F.__version!==A.version){V(F,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}let bt={[oi]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[Yo]:s.MIRRORED_REPEAT},Gt={[Be]:s.NEAREST,[Yu]:s.NEAREST_MIPMAP_NEAREST,[Gr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Aa]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},Ft={[Ju]:s.NEVER,[Jc]:s.ALWAYS,[ju]:s.LESS,[Zc]:s.LEQUAL,[Qu]:s.EQUAL,[Kc]:s.GEQUAL,[tf]:s.GREATER,[ef]:s.NOTEQUAL};function Wt(A,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ln||S.magFilter===Aa||S.magFilter===Gr||S.magFilter===hi||S.minFilter===ln||S.minFilter===Aa||S.minFilter===Gr||S.minFilter===hi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,bt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,bt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,bt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Gt[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Gt[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Be||S.minFilter!==Gr&&S.minFilter!==hi||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),D(S));let ht=S.source,it=u.get(ht);it===void 0&&(it={},u.set(ht,it));let St=B(S);if(St!==A.__cacheKey){it[St]===void 0&&(it[St]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),it[St].usedTimes++;let vt=it[A.__cacheKey];vt!==void 0&&(it[A.__cacheKey].usedTimes--,vt.usedTimes===0&&q(S)),A.__cacheKey=St,A.__webglTexture=it[St].texture}return F}function ct(A,S,F){return Math.floor(Math.floor(A/F)/S)}function wt(A,S,F,ht){let St=A.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,F,ht,S.data);else{St.sort((N,ut)=>N.start-ut.start);let vt=0;for(let N=1;N<St.length;N++){let ut=St[vt],j=St[N],At=ut.start+ut.count,Tt=ct(j.start,S.width,4),Lt=ct(ut.start,S.width,4);j.start<=At+1&&Tt===Lt&&ct(j.start+j.count-1,S.width,4)===Tt?ut.count=Math.max(ut.count,j.start+j.count-ut.start):(++vt,St[vt]=j)}St.length=vt+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let N=0,ut=St.length;N<ut;N++){let j=St[N],At=Math.floor(j.start/4),Tt=Math.ceil(j.count/4),Lt=At%S.width,Vt=Math.floor(At/S.width),ie=Tt,It=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,Vt,ie,It,F,ht,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function I(A,S,F){let ht=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=s.TEXTURE_3D);let it=qt(A,S),St=S.source;e.bindTexture(ht,A.__webglTexture,s.TEXTURE0+F);let vt=n.get(St);if(St.version!==vt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+F),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let It=ge.getPrimaries(ge.workingColorSpace),jt=S.colorSpace===fi?null:ge.getPrimaries(S.colorSpace),ae=S.colorSpace===fi||It===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=y(S.image,!1,i.maxTextureSize);Q=Rt(S,Q);let Et=r.convert(S.format,S.colorSpace),N=r.convert(S.type),ut=b(S.internalFormat,Et,N,S.normalized,S.colorSpace,S.isVideoTexture);Wt(ht,S);let j,At=S.mipmaps,Tt=S.isVideoTexture!==!0,Lt=vt.__version===void 0||it===!0,Vt=St.dataReady,ie=w(S,Q);if(S.isDepthTexture)ut=_(S.format===ui,S.type),Lt&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,ut,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,ut,Q.width,Q.height,0,Et,N,null));else if(S.isDataTexture)if(At.length>0){Tt&&Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,At[0].width,At[0].height);for(let It=0,jt=At.length;It<jt;It++)j=At[It],Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,N,j.data):e.texImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,Et,N,j.data);S.generateMipmaps=!1}else Tt?(Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,Q.width,Q.height),Vt&&wt(S,Q,Et,N)):e.texImage2D(s.TEXTURE_2D,0,ut,Q.width,Q.height,0,Et,N,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Tt&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,ut,At[0].width,At[0].height,Q.depth);for(let It=0,jt=At.length;It<jt;It++)if(j=At[It],S.format!==vn)if(Et!==null)if(Tt){if(Vt)if(S.layerUpdates.size>0){let ae=sh(j.width,j.height,S.format,S.type);for(let Ot of S.layerUpdates){let ce=j.data.subarray(Ot*ae/j.data.BYTES_PER_ELEMENT,(Ot+1)*ae/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,Ot,j.width,j.height,1,Et,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,0,j.width,j.height,Q.depth,Et,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,It,ut,j.width,j.height,Q.depth,0,j.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,0,j.width,j.height,Q.depth,Et,N,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,It,ut,j.width,j.height,Q.depth,0,Et,N,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Tt&&Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,At[0].width,At[0].height);for(let It=0,jt=At.length;It<jt;It++)j=At[It],S.format!==vn?Et!==null?Tt?Vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,j.data):e.compressedTexImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,j.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,N,j.data):e.texImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,Et,N,j.data)}else if(S.isDataArrayTexture)if(Tt){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,ut,Q.width,Q.height,Q.depth),Vt)if(S.layerUpdates.size>0){let It=sh(Q.width,Q.height,S.format,S.type);for(let jt of S.layerUpdates){let ae=Q.data.subarray(jt*It/Q.data.BYTES_PER_ELEMENT,(jt+1)*It/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,Q.width,Q.height,1,Et,N,ae)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Et,N,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,Q.width,Q.height,Q.depth,0,Et,N,Q.data);else if(S.isData3DTexture)Tt?(Lt&&e.texStorage3D(s.TEXTURE_3D,ie,ut,Q.width,Q.height,Q.depth),Vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Et,N,Q.data)):e.texImage3D(s.TEXTURE_3D,0,ut,Q.width,Q.height,Q.depth,0,Et,N,Q.data);else if(S.isFramebufferTexture){if(Lt)if(Tt)e.texStorage2D(s.TEXTURE_2D,ie,ut,Q.width,Q.height);else{let It=Q.width,jt=Q.height;for(let ae=0;ae<ie;ae++)e.texImage2D(s.TEXTURE_2D,ae,ut,It,jt,0,Et,N,null),It>>=1,jt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let It=s.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),Q.parentNode!==It){It.appendChild(Q),d.add(S),It.onpaint=jt=>{let ae=jt.changedElements;for(let Ot of d)ae.includes(Ot.image)&&(Ot.needsUpdate=!0)},It.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let ae=s.RGBA,Ot=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Ot,ce,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(Tt&&Lt){let It=gt(At[0]);e.texStorage2D(s.TEXTURE_2D,ie,ut,It.width,It.height)}for(let It=0,jt=At.length;It<jt;It++)j=At[It],Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,Et,N,j):e.texImage2D(s.TEXTURE_2D,It,ut,Et,N,j);S.generateMipmaps=!1}else if(Tt){if(Lt){let It=gt(Q);e.texStorage2D(s.TEXTURE_2D,ie,ut,It.width,It.height)}Vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,N,Q)}else e.texImage2D(s.TEXTURE_2D,0,ut,Et,N,Q);v(S)&&S.mipmapsAutoUpdate===!0&&M(ht),vt.__version=St.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function V(A,S,F){if(S.image.length!==6)return;let ht=qt(A,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);let St=n.get(it);if(it.version!==St.__version||ht===!0){e.activeTexture(s.TEXTURE0+F);let vt=ge.getPrimaries(ge.workingColorSpace),st=S.colorSpace===fi?null:ge.getPrimaries(S.colorSpace),Q=S.colorSpace===fi||vt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let Ot=0;Ot<6;Ot++)!Et&&!N?ut[Ot]=y(S.image[Ot],!0,i.maxCubemapSize):ut[Ot]=N?S.image[Ot].image:S.image[Ot],ut[Ot]=Rt(S,ut[Ot]);let j=ut[0],At=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Lt=b(S.internalFormat,At,Tt,S.normalized,S.colorSpace),Vt=S.isVideoTexture!==!0,ie=St.__version===void 0||ht===!0,It=it.dataReady,jt=w(S,j);Wt(s.TEXTURE_CUBE_MAP,S);let ae;if(S.isDepthTexture){if(Lt=_(S.format===ui,S.type),ie)if(Vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,j.width,j.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,j.width,j.height,0,At,Tt,null)}else if(Et){Vt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,j.width,j.height);for(let Ot=0;Ot<6;Ot++){ae=ut[Ot].mipmaps;for(let ce=0;ce<ae.length;ce++){let Pe=ae[ce];S.format!==vn?At!==null?Vt?It&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce,0,0,Pe.width,Pe.height,At,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce,Lt,Pe.width,Pe.height,0,Pe.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce,0,0,Pe.width,Pe.height,At,Tt,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce,Lt,Pe.width,Pe.height,0,At,Tt,Pe.data)}}}else{if(ae=S.mipmaps,Vt&&ie){ae.length>0&&jt++;let Ot=gt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(N){Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,ut[Ot].width,ut[Ot].height,At,Tt,ut[Ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,ut[Ot].width,ut[Ot].height,0,At,Tt,ut[Ot].data);for(let ce=0;ce<ae.length;ce++){let fn=ae[ce].image[Ot].image;Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce+1,0,0,fn.width,fn.height,At,Tt,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce+1,Lt,fn.width,fn.height,0,At,Tt,fn.data)}}else{Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,At,Tt,ut[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,At,Tt,ut[Ot]);for(let ce=0;ce<ae.length;ce++){let Pe=ae[ce];Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce+1,0,0,At,Tt,Pe.image[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ce+1,Lt,At,Tt,Pe.image[Ot])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),St.__version=it.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function W(A,S,F,ht,it,St){let vt=r.convert(F.format,F.colorSpace),st=r.convert(F.type),Q=b(F.internalFormat,vt,st,F.normalized,F.colorSpace),Et=n.get(S),N=n.get(F);if(N.__renderTarget=S,!Et.__hasExternalTextures){let ut=Math.max(1,S.width>>St),j=Math.max(1,S.height>>St);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,St,Q,ut,j,S.depth,0,vt,st,null):e.texImage2D(it,St,Q,ut,j,0,vt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),nt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,it,N.__webglTexture,0,Mt(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,it,N.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(A,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let ht=S.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,St=_(S.stencilBuffer,it),vt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(S),St,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(S),St,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,St,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,A)}else{let ht=S.textures;for(let it=0;it<ht.length;it++){let St=ht[it],vt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),Q=b(St.internalFormat,vt,st,St.normalized,St.colorSpace);nt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(S),Q,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(S),Q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Q,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(A,S,F){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(S.depthTexture);it.__renderTarget=S;let St=ht?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||St.width!==S.width||St.height!==S.height)&&(St.width=S.width,St.height=S.height,S.depthTexture.needsUpdate=!0),ht?mt(S.depthTexture,0):lt(S.depthTexture,0);let vt=it.__webglTexture,st=Mt(S),Q=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+F:s.TEXTURE_2D,Et=S.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ai)nt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,Q,vt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Et,Q,vt,0);else if(S.depthTexture.format===ui)nt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,Q,vt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Et,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(A){let S=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ht=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=ht}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let ht=0;ht<6;ht++)rt(S.__webglFramebuffer[ht],A,ht);else A.texture.mipmaps.length>0?rt(S.__webglFramebuffer[0],A,0):rt(S.__webglFramebuffer,A,0);else if(F){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=s.createRenderbuffer(),$(S.__webglDepthbuffer[ht],A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,St)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),$(S.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function k(A,S,F){let ht=n.get(A);S!==void 0&&W(ht.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Pt(A)}function H(A){let S=A.texture,F=n.get(A),ht=n.get(S);A.addEventListener("dispose",G),D(A);let it=A.textures,St=A.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=S.version,o.memory.textures++),St){F.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps.length>0){F.__webglFramebuffer[st]=[];for(let Q=0;Q<S.mipmaps.length;Q++)F.__webglFramebuffer[st][Q]=s.createFramebuffer()}else F.__webglFramebuffer[st]=s.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)F.__webglFramebuffer[st]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(vt)for(let st=0,Q=it.length;st<Q;st++){let Et=n.get(it[st]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&nt(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let st=0;st<it.length;st++){let Q=it[st];F.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[st]);let Et=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),ut=b(Q.internalFormat,Et,N,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),j=Mt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,ut,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,F.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),$(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)W(F.__webglFramebuffer[st][Q],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Q);else W(F.__webglFramebuffer[st],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);v(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let st=0,Q=it.length;st<Q;st++){let Et=it[st],N=n.get(Et),ut=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,N.__webglTexture),Wt(ut,Et),W(F.__webglFramebuffer,A,Et,s.COLOR_ATTACHMENT0+st,ut,0),v(Et)&&M(ut)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,ht.__webglTexture),Wt(st,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)W(F.__webglFramebuffer[Q],A,S,s.COLOR_ATTACHMENT0,st,Q);else W(F.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,st,0);v(S)?M(st):S.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Pt(A)}function T(A){let S=A.textures;for(let F=0,ht=S.length;F<ht;F++){let it=S[F];if(v(it)&&it.mipmapsAutoUpdate===!0){let St=E(A),vt=n.get(it).__webglTexture;e.bindTexture(St,vt),M(St),e.unbindTexture()}}}let ft=[];function Z(A){if(A.samples>0){if(nt(A)===!1){let S=A.textures,F=A.width,ht=A.height,it=s.COLOR_BUFFER_BIT,St=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(A),st=S.length>1;if(st)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let N=n.get(S[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,F,ht,0,0,F,ht,it,s.NEAREST),l===!0&&(ft.length=0,ft.push(s.COLOR_ATTACHMENT0+Et),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ft.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let N=n.get(S[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Mt(A){return Math.min(i.maxSamples,A.samples)}function nt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(A){let S=o.render.frame;f.get(A)!==S&&(f.set(A,S),A.update())}function Rt(A,S){let F=A.colorSpace,ht=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==or&&F!==fi&&(ge.getTransfer(F)===ve?(ht!==vn||it!==hn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",F)),S}function gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=at,this.getTextureUnits=dt,this.setTextureUnits=Ut,this.setTexture2D=lt,this.setTexture2DArray=pt,this.setTexture3D=yt,this.setTextureCube=mt,this.rebindTextures=k,this.setupRenderTarget=H,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=nt,this.dispose=Y}function s_(s,t){function e(n,i=fi){let r,o=ge.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===Pa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return s.BYTE;if(n===Wc)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Ca)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===kn)return s.HALF_FLOAT;if(n===Yc)return s.ALPHA;if(n===$c)return s.RGB;if(n===vn)return s.RGBA;if(n===ai)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===La)return s.RED;if(n===Da)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===Na)return s.RG_INTEGER;if(n===Ua)return s.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Ha||n===Ba||n===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===ka||n===Ga||n===Va||n===Wa||n===Yr||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===ka)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===$a||n===Za||n===Ka||n===Ja||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===$r||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends Wn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new yh,g={},y=e.getContextAttributes(),v=null,M=null,E=[],b=[],_=new Ct,w=null,D=null,P=new an;P.viewport=new Ce;let U=new an;U.viewport=new Ce;let G=[P,U],X=new Sa,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let lt=E[B];return lt===void 0&&(lt=new bs,E[B]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(B){let lt=E[B];return lt===void 0&&(lt=new bs,E[B]=lt),lt.getGripSpace()},this.getHand=function(B){let lt=E[B];return lt===void 0&&(lt=new bs,E[B]=lt),lt.getHandSpace()};function K(B){let lt=b.indexOf(B.inputSource);if(lt===-1)return;let pt=E[lt];pt!==void 0&&(pt.update(B.inputSource,B.frame,c||o),pt.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",xt);for(let B=0;B<E.length;B++){let lt=b[B];lt!==null&&(b[B]=null,E[B].disconnect(lt))}L=null,Y=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(v),u=null,h=null,d=null,i=null,M=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){let B=D.camera;B.fov=D.fov,B.zoom=D.zoom,B.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",q),i.addEventListener("inputsourceschange",xt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,yt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?ui:ai,yt=y.stencil?Zi:zn);let bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(bt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new mn(h.textureWidth,h.textureHeight,{format:vn,type:hn,depthTexture:new ci(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new mn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function xt(B){for(let lt=0;lt<B.removed.length;lt++){let pt=B.removed[lt],yt=b.indexOf(pt);yt>=0&&(b[yt]=null,E[yt].disconnect(pt))}for(let lt=0;lt<B.added.length;lt++){let pt=B.added[lt],yt=b.indexOf(pt);if(yt===-1){for(let bt=0;bt<E.length;bt++)if(bt>=b.length){b.push(pt),yt=bt;break}else if(b[bt]===null){b[bt]=pt,yt=bt;break}if(yt===-1)break}let mt=E[yt];mt&&mt.connect(pt)}}function tt(B,lt){lt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(lt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let lt=B.near,pt=B.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),X.near=U.near=P.near=lt,X.far=U.far=P.far=pt,(L!==X.near||Y!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,Y=X.far),X.layers.mask=B.layers.mask|6,P.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let yt=B.parent,mt=X.cameras;tt(X,yt);for(let bt=0;bt<mt.length;bt++)tt(mt[bt],yt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&B.isPerspectiveCamera&&(D={camera:B,fov:B.fov,zoom:B.zoom}),at(B,X,yt)};function at(B,lt,pt){pt===null?B.matrix.copy(lt.matrixWorld):(B.matrix.copy(pt.matrixWorld),B.matrix.invert(),B.matrix.multiply(lt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(lt.projectionMatrix),B.projectionMatrixInverse.copy(lt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Zo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(B){return g[B]};let dt=null;function Ut(B,lt){if(f=lt.getViewerPose(c||o),p=lt,f!==null){let pt=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let yt=!1;pt.length!==X.cameras.length&&(X.cameras.length=0,yt=!0);for(let Ft=0;Ft<pt.length;Ft++){let Wt=pt[Ft],qt=null;if(u!==null)qt=u.getViewport(Wt);else{let wt=d.getViewSubImage(h,Wt);qt=wt.viewport,Ft===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let ct=G[Ft];ct===void 0&&(ct=new an,ct.layers.enable(Ft),ct.viewport=new Ce,G[Ft]=ct),ct.matrix.fromArray(Wt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Wt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(qt.x,qt.y,qt.width,qt.height),Ft===0&&(X.matrix.copy(ct.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),yt===!0&&X.cameras.push(ct)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ft=d.getDepthInformation(pt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,i.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<pt.length;Ft++){let Wt=pt[Ft].camera;if(Wt){let qt=g[Wt];qt||(qt=new Mr,g[Wt]=qt);let ct=d.getCameraImage(Wt);qt.sourceTexture=ct}}}}for(let pt=0;pt<E.length;pt++){let yt=b[pt],mt=E[pt];yt!==null&&mt!==void 0&&mt.update(yt,lt,c||o)}dt&&dt(B,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let _t=new zf;_t.setAnimationLoop(Ut),this.setAnimationLoop=function(B){dt=B},this.dispose=function(){}}},a_=new le,Kf=new re;Kf.set(-1,0,0,0,1,0,0,0,1);function l_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,eh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c_(s,t,e,n){let i={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,v){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let v=s.createBuffer(),M=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(y){let v=i[y.id],M=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,_=M.length;b<_;b++){let w=M[b];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)f(w[D],b,D,E);else f(w,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,M,E){if(h(y,v,M,E)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){let P=_[D],U=x(P,!0);d(P,y.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function h(y,v,M,E){let b=y.value,_=v+"_"+M;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let w=E[_],D=!1;for(let P=0;P<b.length;P++)u(b[P],w,P)===!0&&(D=!0);return D}return u(b,E,_)}function u(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let E=v[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,E=16;for(let _=0,w=v.length;_<w;_++){let D=Array.isArray(v[_])?v[_]:[v[_]];for(let P=0,U=D.length;P<U;P++){let G=D[P],X=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(v[_])||Array.isArray(G.value),Y=M;for(let q=0,xt=X.length;q<xt;q++){let tt=X[q],at=x(tt,L),dt=M%E,Ut=dt%at.boundary,_t=dt+Ut;M+=Ut,_t!==0&&E-_t<at.storage&&(M+=E-_t),q===0&&(Y=M),M+=at.storage}let K=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new K((M-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let b=M%E;return b>0&&(M+=E-b),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function u_(){return $n===null&&($n=new ki(h_,16,16,Ai,kn),$n.name="DFG_LUT",$n.minFilter=ln,$n.magFilter=ln,$n.wrapS=Rn,$n.wrapT=Rn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var gl=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([Ua,Na,Da]),g=new Set([hn,zn,Us,Zi,Pa,Ia]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,b=null,_=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,G=null,X=null,L=null,Y=null;this._outputColorSpace=He;let K=0,q=0,xt=null,tt=-1,at=null,dt=new Ce,Ut=new Ce,_t=null,B=new Dt(0),lt=0,pt=e.width,yt=e.height,mt=1,bt=null,Gt=null,Ft=new Ce(0,0,pt,yt),Wt=new Ce(0,0,pt,yt),qt=!1,ct=new Ei,wt=new ta,I=!1,V=!1,W=new le,$=new C,rt=new Ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function H(){return xt===null?mt:1}let T=n;function ft(R,z){return e.getContext(R,z)}let Z,Mt,nt,Nt,Rt,gt,A,S,F,ht,it,St,vt,st,Q,Et,N,ut,j,At,Tt,Lt,Vt;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),T===null){let z="webgl2";if(T=ft(z,R),T===null)throw ft(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ne("WebGLRenderer: "+R.message),R}function ie(){Z=new Ex(T),Z.init(),Tt=new s_(T,Z),Mt=new ux(T,Z,t,Tt),nt=new n_(T,Z),Mt.reversedDepthBuffer&&h&&nt.buffers.depth.setReversed(!0),X=T.createFramebuffer(),L=T.createFramebuffer(),Y=T.createFramebuffer(),Nt=new wx(T),Rt=new Gy,gt=new i_(T,Z,nt,Rt,Mt,Tt,Nt),A=new vx(P),S=new Rm(T),Lt=new cx(T,S),F=new Sx(T,S,Nt,Lt),ht=new Rx(T,F,S,Lt,Nt),ut=new Tx(T,Mt,gt),Q=new fx(Rt),it=new ky(P,A,Z,Mt,Lt,Q),St=new l_(P,Rt),vt=new Wy,st=new Ky(Z),N=new lx(P,A,nt,ht,p,l),Et=new e_(P,ht,Mt),Vt=new c_(T,Nt,Mt,nt),j=new hx(T,Z,Nt),At=new bx(T,Z,Nt),Nt.programs=it.programs,P.capabilities=Mt,P.extensions=Z,P.properties=Rt,P.renderLists=vt,P.shadowMap=Et,P.state=nt,P.info=Nt}x!==hn&&(D=new Cx(x,e.width,e.height,a,i,r));let It=new _h(P,T);this.xr=It,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R!==void 0&&(mt=R,this.setSize(pt,yt,!1))},this.getSize=function(R){return R.set(pt,yt)},this.setSize=function(R,z,ot=!0){if(It.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=R,yt=z,e.width=Math.floor(R*mt),e.height=Math.floor(z*mt),ot===!0&&(e.style.width=R+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(pt*mt,yt*mt).floor()},this.setDrawingBufferSize=function(R,z,ot){pt=R,yt=z,mt=ot,e.width=Math.floor(R*ot),e.height=Math.floor(z*ot),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===hn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(dt)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,z,ot,J){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,z,ot,J),nt.viewport(dt.copy(Ft).multiplyScalar(H()).round())},this.getScissor=function(R){return R.copy(Wt)},this.setScissor=function(R,z,ot,J){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,z,ot,J),nt.scissor(Ut.copy(Wt).multiplyScalar(H()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(R){nt.setScissorTest(qt=R)},this.setOpaqueSort=function(R){bt=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,ot=!0){let J=0;if(R){let et=!1;if(xt!==null){let Bt=xt.texture.format;et=m.has(Bt)}if(et){let Bt=xt.texture.type,Yt=g.has(Bt),Ht=N.getClearColor(),kt=N.getClearAlpha(),Jt=Ht.r,oe=Ht.g,pe=Ht.b;Yt?(y[0]=Jt,y[1]=oe,y[2]=pe,y[3]=kt,T.clearBufferuiv(T.COLOR,0,y)):(v[0]=Jt,v[1]=oe,v[2]=pe,v[3]=kt,T.clearBufferiv(T.COLOR,0,v))}else J|=T.COLOR_BUFFER_BIT}z&&(J|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(J|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&T.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),N.dispose(),vt.dispose(),st.dispose(),gt.dispose(),Rt.dispose(),A.dispose(),ht.dispose(),F.dispose(),Lt.dispose(),Vt.dispose(),it.dispose(),It.dispose(),It.removeEventListener("sessionstart",Dh),It.removeEventListener("sessionend",Nh),Di.stop()};function jt(R){R.preventDefault(),cr("WebGLRenderer: Context Lost."),U=!0}function ae(){cr("WebGLRenderer: Context Restored."),U=!1;let R=Nt.autoReset,z=Et.enabled,ot=Et.autoUpdate,J=Et.needsUpdate,et=Et.type;ie(),Nt.autoReset=R,Et.enabled=z,Et.autoUpdate=ot,Et.needsUpdate=J,Et.type=et}function Ot(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let z=R.target;z.removeEventListener("dispose",ce),Pe(z)}function Pe(R){fn(R),Rt.remove(R)}function fn(R){let z=Rt.get(R).programs;z!==void 0&&(z.forEach(function(ot){it.releaseProgram(ot)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,ot,J,et,Bt){z===null&&(z=Pt);let Yt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ht=mp(R,z,ot,J,et);nt.setMaterial(J,Yt);let kt=ot.index,Jt=1;if(J.wireframe===!0){if(kt=F.getWireframeAttribute(ot),kt===void 0)return;Jt=2}let oe=ot.drawRange,pe=ot.attributes.position,$t=oe.start*Jt,me=(oe.start+oe.count)*Jt;Bt!==null&&($t=Math.max($t,Bt.start*Jt),me=Math.min(me,(Bt.start+Bt.count)*Jt)),kt!==null?($t=Math.max($t,0),me=Math.min(me,kt.count)):pe!=null&&($t=Math.max($t,0),me=Math.min(me,pe.count));let Ue=me-$t;if(Ue<0||Ue===1/0)return;Lt.setup(et,J,Ht,ot,kt);let Re,Te=j;if(kt!==null&&(Re=S.get(kt),Te=At,Te.setIndex(Re)),et.isMesh)J.wireframe===!0?(nt.setLineWidth(J.wireframeLinewidth*H()),Te.setMode(T.LINES)):Te.setMode(T.TRIANGLES);else if(et.isLine){let je=J.linewidth;je===void 0&&(je=1),nt.setLineWidth(je*H()),et.isLineSegments?Te.setMode(T.LINES):et.isLineLoop?Te.setMode(T.LINE_LOOP):Te.setMode(T.LINE_STRIP)}else et.isPoints?Te.setMode(T.POINTS):et.isSprite&&Te.setMode(T.TRIANGLES);if(et.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))Te.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let je=et._multiDrawStarts,Zt=et._multiDrawCounts,rn=et._multiDrawCount,Me=kt?S.get(kt).bytesPerElement:1,Ni=Rt.get(J).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Ni.setValue(T,"_gl_DrawID",Qe),Te.render(je[Qe]/Me,Zt[Qe])}else if(et.isInstancedMesh)Te.renderInstances($t,Ue,et.count);else if(ot.isInstancedBufferGeometry){let je=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Zt=Math.min(ot.instanceCount,je);Te.renderInstances($t,Ue,Zt)}else Te.render($t,Ue)};function Vs(R,z,ot,J){G!==null&&R.isNodeMaterial&&G.setObject(J,R),I===!0&&Q.setState(R,ot,!1),R.transparent===!0&&R.side===we&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,Ws(R,z,J),R.side=Ri,R.needsUpdate=!0,Ws(R,z,J),R.side=we):Ws(R,z,J)}this.compile=function(R,z,ot=null){ot===null&&(ot=R),G!==null&&G.renderStart(R,z,ot),b=st.get(ot),b.init(z),w.push(b),ot.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),R!==ot&&R.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),V=this.localClippingEnabled,I=Q.init(this.clippingPlanes,V),I===!0&&Q.setGlobalState(this.clippingPlanes,z),G!==null&&Et.render(b.state.shadowsArray,ot,z);let J=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Bt=et.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ht=Bt[Yt];Vs(Ht,ot,z,et),J.add(Ht)}else Vs(Bt,ot,z,et),J.add(Bt)}),b=w.pop(),G!==null&&G.renderEnd(),J},this.compileAsync=function(R,z,ot=null){let J=this.compile(R,z,ot);return new Promise(et=>{function Bt(){if(J.forEach(function(Yt){let kt=Rt.get(Yt).currentProgram;(kt===void 0||kt.isReady())&&J.delete(Yt)}),J.size===0){et(R);return}setTimeout(Bt,10)}Z.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let ts=null;function oo(R){ts&&ts(R)}function Dh(){Di.stop()}function Nh(){Di.start()}let Di=new zf;Di.setAnimationLoop(oo),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ts=R,It.setAnimationLoop(R),R===null?Di.stop():Di.start()},It.addEventListener("sessionstart",Dh),It.addEventListener("sessionend",Nh),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(R,z);let ot=It.enabled===!0&&It.isPresenting===!0,J=D!==null&&(xt===null||ot)&&D.begin(P,xt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(z),z=It.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,z,xt),b=st.get(R,w.length),b.init(z),b.state.textureUnits=gt.getTextureUnits(),w.push(b),W.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?wt.setFromArrayCamera(z):ct.setFromProjectionMatrix(W,An,z.reversedDepth),V=this.localClippingEnabled,I=Q.init(this.clippingPlanes,V),E=vt.get(R,_.length),E.init(),_.push(E),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Yt=P.xr.getDepthSensingMesh();Yt!==null&&Wl(Yt,z,-1/0,P.sortObjects)}Wl(R,z,0,P.sortObjects),E.finish(),G!==null&&G.updateLights(b.state.lightsArray),P.sortObjects===!0&&E.sort(bt,Gt),k=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,k&&N.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),I===!0&&Q.beginShadows();let et=b.state.shadowsArray;if(Et.render(et,R,z),I===!0&&Q.endShadows(),(J&&D.hasRenderPass())===!1){let Yt=E.opaque,Ht=E.transmissive;if(b.setupLights(),z.isArrayCamera){let kt=z.cameras;if(Ht.length>0)for(let Jt=0,oe=kt.length;Jt<oe;Jt++){let pe=kt[Jt];Fh(Yt,Ht,R,pe)}k&&N.render(R);for(let Jt=0,oe=kt.length;Jt<oe;Jt++){let pe=kt[Jt];Uh(E,R,pe,pe.viewport)}}else Ht.length>0&&Fh(Yt,Ht,R,z),k&&N.render(R),Uh(E,R,z)}xt!==null&&q===0&&(gt.updateMultisampleRenderTarget(xt),gt.updateRenderTargetMipmap(xt)),J&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,z),Lt.resetDefaultState(),tt=-1,at=null,w.pop(),w.length>0?(b=w[w.length-1],gt.setTextureUnits(b.state.textureUnits),I===!0&&Q.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,G!==null&&G.renderEnd()};function Wl(R,z,ot,J){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Yt=z.isArrayCamera?wt:ct;if(!R.frustumCulled||R.intersectsFrustum(Yt)){J&&rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let Ht=ht.update(R),kt=R.material;kt.visible&&E.push(R,Ht,kt,ot,rt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Yt=z.isArrayCamera?wt:ct;if(!R.frustumCulled||R.intersectsFrustum(Yt)){let Ht=ht.update(R),kt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),rt.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),rt.copy(Ht.boundingSphere.center)),rt.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(kt)){let Jt=Ht.groups;for(let oe=0,pe=Jt.length;oe<pe;oe++){let $t=Jt[oe],me=kt[$t.materialIndex];me&&me.visible&&E.push(R,Ht,me,ot,rt.z,$t,z)}}else kt.visible&&E.push(R,Ht,kt,ot,rt.z,null,z)}}}let Bt=R.children;for(let Yt=0,Ht=Bt.length;Yt<Ht;Yt++)Wl(Bt[Yt],z,ot,J)}function Uh(R,z,ot,J){let{opaque:et,transmissive:Bt,transparent:Yt}=R;b.setupLightsView(ot),I===!0&&Q.setGlobalState(P.clippingPlanes,ot),J&&nt.viewport(dt.copy(J)),et.length>0&&ao(et,z,ot),Bt.length>0&&ao(Bt,z,ot),Yt.length>0&&ao(Yt,z,ot),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Fh(R,z,ot,J){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let $t=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new mn(1,1,{generateMipmaps:!0,type:$t?kn:hn,minFilter:hi,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[J.id],Yt=J.viewport||dt;Bt.setSize(Yt.z*P.transmissionResolutionScale,Yt.w*P.transmissionResolutionScale);let Ht=P.getRenderTarget(),kt=P.getActiveCubeFace(),Jt=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(B),lt=P.getClearAlpha(),lt<1&&P.setClearColor(16777215,.5),P.clear(),k&&N.render(ot);let oe=P.toneMapping;P.toneMapping=Yn;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),I===!0&&Q.setGlobalState(P.clippingPlanes,J),ao(R,ot,J),gt.updateMultisampleRenderTarget(Bt),gt.updateRenderTargetMipmap(Bt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let me=0,Ue=z.length;me<Ue;me++){let Re=z[me],{object:Te,geometry:je,material:Zt,group:rn}=Re;if(Zt.side===we&&Te.layers.test(J.layers)){let Me=Zt.side;Zt.side=ze,Zt.needsUpdate=!0,Hh(Te,ot,J,je,Zt,rn),Zt.side=Me,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(gt.updateMultisampleRenderTarget(Bt),gt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(Ht,kt,Jt),P.setClearColor(B,lt),pe!==void 0&&(J.viewport=pe),P.toneMapping=oe}function ao(R,z,ot){let J=z.isScene===!0?z.overrideMaterial:null;for(let et=0,Bt=R.length;et<Bt;et++){let Yt=R[et],{object:Ht,geometry:kt,group:Jt}=Yt,oe=Yt.material;oe.allowOverride===!0&&J!==null&&(oe=J),Ht.layers.test(ot.layers)&&Hh(Ht,z,ot,kt,oe,Jt)}}function Hh(R,z,ot,J,et,Bt){G!==null&&et.isNodeMaterial&&G.setObject(R,et),R.onBeforeRender(P,z,ot,J,et,Bt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(P,z,ot,J,R,Bt),et.transparent===!0&&et.side===we&&et.forceSinglePass===!1?(et.side=ze,et.needsUpdate=!0,P.renderBufferDirect(ot,z,J,et,R,Bt),et.side=Ri,et.needsUpdate=!0,P.renderBufferDirect(ot,z,J,et,R,Bt),et.side=we):P.renderBufferDirect(ot,z,J,et,R,Bt),R.onAfterRender(P,z,ot,J,et,Bt)}function Bh(R){let z=0;for(let ot of R)ot.texture!==null&&z++;return z}function Ws(R,z,ot){z.isScene!==!0&&(z=Pt);let J=Rt.get(R),et=b.state.lights,Bt=b.state.shadowsArray,Yt=et.state.version,Ht=it.getParameters(R,et.state,Bt,z,ot,b.state.lightProbeGridArray),kt=it.getProgramCacheKey(Ht),Jt=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=A.get(R.envMap||J.environment,oe),J.envMapRotation=J.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",ce),Jt=new Map,J.programs=Jt,J.programVariants=new Map);let pe=Jt.get(kt);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Yt)return zh(R,Ht),pe}else Ht.uniforms=it.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,ot,Ht),R.onBeforeCompile(Ht,P),pe=it.acquireProgram(Ht,kt),Jt.set(kt,pe),J.uniforms=Ht.uniforms;let $t=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=Q.uniform),zh(R,Ht),J.needsLights=xp(R),J.lightsStateVersion=Yt,J.needsLights&&($t.ambientLightColor.value=et.state.ambient,$t.lightProbe.value=et.state.probe,$t.sunLights.value=et.state.sun,$t.sunLightShadows.value=et.state.sunShadow,$t.directionalLights.value=et.state.directional,$t.directionalLightShadows.value=et.state.directionalShadow,$t.spotLights.value=et.state.spot,$t.spotLightShadows.value=et.state.spotShadow,$t.rectAreaLights.value=et.state.rectArea,$t.ltc_1.value=et.state.rectAreaLTC1,$t.ltc_2.value=et.state.rectAreaLTC2,$t.pointLights.value=et.state.point,$t.pointLightShadows.value=et.state.pointShadow,$t.hemisphereLights.value=et.state.hemi,$t.sunShadowMatrix.value=et.state.sunShadowMatrix,$t.sunShadowCascade.value=et.state.sunShadowCascade,$t.directionalShadowMatrix.value=et.state.directionalShadowMatrix,$t.spotLightMatrix.value=et.state.spotLightMatrix,$t.spotLightMap.value=et.state.spotLightMap,$t.pointShadowMatrix.value=et.state.pointShadowMatrix),J.numLightProbeGrids=Bh(b.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function pp(R,z,ot,J,et){let Bt=Rt.get(R),Yt=Bt.currentProgram.id+","+J+","+et,Ht=Bt.programVariants.get(Yt);return Ht===void 0?(Ht=Ws(R,z,ot),Bt.programVariants.set(Yt,Ht)):(Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=J,Bt.toneMapping=et),Ht}function Oh(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Hs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function zh(R,z){let ot=Rt.get(R);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function mp(R,z,ot,J,et){z.isScene!==!0&&(z=Pt),gt.resetTextureUnits();let Bt=z.fog,Yt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,Ht=xt===null?P.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:ge.workingColorSpace,kt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Jt=A.get(J.envMap||Yt,kt),oe=J.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pe=!!ot.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!ot.morphAttributes.position,me=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color,Re=Yn;J.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Re=P.toneMapping);let Te=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,je=Te!==void 0?Te.length:0,Zt=Rt.get(J),rn=b.state.lights;if(I===!0&&(V===!0||R!==at)){let Ie=R===at&&J.id===tt;Q.setState(J,R,Ie)}let Me=!1,Ni=!1;J.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==rn.state.version||et.isBatchedMesh&&Zt.batching===!1||!et.isBatchedMesh&&Zt.batching===!0||et.isBatchedMesh&&Zt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Zt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Zt.instancing===!1||!et.isInstancedMesh&&Zt.instancing===!0||et.isSkinnedMesh&&Zt.skinning===!1||!et.isSkinnedMesh&&Zt.skinning===!0||et.isInstancedMesh&&Zt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Zt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Zt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Zt.instancingMorph===!1&&et.morphTexture!==null||Zt.envMap!==Jt||J.fog===!0&&Zt.fog!==Bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Q.numPlanes||Zt.numIntersection!==Q.numIntersection)||Zt.vertexAlphas!==oe||Zt.vertexTangents!==pe||Zt.morphTargets!==$t||Zt.morphNormals!==me||Zt.morphColors!==Ue||Zt.morphTargetsCount!==je||Zt.numLightProbeGrids!==Bh(b.state.lightProbeGridArray)?Me=!0:(Zt.outputColorSpace!==Ht||Zt.toneMapping!==Re)&&(Ni=!0):(Me=!0,Zt.__version=J.version);let Qe=Zt.currentProgram;(Me===!0||Ni===!0)&&(Qe=Ni===!0?pp(J,z,et,Ht,Re):Ws(J,z,et),G&&J.isNodeMaterial&&G.onUpdateProgram(J,Qe,Zt));let lo=!1,mi=!1,Ui=!1,ye=Qe.getUniforms(),Ke=Zt.uniforms;if(nt.useProgram(Qe.program)&&(lo=!0,mi=!0,Ui=!0),J.id!==tt&&(tt=J.id,mi=!0),lo||at!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(T,"projectionMatrix",R.projectionMatrix),ye.setValue(T,"viewMatrix",R.matrixWorldInverse);let Xe=ye.map.cameraPosition;Xe!==void 0&&Xe.setValue(T,$.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&ye.setValue(T,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(T,"isOrthographic",R.isOrthographicCamera===!0),at!==R&&(at=R,mi=!0,Ui=!0)}if(Zt.needsLights&&(rn.state.sunShadowMap.length>0&&ye.setValue(T,"sunShadowMap",rn.state.sunShadowMap,gt),rn.state.directionalShadowMap.length>0&&ye.setValue(T,"directionalShadowMap",rn.state.directionalShadowMap,gt),rn.state.spotShadowMap.length>0&&ye.setValue(T,"spotShadowMap",rn.state.spotShadowMap,gt),rn.state.pointShadowMap.length>0&&ye.setValue(T,"pointShadowMap",rn.state.pointShadowMap,gt)),et.isSkinnedMesh){ye.setOptional(T,et,"bindMatrix"),ye.setOptional(T,et,"bindMatrixInverse");let Ie=et.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ye.setValue(T,"boneTexture",Ie.boneTexture,gt))}et.isBatchedMesh&&(ye.setOptional(T,et,"batchingTexture"),ye.setValue(T,"batchingTexture",et._matricesTexture,gt),ye.setOptional(T,et,"batchingIdTexture"),ye.setValue(T,"batchingIdTexture",et._indirectTexture,gt),ye.setOptional(T,et,"batchingColorTexture"),et._colorsTexture!==null&&ye.setValue(T,"batchingColorTexture",et._colorsTexture,gt));let Nn=ot.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ut.update(et,ot,Qe),(mi||Zt.receiveShadow!==et.receiveShadow)&&(Zt.receiveShadow=et.receiveShadow,ye.setValue(T,"receiveShadow",et.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(Ke.envMapIntensity.value=z.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=u_()),mi){if(ye.setValue(T,"toneMappingExposure",P.toneMappingExposure),Zt.needsLights&&gp(Ke,Ui),Bt&&J.fog===!0&&St.refreshFogUniforms(Ke,Bt),St.refreshMaterialUniforms(Ke,J,mt,yt,b.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ie=M,Xe=0;for(let jn of b.state.lightProbeGridArray)jn.texture!==null&&(Ie.textures[Xe]=jn.texture,Ie.min[Xe]=jn.boundingBox.min,Ie.max[Xe]=jn.boundingBox.max,Ie.resolution[Xe]=jn.resolution,Xe++);for(let jn in Ie)Ie[jn].length=Xe;Ke.probesSH.value=Ie.textures,Ke.probesMin.value=Ie.min,Ke.probesMax.value=Ie.max,Ke.probesResolution.value=Ie.resolution}Hs.upload(T,Oh(Zt),Ke,gt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Hs.upload(T,Oh(Zt),Ke,gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(T,"center",et.center),ye.setValue(T,"modelViewMatrix",et.modelViewMatrix),ye.setValue(T,"normalMatrix",et.normalMatrix),ye.setValue(T,"modelMatrix",et.matrixWorld),J.uniformsGroups!==void 0){let Ie=J.uniformsGroups;for(let Xe=0,jn=Ie.length;Xe<jn;Xe++){let Gh=Ie[Xe];Vt.update(Gh,Qe),Vt.bind(Gh,Qe)}}return Qe}function gp(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function xp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(R,z,ot){let J=Rt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Rt.get(R.texture).__webglTexture=z,Rt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ot,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let ot=Rt.get(R);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,ot=0){xt=R,K=z,q=ot;let J=null,et=!1,Bt=!1;if(R){let Ht=Rt.get(R);if(Ht.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(T.FRAMEBUFFER,Ht.__webglFramebuffer),dt.copy(R.viewport),Ut.copy(R.scissor),_t=R.scissorTest,nt.viewport(dt),nt.scissor(Ut),nt.setScissorTest(_t),tt=-1;return}else if(Ht.__webglFramebuffer===void 0)gt.setupRenderTarget(R);else if(Ht.__hasExternalTextures)gt.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Ht.__boundDepthTexture!==oe){if(oe!==null&&Rt.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Bt=!0);let Jt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?J=Jt[z][ot]:J=Jt[z],et=!0):R.samples>0&&gt.useMultisampledRTT(R)===!1?J=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[ot]:J=Jt,dt.copy(R.viewport),Ut.copy(R.scissor),_t=R.scissorTest}else dt.copy(Ft).multiplyScalar(mt).floor(),Ut.copy(Wt).multiplyScalar(mt).floor(),_t=qt;if(ot!==0&&(J=X),nt.bindFramebuffer(T.FRAMEBUFFER,J)&&nt.drawBuffers(R,J),nt.viewport(dt),nt.scissor(Ut),nt.setScissorTest(_t),et){let Ht=Rt.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ht.__webglTexture,ot)}else if(Bt){let Ht=z;for(let kt=0;kt<R.textures.length;kt++){let Jt=Rt.get(R.textures[kt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,ot,Ht)}}else if(R!==null&&ot!==0){let Ht=Rt.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ht.__webglTexture,ot)}tt=-1};function kh(R){let z=Rt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Mt.textureFormatReadable(R.format),z.__typeReadable=Mt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,ot,J,et,Bt,Yt,Ht=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt],Array.isArray(kt)&&(kt=kt[0])),kt){nt.bindFramebuffer(T.FRAMEBUFFER,kt);try{let Jt=R.textures[Ht],oe=Jt.format,pe=Jt.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ht);let $t=kh(Jt);if($t.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-J&&ot>=0&&ot<=R.height-et&&T.readPixels(z,ot,J,et,Tt.convert(oe),Tt.convert(pe),Bt)}finally{let Jt=xt!==null?Rt.get(xt).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,z,ot,J,et,Bt,Yt,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt],Array.isArray(kt)&&(kt=kt[0])),kt)if(z>=0&&z<=R.width-J&&ot>=0&&ot<=R.height-et){nt.bindFramebuffer(T.FRAMEBUFFER,kt);let Jt=R.textures[Ht],oe=Jt.format,pe=Jt.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ht);let $t=kh(Jt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.bufferData(T.PIXEL_PACK_BUFFER,Bt.byteLength,T.STREAM_READ),T.readPixels(z,ot,J,et,Tt.convert(oe),Tt.convert(pe),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Ue=xt!==null?Rt.get(xt).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Ue);let Re=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await rf(T,Re,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Bt),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(me),T.deleteSync(Re),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,ot=0){let J=Math.pow(2,-ot),et=Math.floor(R.image.width*J),Bt=Math.floor(R.image.height*J),Yt=z!==null?z.x:0,Ht=z!==null?z.y:0;gt.setTexture2D(R,0),T.copyTexSubImage2D(T.TEXTURE_2D,ot,0,0,Yt,Ht,et,Bt),nt.unbindTexture()},this.copyTextureToTexture=function(R,z,ot=null,J=null,et=0,Bt=0){let Yt,Ht,kt,Jt,oe,pe,$t,me,Ue,Re=R.isCompressedTexture?R.mipmaps[Bt]:R.image;if(ot!==null)Yt=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,oe=ot.min.y,pe=ot.isBox3?ot.min.z:0;else{let ye=Math.pow(2,-et);Yt=Math.floor(Re.width*ye),Ht=Math.floor(Re.height*ye),R.isDataArrayTexture?kt=Re.depth:R.isData3DTexture?kt=Math.floor(Re.depth*ye):kt=1,Jt=0,oe=0,pe=0}J!==null?($t=J.x,me=J.y,Ue=J.z):($t=0,me=0,Ue=0);let Te=Tt.convert(z.format),je=Tt.convert(z.type),Zt;z.isData3DTexture?(gt.setTexture3D(z,0),Zt=T.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(gt.setTexture2DArray(z,0),Zt=T.TEXTURE_2D_ARRAY):(gt.setTexture2D(z,0),Zt=T.TEXTURE_2D),nt.activeTexture(T.TEXTURE0),nt.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,z.flipY),nt.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),nt.pixelStorei(T.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=nt.getParameter(T.UNPACK_ROW_LENGTH),Me=nt.getParameter(T.UNPACK_IMAGE_HEIGHT),Ni=nt.getParameter(T.UNPACK_SKIP_PIXELS),Qe=nt.getParameter(T.UNPACK_SKIP_ROWS),lo=nt.getParameter(T.UNPACK_SKIP_IMAGES);nt.pixelStorei(T.UNPACK_ROW_LENGTH,Re.width),nt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re.height),nt.pixelStorei(T.UNPACK_SKIP_PIXELS,Jt),nt.pixelStorei(T.UNPACK_SKIP_ROWS,oe),nt.pixelStorei(T.UNPACK_SKIP_IMAGES,pe);let mi=R.isDataArrayTexture||R.isData3DTexture,Ui=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let ye=Rt.get(R),Ke=Rt.get(z),Nn=Rt.get(ye.__renderTarget),Ie=Rt.get(Ke.__renderTarget);nt.bindFramebuffer(T.READ_FRAMEBUFFER,Nn.__webglFramebuffer),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<kt;Xe++)mi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,et,pe+Xe),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(z).__webglTexture,Bt,Ue+Xe)),T.blitFramebuffer(Jt,oe,Jt+Yt,oe+Ht,$t,me,$t+Yt,me+Ht,T.DEPTH_BUFFER_BIT,T.NEAREST);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Rt.has(R)){let ye=Rt.get(R),Ke=Rt.get(z);nt.bindFramebuffer(T.READ_FRAMEBUFFER,L),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Y);for(let Nn=0;Nn<kt;Nn++)mi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.__webglTexture,et,pe+Nn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ye.__webglTexture,et),Ui?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ke.__webglTexture,Bt,Ue+Nn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ke.__webglTexture,Bt),et!==0?T.blitFramebuffer(Jt,oe,Jt+Yt,oe+Ht,$t,me,$t+Yt,me+Ht,T.COLOR_BUFFER_BIT,T.NEAREST):Ui?T.copyTexSubImage3D(Zt,Bt,$t,me,Ue+Nn,Jt,oe,Yt,Ht):T.copyTexSubImage2D(Zt,Bt,$t,me,Jt,oe,Yt,Ht);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?T.texSubImage3D(Zt,Bt,$t,me,Ue,Yt,Ht,kt,Te,je,Re.data):z.isCompressedArrayTexture?T.compressedTexSubImage3D(Zt,Bt,$t,me,Ue,Yt,Ht,kt,Te,Re.data):T.texSubImage3D(Zt,Bt,$t,me,Ue,Yt,Ht,kt,Te,je,Re):R.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Bt,$t,me,Yt,Ht,Te,je,Re.data):R.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Bt,$t,me,Re.width,Re.height,Te,Re.data):T.texSubImage2D(T.TEXTURE_2D,Bt,$t,me,Yt,Ht,Te,je,Re);nt.pixelStorei(T.UNPACK_ROW_LENGTH,rn),nt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Me),nt.pixelStorei(T.UNPACK_SKIP_PIXELS,Ni),nt.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),nt.pixelStorei(T.UNPACK_SKIP_IMAGES,lo),Bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&T.generateMipmap(Zt),nt.unbindTexture()},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?gt.setTextureCube(R,0):R.isData3DTexture?gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?gt.setTexture2DArray(R,0):gt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){K=0,q=0,xt=null,nt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var f_=[{id:"fire",label:"\u2694\uFE0F",r:34,b:120,s:96,hold:!0},{id:"jump",label:"\u2912",r:150,b:40,s:76,hold:!0},{id:"aim",label:"\u{1F3AF}",r:150,b:140,s:64,hold:!0},{id:"weapon",label:"\u21C4",r:40,b:238,s:60},{id:"interact",label:"\u{1F388}",r:112,b:238,s:56},{id:"stone",label:"\u{1FAA8}",r:236,b:46,s:56},{id:"curveL",label:"\u21B6",r:236,b:116,s:52,hold:!0},{id:"curveR",label:"\u21B7",r:236,b:176,s:52,hold:!0},{id:"grenade",label:"\u{1F4A3}",r:236,b:116,s:56},{id:"prone",label:"\u{1F6CC}",r:236,b:176,s:52},{id:"shield",label:"\u{1F6E1}\uFE0F",r:236,b:236,s:56,hold:!0},{id:"down",label:"\u2913",r:40,b:30,s:60,hold:!0}],_l=class{constructor(){if(this.enabled="ontouchstart"in window||navigator.maxTouchPoints>0,this.held={},this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.used=!1,!this.enabled)return;let t=document.createElement("div");t.id="touch",t.innerHTML=`
      <div class="tzone"></div>
      <div class="stick"><div class="knob"></div></div>
      <button class="tbtn tpause" data-id="pause">\u23F8</button>
      ${f_.map(i=>`<button class="tbtn" data-id="${i.id}" style="right:${i.r}px;bottom:${i.b}px;width:${i.s}px;height:${i.s}px;font-size:${Math.round(i.s*.42)}px">${i.label}</button>`).join("")}`,document.body.appendChild(t),this.root=t,this.stickEl=t.querySelector(".stick"),this.knob=t.querySelector(".knob");for(let i of t.querySelectorAll(".tbtn")){let r=i.dataset.id,o=l=>{l.preventDefault(),l.stopPropagation(),this.used=!0,this.held[r]=!0,this.pressed.add(r),i.classList.add("on");try{i.setPointerCapture(l.pointerId)}catch{}},a=l=>{l.preventDefault(),this.held[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("lostpointercapture",a)}let e=t.querySelector(".tzone");this.stickId=null,this.lookId=null,e.addEventListener("pointerdown",i=>{i.preventDefault(),this.used=!0,i.clientX<window.innerWidth*.45&&this.stickId===null?(this.stickId=i.pointerId,this.sx=i.clientX,this.sy=i.clientY,this.stickEl.style.left=`${i.clientX}px`,this.stickEl.style.top=`${i.clientY}px`,this.stickEl.classList.add("on"),this.knob.style.transform="translate(-50%,-50%)"):this.lookId===null&&(this.lookId=i.pointerId,this.lx=i.clientX,this.ly=i.clientY);try{e.setPointerCapture(i.pointerId)}catch{}}),e.addEventListener("pointermove",i=>{if(i.pointerId===this.stickId){let r=i.clientX-this.sx,o=i.clientY-this.sy,a=60,l=Math.hypot(r,o);l>a&&(r*=a/l,o*=a/l),this.move.x=r/a,this.move.y=-o/a,this.knob.style.transform=`translate(calc(-50% + ${r}px), calc(-50% + ${o}px))`}else i.pointerId===this.lookId&&(this.lookDX+=i.clientX-this.lx,this.lookDY+=i.clientY-this.ly,this.lx=i.clientX,this.ly=i.clientY)});let n=i=>{i.pointerId===this.stickId?(this.stickId=null,this.move.x=0,this.move.y=0,this.stickEl.classList.remove("on")):i.pointerId===this.lookId&&(this.lookId=null)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),this.setVisible(!1)}setVisible(t){this.root&&t!==this.visible&&(this.visible=t,this.root.style.display=t?"block":"none",t||(this.held={},this.move.x=0,this.move.y=0,this.stickId=null,this.lookId=null))}setContext({weapon:t,balloon:e}){if(!this.root)return;let n=`${t}|${e}`;if(n===this._ctx)return;this._ctx=n;let i=(l,c)=>{let f=this.root.querySelector(`[data-id="${l}"]`);f&&(f.style.display=c?"flex":"none")};i("stone",t==="sling"),i("curveL",!1),i("curveR",!1),i("aim",t!=="sword"&&t!=="cannon");let o=this.root.querySelector('[data-id="aim"]');o&&(o.textContent=t==="scythe"?"\u{1F680}":"\u{1F3AF}"),i("down",!!e),i("prone",!e),i("grenade",!e),i("shield",!e);let a=this.root.querySelector('[data-id="fire"]');a.textContent=t==="bsniper"?"\u{1F4A5}":t==="hmini"?"\u{1F4AB}":t==="minigun"?"\u{1F300}":t==="hsniper"?"\u{1F52D}":t==="rpg"?"\u{1F9E8}":t==="giga"?"\u{1F531}":t==="fart"?"\u{1F4A8}":t==="ear"?"\u2734\uFE0F":t==="scythe"?"\u{1F319}":t==="blitz"?"\u{1F329}\uFE0F":t==="pistols"?"\u{1F4A0}":t==="cannon"?"\u{1F4A5}":t==="sword"?"\u2694\uFE0F":t==="sling"?"\u{1FA83}":t==="sniper"?"\u{1F3AF}":"\u26A1"}apply(t){if(!this.enabled||!this.visible)return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!1;let e=this.held,n=this.pressed;Math.abs(this.move.x)+Math.abs(this.move.y)>.05&&(t.moveX=this.move.x,t.moveY=this.move.y,Math.hypot(this.move.x,this.move.y)>.92&&(t.sprint=!0)),t.mouseLookX+=this.lookDX*.0042,t.mouseLookY+=this.lookDY*.0042,t.fire=t.fire||!!e.fire||n.has("fire"),t.aim=t.aim||!!e.aim||n.has("aim"),t.jump=t.jump||n.has("jump"),t.jumpHeld=t.jumpHeld||!!e.jump,t.ascend=t.ascend||!!e.jump,t.descend=t.descend||!!e.down,t.curveLeft=t.curveLeft||!!e.curveL,t.curveRight=t.curveRight||!!e.curveR,t.interact=t.interact||n.has("interact"),t.weaponSwitch=t.weaponSwitch||n.has("weapon"),t.stoneCycle=t.stoneCycle||n.has("stone"),t.grenade=t.grenade||n.has("grenade"),t.prone=t.prone||n.has("prone"),t.shield=t.shield||!!e.shield,t.pause=t.pause||n.has("pause");let i=n.size>0||this.lookDX||this.lookDY||this.move.x||this.move.y;return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!!i}};var Mh=.18;function Jf(s,t){let e=Math.hypot(s,t);if(e<Mh)return[0,0];let n=Math.min(1,(e-Mh)/(1-Mh))/e;return[s*n,t*n]}var Ml=class{constructor(t){this.canvas=t,this.keys=new Set,this.keysPressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=new Set,this.mouseWheel=0,this.pointerLocked=!1,this.prevPad=[],this.padConnected=!1,this.padName="",this.state=this.blank(),this.lastDevice="keyboard",this.mouseSensitivity=.0025,this.touch=new _l,window.addEventListener("keydown",e=>{this.keys.has(e.code)||this.keysPressed.add(e.code),this.keys.add(e.code),this.lastDevice="keyboard",["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons.clear()}),t.addEventListener("mousedown",e=>{this.mouseButtons.add(e.button),this.lastDevice="keyboard"}),window.addEventListener("mouseup",e=>this.mouseButtons.delete(e.button)),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.pointerLocked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("wheel",e=>{this.mouseWheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t})}requestPointerLock(){if(!this.pointerLocked&&this.canvas.requestPointerLock)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releasePointerLock(){document.pointerLockElement&&document.exitPointerLock()}blank(){return{moveX:0,moveY:0,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,jump:!1,jumpHeld:!1,fire:!1,aim:!1,curveLeft:!1,curveRight:!1,curveReset:!1,curveWheel:0,interact:!1,sprint:!1,pause:!1,ascend:!1,descend:!1,menuUp:!1,menuDown:!1,menuLeft:!1,menuRight:!1,confirm:!1,back:!1,toggleMusic:!1,anyKey:!1,weaponSwitch:!1,weapon1:!1,weapon2:!1,weapon3:!1,weapon4:!1,weapon5:!1,weapon6:!1,weapon7:!1,weapon8:!1,weapon9:!1,weapon0:!1,weaponHS:!1,weaponRPG:!1,weaponMini:!1,weaponHMini:!1,weaponBS:!1,shield:!1,grenade:!1,prone:!1,shopExit:!1,buy:!1,stoneCycle:!1,wheel:!1,wheelX:0,wheelY:0}}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}rumble(t=.5,e=.5,n=120){let i=this.getPad();if(!(!i||!i.vibrationActuator))try{i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:t,weakMagnitude:e})}catch{}}update(){let t=this.blank(),e=this.keys,n=this.keysPressed;t.moveX=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),t.moveY=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0),t.lookX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0),t.lookY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0),t.jump=n.has("Space"),t.jumpHeld=e.has("Space"),t.fire=this.mouseButtons.has(0)||e.has("KeyJ"),t.aim=this.mouseButtons.has(2)||e.has("KeyK"),t.curveLeft=e.has("KeyQ"),t.curveRight=e.has("KeyE"),t.curveReset=n.has("KeyR"),t.curveWheel=this.mouseWheel,t.interact=n.has("KeyF"),t.sprint=e.has("ShiftLeft")||e.has("ShiftRight"),t.pause=n.has("Escape")||n.has("KeyP"),t.ascend=e.has("Space"),t.descend=e.has("KeyC")||e.has("ControlLeft"),t.menuUp=n.has("ArrowUp")||n.has("KeyW"),t.menuDown=n.has("ArrowDown")||n.has("KeyS"),t.menuLeft=n.has("ArrowLeft")||n.has("KeyA"),t.menuRight=n.has("ArrowRight")||n.has("KeyD"),t.confirm=n.has("Enter")||n.has("Space"),t.back=n.has("Escape")||n.has("Backspace"),t.toggleMusic=n.has("KeyN"),t.prone=n.has("KeyM"),t.shopExit=n.has("KeyT"),t.buy=n.has("KeyK")||n.has("KeyA"),t.weaponSwitch=n.has("Tab")||this.pointerLocked&&this.mouseWheel!==0,t.weapon1=n.has("Digit1"),t.weapon2=n.has("Digit2"),t.weapon3=n.has("Digit3"),t.weapon4=n.has("Digit4"),t.weapon5=n.has("Digit5"),t.weapon6=n.has("Digit6"),t.weapon7=n.has("Digit7"),t.weapon8=n.has("Digit8"),t.weapon9=n.has("Digit9"),t.weapon0=n.has("Digit0"),t.grenade=n.has("KeyG"),t.weaponHS=n.has("Minus")||n.has("KeyZ"),t.weaponRPG=n.has("Equal")||n.has("KeyX"),t.weaponMini=n.has("KeyB"),t.weaponHMini=n.has("KeyH"),t.weaponBS=n.has("KeyL"),t.shield=e.has("KeyC"),t.wheel=e.has("KeyV"),t.wheelX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0)+this.mouseDX*.05,t.wheelY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0)+this.mouseDY*.05,t.anyKey=n.size>0,t.mouseLookX=this.mouseDX*this.mouseSensitivity,t.mouseLookY=this.mouseDY*this.mouseSensitivity,this.touch.apply(t)&&(this.lastDevice="touch",document.body.classList.add("touchmode"));let i=this.getPad();if(this.padConnected=!!i,i){this.padName=i.id;let r=E=>!!(i.buttons[E]&&(i.buttons[E].pressed||i.buttons[E].value>.5)),o=this.prevPad,a=E=>r(E)&&!o[E],[l,c]=Jf(i.axes[0]||0,i.axes[1]||0),[f,d]=Jf(i.axes[2]||0,i.axes[3]||0),h=!1;for(let E=0;E<i.buttons.length;E++)a(E)&&(h=!0);(h||Math.abs(l)+Math.abs(c)+Math.abs(f)+Math.abs(d)>.3)&&(this.lastDevice="gamepad"),Math.abs(l)>Math.abs(t.moveX)&&(t.moveX=l),Math.abs(c)>Math.abs(t.moveY)&&(t.moveY=-c);let u=E=>Math.sign(E)*Math.pow(Math.abs(E),1.6);Math.abs(f)>0&&(t.lookX=u(f)),Math.abs(d)>0&&(t.lookY=u(d)),t.jump=t.jump||a(0),t.jumpHeld=t.jumpHeld||r(0),t.ascend=t.ascend||r(0),t.descend=t.descend||r(1),t.fire=t.fire||r(7),t.aim=t.aim||r(6),t.curveLeft=t.curveLeft||r(14),t.shield=t.shield||r(4),t.curveRight=t.curveRight||r(15),t.curveReset=t.curveReset||a(11),t.wheel=t.wheel||r(13),r(13)&&(t.wheelX=i.axes[2]||0,t.wheelY=i.axes[3]||0),t.interact=t.interact||a(3),t.sprint=t.sprint||r(10)||r(2),t.pause=t.pause||a(9),t.toggleMusic=t.toggleMusic||a(8),t.weaponSwitch=t.weaponSwitch||a(12),t.grenade=t.grenade||a(5),t.prone=t.prone||a(1);let p=performance.now(),x=i.axes[1]||0,m=i.axes[0]||0;this._stickT||(this._stickT=0);let g=a(12),y=a(13),v=a(14),M=a(15);Math.abs(x)>.6||Math.abs(m)>.6?p>this._stickT&&(x<-.6?g=!0:x>.6?y=!0:m<-.6?v=!0:m>.6&&(M=!0),this._stickT=p+220):this._stickT=0,t.menuUp=t.menuUp||g,t.menuDown=t.menuDown||y,t.menuLeft=t.menuLeft||v,t.menuRight=t.menuRight||M,t.confirm=t.confirm||a(0),t.back=t.back||a(1),t.anyKey=t.anyKey||h,this.prevPad=i.buttons.map((E,b)=>r(b))}else this.prevPad=[];return this.keysPressed.clear(),this.mouseDX=0,this.mouseDY=0,this.mouseWheel=0,this.state=t,t}};var vl=class{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.musicOn=!0,this.musicTimer=null,this.stretchOsc=null,this.blower=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let e=this.ctx.sampleRate*1.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.startMusic()}get t(){return this.ctx?this.ctx.currentTime:0}tone(t,e,n="sine",i=.3,r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,a),r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfx),l.start(a),l.stop(a+e+.02)}noiseBurst(t,e=.3,n=2e3,i="bandpass",r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createBufferSource();l.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(n,a),r&&c.frequency.exponentialRampToValueAtTime(r,a+t),c.Q.value=1.2;let f=this.ctx.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(f),f.connect(this.sfx),l.start(a,Math.random()*.5),l.stop(a+t+.02)}att(t){return Math.max(.05,Math.min(1,18/(t+6)))}zap(t){if(this.ctx)if(t==="ear")this.tone(900,.09,"sawtooth",.16,2400),this.noiseBurst(.06,.12,6e3);else if(t==="blitz")this.tone(1400,.16,"sawtooth",.22,120),this.tone(2600,.08,"square",.08,400),this.noiseBurst(.12,.18,5e3);else{let e=this.t;if(this._zapT&&e-this._zapT<.028)return;this._zapT=e,this.tone(2200+Math.random()*600,.045,"square",.07,900)}}fart(t=0){if(!this.ctx)return;let e=this.att(t),n=this.t,i=.3+Math.random()*.35,r=this.ctx.createOscillator();r.type="sawtooth";let o=65+Math.random()*55;r.frequency.setValueAtTime(o*1.5,n),r.frequency.exponentialRampToValueAtTime(o*.7,n+i);let a=this.ctx.createOscillator();a.frequency.value=16+Math.random()*16;let l=this.ctx.createGain();l.gain.value=o*.4,a.connect(l),l.connect(r.frequency);let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=650,c.Q.value=5;let f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.5*e,n+.02),f.gain.setValueAtTime(.45*e,n+i*.7),f.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(c),c.connect(f),f.connect(this.sfx),r.start(n),a.start(n),r.stop(n+i+.05),a.stop(n+i+.05),this.noiseBurst(i*.8,.1*e,320,"lowpass")}boom(t=0){let e=this.att(t);this.noiseBurst(.9,.6*e,260,"lowpass",60),this.tone(90,.6,"sine",.5*e,30),this.noiseBurst(.25,.25*e,3e3,"bandpass",800)}rocket(){this.noiseBurst(.35,.25,900,"bandpass",2500),this.tone(300,.25,"sawtooth",.08,700)}sniperShot(){this.tone(1800,.12,"square",.12,300),this.noiseBurst(.25,.35,2500,"bandpass",600)}giga(){this.ctx&&(this._gigaT&&this.t-this._gigaT<.05||(this._gigaT=this.t,this.tone(3200+Math.random()*800,.06,"square",.05,2600),this.tone(110,.07,"sawtooth",.08,90)))}shoot(t){this.tone(180+t*200,.18,"triangle",.35,60),this.noiseBurst(.08,.2,3e3)}jump(){this.tone(300,.18,"sine",.25,620)}boing(){this.tone(160,.45,"sine",.4,900),this.tone(240,.3,"triangle",.15,1200,.05)}land(){this.noiseBurst(.06,.12,400,"lowpass")}squeak(t=0){let e=this.att(t);this.tone(900+Math.random()*300,.12,"square",.12*e,1500),this.tone(700,.15,"sine",.2*e,400,.05)}hiss(t=0){this.noiseBurst(.5,.12*this.att(t),6e3,"highpass")}pop(t=0){let e=this.att(t);this.noiseBurst(.18,.7*e,1200,"lowpass",200),this.tone(120,.25,"sine",.6*e,40),[784,988,1175,1568].forEach((n,i)=>this.tone(n,.18,"triangle",.12*e,null,.06+i*.05))}thud(t=0){this.noiseBurst(.07,.2*this.att(t),700,"lowpass")}splash(t=0){this.noiseBurst(.35,.3*this.att(t),1500,"bandpass",400)}hurt(){this.tone(500,.25,"square",.12,250),this.noiseBurst(.3,.15,5e3,"highpass")}enemyShoot(t){this.tone(260,.14,"triangle",.18*this.att(t),120)}pickup(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.15,"triangle",.2,null,e*.06))}win(){[523,659,784,1047,784,1047,1319].forEach((t,e)=>this.tone(t,.25,"triangle",.25,null,e*.12))}lose(){this.noiseBurst(1.2,.3,4e3,"bandpass",300),this.tone(400,1.2,"sawtooth",.08,80)}click(){this.tone(660,.05,"square",.08)}burner(){this.noiseBurst(.4,.25,500,"lowpass",900)}stretch(t){if(this.ctx){if(t<=0){this.stretchOsc&&(this.stretchG.gain.setTargetAtTime(0,this.t,.02),this.stretchOsc.stop(this.t+.1),this.stretchOsc=null);return}if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchOsc.type="sawtooth",this.stretchG=this.ctx.createGain(),this.stretchG.gain.value=0;let e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.stretchOsc.connect(e),e.connect(this.stretchG),this.stretchG.connect(this.sfx),this.stretchOsc.start()}this.stretchOsc.frequency.setTargetAtTime(70+t*160,this.t,.03),this.stretchG.gain.setTargetAtTime(.03+t*.04,this.t,.03)}}blowerSound(t,e=1){if(this.ctx){if(!this.blower){let n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.6;let r=this.ctx.createGain();r.gain.value=0,n.connect(i),i.connect(r),r.connect(this.sfx),n.start(),this.blower={src:n,f:i,g:r}}this.blower.g.gain.setTargetAtTime(t?.12*e:0,this.t,.1),this.blower.f.frequency.setTargetAtTime(600+e*900,this.t,.1)}}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.t,.2)}startMusic(){if(!this.ctx)return;let e=60/128/2,n=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],i=[72,74,76,79,76,74,72,-1,71,72,74,79,74,71,67,-1,69,71,72,76,72,71,69,-1,65,67,69,72,74,72,69,67,76,76,79,76,74,72,74,-1,74,74,79,74,71,67,71,-1,72,72,76,72,69,72,76,81,77,76,74,72,69,67,65,-1],r=f=>440*Math.pow(2,(f-69)/12),o=this.ctx.currentTime+.1,a=0,l=(f,d,h,u,p)=>{let x=this.ctx.createOscillator(),m=this.ctx.createGain();x.type=u,x.frequency.value=f,m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(p,d+.015),m.gain.exponentialRampToValueAtTime(1e-4,d+h),x.connect(m),m.connect(this.musicGain),x.start(d),x.stop(d+h+.05)},c=()=>{for(;o<this.ctx.currentTime+.3;){let f=Math.floor(a/8)%4,d=n[f],h=a%8;(h===0||h===4)&&l(r(d[0]-24),o,e*1.8,"triangle",.5),h%2===1&&d.forEach(x=>l(r(x),o,e*.6,"square",.04));let u=a%64;if(Math.floor(a/64)%3!==2&&i[u]>0&&l(r(i[u]),o,e*.9,"triangle",.22),h%2===0){let x=this.ctx.createBufferSource();x.buffer=this.noise;let m=this.ctx.createBiquadFilter();m.type="highpass",m.frequency.value=7e3;let g=this.ctx.createGain();g.gain.setValueAtTime(.08,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.04),x.connect(m),m.connect(g),g.connect(this.musicGain),x.start(o,Math.random()),x.stop(o+.05)}o+=e,a++}};this.musicTimer=setInterval(c,100)}};var En=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.color=[1,1,1]}setColor(t){if(t instanceof Dt)this.color=[t.r,t.g,t.b];else if(Array.isArray(t))this.color=t;else{let e=new Dt(t);this.color=[e.r,e.g,e.b]}return this}tri(t,e,n,i,r,o,a=!1){a&&([e,n]=[n,e],[r,o]=[o,r]);let l=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],d=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],p=c*u-f*h,x=f*d-l*u,m=l*h-c*d,g=Math.hypot(p,x,m)||1;p/=g,x/=g,m/=g;for(let[y,v]of[[t,i],[e,r],[n,o]])this.p.push(y[0],y[1],y[2]),this.n.push(p,x,m),this.uv.push(v[0],v[1]),this.c.push(this.color[0],this.color[1],this.color[2])}quad(t,e,n,i,r=[0,0],o=[1,0],a=[1,1],l=[0,1],c=!1){this.tri(t,e,n,r,o,a,c),this.tri(t,n,i,r,a,l,c)}box(t,e,n,i,r,o,a={}){let l=a.su||1,c=a.sv||l,f=a.vOff||0,d=a.suz||l,h=a.ux0??0,u=a.uz0??0,p=a.faces||"nsewtb",x=(e-f)/c,m=(r-f)/c,g=(t-h)/l,y=(i-h)/l,v=(n-u)/d,M=(o-u)/d;p.includes("s")&&this.quad([t,e,o],[i,e,o],[i,r,o],[t,r,o],[g,x],[y,x],[y,m],[g,m]),p.includes("n")&&this.quad([i,e,n],[t,e,n],[t,r,n],[i,r,n],[-y,x],[-g,x],[-g,m],[-y,m]),p.includes("e")&&this.quad([i,e,o],[i,e,n],[i,r,n],[i,r,o],[-M,x],[-v,x],[-v,m],[-M,m]),p.includes("w")&&this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[v,x],[M,x],[M,m],[v,m]),p.includes("t")&&this.quad([t,r,o],[i,r,o],[i,r,n],[t,r,n],[g,-M],[y,-M],[y,-v],[g,-v]),p.includes("b")&&this.quad([t,e,n],[i,e,n],[i,e,o],[t,e,o],[g,v],[y,v],[y,M],[g,M])}gableRoof(t,e,n,i,r,o,a="z",l=.6,c=2){if(a==="z"){let g=(e+i)/2,y=(i-e)/2,v=r+y*o,M=r-l*o,E=Math.hypot(y+l,v-M)/c,b=t-l,_=n+l;return this.quad([b,M,i+l],[_,M,i+l],[_,v,g],[b,v,g],[b/c,0],[_/c,0],[_/c,E],[b/c,E]),this.quad([_,M,e-l],[b,M,e-l],[b,v,g],[_,v,g],[-_/c,0],[-b/c,0],[-b/c,E],[-_/c,E]),this.quad([b,M,i+l],[b,r,i],[_,r,i],[_,M,i+l],[0,0],[0,.2],[1,.2],[1,0]),this.quad([_,M,e-l],[_,r,e],[b,r,e],[b,M,e-l],[0,0],[0,.2],[1,.2],[1,0]),v}let f=(t+n)/2,d=(n-t)/2,h=r+d*o,u=r-l*o,p=Math.hypot(d+l,h-u)/c,x=e-l,m=i+l;return this.quad([n+l,u,m],[n+l,u,x],[f,h,x],[f,h,m],[-m/c,0],[-x/c,0],[-x/c,p],[-m/c,p]),this.quad([t-l,u,x],[t-l,u,m],[f,h,m],[f,h,x],[x/c,0],[m/c,0],[m/c,p],[x/c,p]),this.quad([n+l,u,x],[n,r,x],[n,r,m],[n+l,u,m],[0,0],[0,.2],[1,.2],[1,0]),this.quad([t-l,u,m],[t,r,m],[t,r,x],[t-l,u,x],[0,0],[0,.2],[1,.2],[1,0]),h}gableEnds(t,e,n,i,r,o,a="z",l=3.4,c=3.1,f=0){if(a==="z"){let d=(e+i)/2,h=r+(i-e)/2*o,u=p=>(p-f)/c;this.tri([n,r,i],[n,r,e],[n,h,d],[-i/l,u(r)],[-e/l,u(r)],[-d/l,u(h)]),this.tri([t,r,e],[t,r,i],[t,h,d],[e/l,u(r)],[i/l,u(r)],[d/l,u(h)])}else{let d=(t+n)/2,h=r+(n-t)/2*o,u=p=>(p-f)/c;this.tri([t,r,i],[n,r,i],[d,h,i],[t/l,u(r)],[n/l,u(r)],[d/l,u(h)]),this.tri([n,r,e],[t,r,e],[d,h,e],[-n/l,u(r)],[-t/l,u(r)],[-d/l,u(h)])}}archFill(t,e,n,i,r,o,a,l,c="x",f=10){let d=[];for(let p=0;p<=f;p++){let x=p/f;d.push([t+(e-t)*x,i+o*Math.sin(Math.PI*x)])}let h=(p,x,m)=>c==="x"?[p,x,n+m]:[n+m,x,p],u=c==="z";for(let p=0;p<f;p++){let[x,m]=d[p],[g,y]=d[p+1];this.quad(h(x,m,0),h(g,y,0),h(g,r,0),h(x,r,0),[0,0],[1,0],[1,1],[0,1],l>0?!u:u),this.quad(h(x,m,l*a),h(g,y,l*a),h(g,r,l*a),h(x,r,l*a),[0,0],[1,0],[1,1],[0,1],l>0?u:!u),this.quad(h(x,m,0),h(x,m,l*a),h(g,y,l*a),h(g,y,0),[0,0],[0,1],[1,1],[1,0],l>0?u:!u)}}build(){let t=new _e;return t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("uv",new Qt(this.uv,2)),t.setAttribute("color",new Qt(this.c,3)),t.computeBoundingSphere(),t}};var xe=class{constructor(t,e,n,i,r,o,a={}){this.minX=t,this.minY=e,this.minZ=n,this.maxX=i,this.maxY=r,this.maxZ=o,this.roof=a.roof||null,this.tag=a.tag||null,this.data=a.data||null}topAt(t,e){if(!this.roof)return this.maxY;let n=this.roof,i=n.axis==="z"?Math.abs(e-n.center):Math.abs(t-n.center);return Math.min(this.maxY,n.eave+Math.max(0,n.half-i)*n.slope)}containsXZ(t,e,n=0){return t>=this.minX-n&&t<=this.maxX+n&&e>=this.minZ-n&&e<=this.maxZ+n}},Kn=class extends xe{constructor(t,e,n,i={}){let r=1/0,o=1/0,a=-1/0,l=-1/0;for(let c=0;c<t.length;c+=2)r=Math.min(r,t[c]),a=Math.max(a,t[c]),o=Math.min(o,t[c+1]),l=Math.max(l,t[c+1]);super(r,e,o,a,n,l,i),this.poly=t}containsXZ(t,e,n=0){if(t<this.minX-n||t>this.maxX+n||e<this.minZ-n||e>this.maxZ+n)return!1;let i=this.poly,r=i.length,o=!1;for(let a=0,l=r-2;a<r;l=a,a+=2){let c=i[a],f=i[a+1],d=i[l],h=i[l+1];f>e!=h>e&&t<(d-c)*(e-f)/(h-f)+c&&(o=!o)}return o}closest(t,e){let n=this.poly,i=n.length,r=n[0],o=n[1],a=1/0;for(let l=0,c=i-2;l<i;c=l,l+=2){let f=n[c],d=n[c+1],h=n[l],u=n[l+1],p=h-f,x=u-d,m=p*p+x*x||1e-9,g=Math.max(0,Math.min(1,((t-f)*p+(e-d)*x)/m)),y=f+p*g,v=d+x*g,M=(t-y)*(t-y)+(e-v)*(e-v);M<a&&(a=M,r=y,o=v)}return[r,o]}},El=class{constructor(t){this.terrain=t,this.colliders=[],this.grid=new Map,this._stamp=0}add(t){this.colliders.push(t),t._stamp=0;let e=Math.floor(t.minX/16),n=Math.floor(t.maxX/16),i=Math.floor(t.minZ/16),r=Math.floor(t.maxZ/16);for(let o=e;o<=n;o++)for(let a=i;a<=r;a++){let l=o*100003+a,c=this.grid.get(l);c||(c=[],this.grid.set(l,c)),c.push(t)}return t}remove(t){let e=this.colliders.indexOf(t);e>=0&&this.colliders.splice(e,1);for(let n of this.grid.values()){let i=n.indexOf(t);i>=0&&n.splice(i,1)}}query(t,e,n,i=[]){i.length=0;let r=++this._stamp,o=Math.floor((t-n)/16),a=Math.floor((t+n)/16),l=Math.floor((e-n)/16),c=Math.floor((e+n)/16);for(let f=o;f<=a;f++)for(let d=l;d<=c;d++){let h=this.grid.get(f*100003+d);if(h)for(let u of h)u._stamp!==r&&(u._stamp=r,i.push(u))}return i}groundAt(t,e,n,i=.5){let r=this.terrain(t,e),o=null,a=this.query(t,e,0,this._q1||(this._q1=[]));for(let l of a){if(!l.containsXZ(t,e))continue;let c=l.topAt(t,e);c<=n+i&&c>r&&(r=c,o=l)}return{h:r,collider:o}}resolveCylinder(t,e,n,i,r=.5){let o=!1,a=this.query(t.x,t.z,e+1,this._q2||(this._q2=[]));for(let l=0;l<2;l++)for(let c of a){if(c.tag==="nocollide")continue;if(c.poly){this.resolvePoly(c,t,e,n,i,r)&&(o=!0);continue}let f=Math.max(c.minX,Math.min(t.x,c.maxX)),d=Math.max(c.minZ,Math.min(t.z,c.maxZ)),h=t.x-f,u=t.z-d,p=h*h+u*u;if(p>=e*e)continue;let x=p<1e-9,m=c.topAt(x?t.x:f,x?t.z:d),g=t.y,y=t.y+n;if(!(g>=m-r)&&!(y<=c.minY)){if(i&&i.y>0&&c.minY>g+.2&&y-c.minY<.6&&x){t.y=c.minY-n,i.y=0,o=!0;continue}if(x){let v=t.x-c.minX+e,M=c.maxX-t.x+e,E=t.z-c.minZ+e,b=c.maxZ-t.z+e,_=Math.min(v,M,E,b);_===v?t.x-=v:_===M?t.x+=M:_===E?t.z-=E:t.z+=b}else{let v=Math.sqrt(p),M=e-v;if(h/=v,u/=v,t.x+=h*M,t.z+=u*M,i){let E=i.x*h+i.z*u;E<0&&(i.x-=E*h,i.z-=E*u)}}}}return o}resolvePoly(t,e,n,i,r,o){if(e.x<t.minX-n||e.x>t.maxX+n||e.z<t.minZ-n||e.z>t.maxZ+n)return!1;let a=e.y,l=e.y+i;if(a>=t.maxY-o||l<=t.minY)return!1;let c=t.containsXZ(e.x,e.z),[f,d]=t.closest(e.x,e.z),h=e.x-f,u=e.z-d,p=Math.hypot(h,u);if(!c&&p>=n)return!1;if(r&&r.y>0&&c&&t.minY>a+.2&&l-t.minY<.6)return e.y=t.minY-i,r.y=0,!0;if(p<1e-6)return!1;h/=p,u/=p,c&&(h=-h,u=-u);let x=c?p+n:n-p;if(e.x+=h*x,e.z+=u*x,r){let m=r.x*h+r.z*u;m<0&&(r.x-=m*h,r.z-=m*u)}return!1}pointBlocked(t,e,n){if(e<this.terrain(t,n))return"terrain";let i=this.query(t,n,0,this._q3||(this._q3=[]));for(let r of i)if(r.tag!=="nocollide"&&r.containsXZ(t,n)&&e>=r.minY&&e<=r.topAt(t,n))return r;return null}segmentFree(t,e,n,i,r,o,a=16){for(let l=1;l<=a;l++){let c=l/a;if(this.pointBlocked(t+(i-t)*c,e+(r-e)*c,n+(o-n)*c))return(l-1)/a}return 1}};function Sn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function bn(s,t=!0){let e=new qn(s);return t&&(e.wrapS=e.wrapT=oi),e.colorSpace=He,e.anisotropy=8,e}function Gn(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Os(s,t,e,n,i,r,o=2){for(let a=0;a<n;a++)s.fillStyle=i[Math.floor(r()*i.length)],s.fillRect(r()*t,r()*e,1+r()*o,1+r()*o)}function jf(){let[s,t]=Sn(128,128),e=Gn(7);t.fillStyle="#d9d2b6",t.fillRect(0,0,128,128),Os(t,128,128,900,["#cfc7a8","#e2dcc3","#c9c19f","#d4ccae"],e),t.strokeStyle="rgba(120,110,80,0.25)",t.lineWidth=1;for(let i=0;i<128;i+=16)t.beginPath(),t.moveTo(0,i+.5),t.lineTo(128,i+.5),t.stroke();for(let i=0;i<128;i+=16){let r=i/16%2?0:20;for(let o=r;o<128;o+=40)t.beginPath(),t.moveTo(o+.5,i),t.lineTo(o+.5,i+16),t.stroke()}t.fillStyle="#c4b998",t.fillRect(38,22,52,76),t.fillStyle="#4f8a4a",t.fillRect(22,26,15,68),t.fillRect(91,26,15,68),t.fillStyle="rgba(0,0,0,0.18)";for(let i=30;i<92;i+=6)t.fillRect(24,i,11,2),t.fillRect(93,i,11,2);let n=t.createLinearGradient(0,26,0,94);n.addColorStop(0,"#9cc6e0"),n.addColorStop(1,"#4d6f8c"),t.fillStyle=n,t.fillRect(43,27,42,66),t.fillStyle="#f4f1e6",t.fillRect(62,27,4,66),t.fillRect(43,52,42,4),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(46,30,8,18),t.fillStyle="#7a4a2a",t.fillRect(36,96,56,9);for(let i=0;i<26;i++)t.fillStyle=e()<.65?"#e5303a":e()<.5?"#ff6f91":"#3f8f3a",t.beginPath(),t.arc(38+e()*52,92+e()*6,2.5+e()*2.5,0,Math.PI*2),t.fill();return t.fillStyle="#c8bf9f",t.fillRect(0,120,128,8),bn(s)}function Qf(){let[s,t]=Sn(128,128),e=Gn(11);t.fillStyle="#cfc6a6",t.fillRect(0,0,128,128),Os(t,128,128,500,["#c2b997","#d8d0b2"],e),t.fillStyle="#5a3c26",t.fillRect(8,30,70,70),t.fillStyle="#ffe9a8",t.fillRect(12,34,62,60);let n=["#e94f37","#3f88c5","#f6ae2d","#44bba4","#ff6f91","#8e5bd6"];for(let i=0;i<14;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(14+e()*52,60+e()*26,6+e()*6,6+e()*6);return t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(16,38,10,30),t.fillStyle="#6b3f22",t.fillRect(86,26,34,102),t.fillStyle="#8a5530",t.fillRect(90,32,26,40),t.fillRect(90,78,26,44),t.fillStyle="#e8c15a",t.beginPath(),t.arc(112,80,2.5,0,Math.PI*2),t.fill(),t.fillStyle=n[2],t.fillRect(10,8,66,16),t.fillStyle="#5a3c26",t.font="bold 11px sans-serif",t.fillText("LADE",28,20),bn(s)}function td(){let[s,t]=Sn(128,128),e=Gn(3);t.fillStyle="#a8432e",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=12){let i=n/12%2?0:8;for(let r=-8+i;r<128;r+=16){let o=Math.floor(e()*40);t.fillStyle=`rgb(${150+o},${55+o*.6},${38+o*.3})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+15,n),t.lineTo(r+15,n+9),t.quadraticCurveTo(r+8,n+14,r+1,n+9),t.closePath(),t.fill(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(r+1,n+10,14,2)}}return bn(s)}function ed(){let[s,t]=Sn(256,256),e=Gn(5);t.fillStyle="#8d8676",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){let i=n/16%2?0:9;for(let r=-9+i;r<256;r+=18){let o=Math.floor(e()*45);t.fillStyle=`rgb(${150+o},${143+o},${128+o})`,t.beginPath(),t.ellipse(r+9,n+8,7.6+e(),6.6+e(),e()*.4,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.12)",t.beginPath(),t.ellipse(r+7,n+6,3.5,2.5,0,0,Math.PI*2),t.fill()}}return bn(s)}function nd(){let[s,t]=Sn(256,256),e=Gn(9);return t.fillStyle="#ffffff",t.fillRect(0,0,256,256),Os(t,256,256,6e3,["#e8f0e0","#f6fbef","#dfe8d4","#ffffff","#eef4e6"],e,3),bn(s)}function Sl(){let[s,t]=Sn(64,64),e=Gn(13);t.fillStyle="#9a6a3c",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=8)t.fillStyle=`rgba(60,35,15,${.25+e()*.2})`,t.fillRect(0,n,64,1);return Os(t,64,64,200,["#8a5c30","#ad7a48"],e,3),bn(s)}function id(s){let[t,e]=Sn(256,128),n=12;for(let r=0;r<n;r++)e.fillStyle=s[r%s.length],e.fillRect(r*256/n,0,256/n+1,128);e.fillStyle="rgba(255,255,255,0.85)",e.fillRect(0,60,256,8),e.fillStyle="#ffffff";for(let r=0;r<6;r++){let o=20+r*43,a=36;e.beginPath();for(let l=0;l<10;l++){let c=l/10*Math.PI*2-Math.PI/2,f=l%2?4:9;e.lineTo(o+Math.cos(c)*f,a+Math.sin(c)*f)}e.fill()}let i=bn(t);return i.wrapT=Rn,i}function sd(){let[s,t]=Sn(256,128),e=Gn(21);for(let n=0;n<40;n++){let i=40+e()*176,r=50+e()*40,o=18+e()*30,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}return bn(s,!1)}function rd(){let[s,t]=Sn(128,128);t.fillStyle="#1f3c7a",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#f2c94c",t.lineWidth=6,t.beginPath(),t.arc(64,64,56,0,Math.PI*2),t.stroke(),t.fillStyle="#f2c94c";for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.fillRect(64+Math.cos(n)*46-3,64+Math.sin(n)*46-3,6,6)}return t.strokeStyle="#f2c94c",t.lineWidth=5,t.beginPath(),t.moveTo(64,64),t.lineTo(64,26),t.stroke(),t.beginPath(),t.moveTo(64,64),t.lineTo(90,70),t.stroke(),bn(s,!1)}function od(){let[s,t]=Sn(128,128),e=Gn(21);t.fillStyle="#f4efe2",t.fillRect(0,0,128,128),Os(t,128,128,500,["#ece5d4","#f8f4ea","#e6dfcc"],e,3),t.fillStyle="#6b4a33",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.save(),t.translate(8,8),t.rotate(.62),t.fillRect(0,-3,70,6),t.restore(),t.save(),t.translate(120,8),t.rotate(Math.PI-.62),t.fillRect(0,-3,70,6),t.restore(),t.fillStyle="#7a5537",t.fillRect(44,40,40,46);let n=t.createLinearGradient(0,44,0,82);n.addColorStop(0,"#bfe0ee"),n.addColorStop(1,"#5d86a3"),t.fillStyle=n,t.fillRect(48,44,32,38),t.fillStyle="#7a5537",t.fillRect(62,44,4,38),t.fillRect(48,61,32,4),t.fillStyle="#6b4a33",t.fillRect(40,86,48,5);for(let i=0;i<9;i++)t.fillStyle=["#ff7a8a","#ffd166","#ffffff"][i%3],t.beginPath(),t.arc(44+i*5,84,2.6,0,6.3),t.fill();return bn(s)}function ad(){let[s,t]=Sn(128,128),e=Gn(33);t.fillStyle="#9d9a93",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=21){let i=n/21%2?0:18;for(let r=-18+i;r<128;r+=36){let o=Math.floor(e()*40);t.fillStyle=`rgb(${190+o},${188+o},${180+o})`,t.fillRect(r+2,n+2,32,17),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(r+2,n+2,32,3)}}return bn(s)}function ld(){let[s,t]=Sn(128,128),e=Gn(44);t.fillStyle="#b9b9b9",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=10){let i=n/10%2?0:7;for(let r=-7+i;r<128;r+=14){let o=Math.floor(e()*35);t.fillStyle=`rgb(${215+o*.5},${215+o*.5},${215+o*.5})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+13,n),t.lineTo(r+13,n+8),t.quadraticCurveTo(r+7,n+12,r+1,n+8),t.closePath(),t.fill()}}return bn(s)}function cd(){let[s,t]=Sn(128,128),e=Gn(55);return t.fillStyle="#ffffff",t.fillRect(0,0,128,128),Os(t,128,128,1400,["#efe6d6","#e2d6c0","#f7f1e6","#d9cbb2"],e,4),bn(s)}var Se=2,ud=8,bl=class{constructor(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=h=>{for(let u=0;u<h.length;u+=2)e=Math.min(e,h[u]),i=Math.max(i,h[u]),n=Math.min(n,h[u+1]),r=Math.max(r,h[u+1])};for(let h of t.buildings)o(h[3]);for(let h of t.water)o(h);this.x0=Math.floor(e-60),this.z0=Math.floor(n-60),this.nx=Math.ceil((i-e+120)/Se),this.nz=Math.ceil((r-n+120)/Se);let a=this.nx*this.nz;this.water=new Uint8Array(a);for(let h of t.water)this.fill(h,this.water,1);let l=new Float32Array(a).fill(0),c=1e9;for(let h=0;h<a;h++)l[h]=this.water[h]?c:0;let f=this.nx,d=this.nz;for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u;if(!l[p])continue;let x=l[p];u>0&&(x=Math.min(x,l[p-1]+1)),h>0&&(x=Math.min(x,l[p-f]+1)),u>0&&h>0&&(x=Math.min(x,l[p-f-1]+1.414)),u<f-1&&h>0&&(x=Math.min(x,l[p-f+1]+1.414)),l[p]=x}for(let h=d-1;h>=0;h--)for(let u=f-1;u>=0;u--){let p=h*f+u;if(!l[p])continue;let x=l[p];u<f-1&&(x=Math.min(x,l[p+1]+1)),h<d-1&&(x=Math.min(x,l[p+f]+1)),u<f-1&&h<d-1&&(x=Math.min(x,l[p+f+1]+1.414)),u>0&&h<d-1&&(x=Math.min(x,l[p+f-1]+1.414)),l[p]=x}this.h=new Float32Array(a);for(let h=0;h<a;h++){if(!this.water[h])continue;let u=l[h]*Se;this.h[h]=u<ud?-(u/ud)*9:-9}this.green=new Uint8Array(a);for(let h of t.green)this.fill(h,this.green,1);if(this.terrain=t.terrain||null,this.terrain){for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u,x=this.terrain(this.x0+(u+.5)*Se,this.z0+(h+.5)*Se);this.h[p]=this.water[p]?Math.min(x,this.h[p]):x}this.village=new Uint8Array(a);for(let h of t.village||[])this.fill(h,this.village,1)}}fill(t,e,n){let i=this.nx,r=this.nz,o=t.length/2;for(let a=0;a<r;a++){let l=this.z0+(a+.5)*Se,c=[];for(let f=0,d=o-1;f<o;d=f++){let h=t[f*2+1],u=t[d*2+1];if(h>l!=u>l){let p=t[f*2],x=t[d*2];c.push(p+(l-h)/(u-h)*(x-p))}}c.sort((f,d)=>f-d);for(let f=0;f+1<c.length;f+=2){let d=Math.max(0,Math.ceil((c[f]-this.x0)/Se-.5)),h=Math.min(i-1,Math.floor((c[f+1]-this.x0)/Se-.5));for(let u=d;u<=h;u++)e[a*i+u]=n}}}cell(t,e){let n=Math.floor((t-this.x0)/Se),i=Math.floor((e-this.z0)/Se);return n<0||i<0||n>=this.nx||i>=this.nz?-1:i*this.nx+n}height(t,e){let n=(t-this.x0)/Se-.5,i=(e-this.z0)/Se-.5,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.edgeHeight(t,e);let a=n-r,l=i-o,c=o*this.nx+r,f=this.h;return(f[c]*(1-a)+f[c+1]*a)*(1-l)+(f[c+this.nx]*(1-a)+f[c+this.nx+1]*a)*l}edgeHeight(t,e){if(this.terrain)return this.terrain(t,e);let n=Math.max(this.x0-t,t-(this.x0+this.nx*Se),0),i=Math.max(this.z0-e,e-(this.z0+this.nz*Se),0),r=Math.max(n,i);return r*.6+Math.sin(t*.03)*Math.min(r,6)}isWater(t,e){let n=this.cell(t,e);return n>=0&&this.water[n]===1}isVillage(t,e){let n=this.cell(t,e);return!!this.village&&n>=0&&this.village[n]===1}isGreen(t,e){let n=this.cell(t,e);return n>=0&&this.green[n]===1}};function pd(){return[-1.7,-1]}function wl(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var fd=["#f3ead2","#efe0c0","#e9d3b0","#f2e6dc","#e6d8c3","#dfe6d6","#f0dccc","#e8c9a8","#d9c7b0","#f5efe4","#d8b99a","#c9d6dc"],dd=["#b5533c","#a8472f","#c0613f","#9c4a36","#b85c43"],d_=[[/rathaus/i,"#c23b2a"],[/münster|muenster/i,"#b0604f"],[/spalentor|st\. alban-tor|st\.johanns-tor/i,"#c9a27a"]],Qr=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2};function Tl(s,t){let e=0,n=0,i=s.length/2;for(let r=0;r<s.length;r+=2)e+=s[r],n+=s[r+1];if(e/=i,n/=i,t.containsXZ(e,n))return[e,n];for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=(s[r]+s[o])/2,l=(s[r+1]+s[o+1])/2,c=a+(e-a)*.15,f=l+(n-l)*.15;if(t.containsXZ(c,f))return[c,f]}return null}function md(s,t,e){let n=s.scene,i=s.collision,r=s.b,o=wl(4051),a=new Dt;{let _t=e.nx*Se+1200,B=e.nz*Se+1200,lt=e.x0+e.nx*Se/2,pt=e.z0+e.nz*Se/2,yt=Math.round(_t/4),mt=Math.round(B/4),bt=new Ze(_t,B,yt,mt);bt.rotateX(-Math.PI/2),bt.translate(lt,0,pt);let Gt=bt.attributes.position,Ft=bt.attributes.uv,Wt=[],qt=new Dt("#bdb5a3"),ct=new Dt("#7cc456"),wt=new Dt("#b9ab86"),I=new Dt("#6f8463"),V=new Dt("#86b95a");for(let $=0;$<Gt.count;$++){let rt=Gt.getX($),Pt=Gt.getZ($),k=e.height(rt,Pt);Gt.setY($,k),Ft.setXY($,rt/6,Pt/6),e.cell(rt,Pt)<0?a.copy(V):k<-.2?a.copy(wt).lerp(I,Math.min(1,-k/9)):e.isGreen(rt,Pt)?a.copy(ct):a.copy(qt),Wt.push(a.r,a.g,a.b)}bt.setAttribute("color",new Qt(Wt,3)),bt.computeVertexNormals();let W=new O(bt,new de({vertexColors:!0,map:s.tex.cobble}));W.receiveShadow=!0,n.add(W),s.groundSize=[_t,B,lt,pt]}let l=new de({color:"#8d8a86",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new de({map:s.tex.cobble,color:"#e5ddcb",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new de({color:"#55504b",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),d=(_t,B,lt,pt)=>{let yt=[],mt=[],bt=[];for(let Gt=0;Gt+3<_t.length;Gt+=2){let Ft=_t[Gt],Wt=_t[Gt+1],qt=_t[Gt+2],ct=_t[Gt+3],wt=qt-Ft,I=ct-Wt,V=Math.hypot(wt,I)||1,W=-I/V*B/2,$=wt/V*B/2,rt=yt.length/3,Pt=wt/V*B*.3,k=I/V*B*.3;yt.push(Ft-Pt+W,lt,Wt-k+$,Ft-Pt-W,lt,Wt-k-$,qt+Pt-W,lt,ct+k-$,qt+Pt+W,lt,ct+k+$);for(let H=0;H<4;H++)mt.push(yt[(rt+H)*3]/pt,yt[(rt+H)*3+2]/pt);bt.push(rt,rt+2,rt+1,rt,rt+3,rt+2)}return{P:yt,U:mt,I:bt}},h=(_t,B)=>{let lt=[],pt=[],yt=[];for(let Gt of _t){let Ft=lt.length/3;lt.push(...Gt.P),pt.push(...Gt.U);for(let Wt of Gt.I)yt.push(Wt+Ft)}if(!lt.length)return;let mt=new _e;mt.setAttribute("position",new Qt(lt,3)),mt.setAttribute("uv",new Qt(pt,2)),mt.setIndex(yt),mt.computeVertexNormals();let bt=new O(mt,B);bt.receiveShadow=!0,n.add(bt)},u=[],p=[],x=[],m=[];for(let _t of t.roads){let[B,lt,,pt]=_t;if(lt){m.push(_t);continue}B>=7?u.push(d(pt,B,.03,8)):p.push(d(pt,B,.035,6))}for(let _t of t.tram)x.push(d(_t,1.6,.05,4));h(u,l),h(p,c),h(x,f);let g=r.stone;for(let[_t,,,B]of m){let lt=Math.max(_t,6)+1;for(let pt=0;pt+3<B.length;pt+=2){let yt=B[pt],mt=B[pt+1],bt=B[pt+2],Gt=B[pt+3],Ft=bt-yt,Wt=Gt-mt,qt=Math.hypot(Ft,Wt)||1,ct=-Wt/qt*lt/2,wt=Ft/qt*lt/2,I=Ft/qt*1.2,V=Wt/qt*1.2,W=[yt-I+ct,mt-V+wt,yt-I-ct,mt-V-wt,bt+I-ct,Gt+V-wt,bt+I+ct,Gt+V+wt],$=Qr(W)<0?[W[6],W[7],W[4],W[5],W[2],W[3],W[0],W[1]]:W;g.setColor("#b8b0a2");let rt=.06,Pt=-1.1;g.quad([$[0],rt,$[1]],[$[2],rt,$[3]],[$[4],rt,$[5]],[$[6],rt,$[7]]),g.quad([$[0],rt,$[1]],[$[6],rt,$[7]],[$[4],rt,$[5]],[$[2],rt,$[3]]),g.setColor("#9e9486");for(let H=0;H<4;H++){let T=[$[H*2],$[H*2+1]],ft=[$[(H+1)%4*2],$[(H+1)%4*2+1]];g.quad([ft[0],Pt,ft[1]],[T[0],Pt,T[1]],[T[0],rt,T[1]],[ft[0],rt,ft[1]])}i.add(new Kn($,Pt,rt,{tag:"bridge"})),g.setColor("#7d746a");for(let H of[1,-1]){let T=yt+ct*H,ft=mt+wt*H,Z=bt+ct*H,Mt=Gt+wt*H;g.quad([T,rt,ft],[Z,rt,Mt],[Z,1,Mt],[T,1,ft]),g.quad([Z,rt,Mt],[T,rt,ft],[T,1,ft],[Z,1,Mt])}let k=Math.max(1,Math.floor(qt/30));for(let H=1;H<=k;H++){let T=H/(k+1),ft=yt+Ft*T,Z=mt+Wt*T;e.height(ft,Z)>-5||(g.setColor("#a39886"),g.box(ft-2.2,-10,Z-2.2,ft+2.2,Pt,Z+2.2,{faces:"nsew"}))}for(let H=.2;H<1;H+=.35)s.spots.bridge.push(new C(yt+Ft*H,rt,mt+Wt*H))}}let y=r.facade,v=r.roof,M=[];for(let _t of t.buildings){let[B,lt,pt,yt,mt]=_t;if(yt.length<6)continue;let bt=fd[Math.floor(o()*fd.length)];if(mt)for(let[I,V]of d_)I.test(mt)&&(bt=V);pt===1&&!mt&&(bt="#c9b39a");let Gt=B>26;y.setColor(bt);let Ft=0;for(let I=0,V=yt.length-2;I<yt.length;V=I,I+=2){let W=yt[V],$=yt[V+1],rt=yt[I],Pt=yt[I+1],k=Math.hypot(rt-W,Pt-$),H=Ft/3.4,T=(Ft+k)/3.4;y.quad([rt,lt,Pt],[W,lt,$],[W,B,$],[rt,B,Pt],[T,lt/3.1],[H,lt/3.1],[H,B/3.1],[T,B/3.1]),Ft+=k}let Wt=[];for(let I=0;I<yt.length;I+=2)Wt.push(new Ct(yt[I],yt[I+1]));let qt;try{qt=On.triangulateShape(Wt,[])}catch{qt=[]}v.setColor(Gt||pt===2?"#9a9a96":dd[Math.floor(o()*dd.length)]);for(let[I,V,W]of qt){let $=[yt[I*2],B,yt[I*2+1]],rt=[yt[V*2],B,yt[V*2+1]],Pt=[yt[W*2],B,yt[W*2+1]],k=(rt[2]-$[2])*(Pt[0]-$[0])-(rt[0]-$[0])*(Pt[2]-$[2]);v.tri($,rt,Pt,[$[0]/4,$[2]/4],[rt[0]/4,rt[2]/4],[Pt[0]/4,Pt[2]/4],k<0)}let ct=i.add(new Kn(yt,lt,B,{tag:"house"})),wt=Math.abs(Qr(yt));if(wt>40){let I=Tl(yt,ct);if(I){let V=new C(I[0],B,I[1]);B>=32?s.spots.tower.push(V):B>5&&(s.spots.roof.push(V),M.push([V,wt]))}}if(mt&&/münster|muenster/i.test(mt)&&pt===1){let I=0;for(let $=0;$<yt.length;$+=2)yt[$]<yt[I]&&(I=$);let V=yt[I]+7,W=yt[I+1];for(let $ of[-8.5,8.5]){y.setColor("#b0604f"),y.box(V-3.5,0,W+$-3.5,V+3.5,52,W+$+3.5,{su:3.4,sv:3.1,faces:"nsew"}),v.setColor("#8a4a3c");let rt=[V,66,W+$],Pt=[[V-3.5,W+$-3.5],[V+3.5,W+$-3.5],[V+3.5,W+$+3.5],[V-3.5,W+$+3.5]];for(let k=0;k<4;k++){let H=Pt[k],T=Pt[(k+1)%4];v.tri([T[0],52,T[1]],[H[0],52,H[1]],rt,[0,0],[1,0],[.5,1])}i.add(new xe(V-3.5,0,W+$-3.5,V+3.5,52,W+$+3.5,{tag:"house"})),s.spots.tower.push(new C(V,52,W+$))}}}let E=(_t,B)=>{if(e.isWater(_t,B)||e.cell(_t,B)<0)return!1;let lt=i.query(_t,B,1.5,[]);for(let pt of lt)if(pt.tag!=="bridge"&&pt.containsXZ(_t,B,1.2))return!1;return!0};for(let[_t,B,,lt,pt]of t.roads)if(!(B||_t<3))for(let yt=0;yt+3<lt.length;yt+=2){let mt=lt[yt],bt=lt[yt+1],Gt=lt[yt+2],Ft=lt[yt+3],Wt=Math.hypot(Gt-mt,Ft-bt);for(let qt=4;qt<Wt;qt+=11){let ct=mt+(Gt-mt)*qt/Wt,wt=bt+(Ft-bt)*qt/Wt;if(!E(ct,wt))continue;let I=new C(ct,0,wt);_t>=8&&/platz/i.test(pt||"")&&s.spots.square.push(I),s.spots.street.push(I)}}for(let _t of s.spots.street)for(let[B,lt]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(_t.x+B,_t.z+lt)){s.spots.bank.push(_t);break}s.spots.arcade=s.spots.street.filter((_t,B)=>B%3===0);let b=r.stone;for(let[_t,B]of t.fountains)E(_t,B)&&(b.setColor("#9fb3a6"),b.box(_t-1.6,0,B-1.6,_t+1.6,.8,B+1.6,{faces:"nsewt"}),b.setColor("#7c8f84"),b.box(_t-.25,.8,B-.25,_t+.25,2.4,B+.25,{faces:"nsewt"}),i.add(new xe(_t-1.6,0,B-1.6,_t+1.6,.8,B+1.6,{tag:"fountain"})));let _=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],w=new Xt(1.4,1.4,.15,24),D=new Xt(1.5,1.2,.5,24,1,!0),P=new de({color:"#2b2d42",side:we}),U=[],G=s.spots.street;for(let _t=0;_t<G.length&&U.length<160;_t+=7){let B=G[_t];if(U.some(bt=>bt.distanceTo(B)<45)||!M.some(([bt])=>Math.hypot(bt.x-B.x,bt.z-B.z)<22&&bt.y<26))continue;let lt=new se,pt=new O(w,new de({color:_[U.length%_.length]}));pt.position.y=.55;let yt=new O(D,P);yt.position.y=.25,lt.add(pt,yt),lt.position.set(B.x,0,B.z),lt.traverse(bt=>{bt.castShadow=!0,bt.receiveShadow=!0}),n.add(lt);let mt=i.add(new xe(B.x-1.4,0,B.z-1.4,B.x+1.4,.6,B.z+1.4,{tag:"trampoline",data:{mesh:pt}}));s.trampolines.push(mt),U.push(B)}let X=[];for(let _t=0;_t<9e3&&X.length<900;_t++){let B=e.x0+o()*e.nx*Se,lt=e.z0+o()*e.nz*Se;!e.isGreen(B,lt)||!E(B,lt)||X.push([B,lt,.8+o()*.7])}for(let _t of s.spots.bank)o()<.25&&X.length<1200&&X.push([_t.x+(o()-.5)*3,_t.z+(o()-.5)*3,.9+o()*.5]);let L=new Xt(.25,.4,3,6);L.translate(0,1.5,0);let Y=new _n(2.6,1);Y.translate(0,4.6,0);let K=new Je(L,new de({color:"#7a5434"}),X.length),q=new Je(Y,new de({color:"#ffffff",flatShading:!0}),X.length),xt=new le,tt=new Oe,at=new C,dt=new C,Ut=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"];X.forEach(([_t,B,lt],pt)=>{dt.set(_t,-.1,B),at.set(lt,lt,lt),tt.setFromAxisAngle(new C(0,1,0),o()*6.28),xt.compose(dt,tt,at),K.setMatrixAt(pt,xt),q.setMatrixAt(pt,xt),q.setColorAt(pt,a.set(Ut[pt%Ut.length])),i.add(new xe(_t-.4*lt,-1,B-.4*lt,_t+.4*lt,3*lt,B+.4*lt))}),K.castShadow=q.castShadow=!0,n.add(K,q)}var p_=(()=>{let s=new Uint8Array([105,105,105,255,185,185,185,255,255,255,255,255]),t=new ki(s,3,1,vn);return t.minFilter=t.magFilter=Be,t.generateMipmaps=!1,t.needsUpdate=!0,t})();function Ve(s={}){return new Dr({gradientMap:p_,...s})}var gd=new WeakMap;function xd(s){if(!s||s.isMeshToonMaterial||s.userData.noToon||!(s.isMeshLambertMaterial||s.isMeshStandardMaterial||s.isMeshPhongMaterial))return s;let t=gd.get(s);return t||(t=Ve({color:s.color,map:s.map||null,vertexColors:s.vertexColors,side:s.side,transparent:s.transparent,opacity:s.opacity,depthWrite:s.depthWrite,emissive:s.emissive||new Dt(0),emissiveIntensity:s.emissiveIntensity??1,polygonOffset:s.polygonOffset,polygonOffsetFactor:s.polygonOffsetFactor,polygonOffsetUnits:s.polygonOffsetUnits}),t.color=s.color,s.emissive&&(t.emissive=s.emissive),gd.set(s,t),t)}function yd(s){s.traverse(t=>{!t.isMesh||t.userData.outline||(Array.isArray(t.material)?t.material=t.material.map(xd):t.material=xd(t.material))})}var vh=new be({color:"#1d1a2b",side:ze});vh.userData.noToon=!0;vh.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.028;")};function Rl(s){if(s.userData.outlined)return;s.userData.outlined=!0;let t=[];s.traverse(e=>{e.isMesh&&!e.userData.outline&&!e.isInstancedMesh&&e.geometry.attributes.normal&&!(e.material&&e.material.transparent)&&t.push(e)});for(let e of t){let n=new O(e.geometry,vh);n.userData.outline=!0,n.castShadow=!1,n.raycast=()=>{},e.add(n)}}var Al=["#c8553d","#3f72b5","#5d8a3a","#8b5a3c","#b8433a","#d08a2e","#6b4f9e"];function Md(s,t,e){let n=s.scene,i=s.collision,r=wl(t.seed^1540483477),o=(k,H)=>e.height(k,H),a=new Dt,l={timber:od(),stone:ad(),shingle:ld(),dirt:cd(),grass:s.tex.grass,cobble:s.tex.cobble};{let k=e.nx*Se+900,H=e.nz*Se+900,T=e.x0+e.nx*Se/2,ft=e.z0+e.nz*Se/2,Z=new Ze(k,H,Math.round(k/4),Math.round(H/4));Z.rotateX(-Math.PI/2),Z.translate(T,0,ft);let Mt=Z.attributes.position,nt=Z.attributes.uv,Nt=[],Rt=new Dt("#7fc24f"),gt=new Dt("#a9d45a"),A=new Dt("#4f9a3e"),S=new Dt("#c9b98c"),F=new Dt("#a49c8c"),ht=new Dt("#e0d19a"),it=new Dt("#6d8f86"),St=new Dt("#c6d66a");for(let st=0;st<Mt.count;st++){let Q=Mt.getX(st),Et=Mt.getZ(st),N=o(Q,Et);Mt.setY(st,N),nt.setXY(st,Q/7,Et/7);let ut=Math.hypot(o(Q+2,Et)-o(Q-2,Et),o(Q,Et+2)-o(Q,Et-2))/4,j=.5+.5*Math.sin(Q*.045+Math.sin(Et*.03)*2)*Math.cos(Et*.05);N<-.4?a.copy(ht).lerp(it,Math.min(1,-N/7)):e.isVillage(Q,Et)?a.copy(S).lerp(Rt,.25):e.isGreen(Q,Et)?a.copy(A):a.copy(Rt).lerp(gt,j*.7),N>14&&a.lerp(St,Math.min(1,(N-14)/20)*.5),ut>.55&&a.lerp(F,Math.min(1,(ut-.55)*2.5)),Nt.push(a.r,a.g,a.b)}Z.setAttribute("color",new Qt(Nt,3)),Z.computeVertexNormals();let vt=new O(Z,Ve({vertexColors:!0,map:l.grass}));vt.receiveShadow=!0,n.add(vt),s.groundSize=[k,H,T,ft]}let c=(k,H,T,ft,Z)=>{for(let Mt=0;Mt+3<k.length;Mt+=2){let nt=k[Mt],Nt=k[Mt+1],Rt=k[Mt+2],gt=k[Mt+3],A=Rt-nt,S=gt-Nt,F=Math.hypot(A,S)||1,ht=-S/F*H/2,it=A/F*H/2,St=A/F*H*.25,vt=S/F*H*.25,st=Math.max(1,Math.ceil(F/3));for(let Q=0;Q<st;Q++){let Et=Q/st,N=(Q+1)/st,ut=nt+A*Et-(Q===0?St:0),j=Nt+S*Et-(Q===0?vt:0),At=nt+A*N+(Q===st-1?St:0),Tt=Nt+S*N+(Q===st-1?vt:0),Lt=[[ut+ht,j+it],[ut-ht,j-it],[At-ht,Tt-it],[At+ht,Tt+it]],Vt=Z.P.length/3;for(let[ie,It]of Lt)Z.P.push(ie,o(ie,It)+T,It),Z.U.push(ie/ft,It/ft);Z.I.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2)}}},f=(k,H)=>{if(!k.P.length)return;let T=new _e;T.setAttribute("position",new Qt(k.P,3)),T.setAttribute("uv",new Qt(k.U,2)),T.setIndex(k.I),T.computeVertexNormals();let ft=new O(T,H);ft.receiveShadow=!0,n.add(ft)},d={P:[],U:[],I:[]},h={P:[],U:[],I:[]},u=[];for(let k of t.roads){let[H,T,,ft,Z]=k;if(T){u.push(k);continue}/platz|hof/i.test(Z||"")?c(ft,H,.08,5,h):c(ft,H,.07,6,d)}let p={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};f(d,Ve({map:l.dirt,color:"#c9a46e",...p})),f(h,Ve({map:l.cobble,color:"#e4dccb",...p}));let x={timber:new En,stone:new En,roof:new En,wood:new En},m={timber:Ve({map:l.timber,vertexColors:!0}),stone:Ve({map:l.stone,vertexColors:!0}),roof:Ve({map:l.shingle,vertexColors:!0,side:we}),wood:Ve({map:s.tex.wood,vertexColors:!0})},g=(k,H,T,ft,Z,Mt)=>{let nt=0;for(let Nt=0,Rt=H.length-2;Nt<H.length;Rt=Nt,Nt+=2){let gt=H[Rt],A=H[Rt+1],S=H[Nt],F=H[Nt+1],ht=Math.hypot(S-gt,F-A);k.quad([S,T,F],[gt,T,A],[gt,ft,A],[S,ft,F],[(nt+ht)/Z,T/Mt],[nt/Z,T/Mt],[nt/Z,ft/Mt],[(nt+ht)/Z,ft/Mt]),nt+=ht}},y=(k,H,T,ft=4)=>{let Z=[];for(let nt=0;nt<H.length;nt+=2)Z.push(new Ct(H[nt],H[nt+1]));let Mt;try{Mt=On.triangulateShape(Z,[])}catch{Mt=[]}for(let[nt,Nt,Rt]of Mt){let gt=[H[nt*2],T,H[nt*2+1]],A=[H[Nt*2],T,H[Nt*2+1]],S=[H[Rt*2],T,H[Rt*2+1]],F=(A[2]-gt[2])*(S[0]-gt[0])-(A[0]-gt[0])*(S[2]-gt[2]);k.tri(gt,A,S,[gt[0]/ft,gt[2]/ft],[A[0]/ft,A[2]/ft],[S[0]/ft,S[2]/ft],F<0)}},v=(k,H)=>{for(let T=0,ft=k.length-2;T<k.length;ft=T,T+=2){let Z=k[ft],Mt=k[ft+1],nt=k[T],Nt=k[T+1],Rt=Math.hypot(nt-Z,Nt-Mt),gt=Math.max(1,Math.floor(Rt/2.2));for(let A=0;A<gt;A+=2){let S=A/gt,F=Math.min(1,(A+1)/gt),ht=Z+(nt-Z)*S,it=Mt+(Nt-Mt)*S,St=Z+(nt-Z)*F,vt=Mt+(Nt-Mt)*F;x.stone.box(Math.min(ht,St)-.35,H,Math.min(it,vt)-.35,Math.max(ht,St)+.35,H+1.1,Math.max(it,vt)+.35,{su:3,faces:"nsewt"})}}},M=k=>{let H=1/0,T=-1/0;for(let ft=0;ft<k.length;ft+=2){let Z=o(k[ft],k[ft+1]);H=Math.min(H,Z),T=Math.max(T,Z)}return[H,T]},E=[];for(let k of t.buildings){let[H,T,ft,Z]=k;if(ft===5){let[Mt,nt]=M(Z),Nt=Mt-.6,Rt=nt+H;x.timber.setColor(["#ffffff","#fff6e8","#f3f7ff","#fff0f0"][Math.floor(r()*4)]),g(x.timber,Z,Nt,Rt,3,3),x.stone.setColor("#cfc8b8"),g(x.stone,Z,Nt,nt+.7,3,3);let gt=[[Z[0],Z[1]],[Z[2],Z[3]],[Z[4],Z[5]],[Z[6],Z[7]]],A=Math.hypot(gt[1][0]-gt[0][0],gt[1][1]-gt[0][1]),S=Math.hypot(gt[2][0]-gt[1][0],gt[2][1]-gt[1][1]),[F,ht,it,St]=A>=S?[0,1,2,3]:[1,2,3,0],vt=Math.min(A,S),st=vt*.6,Q=.6,Et=(ce,Pe,fn)=>{let Vs=ce[0]-Pe,ts=ce[1]-fn,oo=Math.hypot(Vs,ts)||1;return[ce[0]+Vs/oo*Q,ce[1]+ts/oo*Q]},N=(gt[0][0]+gt[2][0])/2,ut=(gt[0][1]+gt[2][1])/2,j=gt.map(ce=>Et(ce,N,ut)),At=[(j[F][0]+j[St][0])/2,(j[F][1]+j[St][1])/2],Tt=[(j[ht][0]+j[it][0])/2,(j[ht][1]+j[it][1])/2],Lt=Rt+st;x.roof.setColor(Al[Math.floor(r()*Al.length)]);let Vt=Math.max(A,S);x.roof.quad([j[F][0],Rt,j[F][1]],[j[ht][0],Rt,j[ht][1]],[Tt[0],Lt,Tt[1]],[At[0],Lt,At[1]],[0,0],[Vt/3,0],[Vt/3,vt/3],[0,vt/3]),x.roof.quad([j[it][0],Rt,j[it][1]],[j[St][0],Rt,j[St][1]],[At[0],Lt,At[1]],[Tt[0],Lt,Tt[1]],[0,0],[Vt/3,0],[Vt/3,vt/3],[0,vt/3]),x.timber.setColor("#fff6e8");let ie=[(gt[F][0]+gt[St][0])/2,(gt[F][1]+gt[St][1])/2],It=[(gt[ht][0]+gt[it][0])/2,(gt[ht][1]+gt[it][1])/2];if(x.timber.tri([gt[St][0],Rt,gt[St][1]],[gt[F][0],Rt,gt[F][1]],[ie[0],Lt-.3,ie[1]],[0,0],[vt/3,0],[vt/6,st/3]),x.timber.tri([gt[ht][0],Rt,gt[ht][1]],[gt[it][0],Rt,gt[it][1]],[It[0],Lt-.3,It[1]],[0,0],[vt/3,0],[vt/6,st/3]),r()<.5){let ce=.3+r()*.4,Pe=At[0]+(Tt[0]-At[0])*ce,fn=At[1]+(Tt[1]-At[1])*ce;x.stone.setColor("#b9b1a2"),x.stone.box(Pe-.45,Rt+st*.4,fn-.45,Pe+.45,Lt+1.2,fn+.45,{su:3,faces:"nsewt"})}let jt=Rt+st*.5,ae=i.add(new Kn(Z,Nt,jt,{tag:"house"})),Ot=Tl(Z,ae);if(Ot){let ce=new C(Ot[0],jt,Ot[1]);s.spots.roof.push(ce),E.push(ce)}}else{let Mt=T,nt=H;if(ft===1){let[S,F]=M(Z);Mt=S-.6,nt=F+H}let Nt=ft===1||ft===7;x.stone.setColor(Nt?"#e8e2d4":["#d9d3c4","#cfd6c0","#e0d8c8"][Math.floor(r()*3)]),g(x.stone,Z,Mt,nt,3,3),x.stone.setColor("#c9c2b2"),y(x.stone,Z,nt,3);let Rt=Math.max(Math.hypot(Z[2]-Z[0],Z[3]-Z[1]),Math.hypot(Z[4]-Z[2],Z[5]-Z[3])),gt=ft===6&&nt-Mt>9;(Nt||gt)&&(x.stone.setColor("#ddd6c6"),v(Z,nt));let A=i.add(new Kn(Z,Mt,nt,{tag:"house"}));if(Nt){s.spots.tower.push(new C((Z[0]+Z[4])/2,nt,(Z[1]+Z[5])/2));let S=(Z[0]+Z[4])/2,F=(Z[1]+Z[5])/2;x.wood.setColor("#5a4030"),x.wood.box(S-.08,nt,F-.08,S+.08,nt+5,F+.08,{faces:"nsew"}),x.roof.setColor(Al[Math.floor(r()*Al.length)]),x.roof.tri([S,nt+5,F],[S,nt+3.8,F],[S+2.4,nt+4.4,F],[0,0],[0,1],[1,.5])}else if(gt&&Rt>8){let S=Tl(Z,A);S&&s.spots.roof.push(new C(S[0],nt,S[1]))}}}for(let[k,,,H]of u){let T=Math.max(k,6),ft=H[0],Z=H[1],Mt=H[2],nt=H[3],Nt=Mt-ft,Rt=nt-Z,gt=Math.hypot(Nt,Rt)||1,A=-Rt/gt*T/2,S=Nt/gt*T/2,F=Nt/gt*3,ht=Rt/gt*3,it=Math.max(o(ft,Z),o(Mt,nt),0)+.15,St=it-1.4,vt=[ft-F+A,Z-ht+S,ft-F-A,Z-ht-S,Mt+F-A,nt+ht-S,Mt+F+A,nt+ht+S],st=Qr(vt)<0?[vt[6],vt[7],vt[4],vt[5],vt[2],vt[3],vt[0],vt[1]]:vt;x.stone.setColor("#d8d0bf"),y(x.stone,st,it,3),g(x.stone,st,St,it,3,3),i.add(new Kn(st,St,it,{tag:"bridge"}));for(let Q of[1,-1]){let Et=ft-F+A*Q,N=Z-ht+S*Q,ut=Mt+F+A*Q,j=nt+ht+S*Q,At=-A*Q/(T/2)*.5,Tt=-S*Q/(T/2)*.5,Lt=Qr([Et,N,ut,j,ut+At,j+Tt,Et+At,N+Tt])<0?[Et+At,N+Tt,ut+At,j+Tt,ut,j,Et,N]:[Et,N,ut,j,ut+At,j+Tt,Et+At,N+Tt];x.stone.setColor("#cbc3b2"),g(x.stone,Lt,it,it+1.1,3,3),y(x.stone,Lt,it+1.1,3),i.add(new Kn(Lt,it,it+1.1,{tag:"house"}))}for(let Q of[.33,.66]){let Et=ft+Nt*Q,N=Z+Rt*Q;x.stone.setColor("#bdb5a4"),x.stone.box(Et-2,-10,N-2,Et+2,St,N+2,{su:3,faces:"nsew"})}for(let Q=.2;Q<1;Q+=.3)s.spots.bridge.push(new C(ft+Nt*Q,it,Z+Rt*Q))}let b=(k,H)=>{if(e.isWater(k,H))return!1;let T=i.query(k,H,1.5,[]);for(let ft of T)if(ft.tag!=="bridge"&&ft.containsXZ(k,H,1.2))return!1;return!0};for(let[k,H,,T,ft]of t.roads)if(!(H||k<3))for(let Z=0;Z+3<T.length;Z+=2){let Mt=T[Z],nt=T[Z+1],Nt=T[Z+2],Rt=T[Z+3],gt=Math.hypot(Nt-Mt,Rt-nt);for(let A=2;A<gt;A+=11){let S=Mt+(Nt-Mt)*A/gt,F=nt+(Rt-nt)*A/gt;if(!b(S,F))continue;let ht=new C(S,o(S,F),F);/platz|hof/i.test(ft||"")&&s.spots.square.push(ht),s.spots.street.push(ht)}}for(let k of s.spots.street)for(let[H,T]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(k.x+H,k.z+T)){s.spots.bank.push(k);break}s.spots.arcade=s.spots.street.filter((k,H)=>H%3===0);for(let[k,H]of t.fountains){let T=o(k,H);x.stone.setColor("#d6cfbf"),x.stone.box(k-1.8,T-.3,H-1.8,k+1.8,T+.8,H+1.8,{su:3,faces:"nsewt"}),x.stone.box(k-.3,T+.8,H-.3,k+.3,T+2.6,H+.3,{su:3,faces:"nsewt"}),i.add(new xe(k-1.8,T-.3,H-1.8,k+1.8,T+.8,H+1.8,{tag:"fountain"}));let ft=new O(new Pn(1.5,20),Ve({color:"#6fd3ea"}));ft.rotation.x=-Math.PI/2,ft.position.set(k,T+.82,H),n.add(ft)}for(let k of Object.keys(x)){let H=new O(x[k].build(),m[k]);H.castShadow=H.receiveShadow=!0,n.add(H)}let _=new fe(1.7,20,10,0,Math.PI*2,0,Math.PI/2);_.scale(1,.55,1);let w=new Xt(.55,.75,.9,12);w.translate(0,-.1,0);let D=new fe(.22,8,6),P=Ve({color:"#f4ecd8"}),U=Ve({color:"#ffffff"}),G=["#e8443a","#ff8a3d","#c04cd8","#3f8fe8","#ffcf3a"],X=(k,H)=>{let T=o(k,H),ft=new se,Z=new O(_,Ve({color:G[s.trampolines.length%G.length]}));Z.position.y=.55;for(let Nt=0;Nt<6;Nt++){let Rt=Nt*1.05+r(),gt=.6+r()*.7,A=new O(D,U);A.position.set(Math.cos(Rt)*gt,.9*Math.sqrt(Math.max(0,1-(gt/1.7)**2))-.1,Math.sin(Rt)*gt),A.scale.y=.4,Z.add(A)}let Mt=new O(w,P);ft.add(Mt,Z),ft.position.set(k,T,H),ft.traverse(Nt=>{Nt.castShadow=!0}),n.add(ft);let nt=i.add(new xe(k-1.5,T,H-1.5,k+1.5,T+.6,H+1.5,{tag:"trampoline",data:{mesh:Z}}));s.trampolines.push(nt)},L=[],Y=k=>L.every(H=>H.distanceTo(k)>35);for(let k of s.spots.street){if(s.trampolines.length>=70)break;if(!Y(k)||!(E.some(Mt=>Math.hypot(Mt.x-k.x,Mt.z-k.z)<18)||s.spots.tower.some(Mt=>Math.hypot(Mt.x-k.x,Mt.z-k.z)<16)))continue;let T=r()*6.28,ft=k.x+Math.cos(T)*3.5,Z=k.z+Math.sin(T)*3.5;b(ft,Z)&&(X(ft,Z),L.push(k))}for(let k=0;k<400&&s.trampolines.length<110;k++){let H=(r()-.5)*760,T=(r()-.5)*520,ft=new C(H,o(H,T),T);!Y(ft)||!b(H,T)||e.isVillage(H,T)||(X(H,T),L.push(ft))}let K=[],q=[],xt=[],tt=new Uint8Array(e.nx*e.nz);for(let[k,,,H]of t.roads){let T=k/2+1.5;for(let ft=0;ft+3<H.length;ft+=2){let Z=H[ft],Mt=H[ft+1],nt=H[ft+2],Nt=H[ft+3],Rt=Math.hypot(nt-Z,Nt-Mt),gt=Math.ceil(Rt/1.5);for(let A=0;A<=gt;A++){let S=Z+(nt-Z)*A/gt,F=Mt+(Nt-Mt)*A/gt;for(let ht=-T;ht<=T;ht+=Se)for(let it=-T;it<=T;it+=Se){let St=e.cell(S+it,F+ht);St>=0&&(tt[St]=1)}}}}let at=(k,H)=>{let T=e.cell(k,H);return T>=0&&tt[T]===1};for(let k=0;k<3e4&&K.length+q.length<2600;k++){let H=e.x0+r()*e.nx*Se,T=e.z0+r()*e.nz*Se;if(!e.isGreen(H,T)&&r()>.05||e.isVillage(H,T)||o(H,T)<-.3||!b(H,T)||at(H,T))continue;let Z=.8+r()*.8;(o(H,T)>10||r()<.35?q:K).push([H,T,Z])}for(let k=0;k<4e3&&xt.length<260;k++){let H=(r()-.5)*800,T=(r()-.5)*560;e.isVillage(H,T)||o(H,T)<-.3||!b(H,T)||at(H,T)||xt.push([H,T,.6+r()*2.2])}let dt=new le,Ut=new Oe,_t=new C,B=new C,lt=new C(0,1,0),pt=(k,H,T,ft,Z)=>{let Mt=new Je(k,H,T.length);T.forEach((nt,Nt)=>{ft(nt),dt.compose(B,Ut,_t),Mt.setMatrixAt(Nt,dt),Z&&Mt.setColorAt(Nt,a.set(Z(Nt)))}),Mt.castShadow=!0,Mt.receiveShadow=!0,n.add(Mt)},yt=new Xt(.28,.45,3.4,7);yt.translate(0,1.7,0);let mt=new _n(2.4,1),bt=mt.clone();bt.translate(0,4.6,0);let Gt=mt.clone();Gt.scale(.75,.75,.75),Gt.translate(1.5,3.9,.6);let Ft=mt.clone();Ft.scale(.7,.7,.7),Ft.translate(-1.3,4.1,-.8);let Wt=_d([bt,Gt,Ft]),qt=["#5fb444","#73c74b","#4ea83c","#8ccf4f","#69b84a"],ct=([k,H,T])=>{B.set(k,o(k,H)-.2,H),_t.set(T,T,T),Ut.setFromAxisAngle(lt,r()*6.28)};pt(yt,Ve({color:"#7a5434"}),K,ct),pt(Wt,Ve({color:"#ffffff"}),K,ct,k=>qt[k%qt.length]);let wt=new Xt(.22,.35,2,6);wt.translate(0,1,0);let I=new $e(2.4,3.6,8);I.translate(0,3.2,0);let V=new $e(1.9,3,8);V.translate(0,5,0);let W=new $e(1.3,2.6,8);W.translate(0,6.6,0);let $=_d([I,V,W]),rt=([k,H,T])=>{B.set(k,o(k,H)-.2,H),_t.set(T,T*(1+r()*.3),T),Ut.setFromAxisAngle(lt,r()*6.28)};pt(wt,Ve({color:"#6a4a30"}),q,rt),pt($,Ve({color:"#ffffff"}),q,rt,k=>["#2f7d4a","#3a8a50","#2a6f45"][k%3]);for(let[k,H,T]of[...K,...q])i.add(new xe(k-.4*T,o(k,H)-1,H-.4*T,k+.4*T,o(k,H)+3*T,H+.4*T));let Pt=new vr(1,0);pt(Pt,Ve({color:"#ffffff"}),xt,([k,H,T])=>{B.set(k,o(k,H)-T*.25,H),_t.set(T*(1+r()*.5),T*(.6+r()*.4),T),Ut.setFromEuler(new nn(r(),r()*6,r()))},k=>["#b9b4a8","#a8a397","#c4c0b4"][k%3]);for(let[k,H,T]of xt)T>1.2&&i.add(new xe(k-T*.8,o(k,H)-1,H-T*.8,k+T*.8,o(k,H)+T*.55,H+T*.8,{tag:"rock"}));s.grassField=m_(n,e,(k,H)=>!at(k,H))}function _d(s){let t=[],e=[],n=[];for(let r of s){let o=r.index?r.toNonIndexed():r,a=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let l=0;l<o.attributes.position.count;l++)n.push(a+l)}let i=new _e;return i.setAttribute("position",new Qt(t,3)),i.setAttribute("normal",new Qt(e,3)),i.setIndex(n),i}function m_(s,t,e){let o=new $e(.09,.75,3);o.translate(0,.37,0);let a=Ve({color:"#ffffff"}),l=new Je(o,a,7e3);l.frustumCulled=!1;let c=wl(99),f=[],d=new Dt;for(let v=0;v<7e3;v++)f.push([c()*68,c()*68,.35+c()*.5,c()*6.28,(c()-.5)*.5]),l.setColorAt(v,d.set(["#8fd45a","#a6dc62","#76c24c","#b9e070"][v%4]));s.add(l);let h=new le,u=new Oe,p=new C,x=new C,m=new nn,g=1/0,y=1/0;return{update(v,M){if(!(Math.hypot(v.x-g,v.z-y)<1.5&&Math.floor(M*4)===this._t)){this._t=Math.floor(M*4),g=v.x,y=v.z;for(let E=0;E<7e3;E++){let[b,_,w,D,P]=f[E],U=v.x+((b-v.x)%68+68*1.5)%68-68/2,G=v.z+((_-v.z)%68+68*1.5)%68-68/2,X=t.height(U,G),L=w;(X<-.3||t.isVillage(U,G)||!e(U,G))&&(L=.001);let Y=Math.sin(M*1.8+U*.3+G*.2)*.12;m.set(P+Y,D,Y*.6),u.setFromEuler(m),x.set(U,X-.05,G),p.set(L,L,L),h.compose(x,u,p),l.setMatrixAt(E,h)}l.instanceMatrix.needsUpdate=!0}}}}var Dn=null,We=-6.5,di=245,no=95,vd=420,g_=300;function eo(s,t){return s<=di?Math.min(Math.abs(t+no),Math.abs(t-no)):Math.abs(Math.hypot(s-di,t)-no)}function to(s,t){return s<=di?Math.abs(t)<no:Math.hypot(s-di,t)<no}function x_(s){return s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)}function Jn(s,t){if(Dn)return Dn.height(s,t);let e=eo(s,t),n;e<12?n=-9:e<17?n=-9+(e-12)/5*3:e<26?n=-6+x_((e-17)/9)*6:n=0;let i=Math.max(Math.abs(s)-385,Math.abs(t)-255,0);return i>0&&(n=Math.max(n,0)+i*.7+Math.sin(s*.05)*Math.min(i,4)),n}function Ll(s,t){if(Dn&&Dn.terrain)return[2,0];if(Dn)return pd(s,t);if(s<=di)return t>0?[2,0]:[-2,0];let e=s-di,n=t,i=Math.hypot(e,n)||1;return[-n/i*2*-1,e/i*2*-1]}function Ed(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Cl=["#ffffff","#f3ead2","#efe0c0","#e8eed8","#f6e3d3","#e9dcc6","#f2f0e2","#eadfb8"],Pl=["#ffffff","#f0d8d0","#e6c4b4","#ffe8de","#d8b8a8"],Pi=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],Il=class{constructor(t,e=null){this.scene=t,Dn=e?new bl(e):null,this.map=Dn,this.collision=new El(Jn),this.spots={street:[],arcade:[],roof:[],bridge:[],bank:[],square:[],tower:[]},this.trampolines=[],this.animated=[],this.r=Ed(1291),this.tex={facade:jf(),shop:Qf(),roof:td(),cobble:ed(),grass:nd(),wood:Sl()},this.mat={facade:new de({map:this.tex.facade,vertexColors:!0}),shop:new de({map:this.tex.shop,vertexColors:!0}),roof:new de({map:this.tex.roof,vertexColors:!0}),stone:new de({vertexColors:!0,side:we})},this.b={facade:new En,shop:new En,roof:new En,stone:new En},this.fantasy=!!(e&&e.style==="fantasy"),this.buildSky(),Dn?(this.buildWater(),this.fantasy?Md(this,e,Dn):md(this,e,Dn)):(this.buildTerrain(),this.buildTown(),this.buildTowers(),this.buildMuenster(),this.buildBridges(),this.buildFountainsAndProps(),this.buildOuterHouses(),this.buildTrees()),this.finishMeshes()}buildSky(){let t=this.scene,e=this.fantasy;t.background=new Dt(e?"#9fd4fa":"#8fd0ff"),t.fog=e?new ws("#d3ecf8",170,950):new ws("#bfe3ff",260,1100);let n=new fe(2e3,32,16),i=new In({side:ze,depthWrite:!1,fog:!1,uniforms:{top:{value:new Dt(e?"#3d8ee8":"#2f8cff")},bottom:{value:new Dt(e?"#eef8ff":"#d9f0ff")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0); }"});this.sky=new O(n,i),this.sky.renderOrder=-10,t.add(this.sky);let r=e?new Ps("#eef7ff","#8fb06a",1.5):new Ps("#dff1ff","#9a8f6a",1.25);t.add(r);let o=new Br(e?"#fff0d4":"#fff4dc",e?2.2:2.4);o.position.set(-120,220,140),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let a=o.shadow.camera;a.left=-90,a.right=90,a.top=90,a.bottom=-90,a.near=10,a.far=600,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,t.add(o),t.add(o.target),this.sun=o,this.sunOffset=o.position.clone();let l=new O(new Pn(60,32),new be({color:"#fff7c2",fog:!1}));l.position.copy(this.sunOffset).normalize().multiplyScalar(1800),l.lookAt(0,0,0),t.add(l);let c=new En,f=Ed(77),d=90,h=0;for(let x=0;x<d;x++){let m=-.25*Math.PI+x/d*1.5*Math.PI,g=-.25*Math.PI+(x+1)/d*1.5*Math.PI,y=x===0?80+f()*120:h,v=70+f()*170+(Math.sin(x*.4)+1)*60;h=v;let M=1500,E=[Math.sin(m)*M,-20,Math.cos(m)*M],b=[Math.sin(g)*M,-20,Math.cos(g)*M],_=[E[0],y,E[2]],w=[b[0],v,b[2]];c.setColor(e?"#8d9cd0":"#7c93b8"),c.quad(E,b,[b[0],Math.min(y,v)*.55,b[2]],[E[0],Math.min(y,v)*.55,E[2]]),c.setColor("#f4f8ff"),c.quad([E[0],Math.min(y,v)*.55,E[2]],[b[0],Math.min(y,v)*.55,b[2]],w,_)}let u=new O(c.build(),new be({vertexColors:!0,fog:!1,side:we}));t.add(u);let p=sd();this.clouds=[];for(let x=0;x<28;x++){let m=new zi(new vi({map:p,transparent:!0,depthWrite:!1,fog:!1,opacity:.95})),g=120+this.r()*160;m.scale.set(g,g*.5,1),m.position.set((this.r()-.5)*2400,220+this.r()*160,(this.r()-.5)*2400),t.add(m),this.clouds.push(m)}}buildTerrain(){let t=vd*2+200,e=g_*2+200,n=new Ze(t,e,260,190);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=[],o=new Dt("#7cc456"),a=new Dt("#a4d65e"),l=new Dt("#c9b98a"),c=new Dt("#bdb49c"),f=new Dt("#7b8f6a"),d=new Dt;for(let D=0;D<i.count;D++){let P=i.getX(D),U=i.getZ(D),G=Jn(P,U);i.setY(D,G);let X=eo(P,U);X<17?d.copy(f).lerp(l,Math.max(0,(X-12)/5)):X<26?d.copy(l).lerp(o,(X-17)/9):to(P,U)?d.copy(c):d.copy(o).lerp(a,.5+.5*Math.sin(P*.03)*Math.cos(U*.04)),r.push(d.r,d.g,d.b)}n.setAttribute("color",new Qt(r,3)),n.computeVertexNormals();let h=n.attributes.uv;for(let D=0;D<h.count;D++)h.setXY(D,i.getX(D)/12,i.getZ(D)/12);let u=new O(n,new de({vertexColors:!0,map:this.tex.grass}));u.receiveShadow=!0,this.scene.add(u);let p=this.tex.cobble,x=new de({map:p,color:"#e8e2d2",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=di+vd+100,g=new Ze(m,138,1,1);g.rotateX(-Math.PI/2),g.translate(di-m/2,.02,0);let y=new Pn(69,48,-Math.PI/2,Math.PI);y.rotateX(-Math.PI/2),y.translate(di,.02,0);for(let D of[g,y]){let P=D.attributes.position,U=D.attributes.uv;for(let X=0;X<P.count;X++)U.setXY(X,P.getX(X)/6,P.getZ(X)/6);let G=new O(D,x);G.receiveShadow=!0,this.scene.add(G)}let v=document.createElement("canvas");v.width=v.height=128;let M=v.getContext("2d");M.fillStyle="#ffffff",M.fillRect(0,0,128,128);for(let D=0;D<60;D++){M.strokeStyle=`rgba(160,230,240,${.3+Math.random()*.4})`,M.lineWidth=1+Math.random()*2;let P=Math.random()*128,U=Math.random()*128;M.beginPath(),M.moveTo(U,P),M.quadraticCurveTo(U+10,P-3,U+22,P),M.stroke()}let E=new qn(v);E.wrapS=E.wrapT=oi,E.colorSpace=He,this.waterTex=E;let b=new Ze(t,e);b.rotateX(-Math.PI/2);let _=b.attributes.uv;for(let D=0;D<_.count;D++)_.setXY(D,_.getX(D)*t/14,_.getY(D)*e/14);let w=new O(b,new Xi({color:"#3cc3c9",map:E,transparent:!0,opacity:.88,shininess:90,specular:"#ffffff"}));w.material.userData.noToon=!0,this.fantasy&&(w.material.color.set("#4cc6dc"),w.material.opacity=.82),w.position.y=We,this.scene.add(w)}buildWater(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);for(let l=0;l<60;l++){e.strokeStyle=`rgba(160,220,230,${.3+Math.random()*.4})`,e.lineWidth=1+Math.random()*2;let c=Math.random()*128,f=Math.random()*128;e.beginPath(),e.moveTo(f,c),e.quadraticCurveTo(f+10,c-3,f+22,c),e.stroke()}let n=new qn(t);n.wrapS=n.wrapT=oi,n.colorSpace=He,this.waterTex=n;let i=6e3,r=new Ze(i,i);r.rotateX(-Math.PI/2);let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*i/14,o.getY(l)*i/14);let a=new O(r,new Xi({color:"#3fa7b5",map:n,transparent:!0,opacity:.9,shininess:90,specular:"#ffffff"}));a.material.userData.noToon=!0,this.fantasy&&(a.material.color.set("#4cc6dc"),a.material.opacity=.82),a.position.y=We,this.scene.add(a)}buildTown(){let t=[{front:9,dir:1,depth:11.5},{front:-9,dir:-1,depth:11.5},{front:32,dir:-1,depth:11.5},{front:-32,dir:1,depth:11.5},{front:44,dir:1,depth:16},{front:-44,dir:-1,depth:16}];this.alleys=[-200,-110,-30,40,110,175,235];let e=-255,n=300,i=this.r;for(let r of t){let o=e;for(;o<n;){let a=7+Math.floor(i()*7),l=this.alleys.find(f=>f+3>o&&f-3<o+a);if(l!==void 0)if(o<l-3-2.5)a=l-3-o;else{o=l+3;continue}if(r.front===44&&o+a>40&&o<142){o=142;continue}let c=Math.min(o+a,n);this.townHouse(o,c,r),o=c}}for(let r=-240;r<290;r+=9)if(this.onPlateau(r,0)){this.spots.street.push(new C(r,0,(i()-.5)*10));for(let o of[38,-38])this.onPlateau(r,o)&&this.spots.street.push(new C(r,0,o+(i()-.5)*6))}for(let r of this.alleys)for(let o=-60;o<=60;o+=10)this.onPlateau(r,o)&&this.spots.street.push(new C(r,0,o))}onPlateau(t,e,n=0){for(let[i,r]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]])if(Jn(t+i,e+r)<-.01||!to(t+i,e+r))return!1;return!0}townHouse(t,e,n){let i=this.r,{front:r,dir:o,depth:a}=n,l=r+o*a,c=Math.min(r,l),f=Math.max(r,l);if(!this.onPlateau(t,c)||!this.onPlateau(e,c)||!this.onPlateau(t,f)||!this.onPlateau(e,f))return;let d=3.6,h=3.5,u=i()<.15?2:i()<.6?3:4,p=3.1,x=d+u*p,m=.85+i()*.2,g=new Dt(Cl[Math.floor(i()*Cl.length)]),y=e-t,v=y/Math.max(1,Math.round(y/3.4)),M=a/Math.max(1,Math.round(a/3.4)),E=this.b;E.facade.setColor(g),E.facade.box(t,d,c,e,x,f,{su:v,suz:M,sv:p,vOff:d,ux0:t,uz0:c,faces:"nsew"});let b=o>0?r:r-h,_=o>0?r+h:r;E.stone.setColor(g.clone().multiplyScalar(.92)),E.stone.box(t,d-.05,b,e,d,_,{faces:"b"});let w=o>0?r+h:c,D=o>0?f:r-h;E.shop.setColor(g),E.shop.box(t,0,w,e,d,D,{su:y,sv:d,ux0:t,uz0:w,suz:D-w,faces:o>0?"n":"s"}),E.facade.setColor(g),E.facade.box(t,0,w,e,d,D,{su:v,suz:M,sv:p,vOff:0,ux0:t,uz0:c,faces:(o>0?"s":"n")+"ew"}),E.stone.setColor(g.clone().multiplyScalar(.95)),E.stone.box(t,0,b,t+.01,d,_,{faces:"e"}),E.stone.box(e-.01,0,b,e,d,_,{faces:"w"});let P=Math.max(1,Math.round(y/5.5)),U=.9,G=g.clone().multiplyScalar(.88),X=o>0?r:r-U,L=o>0?r+U:r;for(let q=0;q<=P;q++){let xt=t+y*q/P,tt=Math.max(t,xt-U/2),at=Math.min(e,xt+U/2);if(E.stone.setColor(G),E.stone.box(tt,0,X,at,d,L,{faces:"nsewt"}),this.collision.add(new xe(tt,0,X,at,d,L)),q<P){let dt=at,Ut=t+y*(q+1)/P-U/2;E.stone.setColor(G),E.stone.archFill(dt,Math.min(Ut,e),r,2.5,d,.85,U,o,"x"),this.spots.arcade.push(new C((dt+Ut)/2,0,r+o*(h*.55)))}}E.stone.setColor(G),E.stone.box(t,d+0,r-(o>0?.25:-0),e,d+.35,r+(o>0?0:.25),{faces:o>0?"nt":"st"});let Y=new Dt(Pl[Math.floor(i()*Pl.length)]);E.roof.setColor(Y);let K=E.roof.gableRoof(t,c,e,f,x,m,"z",.7);if(E.facade.setColor(g),E.facade.gableEnds(t,c,e,f,x,m,"z",M,p,d),i()<.6){let q=t+1+i()*(y-3),xt=(c+f)/2+(i()-.5)*a*.4,tt=x+(a/2-Math.abs(xt-(c+f)/2))*m;E.stone.setColor("#b5a58a"),E.stone.box(q,tt-1,xt-.5,q+1,tt+1.6,xt+.5,{faces:"nsewt"})}if(y>8&&i()<.7){let q=t+y/2-1.3,xt=t+y/2+1.3,tt=r+o*1.2,at=x+1.2*m,dt=Math.min(tt,tt+o*2.2),Ut=Math.max(tt,tt+o*2.2);E.facade.setColor(g),E.facade.box(q,at-.3,dt,xt,at+2.2,Ut,{su:2.6,sv:2.8,vOff:at-.45,ux0:q,faces:o>0?"new":"sew"}),E.roof.setColor(Y),E.roof.gableRoof(q,dt,xt,Ut,at+2.2,.7,"x",.25)}this.collision.add(new xe(t,d,c,e,K,f,{roof:{axis:"z",center:(c+f)/2,half:a/2,eave:x,slope:m},tag:"house"})),this.collision.add(new xe(t,0,w,e,d,D,{tag:"house"})),this.spots.roof.push(new C((t+e)/2,K,(c+f)/2))}buildTowers(){let t=(e,n,i,r,o)=>{let a=e-6,l=e+6,c=-10,f=10,d=7,h=3.5,u=n,p=this.b.stone;p.setColor(i),p.box(a,0,c,l,d+.01,-h,{faces:"nsewt"}),p.box(a,0,h,l,d+.01,f,{faces:"nsewt"}),p.archFill(-h,h,a,d-1.6,d,1.4,12,1,"z"),p.box(a,d,c,l,u*.45,f,{faces:"nsewb"}),p.setColor(r),p.box(a,u*.45,c,l,u,f,{faces:"nsewt"}),this.collision.add(new xe(a,0,c,l,d,-h,{tag:"tower"})),this.collision.add(new xe(a,0,h,l,d,f,{tag:"tower"})),this.collision.add(new xe(a,d,c,l,u,f,{tag:"tower"}));let x=this.b.roof;x.setColor("#d9a090");let m=6.5;p.setColor(i);for(let[E,b]of[[a,c],[l-1,c],[a,f-1],[l-1,f-1]])p.box(E,u,b,E+1,u+m,b+1,{faces:"nsew"}),this.collision.add(new xe(E,u,b,E+1,u+m,b+1));p.box(a,u+m,c,l,u+m+.6,f,{faces:"nsewb"}),p.box(a,u,c,a+.3,u+1.1,f,{faces:"nsewt"}),p.box(l-.3,u,c,l,u+1.1,f,{faces:"nsewt"}),p.box(a,u,c,l,u+1.1,c+.3,{faces:"nsewt"}),p.box(a,u,f-.3,l,u+1.1,f,{faces:"nsewt"}),this.collision.add(new xe(a,u+m,c,l,u+m+.6,f)),u+=m+.6;let g=[e,u+14,0],y=[[a-.5,u,c-.5],[l+.5,u,c-.5],[l+.5,u,f+.5],[a-.5,u,f+.5]];for(let E=0;E<4;E++)x.tri(y[(E+1)%4],y[E],g,[0,0],[6,0],[3,7]);this.spots.tower.push(new C(e,u-m-.6,0));let v=new O(new Pn(3,32),new de({map:rd()}));for(let E of[-1,1]){let b=v.clone();b.position.set(e+E*6.05,(u-m)*.7,0),b.rotation.y=E*Math.PI/2,this.scene.add(b)}let M=new O(new fe(.8,16,12),new Kt({color:"#ffd23f",metalness:.7,roughness:.3}));M.position.set(e,u+14.5,0),this.scene.add(M)};t(-60,34,"#d8cfae","#d96c3f","Zytglogge"),t(-150,30,"#d8cfae","#e8d7a8","K\xE4figturm")}buildMuenster(){let t=this.b.stone,e=new Dt("#c9c4a2"),n=78,i=138,r=46,o=64,a=20;this.b.facade.setColor(e),t.setColor(e),t.box(n,0,r,i,a,o,{faces:"nsewt"});for(let m=n+4;m<i;m+=7)t.box(m,0,r-1.5,m+1.4,a-4,r,{faces:"nsewt"}),t.box(m,0,o,m+1.4,a-4,o+1.5,{faces:"nsewt"});let l=["#4361ee","#f72585","#ffd60a","#4cc9f0"];for(let m=n+6.5;m<i-2;m+=7)t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,r-.02,5,14,3,.01,-1,"x",6),t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,o+.02,5,14,3,.01,1,"x",6);this.b.roof.setColor("#9aa7a0");let c=this.b.roof.gableRoof(n,r,i,o,a,1.1,"z",.5);t.setColor(e),t.gableEnds(n,r,i,o,a,1.1,"z"),this.collision.add(new xe(n,0,r,i,c,o,{roof:{axis:"z",center:(r+o)/2,half:(o-r)/2,eave:a,slope:1.1},tag:"house"})),this.spots.roof.push(new C(108,c,55));let f=63,d=78,h=47.5,u=62.5;t.setColor(e),t.box(f,0,h,d,48,u,{faces:"nsewt"}),t.setColor("#5a4632"),t.archFill(h+4,u-4,f-.02,.01,9,8,.01,-1,"z",8),this.collision.add(new xe(f,0,h,d,48,u,{tag:"tower"}));let p=new O(new Xt(5.5,6.5,18,8),new de({color:e}));p.position.set((f+d)/2,57,(h+u)/2),p.castShadow=!0,this.scene.add(p);let x=new O(new $e(5.5,32,8),new de({color:"#b9b394"}));x.position.set((f+d)/2,82,(h+u)/2),x.castShadow=!0,this.scene.add(x),this.collision.add(new xe(f+2,48,h+2,d-2,66,u-2,{tag:"tower"})),this.spots.tower.push(new C(f+1.5,48,h+1.5)),this.spots.tower.push(new C(d-1.5,48,u-1.5));for(let m=44;m<60;m+=5)for(let g=48;g<64;g+=5)this.spots.square.push(new C(m,0,g));for(let m=80;m<140;m+=8)this.spots.square.push(new C(m,0,67))}bridge(t,e,n,i,r){let o=this.b.stone,a=new Dt("#cbbf9c"),l=r/2,c=(u,p,x,m,g,y,v="nsewtb")=>{t==="z"?o.box(i+x,p,u,i+y,g,m,{faces:v}):o.box(u,p,i+x,m,g,i+y,{faces:v})},f=(u,p,x,m,g,y,v)=>{t==="z"?this.collision.add(new xe(i+x,p,u,i+y,g,m,v)):this.collision.add(new xe(u,p,i+x,m,g,i+y,v))};o.setColor(a),c(e,-1.6,-l,n,.05,l),f(e,-1.6,-l,n,.05,l,{tag:"bridge"}),o.setColor("#bcb08c"),c(e,.05,-l,n,1.1,-l+.4,"nsewt"),c(e,.05,l-.4,n,1.1,l,"nsewt"),f(e,0,-l,n,1.1,-l+.4),f(e,0,l-.4,n,1.1,l);let d=n-e,h=Math.max(2,Math.round(d/16));o.setColor(a.clone().multiplyScalar(.9));for(let u=1;u<h;u++){let p=e+d*u/h,x=t==="z"?Jn(i,p):Jn(p,i);x>-.5||(c(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3,"nsewt"),f(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3))}for(let u=0;u<h;u++){let p=e+d*u/h+1.5,x=e+d*(u+1)/h-1.5,m=(p+x)/2,g=Math.max(t==="z"?Jn(i,m):Jn(m,i),-9);if(!(g>-1))for(let y of[-l+.3,l-.3])o.archFill(p,x,i+y,g+2,-1.6,Math.max(1,-g-5),.01,1,t==="z"?"z":"x",12)}for(let u=e+4;u<n;u+=14)for(let p of[-l+.2,l-.2]){let x=t==="z"?[i+p,0,u]:[u,0,i+p];o.setColor("#2f4858"),o.box(x[0]-.12,1.1,x[2]-.12,x[0]+.12,4.2,x[2]+.12,{faces:"nsew"}),o.setColor("#ffe58f"),o.box(x[0]-.35,4.2,x[2]-.35,x[0]+.35,4.9,x[2]+.35)}for(let u=e+6;u<n-4;u+=10)this.spots.bridge.push(t==="z"?new C(i+(this.r()-.5)*4,.05,u):new C(u,.05,i+(this.r()-.5)*4))}buildBridges(){this.bridge("z",-126,-64,-110,11),this.bridge("z",64,126,-30,12),this.bridge("x",302,372,0,10),this.bridge("z",-126,-64,175,8);for(let t=-300;t<240;t+=14)for(let e of[-110,110,-80,80]){let n=Jn(t,e);n>-6&&n<-2&&this.spots.bank.push(new C(t,n,e))}for(let t=-300;t<240;t+=12)for(let e of[-140,140])this.spots.bank.push(new C(t,0,e))}buildFountainsAndProps(){let t=this.b.stone;[-215,-125,-95,5,72,150,215].forEach((a,l)=>{let c=l%2?4:-4,f=new O(new Xt(2.4,2.6,.9,8),new de({color:"#cfc5a3"}));f.position.set(a,.45,c),f.castShadow=f.receiveShadow=!0,this.scene.add(f);let d=new O(new Xt(2.1,2.1,.05,8),new Xi({color:"#5fd3e0",shininess:80}));d.position.set(a,.8,c),this.scene.add(d),t.setColor("#3f7f5f"),t.box(a-.35,.9,c-.35,a+.35,5,c+.35,{faces:"nsew"});let h=new se,u=Pi[l%Pi.length],p=Pi[(l+3)%Pi.length],x=new O(new Xt(.45,.6,1.6,10),new de({color:u}));x.position.y=.8;let m=new O(new fe(.4,14,10),new de({color:"#ffd9b3"}));m.position.y=1.9;let g=new O(new $e(.45,.8,10),new de({color:p}));g.position.y=2.5;let y=new O(new te(.05,.6,.9),new de({color:p}));y.position.set(.6,2.2,.4),h.add(x,m,g,y),h.position.set(a,5,c),h.traverse(v=>{v.castShadow=!0}),this.scene.add(h),this.collision.add(new xe(a-2.3,0,c-2.3,a+2.3,.9,c+2.3,{tag:"fountain"})),this.collision.add(new xe(a-.5,.9,c-.5,a+.5,7.5,c+.5))});let n=[[-230,6],[-180,-6],[-135,7],[-80,-6],[-15,6],[25,-6],[55,5],[95,-6],[130,6],[190,-6],[255,5],[-200,38],[-110,-38],[-30,38],[40,-38],[110,38],[175,-38],[-175,-36],[70,36],[-200,0],[110,0]],i=new Xt(1.4,1.4,.15,24),r=new Xt(1.5,1.2,.5,24,1,!0);n.forEach(([a,l],c)=>{let f=new se,d=new O(i,new de({color:Pi[c%Pi.length]}));d.position.y=.55;let h=new O(r,new de({color:"#2b2d42",side:we}));h.position.y=.25,f.add(d,h),f.position.set(a,0,l),f.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),this.scene.add(f);let u=this.collision.add(new xe(a-1.4,0,l-1.4,a+1.4,.6,l+1.4,{tag:"trampoline",data:{mesh:d}}));this.trampolines.push(u)}),[[-230,-10],[-235,18],[46,50],[54,58],[-245,-5]].forEach(([a,l],c)=>{t.setColor("#8b5e34"),t.box(a-1.6,0,l-1,a+1.6,1,l+1,{faces:"nsewt"});for(let[f,d]of[[-1.5,-.9],[1.4,-.9],[-1.5,.8],[1.4,.8]])t.box(a+f,1,l+d,a+f+.1,2.4,l+d+.1,{faces:"nsew"});t.setColor(Pi[c%Pi.length]),t.box(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2),this.collision.add(new xe(a-1.6,0,l-1,a+1.6,1,l+1)),this.collision.add(new xe(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2))});for(let a=-240;a<270;a+=30)for(let l of[8.5,-8.5]){if(!this.onPlateau(a,l))continue;t.setColor("#5b4636"),t.box(a-.08,9,l-.08+(l>0?-2.2:0),a+.08,9.16,l+.08+(l>0?0:2.2),{faces:"nsewtb"});let c=l>0?l-2.2:l+2.2;t.setColor("#e63946"),t.quad([a,9,c],[a,9,c+(l>0?1.1:-1.1)],[a,6.6,c+(l>0?1.1:-1.1)],[a,6.6,c]),t.setColor("#ffd166"),t.quad([a+.01,9,c+(l>0?.55:-.55)],[a+.01,9,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?.55:-.55)])}}buildOuterHouses(){let t=this.r,e=0,n=0;for(this.outerHouses=[];e<55&&n<2e3;){n++;let i=(t()-.5)*2*370,r=(t()<.5?-1:1)*(130+t()*110),o=t()<.3?375+t()*5:i,a=10+t()*10,l=9+t()*6,c=o-a/2,f=r-l/2,d=o+a/2,h=r+l/2,u=!0;for(let[E,b]of[[c,f],[d,f],[c,h],[d,h]])(Math.abs(Jn(E,b))>.01||to(E,b)||eo(E,b)<30)&&(u=!1);for(let[E,b]of[[-110,-130],[-30,130],[175,-130],[380,0]])Math.hypot(o-E,r-b)<26&&(u=!1);for(let E of this.outerHouses)Math.abs(E[0]-o)<(a+E[2])/2+6&&Math.abs(E[1]-r)<(l+E[3])/2+6&&(u=!1);if(!u)continue;this.outerHouses.push([o,r,a,l]),e++;let x=(2+Math.floor(t()*2))*3.1,m=.8,g=new Dt(Cl[Math.floor(t()*Cl.length)]),y=a/Math.max(1,Math.round(a/3.4)),v=l/Math.max(1,Math.round(l/3.4));this.b.facade.setColor(g),this.b.facade.box(c,0,f,d,x,h,{su:y,suz:v,sv:3.1,ux0:c,uz0:f,faces:"nsew"}),this.b.roof.setColor(Pl[Math.floor(t()*Pl.length)]);let M=this.b.roof.gableRoof(c,f,d,h,x,m,"z",.6);this.b.facade.gableEnds(c,f,d,h,x,m,"z",v,3.1,0),this.collision.add(new xe(c,0,f,d,M,h,{roof:{axis:"z",center:r,half:l/2,eave:x,slope:m},tag:"house"})),this.spots.roof.push(new C(o,M,r))}}buildTrees(){let t=this.r,e=[],n=0;for(;e.length<420&&n<6e3;){n++;let p=(t()-.5)*2*410,x=(t()-.5)*2*290,m=Jn(p,x),g=eo(p,x);if(g<17||to(p,x)&&g>25&&!(p<-262)||p<-262&&Math.abs(x)<60&&to(p,x)&&t()<.6)continue;let y=!0;for(let v of this.outerHouses)Math.abs(v[0]-p)<v[2]/2+3&&Math.abs(v[1]-x)<v[3]/2+3&&(y=!1);for(let[v,M,E,b]of[[-110,-95,8,40],[-30,95,8,40],[337,0,40,8],[175,-95,6,40]])Math.abs(p-v)<E&&Math.abs(x-M)<b&&(y=!1);y&&e.push([p,m,x,.8+t()*.7])}let i=new Xt(.25,.4,3,6);i.translate(0,1.5,0);let r=new _n(2.6,1);r.translate(0,4.6,0);let o=new Je(i,new de({color:"#7a5434"}),e.length),a=new Je(r,new de({color:"#ffffff",flatShading:!0}),e.length),l=new le,c=new Oe,f=new C,d=new C,h=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"],u=new Dt;e.forEach(([p,x,m,g],y)=>{d.set(p,x-.2,m),f.set(g,g,g),c.setFromAxisAngle(new C(0,1,0),t()*6.28),l.compose(d,c,f),o.setMatrixAt(y,l),a.setMatrixAt(y,l),a.setColorAt(y,u.set(h[y%h.length])),this.collision.add(new xe(p-.4*g,x-1,m-.4*g,p+.4*g,x+3*g,m+.4*g))}),o.castShadow=a.castShadow=!0,a.receiveShadow=!0,this.scene.add(o,a)}finishMeshes(){for(let t of Object.keys(this.b)){let e=new O(this.b[t].build(),this.mat[t]);e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e)}this.b=null}update(t,e,n){this.waterTex.offset.x=n*.05%1,this.waterTex.offset.y=Math.sin(n*.3)*.02;for(let i of this.clouds)i.position.x+=t*4,i.position.x>1300&&(i.position.x=-1300);this.sun.position.copy(e).add(this.sunOffset),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grassField&&this.grassField.update(e,n)}isInWater(t,e,n){return Dn?e<We+.1&&Dn.isWater(t,n):e<We+.1&&eo(t,n)<17}};function y_(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Sd=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function __(s){let t=(n,i)=>{let r=Math.sin(n*127.1+i*311.7+s*.001)*43758.5453;return r-Math.floor(r)},e=(n,i)=>{let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=a*a*(3-2*a),f=l*l*(3-2*l),d=t(r,o),h=t(r+1,o),u=t(r,o+1),p=t(r+1,o+1);return(d*(1-c)+h*c)*(1-f)+(u*(1-c)+p*c)*f};return(n,i)=>{let r=0,o=.5,a=1;for(let l=0;l<4;l++)r+=e(n*a,i*a)*o,a*=2.03,o*=.5;return r/.9375}}var M_=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2},Eh=s=>{if(M_(s)>=0)return s;let t=[];for(let e=s.length-2;e>=0;e-=2)t.push(s[e],s[e+1]);return t},ji=(s,t,e,n,i=0)=>{let r=Math.cos(i),o=Math.sin(i),a=[];for(let[l,c]of[[-e,-n],[e,-n],[e,n],[-e,n]])a.push(+(s+l*r-c*o).toFixed(2),+(t+l*o+c*r).toFixed(2));return Eh(a)},v_=(s,t,e,n,i,r)=>{let o=i-e,a=r-n,l=o*o+a*a||1,c=Math.max(0,Math.min(1,((s-e)*o+(t-n)*a)/l));return Math.hypot(s-e-o*c,t-n-a*c)},bd={x:390,z:270};function wd(s){let t=y_(s),e=__(s%1e5),n=bd.x,i=bd.z,r=(t()-.5)*140,o=30+t()*40,a=.006+t()*.004,l=t()*6.28,c=10+t()*15,f=.017+t()*.01,d=t()*6.28,h=22,u=I=>r+o*Math.sin(I*a+l)+c*Math.sin(I*f+d),p=(I,V)=>{let W=o*a*Math.cos(I*a+l)+c*f*Math.cos(I*f+d);return Math.abs(V-u(I))/Math.sqrt(1+W*W)},x=(I,V)=>Math.max(0,e(I/170+11,V/170+7)*46-16),m=[];for(let I=0;I<800&&m.length<6;I++){let V=(t()-.5)*2*(n-90),W=(t()-.5)*2*(i-80);p(V,W)<h+70||m.some($=>Math.hypot($.x-V,$.z-W)<185)||m.push({x:V,z:W,R:55+t()*25,h:Math.min(6,x(V,W))})}let g=null,y=-1;for(let I=0;I<600;I++){let V=(t()-.5)*2*(n-70),W=(t()-.5)*2*(i-70);if(p(V,W)<h+80||m.some(rt=>Math.hypot(rt.x-V,rt.z-W)<rt.R+90))continue;let $=x(V,W);$>y&&(y=$,g={x:V,z:W,h:Math.min(18,$)})}g||(g={x:n-120,z:-i+110,h:6});let v=[...m.map(I=>({x:I.x,z:I.z,R:I.R+10,h:I.h})),{x:g.x,z:g.z,R:52,h:g.h}],M=(I,V)=>{let W=x(I,V);W*=Sd(h+4,h+70,p(I,V));for(let rt of v){let Pt=Math.hypot(I-rt.x,V-rt.z);Pt<rt.R+45&&(W=rt.h+(W-rt.h)*Sd(rt.R,rt.R+45,Pt))}let $=Math.max(Math.abs(I)-n,Math.abs(V)-i,0);return W+$*.9},E=[],b=[],_=[],w=[],D=[],P=[],U=[],G=(I,V,W)=>P.every(([$,rt,Pt])=>Math.hypot($-I,rt-V)>Pt+W)&&U.every(([$,rt,Pt,k,H])=>v_(I,V,$,rt,Pt,k)>W*.75+H/2+.6),X=(I,V,W)=>{b.push([V,0,0,I.map($=>+$.toFixed(2)),W]);for(let $=0;$+3<I.length;$+=2)U.push([I[$],I[$+1],I[$+2],I[$+3],V])},L=(I,V,W,$,rt)=>{let Pt=Math.hypot($,rt)/2;if(!G(I,V,Pt)||p(I,V)<h+12)return!1;P.push([I,V,Pt]);let k=5+t()*3.5+(t()<.2?3:0);return E.push([k,0,5,ji(I,V,$/2,rt/2,W)]),!0};m.forEach((I,V)=>{X([I.x-13,I.z,I.x+13,I.z],10,"Dorfplatz"),X([I.x,I.z-13,I.x,I.z+13],10,"Dorfplatz"),X([I.x-13,I.z-13*.6,I.x+13,I.z-13*.6],8,"Dorfplatz"),X([I.x-13,I.z+13*.6,I.x+13,I.z+13*.6],8,"Dorfplatz"),w.push([+(I.x+5).toFixed(1),+(I.z+5).toFixed(1)]),P.push([I.x,I.z,14]);let $=4+Math.floor(t()*3),rt=t()*6.28;I.lanes=[];for(let T=0;T<$;T++){let ft=rt+T/$*6.28+(t()-.5)*.4,Z=[];for(let Mt=13;Mt<=I.R+8;Mt+=12)Z.push(I.x+Math.cos(ft)*Mt+(t()-.5)*2,I.z+Math.sin(ft)*Mt+(t()-.5)*2);X(Z,5,"Gasse"),I.lanes.push([ft,Z])}let Pt=[],k=I.R*.62;for(let T=0;T<=18;T++){let ft=T/18*6.28;Pt.push(I.x+Math.cos(ft)*k,I.z+Math.sin(ft)*k)}X(Pt,4.5,"Ringgasse");for(let[T,ft]of I.lanes)for(let Z=21;Z<I.R;Z+=11+t()*4)for(let Mt of[1,-1]){let nt=7+t()*4,Nt=6.5+t()*3.5,Rt=2.5+1.2+Nt/2,gt=I.x+Math.cos(T)*Z-Math.sin(T)*Rt*Mt,A=I.z+Math.sin(T)*Z+Math.cos(T)*Rt*Mt;L(gt,A,T,nt,Nt)}for(let T=0;T<26;T++){let ft=T/26*6.28,Z=T%2?1:-1,Mt=7+t()*3,nt=6.5+t()*3,Nt=2.25+1.2+nt/2;L(I.x+Math.cos(ft)*(k+Nt*Z),I.z+Math.sin(ft)*(k+Nt*Z),ft+Math.PI/2,Mt,nt)}for(let T=0;T<30;T++){let ft=t()*6.28,Z=I.R*(.8+t()*.3),Mt=I.x+Math.cos(ft)*Z,nt=I.z+Math.sin(ft)*Z;if(G(Mt,nt,5)){P.push([Mt,nt,5]),E.push([17+t()*8,0,1,ji(Mt,nt,3.2,3.2,ft)]),I.tower=[Mt,nt];break}}let H=[];for(let T=0;T<16;T++){let ft=T/16*6.28;H.push(I.x+Math.cos(ft)*(I.R+6),I.z+Math.sin(ft)*(I.R+6))}D.push(Eh(H.map(T=>+T.toFixed(1)))),I.name=V});{let{x:I,z:V}=g,W=34,$=1.6,rt=(Pt,k,H,T)=>E.push([g.h+11,g.h-2,6,ji(Pt,k,H,T)]);rt(I,V-W,W,$),rt(I-W,V,$,W),rt(I+W,V,$,W),rt(I-W/2-3,V+W,W/2-3,$),rt(I+W/2+3,V+W,W/2-3,$);for(let[Pt,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])E.push([g.h+19,g.h-2,7,ji(I+Pt*W,V+k*W,4.5,4.5)]);E.push([g.h+26,g.h-2,7,ji(I,V-8,9,9)]),X([I-22,V+14,I+22,V+14],9,"Burghof"),X([I,V+6,I,V+W+30],6,"Burgweg"),P.push([I,V,W+6])}let Y=[...m.map(I=>[I.x,I.z,I.R]),[g.x,g.z+34+30,0]],K=[],q=[0];for(;q.length<Y.length;){let I=1/0,V=null;for(let W of q)for(let $=0;$<Y.length;$++){if(q.includes($))continue;let rt=Math.hypot(Y[W][0]-Y[$][0],Y[W][1]-Y[$][1]);rt<I&&(I=rt,V=[W,$])}K.push(V),q.push(V[1])}Y.length>3&&K.push([0,Y.length-2]);let xt=[],tt=(I,V,W,$,rt,Pt)=>{let k=Math.hypot(W-I,$-V),H=Math.max(2,Math.round(k/4)),T=-($-V)/k,ft=(W-I)/k,Z=(t()-.5)*k*.18,Mt=t()*6.28,nt=[];for(let S=0;S<=H;S++){let F=S/H,ht=Math.sin(F*Math.PI)*Z+Math.sin(F*9+Mt)*3*Math.sin(F*Math.PI);nt.push([I+(W-I)*F+T*ht,V+($-V)*F+ft*ht])}let Nt=[],Rt=!1,gt=null,A=()=>{if(Nt.length>=2){let S=[];for(let F=0;F<Nt.length;F+=2)S.push(...Nt[F]);(Nt.length-1)%2&&S.push(...Nt[Nt.length-1]),X(S,rt,Pt)}Nt=[]};for(let S of nt){let F=p(S[0],S[1])<h+3;if(F&&!Rt&&(A(),Rt=!0),!F&&Rt&&(Rt=!1,gt)){let ht=[gt[0],gt[1],S[0],S[1]];b.push([7,1,1,ht.map(it=>+it.toFixed(2)),"Alte Br\xFCcke"]),xt.push(ht)}F||(Nt.push(S),gt=S)}A()};for(let[I,V]of K){let[W,$,rt]=Y[I],[Pt,k,H]=Y[V],T=Math.hypot(Pt-W,k-$),ft=(Pt-W)/T,Z=(k-$)/T;tt(W+ft*rt*.9,$+Z*rt*.9,Pt-ft*H*.9,k-Z*H*.9,5,"Pfad")}if(!xt.length){let I=(t()-.5)*160;tt(I,u(I)-110,I+20,u(I+20)+110,6,"Pfad")}for(let I of[1,-1]){let V=[];for(let $=-n+10;$<=n-10;$+=8)V.push($,u($)+I*(h+9));let W=[];for(let $=0;$<V.length;$+=2)G(V[$],V[$+1],1)?W.push(V[$],V[$+1]):(W.length>=4&&X(W,4,"Uferweg"),W=[]);W.length>=4&&X(W,4,"Uferweg")}let at=[];for(let I=0;I<400&&at.length<12;I++){let V=(t()-.5)*2*(n-40),W=(t()-.5)*2*(i-40);if(p(V,W)<h+20||!G(V,W,14))continue;let $=M(V,W),rt=t()*3.14;for(let Pt=0;Pt<3+Math.floor(t()*4);Pt++){let k=V+(t()-.5)*18,H=W+(t()-.5)*18;t()<.55?E.push([$+3+t()*7,$-2,6,ji(k,H,1.1,1.1,rt)]):E.push([$+2+t()*3.5,$-2,6,ji(k,H,4+t()*3,.8,rt+(t()<.5?0:1.57))])}P.push([V,W,14]),at.push([V,W])}let dt=[];for(let I=0;I<300&&dt.length<14;I++){let V=(t()-.5)*2*n,W=(t()-.5)*2*i,$=28+t()*45;if(p(V,W)<h+10||m.some(Pt=>Math.hypot(Pt.x-V,Pt.z-W)<Pt.R+$)||Math.hypot(g.x-V,g.z-W)<60+$)continue;let rt=[];for(let Pt=0;Pt<14;Pt++){let k=Pt/14*6.28,H=$*(.7+t()*.4);rt.push(+(V+Math.cos(k)*H).toFixed(1),+(W+Math.sin(k)*H).toFixed(1))}_.push(Eh(rt)),dt.push([V,W,$])}let Ut=[],_t=[];for(let I=-560;I<=560;I+=8)Ut.push(I,+(u(I)-h).toFixed(2)),_t.push(I,+(u(I)+h).toFixed(2));let B=[[...Ut,...(()=>{let I=[];for(let V=_t.length-2;V>=0;V-=2)I.push(_t[V],_t[V+1]);return I})()]],lt=[...m].sort((I,V)=>Math.hypot(I.x,I.z)-Math.hypot(V.x,V.z)),pt=I=>lt[I%lt.length],yt=(I,V,W)=>{let $=Math.hypot(I,V)||1;return[I-I/$*W,V-V/$*W]},mt=(I,V,W=230,$=100)=>({start:yt(I,V,$),region:{c:[I,V],r:W},boss:[I,V]}),bt=xt[Math.floor(xt.length/2)]||[0,u(0)-30,0,u(0)+30],Gt=[(bt[0]+bt[2])/2,(bt[1]+bt[3])/2],Ft=Math.abs(Gt[0])>150?-Gt[0]*.6:Gt[0]>0?Gt[0]-200:Gt[0]+200,Wt=at.length?at[Math.floor(t()*at.length)]:[0,0],qt=dt.length?dt.reduce((I,V)=>V[2]>I[2]?V:I):[0,0],ct=pt(2).tower||[pt(2).x,pt(2).z],wt=[mt(pt(0).x,pt(0).z),{...mt(Gt[0],Gt[1],240,90),start:(()=>{let I=bt[0]-bt[2],V=bt[1]-bt[3],W=Math.hypot(I,V)||1;return[Gt[0]+I/W*75,Gt[1]+V/W*75]})()},mt(pt(1).x,pt(1).z,220),mt(ct[0],ct[1],230),mt(Ft,u(Ft)+h+9,300),mt(Wt[0],Wt[1],260,110),mt(qt[0],qt[1],260,110),mt(g.x,g.z+20,300,140)];return{style:"fantasy",seed:s,buildings:E,roads:b,water:B,green:_,village:D,tram:[],fountains:w,names:{},credit:"",terrain:M,riverDist:p,riverZ:u,riverHW:h,castle:g,villages:m,anchors:wt}}var Dl=["#ff5964","#ffe74c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6","#ffffff"],Nl=class{constructor(t){this.max=2500;let e=new Ze(.22,.14);this.mesh=new Je(e,new de({side:we}),this.max),this.mesh.instanceMatrix.setUsage(Fs),this.mesh.frustumCulled=!1,t.add(this.mesh),this.p=[];let n=new Dt;for(let i=0;i<this.max;i++)this.p.push({alive:!1,pos:new C,vel:new C,rot:new nn,spin:new C,life:0,kind:0,scale:1,grow:0}),this.mesh.setColorAt(i,n.set(Dl[i%Dl.length]));this.next=0,this.puffMax=400,this.puffMesh=new Je(new _n(.5,1),new de({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}),this.puffMax),this.puffMesh.instanceMatrix.setUsage(Fs),this.puffMesh.frustumCulled=!1,t.add(this.puffMesh),this.puffs=[];for(let i=0;i<this.puffMax;i++)this.puffs.push({alive:!1,pos:new C,vel:new C,life:0,max:1,size:1,grav:0}),this.puffMesh.setColorAt(i,n.set("#ffffff"));this.nextPuff=0,this._m=new le,this._q=new Oe,this._s=new C,this._zero=new le().makeScale(0,0,0);for(let i=0;i<this.max;i++)this.mesh.setMatrixAt(i,this._zero);for(let i=0;i<this.puffMax;i++)this.puffMesh.setMatrixAt(i,this._zero)}confetti(t,e=80,n=9,i=null){let r=new Dt;for(let o=0;o<e;o++){let a=this.next;this.next=(this.next+1)%this.max;let l=this.p[a];l.alive=!0,l.pos.copy(t);let c=Math.random()*Math.PI*2,f=Math.random()*.9+.1;l.vel.set(Math.cos(c)*n*f,n*(.5+Math.random()*.9),Math.sin(c)*n*f),l.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),l.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),l.life=3+Math.random()*2,l.scale=1+Math.random()*.8,i?this.mesh.setColorAt(a,r.set(i[o%i.length])):this.mesh.setColorAt(a,r.set(Dl[Math.random()*Dl.length|0]))}this.mesh.instanceColor.needsUpdate=!0}puff(t,e,n=1,i=.6,r="#ffffff",o=0){let a=this.nextPuff;this.nextPuff=(this.nextPuff+1)%this.puffMax;let l=this.puffs[a];l.alive=!0,l.pos.copy(t),l.vel.copy(e),l.life=i,l.max=i,l.size=n,l.grav=o,this.puffMesh.setColorAt(a,new Dt(r)),this.puffMesh.instanceColor.needsUpdate=!0}dust(t,e=6,n="#e8e0cc"){for(let i=0;i<e;i++)this.puff(t,new C((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),.4+Math.random()*.4,.5,n)}splash(t){for(let e=0;e<14;e++)this.puff(t,new C((Math.random()-.5)*4,4+Math.random()*5,(Math.random()-.5)*4),.25+Math.random()*.3,.9,"#bff3ff",14)}update(t,e){let n=this._m,i=this._q,r=this._s;for(let o=0;o<this.max;o++){let a=this.p[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.mesh.setMatrixAt(o,this._zero);continue}a.vel.y-=9*t,a.vel.multiplyScalar(1-2.2*t),a.vel.x+=Math.sin(a.life*7+o)*3*t,a.pos.addScaledVector(a.vel,t);let l=e(a.pos.x,a.pos.z,a.pos.y);a.pos.y<l+.02&&(a.pos.y=l+.02,a.vel.set(0,0,0),a.spin.multiplyScalar(.8)),a.rot.x+=a.spin.x*t,a.rot.y+=a.spin.y*t,a.rot.z+=a.spin.z*t,i.setFromEuler(a.rot);let c=a.scale*Math.min(1,a.life*2);r.set(c,c,c),n.compose(a.pos,i,r),this.mesh.setMatrixAt(o,n)}this.mesh.instanceMatrix.needsUpdate=!0,i.identity();for(let o=0;o<this.puffMax;o++){let a=this.puffs[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.puffMesh.setMatrixAt(o,this._zero);continue}a.vel.y-=a.grav*t,a.vel.multiplyScalar(1-1.5*t),a.pos.addScaledVector(a.vel,t);let l=a.life/a.max,c=a.size*(.4+(1-l)*1.2)*Math.min(1,l*3);r.set(c,c,c),n.compose(a.pos,i,r),this.puffMesh.setMatrixAt(o,n)}this.puffMesh.instanceMatrix.needsUpdate=!0}};var Ne={kiesel:{name:"Kiesel",icon:"\u{1FAA8}",color:"#b5b5b5",trail:null,desc:"unbegrenzt"},eis:{name:"Eisstein",icon:"\u{1F9CA}",color:"#9be7ff",trail:"#d8f6ff",desc:"friert 2 s ein"},klebe:{name:"Klebestein",icon:"\u{1F36F}",color:"#f2a33a",trail:"#ffd08a",desc:"halb so schnell"},magnet:{name:"Magnetstein",icon:"\u{1F9F2}",color:"#e63946",trail:"#ff9aa2",desc:"zielsuchend"}},Ii=["kiesel","eis","klebe","magnet"],Td=2,Rd=1,Ad=6,Cd=28,Pd=5;var E_=4.5,zs=14,S_=18;function Id(s,t,e,n,i=zs){let r=t.x,o=t.z,a=Math.hypot(r,o);if(e!==0&&a>.01){let l=e*S_;t.x+=-o/a*l*n,t.z+=r/a*l*n;let c=Math.hypot(t.x,t.z);t.x*=a/c,t.z*=a/c}t.y-=i*n,s.addScaledVector(t,n)}var Ul=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.list=[],this.stoneGeo=new fe(.11,8,6),this.stoneMat=new Kt({color:"#b5b5b5",roughness:.8}),this.foamGeo=new fe(.26,12,8),this.foamMats=["#ff70a6","#ff9f1c","#c77dff","#70d6ff"].map(r=>new Kt({color:r,roughness:.6})),this.trailGeo=new _e,this.kindMats={};for(let r of Object.keys(Ne))this.kindMats[r]=new Kt({color:Ne[r].color,roughness:r==="eis"?.1:.7,emissive:r==="kiesel"?"#000000":Ne[r].color,emissiveIntensity:.35});this.energyGeo=new xn(.06,.7,2,6),this.energyGeo.rotateX(Math.PI/2),this.energyMats={blitz:new be({color:"#bff8ff"}),pistolR:new be({color:"#ff7be3"}),pistolL:new be({color:"#7ff0ff"}),hyper:new be({color:"#ffd84a"}),mini:new be({color:"#ffb347"})},this.homing=null,this.assist=null}spawn(t,e,n,i=0,r=zs){let o=t==="player",a=new O(o?this.stoneGeo:this.foamGeo,o?this.stoneMat:this.foamMats[Math.random()*this.foamMats.length|0]);a.castShadow=!0,a.position.copy(e),this.scene.add(a);let l={owner:t,pos:e.clone(),vel:n.clone(),curve:i,grav:r,mesh:a,life:6,start:e.clone(),dead:!1,trailT:0,damage:1};return this.list.push(l),l}setEnergy(t,e,n){t.mesh.geometry=this.energyGeo,t.mesh.material=this.energyMats[e],t.mesh.castShadow=!1,t.energy=!0,t.bounces=n,t.life=1.4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setGrenade(t,e){this.grenadeGeo||(this.grenadeGeo=new fe(.16,10,8),this.grenadeGeo.scale(1,1.2,1),this.grenadeMat=new de({color:"#4f6b2e"})),t.mesh.geometry=this.grenadeGeo,t.mesh.material=this.grenadeMat,t.rocket=!0,t.grenade=!0,t.bounces=6,t.life=e,t.trailColor="#ffd166"}setRocket(t){this.rocketGeo||(this.rocketGeo=new xn(.09,.45,3,8),this.rocketGeo.rotateX(Math.PI/2),this.rocketMat=new be({color:"#ff7bf2"})),t.mesh.geometry=this.rocketGeo,t.mesh.material=this.rocketMat,t.mesh.castShadow=!1,t.rocket=!0,t.trailColor="#d9d4cc",t.life=4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setFart(t){this.fartGeo||(this.fartGeo=new fe(.32,10,8),this.fartMat=new de({color:"#9bd65a",emissive:"#4f7a1e",emissiveIntensity:.4,transparent:!0,opacity:.85})),t.mesh.geometry=this.fartGeo,t.mesh.material=this.fartMat,t.mesh.castShadow=!1,t.fart=!0,t.trailColor="#b5e07a"}setStone(t,e){t.stone=e,t.mesh.material=this.kindMats[e],e!=="kiesel"&&(t.mesh.scale.setScalar(1.4),t.trailColor=Ne[e].trail)}update(t,e){let i=t/4;for(let r of this.list){if(r.dead)continue;r.life-=t;let o=r.stone==="magnet"&&this.homing,a=!o&&r.owner==="player"&&this.assist;if(o||a){let l=o?this.homing(r):this.assist(r);if(l){let c=r.vel.length(),f=r.vel.clone().normalize(),d=l.clone().sub(r.pos).normalize(),h=f.angleTo(d),u=(o?Pd:E_)*t;if(h>1e-4){let p=Math.min(1,u/h);f.lerp(d,p).normalize(),r.vel.copy(f.multiplyScalar(c))}}}for(let l=0;l<4&&!r.dead;l++){let c=r.pos.x,f=r.pos.y,d=r.pos.z;if(Id(r.pos,r.vel,r.curve,i,r.grav),e(r)){r.dead=!0;break}let h=this.world.collision,u=h.pointBlocked(r.pos.x,r.pos.y,r.pos.z);if(u&&r.bounces>0&&u.tag!=="trampoline"){let p=h.pointBlocked(r.pos.x,f,d),x=h.pointBlocked(c,r.pos.y,d),m=h.pointBlocked(c,f,r.pos.z);p&&(r.vel.x=-r.vel.x),x&&(r.vel.y=-r.vel.y),m&&(r.vel.z=-r.vel.z),!p&&!x&&!m&&r.vel.multiplyScalar(-1),r.grenade&&(r.vel.multiplyScalar(.45),r.vel.length()<1.5&&(r.vel.set(0,0,0),r.grav=0)),r.pos.set(c,f,d),r.bounces--,r.mesh.lookAt(r.pos.clone().add(r.vel)),Math.random()<.5&&this.particles.puff(r.pos,new C(0,.5,0),.12,.25,"#bff8ff");continue}if(u){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.dust(r.pos,5),r.owner==="player"&&this.audio.thud(0),u.tag==="trampoline"&&u.data&&(u.data.mesh.userData.wobble=1);break}if(r.pos.y<We&&this.world.isInWater(r.pos.x,r.pos.y,r.pos.z)){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.splash(new C(r.pos.x,We,r.pos.z));break}}if(r.life<=0&&!r.dead&&(r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r)),r.mesh.position.copy(r.pos),!r.energy&&r.owner==="player"&&(r.curve!==0||r.sniper||r.trailColor)&&(r.trailT-=t,r.trailT<=0)){r.trailT=r.sniper?.008:.03;let l=r.sniper?"#ffffff":r.trailColor||(r.curve>0?"#ffd166":"#8ecae6");this.particles.puff(r.pos,new C(0,.3,0),r.sniper?.08:r.fart?.35:r.rocket?.3:.12,r.sniper?.25:r.fart?.7:r.rocket?.8:.35,l)}}for(let r=this.list.length-1;r>=0;r--)this.list[r].dead&&(this.scene.remove(this.list[r].mesh),this.list.splice(r,1))}clear(){for(let t of this.list)this.scene.remove(t.mesh);this.list.length=0}},Fl=class{constructor(t){this.n=70,this.dots=new Je(new fe(.07,6,4),new be({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!0}),this.n),this.dots.frustumCulled=!1,this.dots.instanceMatrix.setUsage(Fs);let e=new Dt;for(let n=0;n<this.n;n++)this.dots.setColorAt(n,e.set("#ffffff"));t.add(this.dots),this.ring=new O(new Wi(.55,.8,32),new be({color:"#ffe74c",transparent:!0,opacity:.9,side:we,depthTest:!1})),this.ring.renderOrder=5,t.add(this.ring),this.visible=!1,this.m=new le,this.zero=new le().makeScale(0,0,0),this.hitEnemy=null,this.setVisible(!1)}setVisible(t){this.visible=t,this.dots.visible=t,this.ring.visible=t}update(t,e,n,i,r,o,a=zs){let l=t.clone(),c=e.clone(),f=1/60,d=0,h=0,u=null;this.hitEnemy=null;let p=new Dt,x=1/4;for(h=0;h<300;h++){for(let y=0;y<4;y++)Id(l,c,n,f*x,a);let m=r(l);if(m){u=l.clone(),this.hitEnemy=m;break}if(i.collision.pointBlocked(l.x,l.y,l.z)||l.y<We&&i.isInWater(l.x,l.y,l.z)){u=l.clone();break}if(h%3===0&&d<this.n){let v=((h/3-o*8)%4+4)%4<1?1.5:1;this.m.makeScale(v,v,v).setPosition(l),this.dots.setMatrixAt(d,this.m),this.dots.setColorAt(d,p.set(n===0?"#ffffff":n>0?"#ffd166":"#8ecae6")),d++}}for(let m=d;m<this.n;m++)this.dots.setMatrixAt(m,this.zero);if(this.dots.instanceMatrix.needsUpdate=!0,this.dots.instanceColor&&(this.dots.instanceColor.needsUpdate=!0),u){this.ring.visible=this.visible,this.ring.position.copy(u);let m=i.collision.groundAt(u.x,u.z,u.y+.3,.5).h;Math.abs(m-u.y)<.5?(this.ring.position.y=m+.08,this.ring.rotation.set(-Math.PI/2,0,0)):this.ring.lookAt(t),this.ring.material.color.set(this.hitEnemy?"#ff3d3d":"#ffe74c");let g=this.hitEnemy?1.3+Math.sin(o*12)*.2:1;this.ring.scale.set(g,g,g)}else this.ring.visible=!1;return u}};function ks(s){return new Kt({color:s,roughness:.32,metalness:0})}function De(s,t=.75,e={}){return new Kt({color:s,roughness:t,...e})}function io(s,t,e){let n=new se;return n.position.set(s,t,e),n}function Ld(){let s=new se,t=new se;s.add(t);let e=De("#f1c27d",.6),n=De("#1f5fbf",.85),i=De("#ffcd00",.6),r=De("#6b5a45"),o=De("#4a3020",.7),a=De("#f0cf6a",.75),l=De("#5a3a22",.6),c=De("#e0b84a",.3,{metalness:.7}),f=De("#123f8c",.9,{side:we}),d=pt=>{let yt=io(pt,.9,0),mt=new O(new xn(.11,.42,4,8),r);mt.position.y=-.33;let bt=new O(new Xt(.13,.14,.36,10),o);bt.position.y=-.7;let Gt=new O(new fe(.13,10,8),o);Gt.scale.set(1,.6,1.4),Gt.position.set(0,-.84,.08);let Ft=new O(new Ee(.14,.035,6,14),o);return Ft.rotation.x=Math.PI/2,Ft.position.y=-.52,yt.add(mt,bt,Gt,Ft),yt},h=d(-.14),u=d(.14),p=new O(new Xt(.28,.34,.66,16),n);p.position.y=1.28;let x=new O(new Xt(.35,.46,.34,16,1,!0),n);x.position.y=.86;let m=new O(new Ee(.46,.025,6,24),i);m.rotation.x=Math.PI/2,m.position.y=.69;let g=new O(new Ee(.2,.05,8,18),i);g.rotation.x=Math.PI/2,g.position.y=1.6;let y=new O(new Xt(.355,.355,.09,16),l);y.position.y=1;let v=new O(new te(.12,.1,.04),c);v.position.set(0,1,.35);let M=new O(new te(.16,.18,.12),l);M.position.set(-.3,.9,.18),M.rotation.y=-.5;let E=new O(new te(.07,.8,.02),l);E.position.set(0,1.3,.3),E.rotation.z=.7;let b=pt=>{let yt=io(pt,1.52,0),mt=new O(new xn(.09,.3,4,8),n);mt.position.y=-.2;let bt=new O(new xn(.075,.26,4,8),e);bt.position.y=-.48;let Gt=new O(new fe(.09,10,8),l);return Gt.position.y=-.66,yt.add(mt,bt,Gt),yt},_=b(-.38),w=b(.38),D=new O(new fe(.27,20,16),e);D.position.y=1.88,D.scale.set(1,1.05,1);let P=new O(new fe(.29,18,12,0,Math.PI*2,0,Math.PI*.52),a);P.position.set(0,1.9,-.02),P.rotation.x=-.25;let U=new O(new fe(.27,14,10),a);U.scale.set(1,1,.7),U.position.set(0,1.84,-.1);let G=new $e(.07,.22,6),X=[];for(let pt=-2;pt<=2;pt++){let yt=new O(G,a);yt.position.set(pt*.08,2.08,.2),yt.rotation.set(1.9,0,pt*.25),X.push(yt)}let L=new be({color:"#2a1d14"}),Y=new O(new fe(.035,8,6),L),K=Y.clone();Y.position.set(-.095,1.9,.245),K.position.set(.095,1.9,.245);let q=new te(.09,.02,.02),xt=new O(q,a),tt=new O(q,a);xt.position.set(-.095,1.96,.245),tt.position.set(.095,1.96,.245);let at=new O(new fe(.035,8,6),e);at.position.set(0,1.85,.27);let dt=new O(new Ee(.05,.012,4,10,Math.PI),L);dt.position.set(0,1.79,.245),dt.rotation.z=Math.PI;let Ut=new Ze(.5,.85,2,6);Ut.translate(0,-.42,0);let _t=new O(Ut,f),B=io(0,1.62,-.3);B.add(_t),B.rotation.x=.12;let lt=new O(new fe(.16,10,8),l);return lt.position.set(.25,.95,-.3),t.add(h,u,p,x,m,g,y,v,M,E,_,w,D,P,U,...X,Y,K,xt,tt,at,dt,B,lt),s.traverse(pt=>{pt.isMesh&&(pt.castShadow=!0)}),s.userData={inner:t,legL:h,legR:u,armL:_,armR:w,cape:B,flashMats:[n,e]},s}function Dd(s={}){let t=new se,e=new se;t.add(e);let n=De(s.skin||"#e9b48f",.6),i=De(s.cloth||"#5d6b3f",.85),r=De(s.pants||"#3d4530",.85),o=De("#2b2420",.7),a=De(s.helmet||"#56603a",.55),l=De("#3a2c1e",.7),c=L=>{let Y=io(L,.62,0),K=new O(new xn(.1,.34,4,8),r);K.position.y=-.26;let q=new O(new te(.2,.16,.3),o);return q.position.set(0,-.56,.05),Y.add(K,q),Y},f=c(-.13),d=c(.13),h=new O(new Xt(.25,.27,.62,12),i);h.position.y=.95;let u=new O(new Xt(.275,.275,.08,12),l);u.position.y=.68;let p=L=>{let Y=io(L,1.2,0),K=new O(new xn(.075,.36,4,8),i);K.position.y=-.24;let q=new O(new fe(.08,8,6),De("#3a3a32",.8));return q.position.y=-.48,Y.add(K,q),Y},x=p(-.36),m=p(.36);x.rotation.z=-.35,m.rotation.z=.35;let g=new O(new Xt(.08,.09,.12,8),n);g.position.y=1.31;let y=new O(new fe(.21,16,12),n);y.scale.set(1,1.08,1),y.position.y=1.5;let v=new be({color:"#1d1d1d"}),M=new O(new fe(.03,8,6),v),E=M.clone();M.position.set(-.075,1.53,.19),E.position.set(.075,1.53,.19);let b=new O(new te(.2,.025,.02),De("#3a2a1e"));b.position.set(0,1.585,.2);let _=new se,w=new O(new fe(.25,16,10,0,Math.PI*2,0,Math.PI/2),a),D=new O(new Xt(.3,.3,.035,18),a);if(_.add(w,D),_.position.y=1.6,s.plume){let L=new O(new $e(.07,.35,8),De(s.plume,.6));L.position.y=.38,_.add(L)}let P=new se,U=new O(new Xt(.035,.035,.3,8),De("#2f2f2f",.8)),G=new O(new xn(.08,.45,4,10),De(s.foam||"#ff7b3a",.7));G.position.y=-.36,P.add(U,G),P.position.set(0,-.56,.12),P.rotation.x=1.25,m.add(P),e.add(f,d,h,u,x,m,g,y,M,E,b,_);let X=(s.chambers||[]).map(L=>{let Y=new Kt({color:L.color||"#c9b26b",roughness:.3}),K=new O(new fe(L.r*.92,20,14),Y);K.position.set(L.pos[0],L.pos[1]+.15,L.pos[2]),K.scale.set(1,.95,.85);let q=new O(new Ee(L.r*.9,L.r*.08,6,24),De("#2b2b2b",.5));return q.rotation.x=Math.PI/2,K.add(q),e.add(K),{mesh:K,mat:Y,local:new C(L.pos[0],L.pos[1]+.15,L.pos[2]),r:L.r,hp:L.hp||1,maxHp:L.hp||1,alive:!0,wobble:0}});return t.traverse(L=>{L.isMesh&&(L.castShadow=!0)}),t.userData={inner:e,legL:f,legR:d,armL:x,armR:m,hat:_,chambers:X,flashMats:X.map(L=>L.mat)},t}function Nd(s="#ffbe0b"){let t=new se,e=new O(new Ee(1.6,.45,12,32),ks(s));e.rotation.x=Math.PI/2,e.scale.set(1.5,1,1),e.position.y=.45;let n=new O(new Xt(1.7,1.7,.1,24),ks("#333333"));n.scale.set(1.5,1,1),n.position.y=.15;let i=new O(new Ee(1.6,.47,6,32,Math.PI*2),ks("#ffffff"));return i.rotation.x=Math.PI/2,i.scale.set(1.5,1,.15),i.position.y=.45,t.add(e,n,i),t.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),t}function Ud(){let s=new se,t=new O(new fe(4,28,18),ks("#c77dff"));t.scale.set(2.4,1,1),t.position.y=6;let e=new O(new Ee(4.02,.25,8,40),ks("#ffe74c"));e.rotation.y=Math.PI/2,e.position.y=6;let n=ks("#ff70a6");for(let[r,o]of[[0,0],[0,Math.PI/2]]){let a=new O(new te(2.5,3.2,.3),n);a.position.set(-9,6,0),a.rotation.x=o,s.add(a)}let i=new O(new te(3.2,.9,2),De("#8b5e34"));i.position.y=.45,s.add(t,e,i);for(let r of[-1.4,1.4])for(let o of[-.9,.9]){let a=new _e().setFromPoints([new C(r,.9,o),new C(r*1.5,2.5,o*1.5)]);s.add(new Gi(a,new Si({color:"#333"})))}return s.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),s.userData={hull:t},s}function Fd(s,t=1){return new Kt({color:s,emissive:s,emissiveIntensity:t,roughness:.3})}function Hd(){let s=new se,t=new Kt({color:"#8a5a2b",roughness:.8}),e=new Kt({color:"#8fd14f",roughness:.4}),n=new Kt({color:"#c9a227",metalness:.7,roughness:.3}),i=new O(new Xt(.08,.11,.6,12,1,!0),t);i.rotation.x=Math.PI/2,i.position.z=.3,i.material.side=we;let r=new O(new Ee(.1,.025,6,14),n);r.position.z=.6;let o=new O(new fe(.17,14,10),e);o.scale.set(1,.85,1.2),o.position.z=-.08;let a=new O(new Ee(.11,.02,6,14),n);a.position.z=.03;let l=new O(new te(.06,.16,.08),t);return l.position.set(0,-.14,.12),l.rotation.x=-.3,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function Bd(){let s=new se,t=new Kt({color:"#ffd54a",metalness:.8,roughness:.25,emissive:"#7a5600",emissiveIntensity:.4}),e=new Kt({color:"#ffffff",emissive:"#7df9ff",emissiveIntensity:2.2}),n=new O(new te(.1,.13,.36),t);n.position.z=.1;let i=new O(new Xt(.04,.05,.3,10),t);i.rotation.x=Math.PI/2,i.position.set(0,.02,.38);let r=new O(new Xt(.03,.03,.32,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.075,.12);let o=["#ff4d6d","#ffd23f","#4cd964","#3ec5ff","#b06bff"].map((l,c)=>{let f=new O(new Ee(.06,.012,6,14),new Kt({color:l,emissive:l,emissiveIntensity:1.5}));return f.position.set(0,.02,.27+c*.05),f}),a=new O(new te(.07,.18,.09),t);return a.position.set(0,-.12,-.02),a.rotation.x=-.25,s.add(n,i,r,...o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Hl(){return{shell:new Kt({color:"#1c1f2b",metalness:.6,roughness:.3}),gold:new Kt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),glow:new Kt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8})}}function Sh(s=!1){let t=new se,{shell:e,gold:n}=Hl(),i=s?new Kt({color:"#ff8a2a",emissive:"#ff4a00",emissiveIntensity:1.8}):Hl().glow,r=new O(new te(.1,.15,.7),e);r.position.z=.1;let o=new O(new Xt(.03,.04,1.4,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.1);let a=new O(new te(.1,.07,.16),n);a.position.set(0,.02,1.82);let l=new O(new Xt(.065,.065,.55,14),e);l.rotation.x=Math.PI/2,l.position.set(0,.17,.12);let c=new O(new Pn(.062,16),i);c.position.set(0,.17,.4);let f=[-.12,.36].map(g=>{let y=new O(new Ee(.07,.014,6,16),n);return y.position.set(0,.17,g),y}),d=[-.055,.055].map(g=>{let y=new O(new te(.012,.02,.65),i);return y.position.set(g,0,.1),y}),h=[.7,1,1.3].map(g=>{let y=new O(new Ee(.045,.012,6,14),n);return y.position.set(0,.02,g),y}),u=new O(new te(.09,.16,.36),e);u.position.set(0,-.02,-.4);let p=new O(new te(.1,.18,.04),n);p.position.set(0,-.02,-.6);let x=new O(new te(.07,.17,.09),e);x.position.set(0,-.14,-.05),x.rotation.x=-.25;let m=[-1,1].map(g=>{let y=new O(new Xt(.012,.012,.3,5),e);return y.position.set(g*.06,-.13,.62),y.rotation.z=g*.35,y});if(t.add(r,o,a,l,c,...f,...d,...h,u,p,x,...m),s){let g=new O(new Xt(.11,.11,.14,14),i);g.rotation.z=Math.PI/2,g.position.set(0,-.13,.22);let y=new O(new $e(.05,.12,10),i);y.rotation.x=Math.PI/2,y.position.set(0,.02,1.96),t.add(g,y)}return t.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),t}function Od(){let s=new se,{shell:t,gold:e,glow:n}=Hl(),i=new O(new Xt(.1,.1,1.2,14),t);i.rotation.x=Math.PI/2,i.position.z=.25;let r=new O(new Xt(.13,.1,.16,14),e);r.rotation.x=Math.PI/2,r.position.z=.88;let o=new O(new Ee(.115,.02,6,18),n);o.position.z=.96;let a=new O(new $e(.08,.28,12),n);a.rotation.x=Math.PI/2,a.position.z=1.08;let l=new O(new Xt(.1,.14,.14,14),e);l.rotation.x=Math.PI/2,l.position.z=-.38;let c=[0,.3,.6].map(h=>{let u=new O(new Ee(.105,.015,6,18),n);return u.position.z=h,u}),f=new O(new te(.05,.1,.16),t);f.position.set(.11,.1,.35);let d=new O(new te(.07,.17,.09),t);return d.position.set(0,-.17,.05),d.rotation.x=-.25,s.add(i,r,o,a,l,...c,f,d),s.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),s}function zd(){let s=new se,t=new Kt({color:"#2f5fb0",roughness:.7}),e=new Kt({color:"#c9ccd2",metalness:.7,roughness:.3}),n=new Kt({color:"#ffcf4a",emissive:"#a87400",emissiveIntensity:.3}),i=new O(new Xt(.55,.55,.07,28),t),r=new O(new Ee(.55,.045,8,32),e);r.rotation.x=Math.PI/2;let o=new O(new fe(.14,16,10,0,Math.PI*2,0,Math.PI/2),e);o.position.y=.035,s.add(i,r,o);for(let a=0;a<8;a++){let l=a/8*Math.PI*2,c=new O(new te(.06,.02,.22),n);c.position.set(Math.sin(l)*.3,.045,Math.cos(l)*.3),c.rotation.y=l,s.add(c)}return s.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),s}function bh(s=!1){let t=new se,e=s?Hl():null,n=e?e.shell:new Kt({color:"#2b2f36",metalness:.7,roughness:.3}),i=e?e.gold:new Kt({color:"#8d96a3",metalness:.8,roughness:.25}),r=e?e.glow:new Kt({color:"#ff8a1f",emissive:"#ff6a00",emissiveIntensity:.6}),o=new O(new te(.2,.22,.5),n);o.position.z=.05;let a=new O(new te(.16,.18,.22),r);a.position.set(-.16,-.04,0);let l=new O(new Ee(.08,.018,6,14,Math.PI),n);l.position.set(0,.13,.05),l.rotation.y=Math.PI/2;let c=new O(new te(.07,.17,.09),n);c.position.set(0,-.16,-.08),c.rotation.x=-.25;let f=new se;f.position.z=.3;for(let d=0;d<6;d++){let h=d/6*Math.PI*2,u=new O(new Xt(.022,.022,.8,8),i);u.rotation.x=Math.PI/2,u.position.set(Math.cos(h)*.06,Math.sin(h)*.06,.4),f.add(u)}for(let d of[.1,.55,.78]){let h=new O(new Xt(.095,.095,.05,14),n);h.rotation.x=Math.PI/2,h.position.z=d,f.add(h)}return t.add(o,a,l,c,f),t.userData.spin=f,t.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),t}function kd(){let s=new se,t=new Kt({color:"#1c1f2b",metalness:.6,roughness:.3}),e=new Kt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),n=new Kt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8}),i=new O(new te(.11,.16,.62),t);i.position.z=.12;let r=new O(new Xt(.035,.045,1,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,.9);let o=new O(new Xt(.06,.05,.12,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.42);let a=[.55,.75,.95].map(x=>{let m=new O(new Ee(.055,.014,6,16),n);return m.position.set(0,.02,x),m}),l=new O(new Xt(.05,.05,.42,12),t);l.rotation.x=Math.PI/2,l.position.set(0,.15,.12);let c=new O(new Pn(.048,14),n);c.position.set(0,.15,.335);let f=new O(new te(.012,.02,.55),e);f.position.set(-.058,0,.12);let d=f.clone();d.position.x=.058;let h=new O(new te(.09,.14,.3),t);h.position.set(0,-.03,-.32);let u=new O(new te(.07,.17,.09),t);u.position.set(0,-.14,-.02),u.rotation.x=-.25;let p=new O(new te(.06,.16,.1),n);return p.position.set(0,-.13,.2),s.add(i,r,o,...a,l,c,f,d,h,u,p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Gd(){let s=new se,t=new Kt({color:"#e9eef5",metalness:.4,roughness:.25}),e=new Kt({color:"#202833",metalness:.6,roughness:.35}),n=Fd("#3ee8ff",1.4),i=new O(new te(.16,.2,.75),t);i.position.z=.15;let r=new O(new te(.1,.06,.6),e);r.position.set(0,.13,.15);let o=new O(new Xt(.05,.065,.5,12),e);o.rotation.x=Math.PI/2,o.position.z=.75;let a=new O(new Ee(.085,.022,8,18),n);a.position.z=.62;let l=a.clone();l.position.z=.78;let c=a.clone();c.position.z=.94;let f=new O(new te(.012,.05,.6),n);f.position.set(-.085,0,.15);let d=f.clone();d.position.x=.085;let h=new O(new Xt(.06,.06,.2,12),n);h.position.set(0,-.15,.05);let u=new O(new te(.08,.2,.1),e);u.position.set(0,-.14,-.12),u.rotation.x=-.3;let p=new O(new te(.12,.16,.3),t);return p.position.set(0,-.03,-.35),s.add(i,r,o,a,l,c,f,d,h,u,p),s.userData.muzzle=new C(0,0,1.02),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function wh(s="#ff4fd8"){let t=new se,e=new Kt({color:"#f2f4f8",metalness:.4,roughness:.25}),n=new Kt({color:"#232a35",metalness:.6,roughness:.35}),i=Fd(s,1.5),r=new O(new te(.1,.13,.36),e);r.position.z=.1;let o=new O(new Xt(.035,.045,.12,10),i);o.rotation.x=Math.PI/2,o.position.z=.32;let a=new O(new Ee(.06,.015,8,16),i);a.position.z=.22;let l=new O(new te(.012,.05,.28),i);l.position.set(0,.085,.1);let c=new O(new te(.07,.16,.09),n);return c.position.set(0,-.11,-.02),c.rotation.x=-.25,t.add(r,o,a,l,c),t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}function Vd(){let s=new se,t=new Kt({color:"#2b2f3a",metalness:.5,roughness:.4}),e=new Kt({color:"#c9a227",metalness:.8,roughness:.3}),n=new Kt({color:"#c7b6ff",emissive:"#8b5cff",emissiveIntensity:1.6,metalness:.3,roughness:.2}),i=new O(new Xt(.03,.035,1.7,8),t);i.rotation.x=Math.PI/2,i.position.z=.55;let r=new O(new fe(.05,10,8),e);r.position.z=-.3;let o=new O(new Xt(.05,.05,.1,10),e);o.rotation.x=Math.PI/2,o.position.z=1.38;let a=new O(new Ee(.42,.045,6,20,Math.PI*.62),n);return a.scale.set(1,1,.35),a.rotation.set(0,Math.PI/2,0),a.position.set(0,-.42,1.38),s.add(i,r,o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Wd(){let s=new se,t=new Kt({color:"#dfe6ee",metalness:.85,roughness:.25}),e=new Kt({color:"#c9a227",metalness:.7,roughness:.35}),n=new Kt({color:"#2f6f9f",roughness:.8}),i=new O(new Xt(.035,.035,.2,8),n);i.rotation.x=Math.PI/2;let r=new O(new fe(.05,10,8),e);r.position.z=-.12;let o=new O(new te(.3,.05,.05),e);o.position.z=.11;let a=new O(new te(.07,.018,.85),t);a.position.z=.56;let l=new O(new $e(.05,.14,4),t);return l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.scale.set(1,1,.26),l.position.z=1.05,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function Xd(){let s=new se,t=new Kt({color:"#8a5a2b",roughness:.8}),e=new O(new Xt(.035,.04,.28,8),t);e.position.y=-.14;let n=new O(new Xt(.03,.035,.24,8),t);n.position.set(-.07,.09,0),n.rotation.z=.5;let i=n.clone();i.position.x=.07,i.rotation.z=-.5,s.add(e,n,i);let r=new C(-.13,.19,0),o=new C(.13,.19,0),a=new _e().setFromPoints([r,new C(0,.19,0),o]),l=new Gi(a,new Si({color:"#ff3d7f",linewidth:2}));s.add(l);let c=new O(new fe(.06,8,6),new Kt({color:"#5b3a1e"}));c.position.set(0,.19,0),s.add(c);let f=new O(new fe(.07,8,6),new Kt({color:"#9c9c9c",roughness:.9}));return c.add(f),s.userData={band:l,bandGeo:a,pouch:c,tipL:r,tipR:o,stone:f},s.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),s}function qd(s,t){let e=s.userData,n=-.05-t*.55;e.pouch.position.set(0,.19-t*.05,n);let i=e.bandGeo.attributes.position.array;i[3]=0,i[4]=.19-t*.05,i[5]=n,e.bandGeo.attributes.position.needsUpdate=!0,e.stone.visible=t>.02}function Yd(s){let t=new se,e=[];for(let M=0;M<=24;M++){let E=M/24,b=E*Math.PI,_=Math.max(Math.sin(b)*6.2*(.7+.3*E),E<.35?1:.01),w=-Math.cos(b)*7.5;e.push(new Ct(_,w))}let n=new Ir(e,32),i=new O(n,new Kt({map:id(s),roughness:.55,side:we}));i.position.y=13.5,t.add(i);let r=new Kt({map:Sl(),roughness:.9}),o=new O(new te(2.4,1.2,2.4),r);o.position.y=.6,t.add(o);let a=new O(new Ee(1.7,.1,6,4),new Kt({color:"#6b4423"}));a.rotation.x=Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=1.2,t.add(a);let l=new Si({color:"#4a3b2a"});for(let[M,E]of[[-1.15,-1.15],[1.15,-1.15],[1.15,1.15],[-1.15,1.15]]){let b=new _e().setFromPoints([new C(M,1.2,E),new C(M*1.8,6.4,E*1.8)]);t.add(new Gi(b,l))}let c=new O(new Xt(.35,.35,.5,12),new Kt({color:"#9aa0a6",metalness:.7,roughness:.3}));c.position.y=4.2,t.add(c);let f=new O(new $e(.4,1.6,10),new be({color:"#ffb703",transparent:!0,opacity:.85}));f.position.y=5.2,f.visible=!1,t.add(f);let d=b_(1.3);d.position.set(0,1,-1.6),t.add(d);let h=d.userData.fan,u=new Kt({color:"#4a5560",metalness:.8,roughness:.35}),p=new se;p.position.set(0,1.45,1.35);let x=new O(new Xt(.28,.34,.3,14),u),m=new se;m.position.y=.25;let g=new O(new Xt(.13,.17,1.6,14),u);g.rotation.x=Math.PI/2,g.position.z=.7;let y=new O(new Ee(.16,.05,8,16),new Kt({color:"#ffd23f",metalness:.6,roughness:.4}));y.position.z=1.5;let v=new O(new fe(.24,12,10),u);return m.add(g,y,v),p.add(x,m),t.add(p),t.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),t.userData={env:i,flame:f,blower:d,fan:h,cannon:p,cannonPitch:m,muzzleLocal:new C(0,0,1.6),nozzleLocal:new C(0,1,-5.2)},t}function $d(){let s=new As;s.moveTo(0,-.35),s.bezierCurveTo(-.1,-.2,-.45,-.05,-.4,.18),s.bezierCurveTo(-.35,.4,-.08,.4,0,.22),s.bezierCurveTo(.08,.4,.35,.4,.4,.18),s.bezierCurveTo(.45,-.05,.1,-.2,0,-.35);let t=new Pr(s,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});t.center();let e=new O(t,new Kt({color:"#ff2e63",roughness:.3,emissive:"#5a0010"}));e.castShadow=!0;let n=new se;return n.add(e),e.position.y=1,e.scale.setScalar(1.3),n}function b_(s=1){let t=new se,e=new Kt({color:"#d7261e",roughness:.45}),n=new Kt({color:"#1e1e1e",roughness:.5}),i=new Kt({color:"#3a3a3a",roughness:.6}),r=new O(new te(.5,.55,.9),e),o=new O(new Xt(.33,.33,.52,20),e);o.rotation.z=Math.PI/2,o.position.set(0,-.08,.15);let a=new O(new Xt(.2,.2,.54,16),i);a.rotation.z=Math.PI/2,a.position.copy(o.position);let l=new O(new Ee(.28,.06,8,16,Math.PI*1.1),e);l.rotation.y=Math.PI/2,l.position.set(0,.25,.35);let c=new O(new Xt(.07,.07,.36,10),n);c.rotation.x=Math.PI/2,c.position.set(0,.52,.38);let f=new O(new te(.42,.18,.5),n);f.position.set(0,-.36,.42);let d=new O(new Xt(.1,.15,2.2,16),n);d.rotation.x=Math.PI/2,d.position.z=-1.5;let h=new O(new Xt(.17,.17,.12,16),n);h.rotation.x=Math.PI/2,h.position.z=-.45;let u=new O(new Ee(.11,.03,6,16),n);u.position.z=-2.6;let p=new O(new te(.56,.3,.05),new Kt({color:"#555"}));return p.rotation.y=Math.PI/2,p.position.copy(o.position),t.add(r,o,a,l,c,f,d,h,u,p),t.scale.setScalar(s),t.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),t.userData={fan:p,nozzle:new C(0,0,-2.7)},t}var w_=30,T_=10.5,R_=9.5,A_=48,C_=64,so=.3,P_=.45,I_=2.2,Zd=.55,Bl=class{constructor(t,e,n,i){this.world=e,this.audio=n,this.particles=i,this.model=Ld(),t.add(this.model),this.sling=Xd(),this.model.userData.armR.add(this.sling),this.sling.position.set(0,-.72,.06),this.sword=Wd(),this.model.userData.armR.add(this.sword),this.sword.position.set(0,-.72,.08),this.sword.rotation.x=.52,this.weapon="sword",this.rifle=Gd(),this.rifle.position.set(0,-.7,.02),this.rifle.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rifle),this.hyper=kd(),this.hyper.position.set(0,-.7,.02),this.hyper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hyper),this.fartGun=Hd(),this.fartGun.position.set(0,-.7,.04),this.fartGun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.fartGun),this.hsniper=Sh(),this.hsniper.position.set(0,-.7,.02),this.hsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hsniper),this.bsniper=Sh(!0),this.bsniper.position.set(0,-.7,.02),this.bsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.bsniper),this.rpg=Od(),this.rpg.position.set(0,-.7,.02),this.rpg.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rpg),this.giga=Bd(),this.giga.position.set(0,-.7,.04),this.giga.rotation.x=Math.PI/2,this.model.userData.armR.add(this.giga),this.minigun=bh(),this.minigun.position.set(0,-.7,.02),this.minigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.minigun),this.hminigun=bh(!0),this.hminigun.position.set(0,-.7,.02),this.hminigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hminigun),this.miniSpin=0,this.shieldMesh=zd(),this.shieldMesh.position.set(0,-.72,.12),this.shieldMesh.scale.setScalar(1.15),this.shieldMesh.rotation.x=Math.PI,this.model.userData.armL.add(this.shieldMesh),this.shieldMesh.visible=!1,this.shield=!1,this.pistolR=wh("#ff4fd8"),this.pistolL=wh("#3ee8ff");for(let[r,o]of[[this.pistolR,"armR"],[this.pistolL,"armL"]])r.position.set(0,-.7,.04),r.rotation.x=Math.PI/2,this.model.userData[o].add(r);this.scythe=Vd(),this.model.userData.armR.add(this.scythe),this.scythe.position.set(0,-.72,.06),this.scythe.rotation.x=.4,this.dashT=0,this.fireT=0,this.swingT=0,this.maxHearts=6,this.pos=new C,this.vel=new C,this.reset(new C,0)}reset(t,e){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.grounded=!1,this.jumps=0,this.hearts=this.maxHearts,this.hurtT=0,this.regenT=0,this.swimming=!1,this.dashT=0,this.prone=!1,this.balloon=null,this.animT=0,this.dizzy=0,this.squash=0,this.model.visible=!0,this.model.rotation.set(0,e,0),this.model.userData.inner.scale.set(1,1,1)}get alive(){return this.hearts>0}center(t=new C){return t.set(this.pos.x,this.pos.y+1.2,this.pos.z)}handPos(t=new C){return this.sling.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.sling.matrixWorld).add(new C(0,.2,0))}hit(t=1){return this.hurtT>0||this.hearts<=0?!1:(this.hearts=Math.max(0,this.hearts-t),this.hurtT=1,this.squash=1,!0)}dash(t,e,n,i){this.vel.set(t,Math.max(this.vel.y,e),n),this.dashT=i,this.grounded=!1,this.jumps=1,this.squash=.5}heal(t=1){this.hearts=Math.min(this.maxHearts,this.hearts+t)}update(t,e,n,i,r){let o=this.model.userData;if(this.hurtT>0&&(this.hurtT-=t),this.hearts<=0){this.dizzy+=t;let b=this.dizzy;this.model.rotation.y+=t*Math.max(0,10-b*6),this.model.rotation.x=Math.min(Math.PI/2,Math.max(0,b-1.2)*3),Math.random()<.3&&this.particles.puff(new C(this.pos.x+Math.sin(b*8)*.5,this.pos.y+2.3,this.pos.z+Math.cos(b*8)*.5),new C(0,.5,0),.12,.5,"#ffe74c"),this.model.position.copy(this.pos);return}if(this.balloon){this.grounded=!0,this.vel.set(0,0,0),this.animatePose(t,0,i,r,n);return}let a=-Math.sin(n),l=-Math.cos(n),c=Math.cos(n),f=-Math.sin(n),d=c*e.moveX+a*e.moveY,h=f*e.moveX+l*e.moveY,u=Math.hypot(d,h);u>1&&(d/=u,h/=u);let p=e.sprint?14:9;this.prone&&(this.swimming||!this.grounded)&&(this.prone=!1),(i||r>0)&&(p=6.5),this.swimming&&(p=4.5),this.prone&&(p=2.2),this.shield&&(p=Math.min(p,5));let x=this.grounded||this.swimming?45:14,m=d*p,g=h*p;if(this.dashT>0)this.dashT-=t,Math.random()<.6&&this.particles.puff(this.pos.clone().add(new C(0,1,0)),new C(0,.2,0),.3,.35,"#b7a3ff");else{let b=Math.hypot(this.vel.x,this.vel.z)>p+1?x*.45:x;this.vel.x+=Math.max(-b*t,Math.min(b*t,m-this.vel.x)),this.vel.z+=Math.max(-b*t,Math.min(b*t,g-this.vel.z))}e.jump&&this.prone&&(this.prone=!1,e={...e,jump:!1}),e.jump&&(this.grounded||this.swimming?(this.vel.y=this.swimming?8:T_,this.grounded=!1,this.jumps=1,this.audio.jump()):this.jumps<2&&(this.vel.y=R_,this.jumps=2,this.audio.jump(),this.particles.dust(this.pos,6,"#ffffff"))),this.swimming||(this.vel.y-=w_*t);let y=this.vel.y;this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-415,Math.min(415,this.pos.x)),this.pos.z=Math.max(-295,Math.min(295,this.pos.z)),this.world.collision.resolveCylinder(this.pos,P_,I_,this.vel,Zd);let v=this.grounded,M=this.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y,Zd),E=v?.6:.02;if(this.vel.y<=0&&this.pos.y<=M.h+E?(this.pos.y=M.h,M.collider&&M.collider.tag==="trampoline"?(this.vel.y=e.jumpHeld?C_:A_,this.grounded=!1,this.jumps=1,this.audio.boing(),M.collider.data.mesh.userData.wobble=1,this.squash=.8):(!v&&y<-8&&(this.audio.land(),this.particles.dust(this.pos,5),this.squash=Math.min(1,-y/30)),this.vel.y=0,this.grounded=!0,this.jumps=0)):this.pos.y>M.h+E&&(this.grounded=!1),this.swimming=!1,this.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)){let b=We-.9;if(this.pos.y<b+.3){!this.wasSwimming&&this.vel.y<-4&&(this.particles.splash(new C(this.pos.x,We,this.pos.z)),this.audio.splash(0)),this.swimming=!0,this.pos.y+=(b+Math.sin(this.animT*3)*.08-this.pos.y)*Math.min(1,t*6),this.vel.y<0&&(this.vel.y*=.8);let[_,w]=Ll(this.pos.x,this.pos.z);this.pos.x+=_*t,this.pos.z+=w*t,this.grounded=!1,this.jumps=0}}this.wasSwimming=this.swimming,i||r>0||this.prone?this.yaw=pi(this.yaw,n+Math.PI,Math.min(1,t*18)):u>.1&&(this.yaw=pi(this.yaw,Math.atan2(d,h),Math.min(1,t*12))),this.animatePose(t,Math.hypot(this.vel.x,this.vel.z),i,r,n)}animatePose(t,e,n,i,r){let o=this.model.userData;this.animT+=t*(2+e*1.6);let a=this.grounded&&!this.balloon?Math.sin(this.animT)*Math.min(1,e/6)*.9:0;o.legL.rotation.x=a,o.legR.rotation.x=-a,o.armL.rotation.x=-a*.6,!this.grounded&&!this.swimming&&!this.balloon&&(o.legL.rotation.x=-.5,o.legR.rotation.x=.3);let l=this.weapon==="blitz"||this.weapon==="pistols"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="minigun"||this.weapon==="hmini"||this.weapon==="bsniper";if(this.sword.visible=this.weapon==="sword",this.scythe.visible=this.weapon==="scythe",this.sling.visible=this.weapon!=="sword"&&this.weapon!=="scythe"&&!l,this.rifle.visible=this.weapon==="blitz",this.hyper.visible=this.weapon==="ear",this.fartGun.visible=this.weapon==="fart",this.giga.visible=this.weapon==="giga",this.hsniper.visible=this.weapon==="hsniper",this.rpg.visible=this.weapon==="rpg",this.minigun.visible=this.weapon==="minigun",this.hminigun.visible=this.weapon==="hmini",this.bsniper.visible=this.weapon==="bsniper",this.minigun.userData.spin.rotation.z+=this.miniSpin*t,this.hminigun.userData.spin.rotation.z+=this.miniSpin*t,this.miniSpin=Math.max(0,this.miniSpin-t*40),this.pistolR.visible=this.pistolL.visible=this.weapon==="pistols",this.fireT=Math.max(0,this.fireT-t),this.swingT>0){this.swingT=Math.max(0,this.swingT-t);let u=1-this.swingT/so,p=u<.25?u/.25:1-(u-.25)/.75*.4;o.armR.rotation.set(-2.7+(u<.25?0:(u-.25)/.75)*2.3-(u<.25?(1-p)*.3:0),0,.25-u*.4)}else this.weapon==="sword"||this.weapon==="scythe"?(o.armR.rotation.set(a*.6-.35,0,.12),o.armL.rotation.z=-.12):l&&(n||this.fireT>0)?(o.armR.rotation.set(-Math.PI/2+.05,0,.05),this.weapon==="pistols"?o.armL.rotation.set(-Math.PI/2+.05,0,-.05):o.armL.rotation.set(-Math.PI/2+.3,0,-.45)):n||i>0?(o.armR.rotation.set(-Math.PI/2+.1,0,.1),o.armL.rotation.set(-Math.PI/2+.2,0,-.2)):(o.armR.rotation.set(a*.6,0,.12),o.armL.rotation.z=-.12);this.shieldMesh.visible=this.shield,this.shield&&o.armL.rotation.set(-Math.PI/2+.1,0,-.25);let c=this.prone?1:0;if(this.lieK=(this.lieK||0)+(c-(this.lieK||0))*Math.min(1,t*10),o.inner.rotation.x=this.lieK*Math.PI/2,o.inner.position.y=this.lieK*.3,this.prone){o.armR.rotation.set(-Math.PI+.08,0,.12),o.armL.rotation.set(-Math.PI+.25,0,-.3);let u=Math.sin(this.animT*1.5)*Math.min(1,e/2)*.35;o.legL.rotation.x=u,o.legR.rotation.x=-u}qd(this.sling,i),this.squash=Math.max(0,this.squash-t*4);let f=Math.sin(this.squash*Math.PI)*.18;o.inner.scale.set(1+f,1-f,1+f);let d=this.hurtT>0&&Math.floor(this.hurtT*14)%2===0;for(let u of o.flashMats)u.emissive.setRGB(d?.5:0,d?.4:0,d?.1:0);let h=Math.hypot(this.vel.x,this.vel.z);o.cape.rotation.x=.12+Math.min(.9,h*.08+(this.grounded?0:.4))+Math.sin(this.animT*1.3)*.05,this.model.position.copy(this.pos),this.model.rotation.set(0,this.yaw,0)}};function pi(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*e}var L_=.55,D_=1.4,Gs=["#c9b26b","#d98c3a","#b84a3a","#8a9a5b","#d9c48a","#a3763d","#9b5d8a","#c2563d"],Kd=["#56603a","#6b5d3f","#4a5560","#5e4b3a","#3f4a3a"],Jd=["#5d6b3f","#7a6a48","#55606b","#6b5440","#4b5a48"],N_={kleinwichtel:{scale:.6,speed:5.2,range:0,cd:[9,9],shots:1,heartMul:.5,stars:1},wichtel:{scale:1,speed:3.2,range:42,cd:[2.2,3.6],shots:1,heartMul:1,stars:1},flitzer:{scale:.8,speed:6.5,range:36,cd:[1.6,2.6],shots:1,heartMul:.7,stars:1},dicker:{scale:1.35,speed:2,range:46,cd:[3,4.2],shots:3,heartMul:1.8,stars:2},spaeher:{scale:.9,speed:3.6,range:70,cd:[1.8,2.8],shots:1,heartMul:.8,stars:2},boss:{scale:2.3,speed:2.6,range:90,cd:[1.1,1.9],shots:5,heartMul:2,stars:10}};function U_(){let s=document.createElement("canvas");s.width=256,s.height=64;let t=new qn(s);t.colorSpace=He;let e=new zi(new vi({map:t,transparent:!0,depthTest:!1}));return e.renderOrder=10,e.scale.set(2.4,.6,1),e.userData={c:s,tex:t,last:-1},e}function F_(s,t,e){let n=s.userData,i=t*1e3+e;if(n.last===i)return;n.last=i;let r=n.c.getContext("2d");r.clearRect(0,0,256,64);let o=(a,l,c,f)=>{r.beginPath(),r.moveTo(a,l+c*.3),r.bezierCurveTo(a,l,a-c*.5,l,a-c*.5,l+c*.3),r.bezierCurveTo(a-c*.5,l+c*.6,a,l+c*.8,a,l+c),r.bezierCurveTo(a,l+c*.8,a+c*.5,l+c*.6,a+c*.5,l+c*.3),r.bezierCurveTo(a+c*.5,l,a,l,a,l+c*.3),r.fillStyle=f,r.fill(),r.lineWidth=3,r.strokeStyle="#ffffff",r.stroke()};if(e<=8){let l=e*30;for(let c=0;c<e;c++){let f=128-l/2+c*30+13;o(f,14,26,c<Math.ceil(t)?c<Math.floor(t)?"#ff2e63":"#ff9eb5":"rgba(60,60,60,0.5)")}}else{o(80,10,40,"#ff2e63"),r.font="bold 40px sans-serif",r.fillStyle="#ffffff",r.strokeStyle="#000",r.lineWidth=6;let a=`${Math.ceil(t)}/${e}`;r.strokeText(a,108,46),r.fillText(a,108,46)}n.tex.needsUpdate=!0}var Ol=class{constructor(t,e,n,i={}){this.game=t,this.type=e,this.cfg=N_[e],this.isBoss=e==="boss",this.mega=this.isBoss&&!!i.mega;let r=t.scaling;this.damage=r.enemyDamage*(this.isBoss?1.5:e==="dicker"?1.25:e==="kleinwichtel"?.5:1),this.accuracy=r.accuracy;let o=Math.random,a=Math.max(1,Math.round(r.enemyHearts*this.cfg.heartMul)),l;if(this.isBoss){let c=i.chambers||3;l=[{pos:[0,.85,.15],r:.62},{pos:[0,1.05,-.5],r:.5},{pos:[-.62,1.2,0],r:.36},{pos:[.62,1.2,0],r:.36},{pos:[0,2.25,0],r:.33},{pos:[0,.45,-.45],r:.35}].slice(0,c).map((d,h)=>({...d,color:this.mega?["#ffd23f","#2b2b2b"][h%2]:Gs[h*3%Gs.length],hp:a*(this.mega?2:1)}))}else l=[{pos:[0,.82,0],r:.6,hp:a,color:Gs[o()*Gs.length|0]}];this.root=Dd({chambers:l,helmet:this.mega?"#1a1a1a":this.isBoss?"#b8962e":Kd[o()*Kd.length|0],cloth:this.mega?"#2a2a2e":this.isBoss?"#6b1f2a":Jd[o()*Jd.length|0],pants:this.mega?"#141416":void 0,plume:this.mega?"#ffd23f":this.isBoss?"#e63946":null,foam:this.mega?"#ff2f2f":void 0}),this.scale=this.cfg.scale*(i.scale||1),this.root.scale.setScalar(this.scale),this.u=this.root.userData,this.chambers=this.u.chambers,this.maxHearts=this.chambers.reduce((c,f)=>c+f.maxHp,0),t.scene.add(this.root),this.ice=new O(new te(1.6,2.5,1.6),new Kt({color:"#bdf0ff",transparent:!0,opacity:.45,roughness:.05,metalness:.1})),this.ice.position.y=1.15,this.ice.visible=!1,this.root.add(this.ice),this.frozenT=0,this.slowT=0,this.hp=U_(),t.scene.add(this.hp),this.isBoss&&(this.hp.visible=!1),this.pos=n.clone(),this.home=n.clone(),this.vel=new C,this.yaw=o()*Math.PI*2,this.mode=i.mode||"walk",this.cooldown=1.5+o()*2,this.state="idle",this.t=o()*10,this.flinch=0,this.fleeT=0,this.removed=!1,this.strafe=o()<.5?1:-1,this.minionT=8,this.opts=i,this.mode==="boat"?(this.vehicle=Nd(Gs[o()*Gs.length|0]),t.scene.add(this.vehicle),this.riverS=i.riverS??0,this.riverDir=1):this.mode==="fly"&&(this.vehicle=Ud(),t.scene.add(this.vehicle),this.flyCenter=n.clone(),this.flyR=i.flyR||45,this.flyH=i.flyH||38,this.flyA=0)}get alive(){return this.state!=="flee"&&this.state!=="gone"}get hearts(){return this.chambers.reduce((t,e)=>t+Math.max(0,e.hp),0)}chamberWorld(t,e){return t.mesh.getWorldPosition(e)}testHit(t,e=.7){if(!this.alive||t.distanceToSquared(this.pos)>64*this.scale*this.scale)return null;let n=this._tmp||(this._tmp=new C),i=this.root.worldToLocal(n.copy(t)),r=()=>{let f=null,d=1/0,h=new C;for(let u of this.chambers){if(!u.alive)continue;let p=this.chamberWorld(u,h).distanceToSquared(t);p<d&&(d=p,f=u)}return f},o=e/this.scale,a=i.x,l=i.y-1.32,c=i.z;if(a*a+l*l+c*c<(.3+o)*(.3+o)){let f=r();return f?{chamber:f,zone:"head"}:null}if(i.y>-.1&&i.y<.42&&Math.hypot(i.x,i.z)<.32+o){let f=r();return f?{chamber:f,zone:"legs"}:null}for(let f of this.chambers){if(!f.alive)continue;this.chamberWorld(f,n);let d=f.r*this.scale*f.mesh.scale.x+e;if(n.distanceToSquared(t)<d*d)return{chamber:f,zone:"body"}}return null}applyHit(t,e,n){let i=this.game;this.mega&&(e*=.5),t.hp-=e,t.wobble=1,this.flinch=.35,this.state="fight";let r=this.chamberWorld(t,new C),o=r.distanceTo(i.player.pos);if(t.hp<=0)t.alive=!1,t.mesh.visible=!1,i.particles.confetti(r,this.isBoss?140:90,this.isBoss?12:9,[t.mat.color.getStyle(),"#ffffff","#ffe74c","#ff70a6","#35a7ff"]),i.audio.pop(o),i.input.rumble(.4,.8,140),this.chambers.some(a=>a.alive)||this.defeat(n);else{i.audio.squeak(o),i.audio.hiss(o);for(let a=0;a<6;a++)i.particles.puff(r,new C((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3),.2,.5)}if(n){let a=n.clone().setY(0).normalize().multiplyScalar(this.isBoss?1:4);this.vel.x+=a.x,this.vel.z+=a.z}}defeat(){this.state="flee",this.fleeT=this.isBoss?3:2.2,this.hp.visible=!1,this.game.onEnemyDefeated(this)}update(t){let e=this.game,n=e.player;if(this.t+=t,this.state==="gone")return;for(let d of this.chambers){if(!d.alive)continue;let h=.55+.45*Math.max(0,d.hp)/d.maxHp;d.wobble=Math.max(0,d.wobble-t*3);let u=Math.sin(d.wobble*20)*d.wobble*.15;d.mesh.scale.set(h*(1+u),h*.92*(1-u),h*(1+u))}let i=new C().subVectors(n.pos,this.pos),r=i.length(),o=Math.hypot(i.x,i.z);if(this.state==="flee"){this.fleeT-=t;let d=Math.atan2(-i.x,-i.z);if(this.yaw=pi(this.yaw,d,t*8),this.mode==="walk"||this.mode==="static"){this.pos.x+=Math.sin(this.yaw)*7*t,this.pos.z+=Math.cos(this.yaw)*7*t,e.world.collision.resolveCylinder(this.pos,.5*this.scale,1.6*this.scale,null,.5);let h=e.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6);h.h<this.pos.y-.1?this.pos.y=Math.max(h.h,this.pos.y-9*t):this.pos.y=h.h}else this.mode==="fly"&&(this.pos.y+=t*6,this.vehicle.position.copy(this.pos).add(new C(0,-.2,0)),this.vehicle.userData.hull.scale.y=Math.max(.2,this.vehicle.userData.hull.scale.y-t*.3));if(this.u.armL.rotation.z=-2.6+Math.sin(this.t*25)*.3,this.u.armR.rotation.z=2.6-Math.sin(this.t*25)*.3,this.animateLegs(t,7),this.fleeT<=0){for(let h=0;h<18;h++)e.particles.puff(this.pos.clone().add(new C(0,1,0)),new C((Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6),.6,.8);this.remove();return}this.sync();return}if(this.frozenT>0){this.frozenT-=t,this.ice.visible=!0,this.sync();return}if(this.ice.visible=!1,this.blindT>0){if(this.blindT-=t,!this.stars){this.stars=new se;let h=new be({color:"#fff35c"});for(let u=0;u<4;u++){let p=new O(new Lr(.11,0),h);p.position.set(Math.cos(u*Math.PI/2)*.42,0,Math.sin(u*Math.PI/2)*.42),this.stars.add(p)}this.stars.position.y=1.85,this.root.add(this.stars)}this.stars.visible=!0,this.stars.rotation.y+=t*7,this.windT=0;let d=this.state;this.state="idle",this.mode==="walk"&&this.walk(t*1.6,i,o),this.state=d,this.yaw+=Math.sin(this.t*9)*t*3,this.u.armL.rotation.z=-1.2+Math.sin(this.t*12)*.4,this.u.armR.rotation.z=1.2-Math.sin(this.t*12)*.4,this.sync();return}this.stars&&this.stars.visible&&(this.stars.visible=!1,this.u.armL.rotation.z=-.5,this.u.armR.rotation.z=.5);let a=1;this.slowT>0&&(this.slowT-=t,a=.5,Math.random()<.15&&e.particles.puff(this.pos.clone().add(new C((Math.random()-.5)*.8*this.scale,.2,(Math.random()-.5)*.8*this.scale)),new C(0,-.5,0),.18,.6,"#f2a33a"));let l=t*a,c=this.isBoss?110:60;r<c&&n.alive&&(this.state="fight"),this.mode==="walk"?this.walk(l,i,o):this.mode==="static"?this.state==="fight"?this.yaw=pi(this.yaw,Math.atan2(i.x,i.z),l*5):this.yaw+=l*.3:this.mode==="boat"?this.boat(l,i):this.mode==="fly"&&this.fly(l,i),this.flinch>0&&(this.flinch-=t);let f=this.mode==="walk";if(f&&this.state==="fight"&&n.alive){this.meleeCd=(this.meleeCd||0)-l;let d=this.meleeReach(),h=Math.abs(n.pos.y-this.pos.y);if(this.windT>0){if(this.windT-=l,this.u.armR.rotation.x=-2.8,this.windT<=0){if(this.throwT=1,this.meleeCd=D_/e.scaling.fireRate,o<d+.4&&h<1.8*this.scale){e.hurtPlayer(this.damage,n.center());let u=new C(i.x,0,i.z).normalize().multiplyScalar(7);n.vel.x+=u.x,n.vel.z+=u.z,n.vel.y+=4}e.audio.squeak(r)}}else this.meleeCd<=0&&o<d&&h<1.8*this.scale&&this.flinch<=0&&(this.windT=L_)}if(this.state==="fight"&&n.alive&&!f&&(this.cooldown-=l*(this.flinch>0?.3:1),this.cooldown<=0&&r<this.cfg.range*(e.scaling.rangeMul||1)&&(this.tryShoot(r)?this.cooldown=this.cfg.cd[0]+Math.random()*(this.cfg.cd[1]-this.cfg.cd[0]):this.cooldown=.5,this.cooldown/=e.scaling.fireRate),this.isBoss&&this.opts.minions&&(this.minionT-=t,this.minionT<=0&&(this.minionT=14,e.enemies.filter(d=>d.alive&&!d.isBoss).length<6))))for(let d=0;d<2;d++){let h=this.pos.clone().add(new C((Math.random()-.5)*8,0,(Math.random()-.5)*8));this.mode!=="walk"&&h.copy(e.world.spots.street[Math.random()*e.world.spots.street.length|0]),h.y=e.world.collision.groundAt(h.x,h.z,h.y+3,3).h,e.spawnEnemy("flitzer",h)}this.throwT=Math.max(0,(this.throwT||0)-t*3),this.windT>0||(this.u.armR.rotation.x=-this.throwT*2.5),this.sync()}meleeReach(){return 1.3+.55*this.scale}animateLegs(t,e){let n=Math.sin(this.t*(4+e*1.5))*Math.min(1,e/3)*.8;this.u.legL.rotation.x=n,this.u.legR.rotation.x=-n}walk(t,e,n){let i=this.game,r=0,o=0,a=this.cfg.speed*(i.scaling.speedMul||1);if(this.state==="fight"){let h=e.x/(n||1),u=e.z/(n||1),p=this.meleeReach()*.8,x=0;n>p?x=1:n<p*.5&&(x=-.5),Math.sin(this.t*.4)>.9&&(this.strafe*=-1);let m=n>6?this.strafe*.35:0;r=h*x+-u*m,o=u*x+h*m,this.yaw=pi(this.yaw,Math.atan2(e.x,e.z),t*6);let g=this.home.x-this.pos.x,y=this.home.z-this.pos.z;Math.hypot(g,y)>(this.isBoss?40:30)&&(r=g,o=y)}else{let h=Math.sin(this.t*.3+this.home.x)*Math.PI;r=Math.cos(h)*.3,o=Math.sin(h)*.3;let u=this.home.x-this.pos.x,p=this.home.z-this.pos.z;Math.hypot(u,p)>6&&(r=u*.1,o=p*.1),Math.hypot(r,o)>.05&&(this.yaw=pi(this.yaw,Math.atan2(r,o),t*3))}let l=Math.hypot(r,o);l>1&&(r/=l,o/=l);let c=this.state==="fight"?a:a*.4;this.vel.x+=(r*c-this.vel.x)*Math.min(1,t*5),this.vel.z+=(o*c-this.vel.z)*Math.min(1,t*5),this.vel.y-=30*t,this.pos.addScaledVector(this.vel,t);let f=i.world.collision;f.resolveCylinder(this.pos,.55*this.scale,1.7*this.scale,this.vel,.5);let d=f.groundAt(this.pos.x,this.pos.z,this.pos.y,.55);if(this.pos.y<=d.h+.3&&this.vel.y<=0&&(this.pos.y=d.h,this.vel.y=0),i.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)&&this.pos.y<We){this.pos.y=We-.4+Math.sin(this.t*2)*.1,this.vel.y=0;let[h,u]=Ll(this.pos.x,this.pos.z);this.pos.x+=h*t,this.pos.z+=u*t,this.home.copy(this.pos)}this.animateLegs(t,Math.hypot(this.vel.x,this.vel.z))}boat(t,e){let n=this.opts;this.riverS+=t*5*this.riverDir,this.riverS>(n.sMax??120)&&(this.riverDir=-1),this.riverS<(n.sMin??-120)&&(this.riverDir=1);let i=n.side??95,r=Math.sin(this.t*.5)*5;this.pos.set(this.riverS,We+.4,i+r),this.vehicle.position.set(this.pos.x,We-.1+Math.sin(this.t*2)*.1,this.pos.z),this.vehicle.rotation.y=this.riverDir>0?Math.PI/2:-Math.PI/2,this.vehicle.rotation.z=Math.sin(this.t*1.7)*.05,this.yaw=pi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}fly(t,e){this.flyA+=t*(this.isBoss?.12:.18);let n=this.flyCenter;this.pos.set(n.x+Math.cos(this.flyA)*this.flyR,this.flyH+Math.sin(this.t*.7)*4,n.z+Math.sin(this.flyA)*this.flyR*.7),this.vehicle.position.set(this.pos.x,this.pos.y-.2,this.pos.z),this.vehicle.rotation.y=-this.flyA,this.yaw=pi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}tryShoot(t){let e=this.game,n=e.world.collision,i=this.pos.clone().add(new C(0,1.3*this.scale+.6,0)),r=e.player.center(),o=Math.min(1.2,t/25);r.addScaledVector(e.player.vel.clone().setY(0),o*.6);let a=(.6+t*.045)*this.accuracy,l=[Math.max(.5,t/20),Math.max(1,t/11),Math.max(1.6,t/7)];for(let c of l){let f=r.clone().add(new C((Math.random()-.5)*a,(Math.random()-.5)*a*.5,(Math.random()-.5)*a)),d=new C().subVectors(f,i).divideScalar(c);d.y+=.5*zs*c;let h=!0;for(let p=1;p<10;p++){let x=c*p/10,m=i.x+d.x*x,g=i.y+d.y*x-.5*zs*x*x,y=i.z+d.z*x;if(n.pointBlocked(m,g,y)){h=!1;break}}if(!h)continue;let u=this.cfg.shots;for(let p=0;p<u;p++){let x=d.clone();if(u>1){let g=(p-(u-1)/2)*.09,y=Math.cos(g),v=Math.sin(g);x.set(d.x*y-d.z*v,d.y,d.x*v+d.z*y)}let m=e.projectiles.spawn("enemy",i,x,0);m.damage=this.damage}return e.audio.enemyShoot(t),this.throwT=1,!0}return!1}sync(){this.root.position.copy(this.pos),this.mode==="boat"&&(this.root.position.y=this.vehicle.position.y+.15),this.mode==="fly"&&(this.root.position.y=this.vehicle.position.y+.1),this.root.rotation.y=this.yaw;let t=this.flinch>0?Math.sin(this.flinch*30)*.1:0;this.u.inner.rotation.z=t,this.u.inner.position.y=Math.abs(Math.sin(this.t*3))*.05,this.hp.position.set(this.pos.x,this.root.position.y+(this.isBoss?3.2:2.3)*this.scale,this.pos.z),F_(this.hp,this.hearts,this.maxHearts),this.root.updateMatrixWorld(!0)}remove(){if(this.removed)return;this.removed=!0,this.state="gone";let t=this.game.scene;t.remove(this.root),t.remove(this.hp),this.vehicle&&t.remove(this.vehicle)}};var jd=[["#ff5964","#ffe74c","#35a7ff","#6bf178"],["#ff9f1c","#ffffff","#c77dff","#2ec4b6"],["#e63946","#ffd166","#ffffff","#06d6a0"]],zl=class{constructor(t,e,n,i=0){this.game=t,this.model=Yd(jd[i%jd.length]),t.scene.add(this.model);let r=t.world.collision.groundAt(e,n,200,300).h;this.pos=new C(e,r,n),this.vel=new C,this.yaw=0,this.battery=1,this.occupied=!1,this.t=Math.random()*10,this.burnT=0,this.ring=new O(new Wi(2.4,2.9,40),new be({color:"#ffe74c",transparent:!0,opacity:.8,side:we})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}aimCannon(t){let e=this.model.userData,n=Math.atan2(t.x,t.z);e.cannon.rotation.y=n-this.model.rotation.y,e.cannonPitch.rotation.x=-Math.asin(Math.max(-.95,Math.min(.95,t.y)))}muzzleWorld(){let t=this.model.userData;return t.cannonPitch.updateWorldMatrix(!0,!1),t.muzzleLocal.clone().applyMatrix4(t.cannonPitch.matrixWorld)}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=this.model.userData,a=!1,l=!1;if(this.occupied){let x=-Math.sin(n),m=-Math.cos(n),g=Math.cos(n),y=-Math.sin(n),v=g*e.moveX+x*e.moveY,M=y*e.moveX+m*e.moveY,E=Math.hypot(v,M);if(E>1&&(v/=E,M/=E),E>.1&&this.battery>0){a=!0,this.vel.x+=v*13*t,this.vel.z+=M*13*t;let _=Math.atan2(v,M)-this.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),this.yaw+=_*Math.min(1,t*3),this.battery=Math.max(0,this.battery-t/90*E)}e.ascend&&this.battery>0?(l=!0,this.vel.y=Math.min(7,this.vel.y+10*t),this.battery=Math.max(0,this.battery-t/160)):e.descend?this.vel.y=Math.max(-7,this.vel.y-10*t):this.vel.y+=((this.battery>0?-.4:-1.8)-this.vel.y)*Math.min(1,t*1.5)}else this.vel.x*=1-t*1.5,this.vel.z*=1-t*1.5,this.vel.y+=(-2-this.vel.y)*Math.min(1,t*2);let c=1-t*.6;this.vel.x*=c,this.vel.z*=c;let f=Math.hypot(this.vel.x,this.vel.z);f>15&&(this.vel.x*=15/f,this.vel.z*=15/f),this.pos.addScaledVector(this.vel,t),this.pos.y>130&&(this.pos.y=130,this.vel.y=Math.min(0,this.vel.y)),this.pos.x=Math.max(-400,Math.min(400,this.pos.x)),this.pos.z=Math.max(-280,Math.min(280,this.pos.z));let d=new C(this.pos.x,this.pos.y+6,this.pos.z);r.resolveCylinder(d,5.5,14,this.vel,0),this.pos.x=d.x,this.pos.z=d.z,r.resolveCylinder(this.pos,1.5,1.3,this.vel,.6);let u=r.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6).h;i.world.isInWater(this.pos.x,We-.5,this.pos.z)&&(u=Math.max(u,We)),this.grounded=!1,this.pos.y<=u&&(this.pos.y=u,this.vel.y<0&&(this.vel.y=0),this.vel.x*=1-t*3,this.vel.z*=1-t*3,this.grounded=!0),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw;let p=this.grounded?0:Math.sin(this.t*.9)*.03;if(this.model.rotation.z=p-(a?.04:0),o.env.rotation.y+=t*.05,o.flame.visible=l&&Math.random()<.9,o.flame.scale.setScalar(.8+Math.random()*.5),o.fan.rotation.x+=t*(a?60:2),this.burnT-=t,l&&this.burnT<=0&&(i.audio.burner(),this.burnT=.35),this.occupied&&i.audio.blowerSound(a,1),a&&Math.random()<.7){let x=o.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld),m=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(10);i.particles.puff(x,m.add(new C((Math.random()-.5)*2,(Math.random()-.5)*2,0)),.35,.5,"#f1faee"),Math.random()<.15&&i.particles.confetti(x,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3,this.model.updateMatrixWorld(!0)}seat(t){return t.set(this.pos.x,this.pos.y+.25,this.pos.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var kl=class{constructor(t,e){this.cam=t,this.col=e,this.yaw=0,this.pitch=-.15,this.forward=new C(0,0,-1),this.dist=6,this.shoulder=.9,this.fov=65,this.pivot=new C,this.shake=0}update(t,e,n,i,r=1){let o=(i==="scope"?.55:i==="aim"?1.5:2.8)*r;this.yaw-=n.lookX*o*t,this.pitch-=n.lookY*o*.75*t;let a=i==="scope"?.25:i==="aim"?.6:1;this.yaw-=n.mouseLookX*a,this.pitch-=n.mouseLookY*a,this.pitch=Math.max(-1.25,Math.min(1.1,this.pitch));let l=6.2,c=.75,f=1.75,d=65;i==="aim"&&(l=3.2,c=1,d=55),i==="scope"&&(l=.4,c=.25,d=16,f=1.8),i==="balloon"&&(l=17,c=0,f=4,d=68),this.prone&&i!=="balloon"&&(f=i==="scope"?.55:.85,i!=="scope"&&(l=Math.min(l,4.5))),this.heightS=(this.heightS??f)+(f-(this.heightS??f))*Math.min(1,t*8),f=this.heightS;let h=Math.min(1,t*9);this.dist+=(l-this.dist)*h,this.shoulder+=(c-this.shoulder)*h,this.fov+=(d-this.fov)*Math.min(1,t*12),this.pivot.set(e.x,e.y+f,e.z);let u=Math.cos(this.pitch),p=Math.sin(this.pitch),x=new C(-Math.sin(this.yaw)*u,p,-Math.cos(this.yaw)*u),m=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this.pivot.clone().addScaledVector(m,this.shoulder),y=g.clone().addScaledVector(x,-this.dist),v=this.col.segmentFree(g.x,g.y,g.z,y.x,y.y,y.z,14),M=Math.max(.3,this.dist*v-.25),E=g.clone().addScaledVector(x,-M),b=this.col.terrain(E.x,E.z);E.y<b+.4&&(E.y=b+.4),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),E.x+=(Math.random()-.5)*this.shake*.4,E.y+=(Math.random()-.5)*this.shake*.4),this.cam.position.copy(E),this.cam.lookAt(E.clone().add(x)),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix()),this.forward=x}};var Qd=["","I","II","III","IV","V","VI","VII"],Th=[{name:"Dorfplatz",boss:"Dorfvogt Ruedi",intro:"Die Soldaten haben das gr\xF6sste Dorf besetzt. Lass ihre Gummi-R\xFCstungen platzen!",spots:["street","street","square"]},{name:"Alte Br\xFCcke",boss:"Br\xFCckenwart B\xE4nz",intro:"Auf der alten Steinbr\xFCcke wird es eng. F\xE4llst du in den Fluss \u2013 schwimmen geht!",spots:["bridge","bank","street"],bridge:!0},{name:"\xDCber den D\xE4chern",boss:"Dachdecker Dario",intro:"Sp\xE4her auf den D\xE4chern! Spring auf die Sprungpilze, um nach oben zu kommen.",spots:["roof","roof","street"],forceSpaeher:3},{name:"Wachturm",boss:"Turmw\xE4chter Toni",intro:"Rund um den alten Wachturm hat sich eine Soldaten-Armee verschanzt.",spots:["street","roof","street"]},{name:"Flussufer",boss:"Kapit\xE4nin K\xE4thi",intro:"Am Flussufer wimmelt es von Soldaten. Schnapp dir den Ballon mit Bordgesch\xFCtz!",spots:["bank","street","bridge"],balloon:!0},{name:"Ruinenfeld",boss:"Steinriese Max",intro:"Zwischen den alten Ruinen lauert der Steinriese mit seinen Soldaten.",spots:["street","street","roof"]},{name:"Waldlichtung",boss:"Pilzk\xF6nigin Fritzi",intro:"Tief im Wald tanzen die Soldaten um die Sprungpilze. Der Ballon hilft!",spots:["street","street","roof"],balloon:!0},{name:"Festung",boss:"Gummik\xF6nig Kuno",intro:"Das grosse Finale in der Festung auf dem H\xFCgel. Der K\xF6nig ruft st\xE4ndig Verst\xE4rkung!",spots:["street","square","roof"],minions:!0,bonusChambers:1}],Qi=null;function tp(s){Qi=s}function Rh(s){let t=s<=50?s:50+10*Math.log2(s/50);return{enemyHearts:1+(t-1)/3,enemyDamage:Math.min(3,.5*(1+Math.floor((t-1)/5))),accuracy:Math.max(.7,2-t*.026),fireRate:1+t*.008,speedMul:Math.min(1.5,1+t*.006),rangeMul:1+t*.004}}function ro(s){let t=(s-1)%Th.length,e=Math.floor((s-1)/Th.length)+1,n=Th[t],i=Math.min(40,10+Math.floor(s*.5)),r=["wichtel"];s>=3&&r.push("flitzer"),s>=4&&r.push("spaeher"),s>=6&&r.push("dicker");let o=Math.min(6,3+Math.floor(Math.min(e-1,10)/2)+(n.bonusChambers||0)+(t===3||t===5?1:0)),a=!!n.balloon||s%3===0;return{L:s,theme:t,round:e,name:`${n.name}${e>1?" "+(e<Qd.length?Qd[e]:e):""}`,mega:s%10===0,bossName:s%10===0?"General Goliath \u{1F480}":n.boss+(e>1?` (${e}. Runde)`:""),intro:n.intro,start:Qi?Qi[t].start:[0,0],region:Qi?Qi[t].region:{c:[0,0],r:300},spots:n.spots,count:i,small:Math.min(25,6+Math.floor(s*.4)),types:r,forceSpaeher:n.forceSpaeher||0,boss:{near:Qi?Qi[t].boss:[0,0],bridge:!!n.bridge,minions:!!n.minions||s%10===0,chambers:s%10===0?6:o,mega:s%10===0},balloon:a,hearts:Math.min(8,2+Math.floor(s/10)),seed:s*7919}}var ep="finalnight-save-v1";function np(){let s={unlocked:1,stars:0,sniper:!1,ar:!1,blitz:!1,pistols:!1,scythe:!1,ear:!1,allies:0,giga:!1,fart:!1,hsniper:!1,rpg:!1,minigun:!1,hmini:!1,bsniper:!1,ammo:0,stones:{eis:0,klebe:0,magnet:0},extraHearts:0,stonePower:0,sniperPower:0,best:{},music:!0,totalStars:0};try{let t=JSON.parse(localStorage.getItem(ep)||"{}");return{...s,...t,stones:{...s.stones,...t.stones||{}}}}catch{return s}}function ip(s){try{localStorage.setItem(ep,JSON.stringify(s))}catch{}}var Gl=[{id:"sniper",name:"Sniper-Schleuder",icon:"\u{1F3AF}",desc:"Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad \u2191 / Taste 3.",cost:()=>1e3,owned:s=>s.sniper,can:s=>!s.sniper,buy:s=>{s.sniper=!0,s.ammo+=100}},{id:"ar",name:"AR \u2013 Schnellfeuer-Schleuder",icon:"\u26A1",desc:"Automatisch, 8 Schuss/s: 1 Sekunde draufhalten l\xE4sst die R\xFCstung jedes Soldaten platzen. Inkl. 100 Schuss. D-Pad \u2191 / Taste 4.",cost:()=>1e3,owned:s=>s.ar,can:s=>!s.ar,buy:s=>{s.ar=!0,s.ammo+=100}},{id:"blitz",name:"Blitzkanone",icon:"\u{1F329}\uFE0F",desc:"Energiegewehr: 2 Treffer pro Soldat (Boss 10). Blitze prallen von W\xE4nden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.",cost:()=>4e3,owned:s=>s.blitz,can:s=>!s.blitz,buy:s=>{s.blitz=!0}},{id:"pistols",name:"Energie-Pistolen",icon:"\u{1F4A0}",desc:"Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Soldat (Boss 10). Sch\xFCsse prallen ab und blenden. Braucht keine Munition. Taste 6.",cost:()=>7e3,owned:s=>s.pistols,can:s=>!s.pistols,buy:s=>{s.pistols=!0}},{id:"scythe",name:"Boost-Sense",icon:"\u{1F319}",desc:"Nahkampf wie das Schwert (5 Hiebe, Boss 10), etwas mehr Reichweite. Zielen-Taste = Boost: schleudert dich in Blickrichtung (nach oben schauen = h\xF6her), trifft Gegner im Vorbeiflug. Taste 7.",cost:()=>3e3,owned:s=>s.scythe,can:s=>!s.scythe,buy:s=>{s.scythe=!0}},{id:"ammo",name:"Munition \xD71000",icon:"\u{1F4E6}",desc:"1000 Schuss f\xFCr Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.",cost:()=>200,level:s=>`Vorrat ${s.ammo}`,can:s=>s.sniper||s.ar,buy:s=>{s.ammo+=1e3}},{id:"eis",name:"Eissteine \xD720",icon:"\u{1F9CA}",desc:"Friert getroffene Soldaten 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.",cost:()=>40,level:s=>`Vorrat ${s.stones.eis}`,can:()=>!0,buy:s=>{s.stones.eis+=20}},{id:"klebe",name:"Klebesteine \xD720",icon:"\u{1F36F}",desc:"Harz klebt: Soldaten laufen und werfen 6 s lang nur halb so schnell.",cost:()=>30,level:s=>`Vorrat ${s.stones.klebe}`,can:()=>!0,buy:s=>{s.stones.klebe+=20}},{id:"magnet",name:"Magnetsteine \xD720",icon:"\u{1F9F2}",desc:"Lenken im Flug ins n\xE4chste Ziel ein \u2013 praktisch gegen Flitzer.",cost:()=>50,level:s=>`Vorrat ${s.stones.magnet}`,can:()=>!0,buy:s=>{s.stones.magnet+=20}},{id:"heart",name:"Herzcontainer",icon:"\u2764\uFE0F",desc:"+1 maximales Herz (max. 20 Herzen).",cost:s=>15*(s.extraHearts+1),level:s=>`${6+s.extraHearts}/20`,can:s=>s.extraHearts<14,buy:s=>{s.extraHearts++}},{id:"stone",name:"Level-2-Steine",icon:"\u{1FAA8}",desc:"Soldaten platzen nach 1 statt 2 Sch\xFCssen, Bosse nach 5 statt 10 (gilt auch f\xFCr Eis-, Klebe-, Magnetsteine).",cost:()=>100,owned:s=>s.stonePower>0,can:s=>s.stonePower===0,buy:s=>{s.stonePower=1}},{id:"fart",name:"Furzkanone",icon:"\u{1F4A8}",desc:"Wie die Steinschleuder (2 Schuss pro Soldat, Boss 10, Zielfernrohr, Dauerfeuer), aber sie schiesst gr\xFCne Furzwolken \u2013 mit Sound. Taste 0.",cost:()=>500,owned:s=>s.fart,can:s=>!s.fart,buy:s=>{s.fart=!0}},{id:"hsniper",name:"Hyper-Sniper",icon:"\u{1F52D}",desc:"Sniper im Hyper-Skin: jeder Treffer = 1 Schuss pro Soldat (Boss 3). Riesiges Zielfernrohr, extrem schnelle Kugel, keine Munition. Taste \u2212 oder Z.",cost:()=>5e3,owned:s=>s.hsniper,can:s=>!s.hsniper,buy:s=>{s.hsniper=!0}},{id:"rpg",name:"Hyper-RPG",icon:"\u{1F9E8}",desc:"Raketenwerfer im Hyper-Skin: die Rakete explodiert und l\xE4sst alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Raketen. Keine Munition. Taste = oder X.",cost:()=>8e3,owned:s=>s.rpg,can:s=>!s.rpg,buy:s=>{s.rpg=!0}},{id:"minigun",name:"Minigun",icon:"\u{1F300}",desc:"Sechs drehende L\xE4ufe, 30 Schuss pro Sekunde, schnurgerade. Soldat: 3 Treffer, Boss: 40 Treffer. Keine Munition. Taste B.",cost:()=>3e3,owned:s=>s.minigun,can:s=>!s.minigun,buy:s=>{s.minigun=!0}},{id:"ear",name:"Energie-AR \u201EHypersniper\u201C",icon:"\u2734\uFE0F",desc:"Das st\xE4rkste Gewehr: Energie-Dauerfeuer (12/s), jeder Treffer schaltet einen Soldaten aus (1 Schuss), Bosse 5 Sch\xFCsse. Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 8.",cost:()=>1e4,owned:s=>s.ear,can:s=>!s.ear,buy:s=>{s.ear=!0}},{id:"bsniper",name:"Raketen-Sniper",icon:"\u{1F4A5}",desc:"Sniper mit Serienfeuer (5 Schuss/s), jeder Schuss explodiert wie eine RPG-Rakete: alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Treffer. Zielfernrohr, keine Munition. Taste L.",cost:()=>2e4,owned:s=>s.bsniper,can:s=>!s.bsniper,buy:s=>{s.bsniper=!0}},{id:"hmini",name:"Hyper-Minigun",icon:"\u{1F4AB}",desc:"Die Minigun im Hyper-Skin: 30 Schuss pro Sekunde, jeder Treffer schaltet einen Soldaten aus (1 Schuss). Boss: 5 Treffer. Keine Munition. Taste H.",cost:()=>4e4,owned:s=>s.hmini,can:s=>!s.hmini,buy:s=>{s.hmini=!0}},{id:"giga",name:"Giga-Pistole",icon:"\u{1F531}",desc:"Unendlich viele Schuss pro Sekunde: ein Dauerstrahl, der alles im Fadenkreuz sofort trifft. Jeder Soldat: 1 Schuss. Boss: 2 Sekunden draufhalten. Taste 9.",cost:()=>4e4,owned:s=>s.giga,can:s=>!s.giga,buy:s=>{s.giga=!0}}];function Ah(s){return 1+.5*s.stonePower}var sp=50;var rp=s=>{let t=document.createElement("div");return t.innerHTML=s.trim(),t.firstChild},Li=class{constructor(t,e,n=1){this.items=t,this.onSelect=e,this.cols=n,this.i=0,t.forEach((i,r)=>{i.addEventListener("mouseenter",()=>{this.i=r,this.render()}),i.addEventListener("click",()=>{this.i=r,this.render(),this.onSelect(r)})}),this.render()}render(){this.items.forEach((e,n)=>e.classList.toggle("sel",n===this.i));let t=this.items[this.i];t&&t.scrollIntoView&&t.scrollIntoView({block:"nearest"})}handle(t){let e=this.items.length,n=!1;return t.menuDown&&(this.i=Math.min(e-1,this.i+this.cols),n=!0),t.menuUp&&(this.i=Math.max(0,this.i-this.cols),n=!0),this.cols>1&&t.menuRight&&(this.i=Math.min(e-1,this.i+1),n=!0),this.cols>1&&t.menuLeft&&(this.i=Math.max(0,this.i-1),n=!0),n?(this.render(),"move"):t.confirm?(this.onSelect(this.i),"select"):null}},Vl=class{constructor(t){this.game=t,this.root=document.getElementById("ui"),this.screens={},this.nav=null,this.toastT=0,this.bannerT=0,this.buildHud()}screen(t,e){this.screens[t]&&this.screens[t].remove();let n=rp(`<div class="screen ${e.cls}">${e.body}</div>`);return this.root.appendChild(n),this.screens[t]=n,n}hideAll(){for(let t in this.screens)this.screens[t].classList.remove("show");this.nav=null}show(t){this.current=t,this.hideAll(),this.screens[t]&&this.screens[t].classList.add("show")}handleNav(t){if(!this.nav)return null;let e=this.nav.handle(t);return e&&this.game.audio.click(),e}title(){this.screen("title",{cls:"title",body:`
      <div class="logo">FINALNIGHT</div>
      <div class="subtitle">Ein Steinschleuder-Abenteuer in der Altstadt</div>
      <div class="press">Dr\xFCcke <b>A</b> / <b>Enter</b> / Klick</div>
      <div class="hint" id="padinfo"></div>
      <div class="hint" style="font-size:12px;opacity:.7">Jeder Start = neue Zufallswelt</div>`}),this.show("title"),this.screens.title.addEventListener("click",()=>this.game.onTitleConfirm())}mainMenu(){let t=this.game.save,e=[["play",`Spielen \u2013 Level ${Math.min(t.unlocked,1e4)}`],["levels","Levelauswahl"],["shop","Shop"],["controls","Steuerung"],["music",`Musik: ${t.music?"an":"aus"}`],["fullscreen","Vollbild"]];window.finalnightDesktop&&e.push(["quit","Beenden"]);let n=this.screen("menu",{cls:"menu",body:`<h1>FINALNIGHT</h1>
      <div class="stars" style="font-size:22px;margin-bottom:14px">\u2B50 ${t.stars} Final Stars</div>
      ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}
      <div class="hint">A = Ausw\xE4hlen \xB7 B = Zur\xFCck</div>`});this.show("menu"),this.nav=new Li([...n.querySelectorAll(".btn")],i=>this.game.menuAction(e[i][0]))}levelSelect(t=null){let e=this.game.save,n=50,i=Math.ceil(1e4/n);t===null&&(t=Math.floor((Math.min(e.unlocked,1e4)-1)/n)),t=Math.max(0,Math.min(i-1,t));let r=t*n+1,o=Math.min(1e4,r+n-1),a=`<div class="lv pg" data-pg="${t-1}">\u25C0<small>zur\xFCck</small></div>`;for(let h=r;h<=o;h++){let u=h>e.unlocked,p=e.best[h]!==void 0;a+=`<div class="lv ${u?"locked":""} ${p?"done":""}">${u?"\u{1F512}":h}<small>${u?"":ro(h).name.split(" ")[0]}</small></div>`}a+=`<div class="lv pg" data-pg="${t+1}">\u25B6<small>weiter</small></div>`;let l=this.screen("levels",{cls:"menu",body:`<h1>Levelauswahl</h1><div class="hint">Level ${r}\u2013${o} von ${1e4} \xB7 Seite ${t+1}/${i}</div><div class="grid">${a}</div><div class="hint" id="lvinfo"></div><div class="hint">B = Zur\xFCck</div>`});this.show("levels");let c=l.querySelector("#lvinfo"),f=[...l.querySelectorAll(".lv")];this.nav=new Li(f,h=>{let u=f[h].dataset.pg;if(u!==void 0){this.levelSelect(+u);return}let p=r+h-1;p<=e.unlocked&&this.game.startLevel(p)},10);let d=this.nav.render.bind(this.nav);this.nav.render=()=>{d();let h=f[this.nav.i];if(h.dataset.pg!==void 0){c.innerHTML=h.dataset.pg<t?"Vorherige 50 Level":"N\xE4chste 50 Level";return}let u=r+this.nav.i-1,p=ro(u);c.innerHTML=u<=e.unlocked?`<b>Level ${u}: ${p.name}</b> \u2013 Boss: ${p.bossName}${e.best[u]!==void 0?` \xB7 Bestzeit ${Ch(e.best[u])}`:""}`:"Noch gesperrt"},this.nav.i=Math.max(1,Math.min(n,Math.min(e.unlocked,1e4)-r+1)),this.nav.render()}shop(t){let e=this.game.save,n=this.screen("shop",{cls:"menu",body:`<h1>Shop</h1><div class="stars" style="font-size:24px;margin-bottom:10px">\u2B50 ${e.stars} Final Stars</div>
      ${Gl.map(r=>{let o=r.owned&&r.owned(e),a=r.can(e),l=o?"gekauft \u2714":a?`\u2B50 ${r.cost(e)}`:"\u2014";return`<div class="shopitem ${a?"":"dis"}"><div class="ic">${r.icon}</div><div><div class="nm">${r.name} ${r.level?`<small>(${r.level(e)})</small>`:""}</div><div class="ds">${r.desc}</div></div><div class="pr">${l}</div></div>`}).join("")}
      <div class="btn">Zur\xFCck</div>
      <div class="hint" id="shopmsg">Final Stars bekommst du f\xFCr geplatzte Gegner, Bosse und geschaffte Levels.</div><div class="hint">Kaufen: Linksklick \xB7 K oder A \xB7 \u{1F3AE} A \u2014 T = Shop verlassen</div>`});this.show("shop");let i=[...n.querySelectorAll(".shopitem, .btn")];this.nav=new Li(i,r=>{if(r>=Gl.length){t();return}let o=Gl[r],a=n.querySelector("#shopmsg");if(!o.can(e)){a.textContent="Nicht verf\xFCgbar.";return}let l=o.cost(e);if(e.stars<l){a.textContent=`Dir fehlen noch ${l-e.stars} Final Stars.`;return}e.stars-=l,o.buy(e),this.game.persist(),this.game.audio.pickup();let c=this.nav.i;this.shop(t),this.nav.i=c,this.nav.render(),this.screens.shop.querySelector("#shopmsg").textContent=`${o.name} gekauft!`})}controls(){let t=this.screen("controls",{cls:"menu",body:`<h1>Steuerung</h1>
      <div class="controls">
        <b>Aktion</b><b>Xbox-Controller</b><b>Tastatur / Maus</b>
        <span>Laufen</span><span>Linker Stick</span><span>W A S D</span>
        <span>Kamera</span><span>Rechter Stick</span><span>Maus / Pfeiltasten</span>
        <span>Springen / Doppelsprung</span><span>A</span><span>Leertaste</span>
        <span>Rennen</span><span>Linker Stick dr\xFCcken / X</span><span>Shift</span>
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
      <div class="btn" style="margin-top:16px">Zur\xFCck</div>`});this.show("controls"),this.nav=new Li([...t.querySelectorAll(".btn")],()=>this.game.toMenu())}pause(){let t=[["resume","Weiter"],["restart","Level neu starten"],["controls","Steuerung"],["menu","Hauptmen\xFC"]],e=this.screen("pause",{cls:"menu",body:`<h1>Pause</h1>${t.map(([,n])=>`<div class="btn">${n}</div>`).join("")}`});this.show("pause"),this.nav=new Li([...e.querySelectorAll(".btn")],n=>this.game.pauseAction(t[n][0]))}result(t){let e=t.won?[["next",t.L>=1e4?"Zum Hauptmen\xFC":`Weiter zu Level ${t.L+1}`],["shop","Shop"],["retry","Nochmal"],["menu","Hauptmen\xFC"]]:[["retry","Nochmal versuchen"],["shop","Shop"],["menu","Hauptmen\xFC"]],n=this.screen("result",{cls:"menu",body:t.won?`<h1>${t.L>=1e4?"FINALNIGHT GESCHAFFT!":"Level geschafft!"}</h1>
        <h2>${t.bossName} ist geplatzt! \u{1F389}</h2>
        <div style="font-size:20px;line-height:1.6;margin-bottom:14px;text-align:center">
          Zeit: <b>${Ch(t.time)}</b>${t.newBest?' <span class="stars">Neue Bestzeit!</span>':""}<br>
          Gegner geplatzt: <b>${t.popped}</b><br>
          ${t.lines.map(i=>`${i[0]}: <span class="stars">+${i[1]} \u2B50</span>`).join("<br>")}<br>
          <b>Total: <span class="stars">+${t.stars} \u2B50</span></b> (jetzt ${this.game.save.stars})
        </div>${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`:`<h1>Schwindlig!</h1><h2>Dir sind die Herzen ausgegangen.</h2>
        <div style="font-size:19px;margin-bottom:14px">Gesammelte Sterne bleiben dir: <span class="stars">+${t.stars} \u2B50</span>. Tipp: Im Shop gibt es mehr Herzen.</div>
        ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`});this.show("result"),this.nav=new Li([...n.querySelectorAll(".btn")],i=>this.game.resultAction(e[i][0]))}buildHud(){this.hud=rp(`<div id="hud">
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
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(e);this.h={hearts:t(".hearts"),lv:t(".lvname"),stars:t(".starcount"),enemies:t(".enemies"),time:t(".time"),boss:t(".bossbar"),bname:t(".bname"),bfill:t(".bossbar .fill"),tfill:t(".tfill"),cfill:t(".cfill"),clabel:t(".clabel"),weapon:t(".weapon"),battery:t(".battery"),bat:t(".battery .fill"),prompt:t(".prompt"),toast:t(".toast"),banner:t(".banner"),b1:t(".banner .t1"),b2:t(".banner .t2"),b3:t(".banner .t3"),scope:t(".scope"),bmark:t(".bossmark"),barrow:t(".bossmark .barrow"),blabel:t(".bossmark .blabel"),hurt:t(".hurt"),cross:t(".cross"),mini:t(".mini"),aim:t(".aimbox"),wheel:t(".wheel"),segs:[...this.hud.querySelectorAll(".wheel .seg")]},this._lastHearts=""}showHud(t){this.hud.classList.toggle("show",t)}toast(t,e=1.6){this.h.toast.textContent=t,this.h.toast.style.opacity=1,this.toastT=e}banner(t,e,n,i=5){this.h.b1.textContent=t,this.h.b2.textContent=e,this.h.b3.textContent=n,this.h.banner.style.opacity=1,this.bannerT=i}hurtFlash(){this.h.hurt.style.opacity=1,setTimeout(()=>{this.h.hurt.style.opacity=0},160)}updateHud(t,e){let n=this.h,i=`${e.hearts}/${e.maxHearts}`;if(i!==this._lastHearts){this._lastHearts=i;let a="";for(let l=0;l<e.maxHearts;l++){let c=e.hearts-l;a+=c>=1?'<span class="h">\u2764\uFE0F</span>':c>=.5?'<span class="h">\u{1F494}</span>':'<span class="h e">\u{1F90D}</span>',l%10===9&&(a+="<br>")}n.hearts.innerHTML=a}n.lv.textContent=e.levelName,n.stars.textContent=`\u2B50 ${e.stars}`,n.enemies.textContent=`Soldaten: ${e.enemiesLeft}`,n.time.textContent=Ch(e.time),n.boss.style.display=e.boss?"block":"none",e.boss&&(n.bname.textContent=`\u{1F451} ${e.boss.name}`,n.bfill.style.width=`${100*e.boss.hearts/e.boss.max}%`),n.tfill.style.width=`${e.tension*100}%`;let r=e.curve;if(n.cfill.style.left=r<0?`${50+r*50}%`:"50%",n.cfill.style.width=`${Math.abs(r)*50}%`,n.cfill.style.background=r<0?"#8ecae6":"#ffd166",n.clabel.textContent=r===0?"Kurve: gerade":`Kurve: ${r<0?"\u25C0 links":"rechts \u25B6"} ${Math.round(Math.abs(r)*100)}%`,n.weapon.textContent=(e.weapon==="bsniper"?"\u{1F4A5} Raketen-Sniper (5/s \xB7 Explosion 7 m \xB7 Boss 4)":e.weapon==="hmini"?"\u{1F4AB} Hyper-Minigun (30/s \xB7 1 Schuss \xB7 Boss 5)":e.weapon==="minigun"?"\u{1F300} Minigun (30/s \xB7 3 Treffer \xB7 Boss 40)":e.weapon==="hsniper"?"\u{1F52D} Hyper-Sniper (1 Schuss \xB7 Boss 3)":e.weapon==="rpg"?"\u{1F9E8} Hyper-RPG (Explosion 7 m \xB7 Boss 4)":e.weapon==="giga"?"\u{1F531} Giga-Pistole (\u221E Schuss/s \xB7 1 Schuss \xB7 Boss 2 s)":e.weapon==="fart"?"\u{1F4A8} Furzkanone (2 Schuss \xB7 Boss 10)":e.weapon==="ear"?"\u2734\uFE0F Energie-AR (1 Schuss \xB7 Boss 5 \xB7 Zielfernrohr)":e.weapon==="scythe"?"\u{1F319} Boost-Sense (5 Hiebe \xB7 Boss 10 \xB7 Zielen = Boost)":e.weapon==="blitz"?"\u{1F329}\uFE0F Blitzkanone (2 Treffer \xB7 Boss 10 \xB7 prallt ab \xB7 blendet)":e.weapon==="pistols"?"\u{1F4A0} Energie-Pistolen (100/s \xB7 2 Treffer \xB7 Boss 10)":e.weapon==="cannon"?"\u{1F4A5} Bordgesch\xFCtz (1 Schuss \xB7 Boss 10)":e.weapon==="sword"?"\u{1F5E1}\uFE0F Schwert (5 Hiebe \xB7 Boss 10)":e.weapon==="sniper"?"\u{1F3AF} Sniper (Kopf 1 \xB7 Bauch 2 \xB7 Bein 5)":e.weapon==="ar"?"\u26A1 AR (1 s draufhalten)":`\u{1FA83} Schleuder (Zielfernrohr \xB7 ${e.dmg>1?1:2} Schuss)`)+(e.ammo!==null?` \xB7 \u{1F4E6} ${e.ammo}`:"")+(e.weapon==="sling"?` \xB7 ${Ne[e.stone].icon} ${Ne[e.stone].name}${e.stoneCount!==null?" \xD7"+e.stoneCount:""}`:""),n.cfill.parentElement.parentElement.style.display="none",n.wheel.style.display=e.wheel?"block":"none",e.wheel)for(let a of n.segs){let l=a.dataset.k;a.classList.toggle("sel",l===e.wheel),a.classList.toggle("empty",l!=="kiesel"&&e.stones[l]<=0),a.querySelector(".ct").textContent=l==="kiesel"?"\u221E":`\xD7${e.stones[l]}`}n.scope.style.display=e.scope?"block":"none";let o=e.bossMark;o&&!e.scope?(n.bmark.style.display="flex",n.bmark.style.left=`${o.x*100}%`,n.bmark.style.top=`${o.y*100}%`,n.barrow.style.display=o.inside?"none":"block",n.barrow.style.transform=`rotate(${o.ang}rad)`,n.blabel.textContent=`\u{1F451} Boss ${o.dist} m`):n.bmark.style.display="none",n.cross.style.display=e.scope?"none":"block",n.aim.style.display=e.scope?"none":"flex",n.battery.style.display=e.battery!==null?"block":"none",e.battery!==null&&(n.bat.style.width=`${e.battery*100}%`),e.prompt?(n.prompt.style.display="block",n.prompt.textContent=e.prompt):n.prompt.style.display="none",n.mini.textContent=e.device==="touch"?"":e.device==="gamepad"?"\u{1F3AE} Controller":"\u2328\uFE0F Tastatur/Maus \u2013 Klick ins Bild f\xFCr Maussteuerung",this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(n.toast.style.opacity=0)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&(n.banner.style.opacity=0))}};function Ch(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${String(e).padStart(2,"0")}`}var H_=160,B_=0,op=1.1,O_={head:1,body:.5,legs:.2},z_=8,k_=.2,G_=1/30,V_=180,W_=3,X_=40,q_=.4,Y_=2.6,ap={normal:[2,1],boss:[10,5]},lp=110,Ph=.3,Cb=Math.cos(7*Math.PI/180);var $_=95,Z_=.3,K_=10,J_=Math.cos(8*Math.PI/180),j_=.25,Q_=.01,tM={blitz:150,pistols:120},cp={normal:2,boss:10},eM=3,nM=1.5,Ih={normal:5,boss:10,small:2},iM=1.2,sM=6,rM=5,oM=1.8,aM=.9,hp=300,lM=3,cM=1,hM=70,uM=7,fM=4,dM=2,Pb=Math.cos(5*Math.PI/180),pM=80,mM=.085,gM=220,up=5,fp=3.3,xM=.9,dp=34,yM=.35,_M=120,MM=0,vM=.125;function EM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Lh=class{constructor(){let t=document.getElementById("game");this.renderer=new gl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wa,this.scene=new fr,this.camera=new an(65,window.innerWidth/window.innerHeight,.1,4e3),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}),this.save=np(),this.input=new Ml(t),this.audio=new vl,this.audio.musicOn=this.save.music;let e=new URLSearchParams(location.search).get("seed");this.worldSeed=e?+e>>>0:Math.random()*1e9>>>0;let n=wd(this.worldSeed);tp(n.anchors),this.world=new Il(this.scene,n),this.particles=new Nl(this.scene),this.projectiles=new Ul(this.scene,this.world,this.particles,this.audio),this.projectiles.onRocket=i=>this.explodeRocket(i),this.preview=new Fl(this.scene),this.projectiles.homing=i=>this.magnetTarget(i),this.stone="kiesel",this.wheelOpen=!1,this.wheelSel="kiesel",this.player=new Bl(this.scene,this.world,this.audio,this.particles),this.player.model.visible=!1,this.cam=new kl(this.camera,this.world.collision),this.ui=new Vl(this),this.scaling=Rh(1),this.enemies=[],this.balloons=[],this.pickups=[],this.state="title",this.weapon="sword",this.tension=0,this.curve=0,this.fireHeld=!1,this.sniperCd=0,this.time=0,this.clock=new Or,t.addEventListener("click",()=>{this.audio.init(),this.state==="playing"&&this.input.lastDevice!=="touch"&&this.input.requestPointerLock()}),document.getElementById("loading").remove(),this.ui.title(),this.loop()}persist(){ip(this.save)}onTitleConfirm(){this.state==="title"&&(this.audio.init(),this.audio.setMusic(this.save.music),this.toMenu())}toMenu(){this.state="menu",this.clearLevel(),this.ui.showHud(!1),this.input.releasePointerLock(),this.ui.mainMenu(),this.menuBack=null}menuAction(t){t==="play"?this.startLevel(Math.min(this.save.unlocked,1e4)):t==="levels"?(this.ui.levelSelect(),this.menuBack=()=>this.toMenu()):t==="shop"?(this.ui.shop(()=>this.toMenu()),this.menuBack=()=>this.toMenu()):t==="controls"?(this.ui.controls(),this.menuBack=()=>this.toMenu()):t==="music"?(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.mainMenu(),this.ui.nav.i=4,this.ui.nav.render()):t==="fullscreen"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):t==="quit"&&window.finalnightDesktop&&window.finalnightDesktop.quit()}pauseAction(t){t==="resume"?this.resume():t==="restart"?this.startLevel(this.level.L):t==="controls"?(this.ui.controls(),this.ui.nav.onSelect=()=>this.ui.pause(),this.menuBack=()=>this.ui.pause()):t==="menu"&&this.toMenu()}resultAction(t){let e=this.level.L;if(t==="next")e>=1e4?this.toMenu():this.startLevel(e+1);else if(t==="retry")this.startLevel(e);else if(t==="menu")this.toMenu();else if(t==="shop"){let n=()=>{this.ui.result(this.lastResult),this.menuBack=null};this.ui.shop(n),this.menuBack=n}}pause(){this.ammoDirty&&(this.persist(),this.ammoDirty=!1),this.state="paused",this.audio.stretch(0),this.audio.blowerSound(!1),this.input.releasePointerLock(),this.ui.pause(),this.menuBack=()=>this.resume()}resume(){this.state="playing",this.ui.hideAll(),this.menuBack=null}clearLevel(){for(let t of this.enemies)t.remove();for(let t of this.balloons)t.remove();for(let t of this.pickups)this.scene.remove(t.mesh);this.enemies=[],this.balloons=[],this.pickups=[],this.projectiles.clear(),this.preview.setVisible(!1),this.boss=null,this.player.model.visible=!1,this.audio.stretch(0),this.audio.blowerSound(!1)}startLevel(t){this.clearLevel(),this.audio.init();let e=ro(t);this.level=e,this.scaling=Rh(t);let n=EM(e.seed),i=this.world,r=(y,v,M=i.spots.street)=>{let E=null,b=1/0;for(let _ of M){let w=(_.x-y)**2+(_.z-v)**2;w<b&&(b=w,E=_)}return E?E.clone():new C(y,0,v)},o=r(e.start[0],e.start[1]);o.y=i.collision.groundAt(o.x,o.z,5,6).h;let a=e.region.c,l=Math.atan2(-(a[0]-o.x),-(a[1]-o.z)),c=l,f=-1/0;for(let y=0;y<24;y++){let v=l+y/24*Math.PI*2,M=-Math.sin(v),E=-Math.cos(v),_=i.collision.segmentFree(o.x,o.y+1.6,o.z,o.x+M*40,o.y+1.6,o.z+E*40,20)*40+Math.cos(v-l)*8;_>f&&(f=_,c=v)}this.player.maxHearts=6+this.save.extraHearts,this.player.reset(o,c+Math.PI),this.player.model.visible=!0,this.cam.yaw=c,this.cam.pitch=-.12,this.tension=0,this.curve=0,this.weapon="sword",this.sniperCd=0,this.swordCd=0,this.levelTime=0,this.levelStars=0,this.popped=0,this.damageTaken=!1,this.winT=0,this.loseT=0;let d=y=>Math.hypot(y.x-a[0],y.z-a[1])<=e.region.r,h=[],u=y=>{let v=(i.spots[y]||[]).filter(E=>d(E)&&E.distanceTo(o)>30&&h.every(b=>b.distanceTo(E)>7));if(!v.length)return null;let M=v[n()*v.length|0].clone();return h.push(M),M};for(let y=0;y<e.count;y++){let v=y<e.forceSpaeher?"spaeher":e.types[n()*e.types.length|0],M=e.spots[y%e.spots.length];v==="spaeher"&&(M=n()<.8?"roof":"tower");let E=u(M)||u("street");if(!E)continue;this.spawnEnemy(v,E,{mode:"walk"})}for(let y=0;y<e.small;y++){let v=u("street")||u("arcade");if(!v)break;this.spawnEnemy("kleinwichtel",v,{mode:"walk"})}let p=e.boss,x=r(p.near[0],p.near[1],p.bridge&&i.spots.bridge.length?i.spots.bridge:i.spots.street),m={mode:"walk",chambers:p.chambers,minions:!!p.minions,mega:!!p.mega,scale:p.mega?1.45:1};if(x.y=i.collision.groundAt(x.x,x.z,x.y+2,3).h,this.boss=this.spawnEnemy("boss",x,m),e.balloon){let y=i.spots.street.filter(M=>{let E=M.distanceTo(o);return E>12&&E<60}),v=y.length?y[0]:o.clone().add(new C(8,0,0));this.balloons.push(new zl(this,v.x,v.z,t))}for(let y=0;y<e.hearts;y++){let v=u("street");if(!v)break;let M=$d();M.position.copy(v),this.scene.add(M),this.pickups.push({mesh:M,pos:v})}let g=2+Math.floor(t/8);for(let y=0;y<g;y++){let v=u(y%2?"roof":"arcade")||u("street");if(!v)break;let M=["eis","klebe","magnet"][n()*3|0],E=new se,b=new Kt({color:Ne[M].color,emissive:Ne[M].color,emissiveIntensity:.4,roughness:.4});for(let _=0;_<6;_++){let w=new O(new _n(.22,0),b);w.position.set((Math.random()-.5)*.6,.2+(_>3?.25:0),(Math.random()-.5)*.6),w.castShadow=!0,E.add(w)}E.position.copy(v),this.scene.add(E),this.pickups.push({mesh:E,pos:v,stone:M,amount:5})}this.stone="kiesel",this.wheelOpen=!1,this.state="playing",this.ui.hideAll(),this.ui.showHud(!0),this.ui.banner(`Level ${t} / ${1e4}`,e.name,`${e.intro}  Boss: ${e.bossName}`,6),this.menuBack=null}spawnEnemy(t,e,n={}){let i=new Ol(this,t,e,n);return this.enemies.push(i),i}onEnemyDefeated(t){this.popped++;let e=this.level.L,n=t.isBoss?500:t.cfg.stars+Math.floor(e/10);if(this.levelStars+=n,this.save.stars+=n,this.save.totalStars+=n,this.persist(),t.isBoss){this.ui.toast(`${this.level.bossName.split(" (")[0]} ist geplatzt! +${n} \u2B50`,3),this.particles.confetti(t.pos.clone().add(new C(0,3,0)),400,16),this.audio.win(),this.winT=3.2,this.input.rumble(1,1,500);for(let i of this.enemies)i!==t&&i.alive&&i.defeat()}else this.ui.toast(`PLOPP! +${n} \u2B50`,1.2)}finishLevel(t){this.ammoDirty&&(this.persist(),this.ammoDirty=!1);let e=this.level.L,n=[["Gegner & Boss",this.levelStars]],i=0,r=!1;if(t){let o=sp;n.push(["Level geschafft",o]),i+=o,this.damageTaken||(n.push(["Ohne einen Treffer",5]),i+=5),this.save.unlocked=Math.max(this.save.unlocked,Math.min(1e4,e+1)),(this.save.best[e]===void 0||this.levelTime<this.save.best[e])&&(this.save.best[e]=this.levelTime,r=!0),this.save.stars+=i,this.save.totalStars+=i,this.persist()}this.state="result",this.audio.stretch(0),this.audio.blowerSound(!1),this.preview.setVisible(!1),this.ui.showHud(!1),this.input.releasePointerLock(),this.lastResult={won:t,L:e,time:this.levelTime,popped:this.popped,stars:this.levelStars+i,lines:n,newBest:r,bossName:this.level.bossName},this.ui.result(this.lastResult)}updatePlaying(t,e){let n=this.player;if(e.wheel&&n.alive&&this.weapon==="sling"){this.wheelOpen||(this.wheelOpen=!0,this.wheelSel=this.stone,this.wheelVec={x:0,y:0},this.audio.click()),this.wheelVec.x=this.wheelVec.x*.7+e.wheelX,this.wheelVec.y=this.wheelVec.y*.7+e.wheelY;let h=this.wheelVec.x,u=this.wheelVec.y;if(Math.hypot(h,u)>.5){let p=Math.atan2(h,-u),x=(Math.round(p/(Math.PI/2))%4+4)%4,m=Ii[x];m!==this.wheelSel&&(this.wheelSel=m,this.audio.click())}t*=.25,e={...e,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,fire:this.fireHeld,jump:!1}}else if(this.wheelOpen){this.wheelOpen=!1;let h=this.wheelSel;h==="kiesel"||this.save.stones[h]>0?(this.stone=h,this.ui.toast(`${Ne[h].icon} ${Ne[h].name}`,1)):this.ui.toast(`Keine ${Ne[h].name}e \u2013 Shop oder Steinhaufen suchen`,1.6)}if(this.levelTime+=t,e.stoneCycle&&this.weapon==="sling"){let h=Ii.indexOf(this.stone);for(let u=0;u<Ii.length;u++){h=(h+1)%Ii.length;let p=Ii[h];if(p==="kiesel"||this.save.stones[p]>0){this.stone=p;break}}this.ui.toast(`${Ne[this.stone].icon} ${Ne[this.stone].name}`,1),this.audio.click()}if(e.pause){this.pause();return}if(e.toggleMusic&&(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.toast(`Musik ${this.save.music?"an":"aus"}`)),e.weaponSwitch||e.weapon1||e.weapon2||e.weapon3||e.weapon4||e.weapon5||e.weapon6||e.weapon7||e.weapon8||e.weapon9||e.weapon0||e.weaponHS||e.weaponRPG||e.weaponMini||e.weaponHMini||e.weaponBS){let h=["sword","sling"];this.save.sniper&&h.push("sniper"),this.save.ar&&h.push("ar"),this.save.blitz&&h.push("blitz"),this.save.pistols&&h.push("pistols"),this.save.scythe&&h.push("scythe"),this.save.ear&&h.push("ear"),this.save.giga&&h.push("giga"),this.save.fart&&h.push("fart"),this.save.hsniper&&h.push("hsniper"),this.save.rpg&&h.push("rpg"),this.save.minigun&&h.push("minigun"),this.save.hmini&&h.push("hmini"),this.save.bsniper&&h.push("bsniper");let u=this.weapon;e.weapon1?u="sword":e.weapon2?u="sling":e.weapon3?u="sniper":e.weapon4?u="ar":e.weapon5?u="blitz":e.weapon6?u="pistols":e.weapon7?u="scythe":e.weapon8?u="ear":e.weapon9?u="giga":e.weapon0?u="fart":e.weaponHS?u="hsniper":e.weaponRPG?u="rpg":e.weaponMini?u="minigun":e.weaponHMini?u="hmini":e.weaponBS?u="bsniper":u=h[(h.indexOf(this.weapon)+1)%h.length],h.includes(u)?u!==this.weapon&&(this.weapon=u,this.tension=0,this.ui.toast({sniper:"\u{1F3AF} Sniper-Schleuder",ar:"\u26A1 AR \u2013 Schnellfeuer",sword:"\u{1F5E1}\uFE0F Schwert",sling:"\u{1FA83} Steinschleuder",blitz:"\u{1F329}\uFE0F Blitzkanone",pistols:"\u{1F4A0} Energie-Pistolen",scythe:"\u{1F319} Boost-Sense",ear:"\u2734\uFE0F Energie-AR (Hypersniper)",giga:"\u{1F531} Giga-Pistole",fart:"\u{1F4A8} Furzkanone",hsniper:"\u{1F52D} Hyper-Sniper",rpg:"\u{1F9E8} Hyper-RPG",minigun:"\u{1F300} Minigun",hmini:"\u{1F4AB} Hyper-Minigun",bsniper:"\u{1F4A5} Raketen-Sniper"}[u],1),this.audio.click()):this.ui.toast({ar:"AR im Shop kaufen (1000 \u2B50)",sniper:"Sniper im Shop kaufen (1000 \u2B50)",blitz:"Blitzkanone im Shop kaufen (4000 \u2B50)",pistols:"Energie-Pistolen im Shop kaufen (7000 \u2B50)",scythe:"Boost-Sense im Shop kaufen (3000 \u2B50)",ear:"Energie-AR im Shop kaufen (10000 \u2B50)",giga:"Giga-Pistole im Shop kaufen (40000 \u2B50)",fart:"Furzkanone im Shop kaufen (500 \u2B50)",hsniper:"Hyper-Sniper im Shop kaufen (5000 \u2B50)",rpg:"Hyper-RPG im Shop kaufen (8000 \u2B50)",minigun:"Minigun im Shop kaufen (3000 \u2B50)",hmini:"Hyper-Minigun im Shop kaufen (40000 \u2B50)",bsniper:"Raketen-Sniper im Shop kaufen (20000 \u2B50)"}[u],1.5)}let i=n.alive&&this.winT<=0,r=i&&e.aim&&this.weapon!=="scythe",o=r&&(this.weapon==="sniper"||this.weapon==="sling"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="bsniper");if(this.tension&&(this.tension=0,this.audio.stretch(0)),this.slingCd=(this.slingCd||0)-t,i&&!n.balloon&&(this.weapon==="sling"||this.weapon==="fart")&&e.fire&&this.slingCd<=0&&this.shootSling(o,this.weapon==="fart"),this.gigaBeam&&(this.gigaBeam.visible=!1),i&&!n.balloon&&this.weapon==="giga"&&e.fire&&this.fireGiga(t),e.prone&&i&&!n.balloon&&(n.prone?n.prone=!1:n.grounded&&!n.swimming&&(n.prone=!0,n.dashT=0,this.ui.toast("Hingelegt \u{1F6CC}",1))),this.cam.prone=n.prone,n.shield=i&&!!e.shield&&!n.balloon&&!n.prone&&!n.swimming,this.grenadeCd=(this.grenadeCd||0)-t,i&&!n.balloon&&e.grenade&&this.grenadeCd<=0&&this.throwGrenade(),this.hyperCd=(this.hyperCd||0)-t,i&&!n.balloon&&(this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="bsniper")&&e.fire&&this.hyperCd<=0&&this.shootHyper(this.weapon),this.sniperCd-=t,i&&!n.balloon&&this.weapon==="sniper"&&e.fire&&!this.fireHeld&&this.sniperCd<=0&&this.useAmmo()&&this.shootSniper(o),this.arCd=(this.arCd||0)-t,i&&!n.balloon&&this.weapon==="ar"&&e.fire&&this.arCd<=0&&(this.arCd=vM,this.useAmmo()&&this.shootAR()),this.cannonCd=(this.cannonCd||0)-t,i&&n.balloon&&(n.balloon.aimCannon(this.cam.forward),e.fire&&this.cannonCd<=0&&this.shootCannon()),this.energyCd=(this.energyCd||0)-t,i&&!n.balloon&&(this.weapon==="blitz"||this.weapon==="pistols")&&e.fire){let h=this.weapon==="blitz"?j_:Q_,u=0;for(;this.energyCd<=0&&u<12;)this.shootEnergy(this.weapon),this.energyCd+=h,u++;this.energyCd<0&&(this.energyCd=0)}if(this.earCd=(this.earCd||0)-t,i&&!n.balloon&&this.weapon==="ear"&&e.fire){let h=0;for(;this.earCd<=0&&h<3;)this.shootEnergy("ear"),this.earCd+=mM,h++;this.earCd<0&&(this.earCd=0)}if(this.miniCd=(this.miniCd||0)-t,i&&!n.balloon&&(this.weapon==="minigun"||this.weapon==="hmini")&&e.fire){n.miniSpin=40;let h=0;for(;this.miniCd<=0&&h<4;)this.shootMini(),this.miniCd+=G_,h++;this.miniCd<0&&(this.miniCd=0)}this.swordCd=(this.swordCd||0)-t,i&&this.weapon==="sword"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(),i&&this.weapon==="scythe"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(fp),this.dashCd=(this.dashCd||0)-t,i&&this.weapon==="scythe"&&e.aim&&!this.aimHeld&&this.dashCd<=0&&!n.balloon&&!n.swimming&&this.scytheDash(),n.dashT>0&&this.dashHits(),this.aimHeld=e.aim,this.fireHeld=e.fire;let a=null;if(i&&n.balloon){if(a=null,e.interact){let h=n.balloon;h.occupied=!1,n.balloon=null;let u=new C(Math.cos(h.yaw),0,-Math.sin(h.yaw)).multiplyScalar(2.2);n.pos.copy(h.pos).add(u),n.pos.y+=1.2,n.vel.copy(h.vel),n.grounded=!1,this.audio.blowerSound(!1),this.ui.toast("Ausgestiegen",1)}}else if(i){let h=this.balloons.find(u=>!u.occupied&&Math.hypot(u.pos.x-n.pos.x,u.pos.z-n.pos.z)<4.2&&Math.abs(u.pos.y-n.pos.y)<3);h&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: In den Heissluftballon steigen`,e.interact&&(h.occupied=!0,n.balloon=h,this.audio.pickup(),this.ui.toast("\u{1F388} Laubbl\xE4ser an! A = steigen, B = sinken, RT = Bordgesch\xFCtz",3)))}let l=n.balloon?o?"scope":"balloon":o?"scope":r||this.tension>0?"aim":"normal",c=n.balloon?e:null;for(let h of this.balloons)h.update(t,h===n.balloon?c:null,this.cam.yaw);n.balloon&&n.balloon.seat(n.pos),n.weapon=this.weapon,this.input.touch.setContext({weapon:n.balloon?"cannon":this.weapon,balloon:!!n.balloon}),n.update(t,i?e:{...e,moveX:0,moveY:0,jump:!1},this.cam.yaw,r&&!o||n.shield,this.tension),n.model.visible=l!=="scope",this.cam.update(t,n.pos,e,l,1);let f=i&&!o&&!["sword","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper"].includes(this.weapon)&&(r||this.tension>0);if(this.preview.setVisible(f),f){let{origin:h,vel:u,curve:p,grav:x}=this.launchParams(this.weapon==="sling"?this.tension:1);this.preview.update(h,u,p,this.world,m=>this.enemies.find(g=>g.testHit(m,.05)),this.time,x)}this.projectiles.update(t,h=>{if(h.owner==="player"){for(let p of this.enemies){let x=p.testHit(h.pos);if(x){let m=x.chamber,g=h.pos.distanceTo(h.start),y;if(h.weapon==="sniper")y=m.maxHp*O_[x.zone]+1e-4,x.zone==="head"?this.ui.toast("KOPFTREFFER! \u{1F3AF}",1.2):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1);else{if(h.weapon==="rpg"||h.weapon==="grenade"||h.weapon==="bsniper")return this.explodeRocket(h),!0;if(h.weapon==="hsniper"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*lM/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4,g>55&&this.ui.toast(`Hyper-Treffer! ${Math.round(g)} m`,1)}else if(h.weapon==="hmini"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*up/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="minigun"){let v=W_;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*X_/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="ear"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*up/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="blitz"||h.weapon==="pistols"){let v=cp.normal;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*cp.boss/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4,p.blindT=p.isBoss?nM:eM}else if(h.weapon==="cannon"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),b=_=>Math.round(_*K_/M);v=Math.max(1,b(E+1)-b(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="ar")y=m.maxHp/z_+1e-4;else{let v=this.save.stonePower>0?1:0,M=ap.normal[v];if(p.isBoss){let E=p.chambers.length,b=p.chambers.indexOf(m),_=ap.boss[v],w=D=>Math.round(D*_/E);M=Math.max(1,w(b+1)-w(b))}y=m.maxHp/M+1e-4,h.curve!==0&&Math.abs(h.curve)>.2?this.ui.toast("Kurvenschuss!",1):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1)}}if(p.applyHit(m,y,h.vel),h.fart)for(let v=0;v<10;v++)this.particles.puff(h.pos,new C((Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3),.5,1,"#a7d86a");return p.alive&&h.stone==="eis"&&(p.frozenT=p.isBoss?Rd:Td,this.ui.toast("Eingefroren! \u{1F9CA}",1),this.particles.puff(h.pos,new C(0,1,0),.6,.6,"#d8f6ff")),p.alive&&h.stone==="klebe"&&(p.slowT=Ad,this.ui.toast("Klebt! \u{1F36F}",1)),!0}}return!1}let u=n.center(this._pc||(this._pc=new C));if(n.balloon&&(u.y=n.balloon.pos.y+1.4),n.alive&&n.shield&&h.pos.distanceToSquared(u)<1.4){let p=-Math.sin(this.cam.yaw),x=-Math.cos(this.cam.yaw),m=h.pos.x-u.x,g=h.pos.z-u.z,y=Math.hypot(m,g)||1;if((m*p+g*x)/y>.17)return this.shieldBlock(h.pos),!0}return n.alive&&h.pos.distanceToSquared(u)<.7?(this.hurtPlayer(h.damage,h.pos),!0):!1});for(let h of this.enemies)h.update(t);this.enemies=this.enemies.filter(h=>!h.removed);for(let h of this.pickups)if(!h.taken){if(h.mesh.rotation.y+=t*2,h.mesh.position.y=h.pos.y+Math.sin(this.time*3+h.pos.x)*.15,h.stone){n.alive&&h.pos.distanceTo(n.pos)<1.8&&(h.taken=!0,this.scene.remove(h.mesh),this.save.stones[h.stone]+=h.amount,this.persist(),this.audio.pickup(),this.ui.toast(`+${h.amount} ${Ne[h.stone].icon} ${Ne[h.stone].name}e`,1.5));continue}n.alive&&h.pos.distanceTo(n.pos)<1.8&&n.hearts<n.maxHearts&&(h.taken=!0,this.scene.remove(h.mesh),n.heal(1),this.audio.pickup(),this.ui.toast("+1 \u2764\uFE0F",1))}if(this.winT>0&&(this.winT-=t,this.winT<=0)){this.finishLevel(!0);return}if(this.loseT>0&&(this.loseT-=t,this.loseT<=0)){this.finishLevel(!1);return}let d=this.boss&&this.boss.alive;this.ui.updateHud(t,{hearts:n.hearts,maxHearts:n.maxHearts,levelName:`Level ${this.level.L}: ${this.level.name}`,stars:this.save.stars,enemiesLeft:this.enemies.filter(h=>h.alive&&!h.isBoss).length,time:this.levelTime,boss:d?{name:this.level.bossName,hearts:this.boss.hearts,max:this.boss.maxHearts}:null,tension:this.weapon==="sling"?Math.max(0,1-(this.slingCd||0)/Ph):this.weapon==="sniper"?Math.max(0,1-this.sniperCd/op):0,curve:this.curve,ammo:n.balloon||["sling","sword","blitz","pistols","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper"].includes(this.weapon)?null:this.save.ammo,stone:this.stone,stoneCount:this.stone==="kiesel"?null:this.save.stones[this.stone],stones:this.save.stones,wheel:this.wheelOpen?this.wheelSel:null,weapon:n.balloon?"cannon":this.weapon,dmg:this.save.stonePower>0?2:1,bossMark:this.bossMarker(),scope:o,battery:n.balloon?n.balloon.battery:null,prompt:a,device:this.input.lastDevice})}bossMarker(){let t=this.boss;if(!t||!t.alive)return null;let e=t.pos.clone();e.y+=3.2*t.scale;let n=Math.round(e.distanceTo(this.player.pos));e.project(this.camera);let i=e.x,r=e.y,o=e.z>1;o&&(i=-i,r=-r);let a=!o&&Math.abs(i)<.92&&Math.abs(r)<.88,l=0;if(!a){let c=Math.max(Math.abs(i)/.92,Math.abs(r)/.85,1e-6);o&&c<1,i/=c,r/=c,l=Math.atan2(-r,i)}return{x:(i+1)/2,y:(1-r)/2,dist:n,inside:a,ang:l}}assistDir(t,e){return e.clone().normalize()}launchParams(t){let e=this.player,n=this.cam.forward.clone();if(this.weapon==="ar"){let r=e.balloon?e.balloon.pos.clone().add(new C(0,2,0)):this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(_M),curve:0,grav:MM}}if(this.weapon==="sniper"){let r=this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(H_),curve:0,grav:B_}}return{origin:this.cam.cam.position.clone().addScaledVector(n,1),vel:n.multiplyScalar(lp),curve:0,grav:0}}shootSling(t,e=!1){let{origin:i,vel:r,grav:o}=this.launchParams(1);if(r.copy(this.assistDir(i,r.clone().normalize()).multiplyScalar(lp)),e){r.normalize().multiplyScalar(pM);let l=this.projectiles.spawn("player",i,r,0,0);l.damage=Ah(this.save),l.weapon="fart",this.projectiles.setFart(l),this.slingCd=Ph,this.audio.fart(0),this.particles.puff(i,r.clone().multiplyScalar(.02),.5,.6,"#b5e07a"),this.input.rumble(.3,.3,120);return}let a=this.projectiles.spawn("player",i,r,0,o);a.damage=Ah(this.save),this.slingCd=Ph,this.stone!=="kiesel"&&(this.save.stones[this.stone]>0&&(this.save.stones[this.stone]--,this.ammoDirty=!0,this.projectiles.setStone(a,this.stone)),this.save.stones[this.stone]<=0&&(this.ui.toast(`${Ne[this.stone].name}e leer \u2013 zur\xFCck zum Kiesel`,1.4),this.stone="kiesel")),this.audio.shoot(1),this.input.rumble(.2,.5,90),this.cam.shake=.15}swingSword(t=Y_){let e=this.player;this.swordCd=q_,e.swingT=so,this.audio.shoot(.35);let n=null,i=1/0;for(let r of this.enemies){if(!r.alive||r.state==="flee")continue;let o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a)-.55*r.scale,c=e.pos.y+1-(r.pos.y+1.1*r.scale);l>t||Math.abs(c)>1.6*r.scale+.8||l<i&&(i=l,n=r)}n&&(e.yaw=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z),this.meleeHit(n),this.input.rumble(.6,.6,120),this.cam.shake=.25)}meleeHit(t){let e=this.player,n=new C(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize().multiplyScalar(8),i=t.chambers.find(o=>o.alive);if(!i)return;let r=t.type==="kleinwichtel"?Ih.small:Ih.normal;if(t.isBoss){let o=t.chambers.length,a=t.chambers.indexOf(i),l=c=>Math.round(c*Ih.boss/o);r=Math.max(1,l(a+1)-l(a))}t.applyHit(i,i.maxHp/r+1e-4,n)}scytheDash(){let t=this.player,e=this.cam.forward,n=Math.hypot(e.x,e.z)||1,i=Math.max(7,Math.min(24,7+e.y*30));t.dash(e.x/n*dp,i,e.z/n*dp,yM),this.dashCd=xM,this.dashHit=new Set,t.swingT=so,this.audio.zap("blitz"),this.particles.puff(t.pos.clone().add(new C(0,1,0)),new C(-e.x,.3,-e.z),.5,.4,"#b7a3ff"),this.input.rumble(.4,.7,120),this.cam.shake=Math.max(this.cam.shake,.15)}dashHits(){let t=this.player;for(let e of this.enemies){if(!e.alive||this.dashHit.has(e))continue;let n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)-.55*e.scale,i=t.pos.y+1-(e.pos.y+1.1*e.scale);n>fp||Math.abs(i)>1.6*e.scale+1.2||(this.dashHit.add(e),this.meleeHit(e),this.audio.shoot(.35))}}shootCannon(){let t=this.player.balloon;this.cannonCd=Z_;let e=t.muzzleWorld(),i=this.cam.cam.position.clone().addScaledVector(this.cam.forward,90).sub(e).normalize(),r=null,o=J_,a=new C;for(let c of this.enemies)if(c.alive)for(let f of c.chambers){if(!f.alive)continue;c.chamberWorld(f,a);let d=a.clone().sub(e),h=d.length();if(h>200)continue;let u=d.divideScalar(h).dot(i);u>o&&(o=u,r=a.clone())}r&&i.copy(r.sub(e).normalize());let l=this.projectiles.spawn("player",e,i.multiplyScalar($_),0,0);l.weapon="cannon",l.mesh.scale.setScalar(2.2),this.audio.shoot(1),this.audio.tone(70,.25,"sine",.35,35),this.particles.puff(e,i.clone().normalize().multiplyScalar(3),.5,.4,"#ffffff"),this.input.rumble(.5,.5,90),this.cam.shake=Math.max(this.cam.shake,.18)}shootEnergy(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n);if(t==="ear"){let a=this.projectiles.spawn("player",i,r.multiplyScalar(gM),0,0);a.weapon="ear",this.projectiles.setEnergy(a,"hyper",0),e.fireT=.4,this.audio.zap("ear"),this.input.rumble(.15,.4,40),this.cam.shake=Math.max(this.cam.shake,.05);return}let o=this.projectiles.spawn("player",i,r.multiplyScalar(tM[t]),0,0);o.weapon=t,this.pistolSide=!this.pistolSide,this.projectiles.setEnergy(o,t==="blitz"?"blitz":this.pistolSide?"pistolR":"pistolL",3),e.fireT=.4,this.audio.zap(t),t==="blitz"?(this.input.rumble(.3,.6,70),this.cam.shake=Math.max(this.cam.shake,.1)):this.input.rumble(.05,.25,20)}shootMini(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.2),i=this.assistDir(n,e),r=this.projectiles.spawn("player",n,i.multiplyScalar(V_),0,0);r.weapon=this.weapon==="hmini"?"hmini":"minigun",this.projectiles.setEnergy(r,r.weapon==="hmini"?"hyper":"mini",0),t.fireT=.4,this.miniSnd=(this.miniSnd||0)+1,this.miniSnd%2===0&&this.audio.shoot(.25),this.input.rumble(.25,.45,40),this.cam.shake=Math.max(this.cam.shake,.06)}throwGrenade(){let t=this.player;this.grenadeCd=iM;let e=this.cam.forward,n=t.pos.clone().add(new C(0,1.8,0)).addScaledVector(new C(e.x,0,e.z).normalize(),.6),i=new C(e.x,Math.max(e.y,-.2)+.35,e.z).normalize(),r=this.projectiles.spawn("player",n,i.multiplyScalar(24).add(new C(t.vel.x*.5,0,t.vel.z*.5)),0,22);r.weapon="grenade",this.projectiles.setGrenade(r,oM),t.swingT=so,this.audio.jump(),this.input.rumble(.2,.3,80)}shootHyper(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n,250);this.spawnHyper(t,i,r),this.hyperCd=t==="rpg"?cM:t==="bsniper"?k_:aM,e.fireT=.5,this.input.rumble(.5,.9,140),this.cam.shake=Math.max(this.cam.shake,t==="rpg"?.3:.2)}spawnHyper(t,e,n){if(t==="bsniper"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(hp),0,0);i.weapon="bsniper",this.projectiles.setRocket(i),this.audio.sniperShot()}else if(t==="rpg"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(hM),0,0);i.weapon="rpg",this.projectiles.setRocket(i),this.audio.rocket()}else{let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(hp),0,0);i.weapon="hsniper",i.sniper=!0,this.projectiles.setEnergy(i,"hyper",0),this.audio.sniperShot()}}explodeRocket(t){t.exploded||(t.exploded=!0,t.weapon==="grenade"?this.explode(t.pos.clone(),sM,rM):this.explode(t.pos.clone(),uM,fM))}explode(t,e,n){for(let r of this.enemies){if(!r.alive)continue;let o=Math.hypot(r.pos.x-t.x,r.pos.z-t.z),a=Math.abs(r.pos.y+r.scale-t.y);if(o>e+.5*r.scale||a>e)continue;let l=new C(r.pos.x-t.x,0,r.pos.z-t.z).normalize().multiplyScalar(10);if(!r.isBoss){for(let f of r.chambers)f.alive&&r.alive&&r.applyHit(f,f.maxHp+1,l);continue}let c=r.chambers.reduce((f,d)=>f+d.maxHp,0)/n+1e-4;for(let f of r.chambers){if(!f.alive||c<=0)continue;let d=Math.min(c,f.hp+1e-4);c-=d,r.applyHit(f,d,l)}}for(let r=0;r<26;r++)this.particles.puff(t,new C((Math.random()-.5)*14,Math.random()*9,(Math.random()-.5)*14),.6+Math.random()*.7,.8,["#ffcf4a","#ff7bf2","#ff8c2b","#ffffff","#9a958c"][r%5]);this.particles.confetti(t,60,10,["#ffcf4a","#ff7bf2","#ffffff"]);let i=t.distanceTo(this.player.pos);this.audio.boom(i),this.cam.shake=Math.max(this.cam.shake,Math.max(.1,.6-i*.01)),this.input.rumble(.8,1,250)}gigaTarget(t,e,n=250){let i=null,r=1/0,o=new C,a=this.world.collision;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,o);let f=o.clone().sub(t),d=f.length(),h=f.dot(e);d>n||d>=r||h<=0||Math.sqrt(Math.max(0,d*d-h*h))>c.r*l.scale||a.segmentFree(t.x,t.y,t.z,o.x,o.y,o.z,30)<.97||(r=d,i={e:l,c,w:o.clone()})}return i}gigaHit(t,e,n){let{e:i,c:r}=t;if(!i.isBoss){i.applyHit(r,r.maxHp+1,n);return}if(i.gigaAcc=(i.gigaAcc||0)+e,i.gigaAcc<.1)return;let o=i.chambers.reduce((a,l)=>a+l.maxHp,0);i.applyHit(r,o/dM*i.gigaAcc+1e-4,n),i.gigaAcc=0}fireGiga(t){let e=this.player,n=this.cam.forward.clone(),i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.gigaTarget(i,n),o;if(r)this.gigaHit(r,t,n.clone().multiplyScalar(6)),o=r.w;else{let f=this.world.collision.segmentFree(i.x,i.y,i.z,i.x+n.x*250,i.y+n.y*250,i.z+n.z*250,60);o=i.clone().addScaledVector(n,250*f)}if(!this.gigaBeam){let f=new Xt(.05,.05,1,6,1,!0);f.translate(0,.5,0),f.rotateX(Math.PI/2),this.gigaBeam=new O(f,new be({color:"#bff8ff",transparent:!0,opacity:.85})),this.gigaBeam.material.userData.noToon=!0,this.scene.add(this.gigaBeam)}e.giga.updateWorldMatrix(!0,!1);let a=new C(0,.02,.55).applyMatrix4(e.giga.matrixWorld),l=this.gigaBeam;l.visible=!0,l.position.copy(a),l.lookAt(o);let c=.6+Math.random()*.8;l.scale.set(c,c,a.distanceTo(o)),l.material.color.setHSL(this.time*2%1,1,.75),Math.random()<.4&&this.particles.puff(o,new C(0,.5,0),.2,.3,"#ffffff"),e.fireT=.4,this.audio.giga(),this.input.rumble(.1,.3,30)}shieldBlock(t){this.audio.click(),this.particles.puff(t,new C(0,1.5,0),.4,.35,"#cfe3ff"),this.input.rumble(.3,.2,60),this.shieldBlocks=(this.shieldBlocks||0)+1}hurtPlayer(t,e){let n=this.player;return!n.alive||!n.hit(t)?!1:(this.damageTaken=!0,this.audio.hurt(),this.ui.hurtFlash(),this.input.rumble(.8,.4,200),this.cam.shake=.6,this.particles.puff(e,new C(0,2,0),.6,.5,"#ffc2d1"),n.alive||(this.loseT=3,this.audio.lose(),this.preview.setVisible(!1)),!0)}magnetTarget(t,e=Cd,n=.35){let i=null,r=e*e,o=t.vel.clone().normalize(),a=new C;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,a);let f=a.distanceToSquared(t.pos);f<r&&a.clone().sub(t.pos).normalize().dot(o)>n&&(r=f,i=a.clone())}return i}useAmmo(){return this.save.ammo>0?(this.save.ammo--,this.ammoDirty=!0,!0):((!this.noAmmoT||this.time>this.noAmmoT)&&(this.ui.toast("Keine Munition! Shop: 1000 Schuss = 200 \u2B50",1.5),this.audio.click(),this.noAmmoT=this.time+1.5),!1)}shootAR(){let{origin:t,vel:e,grav:n}=this.launchParams(1),i=this.projectiles.spawn("player",t,e,0,n);i.weapon="ar",this.audio.shoot(.4),this.input.rumble(.15,.3,50),this.cam.shake=Math.max(this.cam.shake,.08)}shootSniper(t){let{origin:e,vel:n,grav:i}=this.launchParams(1),r=this.projectiles.spawn("player",e,n,0,i);r.weapon="sniper",r.sniper=!0,this.sniperCd=op,this.audio.shoot(1),this.audio.tone(90,.3,"sine",.4,40),this.input.rumble(.6,.6,140),this.cam.shake=t?.1:.3}updateAttract(t){let e=this.time*.05,n=new C(-20,0,0);this.camera.position.set(n.x+Math.cos(e)*150,70,n.z+Math.sin(e)*120),this.camera.lookAt(n.x,10,n.z),this.camera.fov!==60&&(this.camera.fov=60,this.camera.updateProjectionMatrix())}loop(){requestAnimationFrame(()=>this.loop());let t=Math.min(.05,this.clock.getDelta());this.time+=t,this.input.touch.setVisible(this.state==="playing");let e=this.input.update();if(this.state==="title"){let i=document.getElementById("padinfo");i&&(i.textContent=this.input.padConnected?`\u{1F3AE} Controller verbunden: ${this.input.padName.slice(0,40)}`:"Kein Controller erkannt \u2013 Xbox-Controller per USB/Bluetooth verbinden und eine Taste dr\xFCcken."),(e.confirm||this.input.padConnected&&e.anyKey)&&this.onTitleConfirm(),this.updateAttract(t)}else if(this.state==="playing")this.updatePlaying(t,e);else{this.state!=="paused"&&this.updateAttract(t);let i=this.ui.handleNav(e);!i&&e.buy&&this.ui.current==="shop"&&this.ui.nav&&(this.ui.nav.onSelect(this.ui.nav.i),i="select"),!i&&(e.back||e.shopExit&&this.ui.current==="shop")&&this.menuBack?this.menuBack():this.state==="paused"&&e.pause&&this.resume()}let n=this.state==="playing"||this.state==="paused"?this.player.pos:new C(-20,0,0);if(this.world.update(t,n,this.time),this.state!=="paused"){this.particles.update(t,(i,r,o)=>this.world.collision.groundAt(i,r,o,.2).h);for(let i of this.world.trampolines){let r=i.data.mesh,o=r.userData.wobble||0;o>0&&(r.userData.wobble=Math.max(0,o-t*2.5),r.scale.y=1-Math.sin(o*25)*o*3,r.position.y=.55-Math.sin(o*25)*o*.25)}}if(this.toonT=(this.toonT||0)-1,this.toonT<=0){this.toonT=20,yd(this.scene),Rl(this.player.model);for(let i of this.enemies)i.root&&Rl(i.root);for(let i of this.balloons)i.group&&Rl(i.group)}this.renderer.render(this.scene,this.camera)}};window.addEventListener("load",()=>{setTimeout(()=>{try{window.game=new Lh}catch(s){let t=document.getElementById("loading");throw t&&(t.textContent="Fehler beim Start: "+s.message),s}},30)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
