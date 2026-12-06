(()=>{var Uu=0,Uc=1,Fu=2;var Wr=1,Pa=2,Ns=3,Pi=0,We=1,be=2,$i=0,Hs=1,Fc=2,Bc=3,Oc=4,Bu=5;var Zi=100,Ou=101,zu=102,ku=103,Gu=104,Vu=200,Wu=201,Xu=202,qu=203,zc=204,kc=205,Yu=206,$u=207,Zu=208,Ku=209,Ju=210,ju=211,Qu=212,td=213,ed=214,qo=0,Yo=1,$o=2,Es=3,Zo=4,Ko=5,Jo=6,jo=7,Xr=0,nd=1,id=2,Zn=0,Gc=1,Vc=2,Wc=3,Xc=4,qc=5,Yc=6,$c=7;var Zc=300,Ki=301,Us=302,Ia=303,La=304,Dn=1e3,Pn=1001,Qo=1002,ke=1003,sd=1004;var qr=1005;var cn=1006,Da=1007;var di=1008;var fn=1009,Kc=1010,Jc=1011,Fs=1012,Na=1013,Vn=1014,Un=1015,Wn=1016,Ha=1017,Ua=1018,Ji=1020,jc=35902,Qc=35899,th=1021,eh=1022,wn=1023,li=1026,fi=1027,Fa=1028,Ba=1029,Ii=1030,Oa=1031;var za=1033,Yr=33776,$r=33777,Zr=33778,Kr=33779,ka=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37488,Za=37489,Jr=37490,Ka=37491,Ja=37808,ja=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,jr=36285,gl=36286;var ar=2300,ta=2301,Wo=2302,Sc=2303,bc=2400,Tc=2401,Rc=2402;var rd=3200;var ji=0,od=1,pi="",De="srgb",lr="srgb-linear",cr="linear",Se="srgb";var Xo=7680;var ad=519,ld=512,cd=513,hd=514,nh=515,ud=516,dd=517,ih=518,sh=519,rh=35044,Bs=35048;var oh="300 es",In=2e3,ws=2001;function Op(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fd(){let s=hr("canvas");return s.style.display="block",s}var tu={},Ss=null;function ur(...s){let t="THREE."+s.shift();Ss?Ss("log",t,...s):console.log(t,...s)}function pd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=pd(s);let t="THREE."+s.shift();if(Ss)Ss("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=pd(s);let t="THREE."+s.shift();if(Ss)Ss("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function sr(...s){let t=s.join(" ");t in tu||(tu[t]=!0,ie(...s))}function md(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gd={[qo]:qo,[$o]:Jo,[Zo]:Zo,[Es]:Ko,[Yo]:Yo,[Jo]:$o,[jo]:jo,[Ko]:Es},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,ea=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function kp(s,t){return(s%t+t)%t}function jl(s,t,e){return(1-e)*s+e*t}function xd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(s,t){if(t.constructor===Float32Array)return s;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Md(s,t){if(t.constructor===Float32Array)return s;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var Pt=dh,He=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-a*d,t[e+2]=c*p+u*d+a*h-l*f,t[e+3]=u*p-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var A=fh,Ql=new A,eu=new He,ph=class ph{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],v=i[4],_=i[7],E=i[2],S=i[5],M=i[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*v+l*S,r[6]=o*g+a*_+l*M,r[1]=c*x+u*y+f*E,r[4]=c*m+u*v+f*S,r[7]=c*g+u*_+f*M,r[2]=h*x+d*y+p*E,r[5]=h*m+d*v+p*S,r[8]=h*g+d*_+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=e*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var re=ph,tc=new re,nu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let s={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[lr]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var ge=Gp();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=hr("canvas")),is.width=t.width,is.height=t.height;let i=is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ec(i[o].image)):r.push(ec(i[o]))}else r=ec(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Wp=0,nc=new A,hn=class s extends Yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=cn,o=di,a=wn,l=fn,c=s.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Li(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Zc;hn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,E=(g+1)/2,S=(u+h)/4,M=(f+x)/4,b=(p+m)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=M/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=M/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var Pe=mh,ia=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,i,r,o,a,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,f,h,d,p,x,m)}set(t,e,n,i,r,o,a,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),yi.crossVectors(n,mn),yi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),yi.crossVectors(n,mn)),yi.normalize(),go.crossVectors(mn,yi),i[0]=yi.x,i[4]=go.x,i[8]=mn.x,i[1]=yi.y,i[5]=go.y,i[9]=mn.y,i[2]=yi.z,i[6]=go.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],_=n[11],E=n[15],S=i[0],M=i[4],b=i[8],D=i[12],P=i[1],U=i[5],k=i[9],Y=i[13],I=i[2],K=i[6],G=i[10],V=i[14],ct=i[3],J=i[7],rt=i[11],mt=i[15];return r[0]=o*S+a*P+l*I+c*ct,r[4]=o*M+a*U+l*K+c*J,r[8]=o*b+a*k+l*G+c*rt,r[12]=o*D+a*Y+l*V+c*mt,r[1]=u*S+f*P+h*I+d*ct,r[5]=u*M+f*U+h*K+d*J,r[9]=u*b+f*k+h*G+d*rt,r[13]=u*D+f*Y+h*V+d*mt,r[2]=p*S+x*P+m*I+g*ct,r[6]=p*M+x*U+m*K+g*J,r[10]=p*b+x*k+m*G+g*rt,r[14]=p*D+x*Y+m*V+g*mt,r[3]=y*S+v*P+_*I+E*ct,r[7]=y*M+v*U+_*K+E*J,r[11]=y*b+v*k+_*G+E*rt,r[15]=y*D+v*Y+_*V+E*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*h,v=a*d-c*f,_=a*h-l*f,E=o*d-c*u,S=o*h-l*u,M=o*f-a*u;return e*(x*y-m*v+g*_)-n*(p*y-m*E+g*S)+i*(p*v-x*E+g*M)-r*(p*_-x*S+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,v=e*l-i*o,_=e*c-r*o,E=n*l-i*a,S=n*c-r*a,M=i*c-r*l,b=u*x-f*p,D=u*m-h*p,P=u*g-d*p,U=f*m-h*x,k=f*g-d*x,Y=h*g-d*m,I=y*Y-v*k+_*U+E*P-S*D+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/I;return t[0]=(a*Y-l*k+c*U)*K,t[1]=(i*k-n*Y-r*U)*K,t[2]=(x*M-m*S+g*E)*K,t[3]=(h*S-f*M-d*E)*K,t[4]=(l*P-o*Y-c*D)*K,t[5]=(e*Y-i*P+r*D)*K,t[6]=(m*_-p*M-g*v)*K,t[7]=(u*M-h*_+d*v)*K,t[8]=(o*k-a*P+c*b)*K,t[9]=(n*P-e*k-r*b)*K,t[10]=(p*S-x*_+g*y)*K,t[11]=(f*_-u*S-d*y)*K,t[12]=(a*D-o*U-l*b)*K,t[13]=(e*U-n*D+i*b)*K,t[14]=(x*v-p*E-m*y)*K,t[15]=(u*E-f*v+h*y)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,x=o*u,m=o*f,g=a*f,y=l*c,v=l*u,_=l*f,E=n.x,S=n.y,M=n.z;return i[0]=(1-(x+g))*E,i[1]=(d+_)*E,i[2]=(p-v)*E,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(h+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+v)*M,i[9]=(m-y)*M,i[10]=(1-(h+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ss.set(i[0],i[1],i[2]).length(),a=ss.set(i[4],i[5],i[6]).length(),l=ss.set(i[8],i[9],i[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,u=1/a,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=In,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===In)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ws)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=In,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===In)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ws)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var oe=Ca,ss=new A,On=new oe,Xp=new A(0,0,0),qp=new A(1,1,1),yi=new A,go=new A,mn=new A,su=new oe,ru=new He,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,ou=new A,rs=new He,ei=new oe,xo=new A,Ys=new A,$p=new A,Zp=new He,au=new A(1,0,0),lu=new A(0,1,0),cu=new A(0,0,1),hu={type:"added"},Kp={type:"removed"},os={type:"childadded",child:null},ic={type:"childremoved",child:null},Ze=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new sn,n=new He,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new re}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xo.copy(t):xo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Ys,xo,this.up):ei.lookAt(xo,Ys,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(ei),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),os.child=t,this.dispatchEvent(os),os.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new A(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ee=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=kp(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ge.workingToColorSpace(en.copy(this),t),Math.round(de(en.r*255,0,255))*65536+Math.round(de(en.g*255,0,255))*256+Math.round(de(en.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=De){ge.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(yo);let n=jl(Mi.h,yo.h,e),i=jl(Mi.s,yo.s,e),r=jl(Mi.l,yo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Nt;Nt.NAMES=vd;var Rs=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new A,ni=new A,rc=new A,ii=new A,as=new A,ls=new A,uu=new A,oc=new A,ac=new A,lc=new A,cc=new Pe,hc=new Pe,uc=new Pe,oi=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){zn.subVectors(i,e),ni.subVectors(n,e),rc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(ni),l=zn.dot(rc),c=ni.dot(ni),u=ni.dot(rc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),ni.subVectors(t,e),zn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),zn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;as.subVectors(i,n),ls.subVectors(r,n),oc.subVectors(t,n);let l=as.dot(oc),c=ls.dot(oc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,i);let u=as.dot(ac),f=ls.dot(ac);if(u>=0&&f<=u)return e.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(as,o);lc.subVectors(t,r);let d=as.dot(lc),p=ls.dot(lc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ls,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return uu.subVectors(r,i),a=(f-u)/(f-u+(d-p)),e.copy(i).addScaledVector(uu,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),vo.subVectors(this.max,$s),cs.subVectors(t.a,$s),hs.subVectors(t.b,$s),us.subVectors(t.c,$s),vi.subVectors(hs,cs),_i.subVectors(us,hs),Oi.subVectors(cs,us);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Oi.y,Oi.x,0];return!dc(e,cs,hs,us,vo)||(e=[1,0,0,0,1,0,0,0,1],!dc(e,cs,hs,us,vo))?!1:(_o.crossVectors(vi,_i),e=[_o.x,_o.y,_o.z],dc(e,cs,hs,us,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new A,new A,new A,new A,new A,new A,new A,new A],kn=new A,Mo=new $n,cs=new A,hs=new A,us=new A,vi=new A,_i=new A,Oi=new A,$s=new A,vo=new A,_o=new A,zi=new A;function dc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){zi.fromArray(s,r);let a=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ze=new A,Eo=new Pt,jp=0,Ln=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}};var mr=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qp=new $n,Zs=new A,fc=new A,ci=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(fc)),this.expandByPoint(Zs.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,Cn=new oe,pc=new Ze,ds=new A,gn=new $n,Ks=new $n,$e=new A,xe=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(gn.min,Ks.min),gn.expandByPoint($e),$e.addVectors(gn.max,Ks.max),gn.expandByPoint($e)):(gn.expandByPoint(Ks.min),gn.expandByPoint(Ks.max))}gn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(t,c),$e.add(ds)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new A,l[D]=new A;let u=new A,f=new A,h=new A,d=new Pt,p=new Pt,x=new Pt,m=new A,g=new A;function y(D,P,U){c[D]=c[P]=c[U]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,U),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(k),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(k),a[D].add(m),a[P].add(m),a[U].add(m),l[D].add(g),l[P].add(g),l[U].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,P=v.length;D<P;++D){let U=v[D],k=U.start,Y=U.count;for(let I=k,K=k+Y;I<K;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new A,E=new A,S=new A,M=new A;function b(D){S.fromBufferAttribute(i,D),M.copy(S);let P=a[D];_.copy(P),_.sub(S.multiplyScalar(S.dot(P))).normalize(),E.crossVectors(M,P);let k=E.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,k)}for(let D=0,P=n.count;D<P;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,u=new A,f=new A;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Ln(h,u,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function du(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ln=new A,xr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.data.array)}},mc=new A,em=new A,nm=new re,Gn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mc.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),i=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,yn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Hs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,Js=new A,ps=new A,ms=new A,gs=new Pt,js=new Pt,_d=new oe,wo=new A,Qs=new A,So=new A,fu=new Pt,gc=new Pt,pu=new Pt,Vi=class extends Ze{constructor(t=new wi){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ra(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new xr(n,3,0,!1)),fs.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;bo(wo.set(-.5,-.5,0),ms,o,ps,i,r),bo(Qs.set(.5,-.5,0),ms,o,ps,i,r),bo(So.set(.5,.5,0),ms,o,ps,i,r),fu.set(0,0),gc.set(1,0),pu.set(1,1);let a=t.ray.intersectTriangle(wo,Qs,So,!1,Js);if(a===null&&(bo(Qs.set(-.5,.5,0),ms,o,ps,i,r),gc.set(0,1),a=t.ray.intersectTriangle(wo,So,Qs,!1,Js),a===null))return;let l=t.ray.origin.distanceTo(Js);l<t.near||l>t.far||e.push({distance:l,point:Js.clone(),uv:oi.getInterpolation(Js,wo,Qs,So,fu,gc,pu,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function bo(s,t,e,n,i,r){gs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(js.x=r*gs.x-i*gs.y,js.y=i*gs.x+r*gs.y):js.copy(gs),s.copy(t),s.x+=js.x,s.y+=js.y,s.applyMatrix4(_d)}var ri=new A,xc=new A,To=new A,Ro=new A,yr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){xc.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Ro.dot(this.direction),l=-Ro.dot(To),c=Ro.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(xc).addScaledVector(To,h),d}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,_=Math.abs(l),E=Math.abs(c),S=Math.abs(u),M,b,D,P,U,k,Y,I,K,G,V,ct;if(_>=E&&_>=S?(D=l,k=f,K=p,ct=g,l>=0?(M=c,b=u,P=h,U=d,Y=x,I=m,G=y,V=v):(M=u,b=c,P=d,U=h,Y=m,I=x,G=v,V=y)):E>=S?(D=c,k=h,K=x,ct=y,c>=0?(M=u,b=l,P=d,U=f,Y=m,I=p,G=v,V=g):(M=l,b=u,P=f,U=d,Y=p,I=m,G=g,V=v)):(D=u,k=d,K=m,ct=v,u>=0?(M=l,b=c,P=f,U=h,Y=p,I=x,G=g,V=y):(M=c,b=l,P=h,U=f,Y=x,I=p,G=y,V=g)),D===0)return null;let J=M/D,rt=b/D,mt=1/D,Ft=P-J*k,Et=U-rt*k,O=Y-J*K,ft=I-rt*K,St=G-J*ct,_t=V-rt*ct,pt=St*ft-_t*O,bt=Ft*_t-Et*St,$t=O*Et-ft*Ft;if(i){if(pt<0||bt<0||$t<0)return null}else if((pt<0||bt<0||$t<0)&&(pt>0||bt>0||$t>0))return null;let Ht=pt+bt+$t;if(Ht===0)return null;let Ot=mt*(pt*k+bt*K+$t*ct);return(Ht>0?Ot<0:Ot>0)?null:this.at(Ot/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new oe,ki=new yr,Ao=new ci,gu=new A,Co=new A,Po=new A,Io=new A,yc=new A,Lo=new A,xu=new A,Do=new A,N=class extends Ze{constructor(t=new xe,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(yc.fromBufferAttribute(f,t),o?Lo.addScaledVector(yc,u):Lo.addScaledVector(yc.sub(e),u))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Ao.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Ao,gu)===null||ki.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),ki.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let S=a.getX(_),M=a.getX(_+1),b=a.getX(_+2);i=No(this,g,t,n,c,u,f,S,M,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=No(this,o,t,n,c,u,f,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let S=_,M=_+1,b=_+2;i=No(this,g,t,n,c,u,f,S,M,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,_=m+2;i=No(this,o,t,n,c,u,f,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function sm(s,t,e,n,i,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Pi,a),l===null)return null;Do.copy(a),Do.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:s}}function No(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Co),s.getVertexPosition(l,Po),s.getVertexPosition(c,Io);let u=sm(s,t,e,n,Co,Po,Io,xu);if(u){let f=new A;oi.getBarycoord(xu,Co,Po,Io,f),i&&(u.uv=oi.getInterpolatedAttribute(i,a,l,c,f,new Pt)),r&&(u.uv1=oi.getInterpolatedAttribute(r,a,l,c,f,new Pt)),o&&(u.normal=oi.getInterpolatedAttribute(o,a,l,c,f,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new A,materialIndex:0};oi.getNormal(Co,Po,Io,h.normal),u.face=h,u.barycoord=f}return u}var Wi=class extends hn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ke,u=ke,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Ln{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new oe,yu=new oe,Ho=[],Mu=new $n,rm=new oe,tr=new N,er=new ci,Ge=class extends N{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Mu.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),er.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xs),yu.multiplyMatrices(n,xs),tr.matrixWorld=yu,tr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(i*this.count),i,this.count,Fa,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new ci,om=new Pt(.5,.5),Uo=new A,Si=class{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-o,d-u,g-p,E-y).normalize(),i[1].setComponents(c+o,d+u,g+p,E+y).normalize(),i[2].setComponents(c+a,d+f,g+x,E+v).normalize(),i[3].setComponents(c-a,d-f,g-x,E-v).normalize(),n)i[4].setComponents(l,h,m,_).normalize(),i[5].setComponents(c-l,d-h,g-m,E-_).normalize();else if(i[4].setComponents(c-l,d-h,g-m,E-_).normalize(),e===In)i[5].setComponents(c+l,d+h,g+m,E+_).normalize();else if(e===ws)i[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=om.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Uo.x=i.normal.x>0?t.max.x:t.min.x,Uo.y=i.normal.y>0?t.max.y:t.min.y,Uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new oe,oa=class s{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Si),n[i].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Si),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bi=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},aa=new A,la=new A,_u=new oe,nr=new yr,Fo=new ci,Mc=new A,Eu=new A,Xi=class extends Ze{constructor(t=new xe,e=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)aa.fromBufferAttribute(e,i-1),la.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=aa.distanceTo(la);t.setAttribute("lineDistance",new Qt(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;_u.copy(i).invert(),nr.copy(t.ray).applyMatrix4(_u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),v=Bo(this,t,nr,l,g,y,x);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Bo(this,t,nr,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Bo(this,t,nr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Bo(this,t,nr,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bo(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(aa.fromBufferAttribute(a,i),la.fromBufferAttribute(a,r),e.distanceSqToSegment(aa,la,Mc,Eu)>n)return;Mc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Mc);if(!(c<t.near||c>t.far))return{distance:c,point:Eu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var vr=class extends hn{constructor(t=[],e=Ki,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mn=class extends hn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends hn{constructor(t,e,n=Vn,i,r,o,a=ke,l=ke,c,u=li,f=1){if(u!==li&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends hi{constructor(t,e=Vn,n=Ki,i,r,o=ke,a=ke,l,c=li){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yt=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function p(x,m,g,y,v,_,E,S,M,b,D){let P=_/M,U=E/b,k=_/2,Y=E/2,I=S/2,K=M+1,G=b+1,V=0,ct=0,J=new A;for(let rt=0;rt<G;rt++){let mt=rt*U-Y;for(let Ft=0;Ft<K;Ft++){let Et=Ft*P-k;J[x]=Et*y,J[m]=mt*v,J[g]=I,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=S>0?1:-1,u.push(J.x,J.y,J.z),f.push(Ft/M),f.push(1-rt/b),V+=1}}for(let rt=0;rt<b;rt++)for(let mt=0;mt<M;mt++){let Ft=h+mt+K*rt,Et=h+mt+K*(rt+1),O=h+(mt+1)+K*(rt+1),ft=h+(mt+1)+K*rt;l.push(Ft,Et,ft),l.push(Et,O,ft),ct+=6}a.addGroup(d,ct,D),d+=ct,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vn=class s extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,d=2*f+h,p=n*2+r,x=i+1,m=new A,g=new A;for(let y=0;y<=p;y++){let v=0,_=0,E=0,S=0;if(y<=n){let D=y/n,P=D*Math.PI/2;_=-u-t*Math.cos(P),E=t*Math.sin(P),S=-t*Math.cos(P),v=D*f}else if(y<=n+r){let D=(y-n)/r;_=-u+D*e,E=t,S=0,v=f+D*h}else{let D=(y-n-r)/n,P=D*Math.PI/2;_=u+t*Math.sin(P),E=t*Math.cos(P),S=t*Math.sin(P),v=f+h+D*f}let M=Math.max(0,Math.min(1,v/d)),b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let D=0;D<=i;D++){let P=D/i,U=P*Math.PI*2,k=Math.sin(U),Y=Math.cos(U);g.x=-E*Y,g.y=_,g.z=E*k,a.push(g.x,g.y,g.z),m.set(-E*Y,S,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+b,M)}if(y>0){let D=(y-1)*x;for(let P=0;P<i;P++){let U=D+P,k=D+P+1,Y=y*x+P,I=y*x+P+1;o.push(U,k,Y),o.push(k,I,Y)}}}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Nn=class s extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,u=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bt=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function y(){let _=new A,E=new A,S=0,M=(e-t)/n;for(let b=0;b<=r;b++){let D=[],P=b/r,U=P*(e-t)+t;for(let k=0;k<=i;k++){let Y=k/i,I=Y*l+a,K=Math.sin(I),G=Math.cos(I);E.x=U*K,E.y=-P*n+m,E.z=U*G,f.push(E.x,E.y,E.z),_.set(K,M,G).normalize(),h.push(_.x,_.y,_.z),d.push(Y,1-P),D.push(p++)}x.push(D)}for(let b=0;b<i;b++)for(let D=0;D<r;D++){let P=x[D][b],U=x[D+1][b],k=x[D+1][b+1],Y=x[D][b+1];(t>0||D!==0)&&(u.push(P,U,Y),S+=3),(e>0||D!==r-1)&&(u.push(U,k,Y),S+=3)}c.addGroup(g,S,0),g+=S}function v(_){let E=p,S=new Pt,M=new A,b=0,D=_===!0?t:e,P=_===!0?1:-1;for(let k=1;k<=i;k++)f.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),p++;let U=p;for(let k=0;k<=i;k++){let I=k/i*l+a,K=Math.cos(I),G=Math.sin(I);M.x=D*G,M.y=m*P,M.z=D*K,f.push(M.x,M.y,M.z),h.push(0,P,0),S.x=K*.5+.5,S.y=G*.5*P+.5,d.push(S.x,S.y),p++}for(let k=0;k<i;k++){let Y=E+k,I=U+k;_===!0?u.push(I,I+1,Y):u.push(I+1,I,Y),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ve=class s extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class s extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new A,_=new A,E=new A;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],_),d(e[S+2],E),l(v,_,E,y)}function l(y,v,_,E){let S=E+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let D=y.clone().lerp(_,b/S),P=v.clone().lerp(_,b/S),U=S-b;for(let k=0;k<=U;k++)k===0&&b===S?M[b][k]=D:M[b][k]=D.clone().lerp(P,k/U)}for(let b=0;b<S;b++)for(let D=0;D<2*(S-b)-1;D++){let P=Math.floor(D/2);D%2===0?(h(M[b][P+1]),h(M[b+1][P]),h(M[b][P])):(h(M[b][P+1]),h(M[b+1][P+1]),h(M[b+1][P]))}}function c(y){let v=new A;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new A;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(_,1-E)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],S=Math.max(v,_,E),M=Math.min(v,_,E);S>.9&&M<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let y=new A,v=new A,_=new A,E=new A,S=new Pt,M=new Pt,b=new Pt;for(let D=0,P=0;D<r.length;D+=9,P+=6){y.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),S.set(o[P+0],o[P+1]),M.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),E.copy(y).add(v).add(_).divideScalar(3);let U=m(E);x(S,P+0,y,U),x(M,P+2,v,U),x(b,P+4,_,U)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},wr=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new oe;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ca=class extends Cs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var wu=new A,Su=new A,vc=new ah,_c=new ah,Ec=new ah,ha=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Su.subVectors(i[0],i[1]).add(i[0]),c=Su);let f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(wu.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),vc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,m),_c.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,m),Ec.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),_c.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ec.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(vc.calc(l),_c.calc(l),Ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function am(s,t){let e=1-s;return e*e*t}function lm(s,t){return 2*(1-s)*s*t}function cm(s,t){return s*s*t}function rr(s,t,e,n){return am(s,t)+lm(s,e)+cm(s,n)}function hm(s,t){let e=1-s;return e*e*e*t}function um(s,t){let e=1-s;return 3*e*e*s*t}function dm(s,t){return 3*(1-s)*s*s*t}function fm(s,t){return s*s*s*t}function or(s,t,e,n,i){return hm(s,t)+um(s,e)+dm(s,n)+fm(s,i)}var Sr=class extends _n{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends _n{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y),or(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends _n{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends _n{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends _n{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends _n{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y),rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(bu(a,l.x,c.x,u.x,f.x),bu(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:ha,CubicBezierCurve:Sr,CubicBezierCurve3:ua,EllipseCurve:Cs,LineCurve:br,LineCurve3:da,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:fa,SplineCurve:Rr}),pa=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ac[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ar=class extends pa{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Tr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Sr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Cs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends Ar{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ar().fromJSON(i))}return this}};function pm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ed(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Mm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let u=a,f=l;for(let h=e;h<i;h+=e){let d=s[h],p=s[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function Ed(s,t,e,n,i){let r;if(i===Pm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tu(o/n|0,s[o],s[o+1],r);return r&&Ps(r,r.next)&&(Ir(r),r=r.next),r}function qi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Sm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?gm(s,n,i,r):mm(s)){t.push(l.i,s.i,c.i),Ir(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=xm(qi(s),t),Cr(s,t,e,n,i,r,2)):o===2&&ym(s,t,e,n,i,r):Cr(qi(s),t,e,n,i,r,1);break}}}function mm(s){let t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),f=Math.min(a,l,c),h=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&ir(i,a,r,l,o,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ne(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),g=Cc(d,p,t,e,n),y=Cc(x,m,t,e,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=g&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ir(a,u,l,f,c,h,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ir(a,u,l,f,c,h,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ir(a,u,l,f,c,h,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ir(a,u,l,f,c,h,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ps(n,i)&&Sd(n,e,e.next,i)&&Pr(n,i)&&Pr(i,n)&&(t.push(n.i,e.i,i.i),Ir(e),Ir(e.next),e=s=i),e=e.next}while(e!==s);return qi(e)}function ym(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rm(o,a)){let l=bd(o,a);o=qi(o,o.next),l=qi(l,l.next),Cr(o,t,e,n,i,r,0),Cr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Mm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Ed(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Tm(c))}i.sort(vm);for(let r=0;r<i.length;r++)e=_m(i[r],e);return e}function vm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _m(s,t){let e=Em(s,t);if(!e)return t;let n=bd(e,s);return qi(n,n.next),qi(e,e.next)}function Em(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ps(s,e))return e;do{if(Ps(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Pr(e,s)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&wm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function wm(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function Sm(s,t,e,n){let i=s;do i.z===0&&(i.z=Cc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bm(i)}function bm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Cc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Tm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function wd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ir(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&wd(s,t,e,n,i,r,o,a)}function Rm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Am(s,t)&&(Pr(s,t)&&Pr(t,s)&&Cm(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||Ps(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ps(s,t){return s.x===t.x&&s.y===t.y}function Sd(s,t,e,n){let i=zo(Ne(s,t,e)),r=zo(Ne(s,t,n)),o=zo(Ne(e,n,s)),a=zo(Ne(e,n,t));return!!(i!==r&&o!==a||i===0&&Oo(s,e,t)||r===0&&Oo(s,n,t)||o===0&&Oo(e,s,n)||a===0&&Oo(e,t,n))}function Oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zo(s){return s>0?1:s<0?-1:0}function Am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function Cm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bd(s,t){let e=Pc(s.i,s.x,s.y),n=Pc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(s,t,e,n){let i=Pc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ic=class{static triangulate(t,e,n=2){return pm(t,e,n)}},dn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ru(t),Au(n,t);let o=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Au(n,e[l]);let a=Ic.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ru(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Au(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Lr=class s extends xe{constructor(t=new Ti([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Im,v,_=!1,E,S,M,b;if(g){v=g.getSpacedPoints(u),_=!0,h=!1;let lt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,lt),S=new A,M=new A,b=new A}h||(m=0,d=0,p=0,x=0);let D=a.extractPoints(c),P=D.shape,U=D.holes;if(!dn.isClockWise(P)){P=P.reverse();for(let lt=0,Tt=U.length;lt<Tt;lt++){let xt=U[lt];dn.isClockWise(xt)&&(U[lt]=xt.reverse())}}function Y(lt){let xt=10000000000000001e-36,yt=lt[0];for(let vt=1;vt<=lt.length;vt++){let L=vt%lt.length,z=lt[L],Z=z.x-yt.x,at=z.y-yt.y,F=Z*Z+at*at,T=Math.max(Math.abs(z.x),Math.abs(z.y),Math.abs(yt.x),Math.abs(yt.y)),$=xt*T*T;if(F<=$){lt.splice(L,1),vt--;continue}yt=z}}Y(P),U.forEach(Y);let I=U.length,K=P;for(let lt=0;lt<I;lt++){let Tt=U[lt];P=P.concat(Tt)}function G(lt,Tt,xt){return Tt||se("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Tt,xt)}let V=P.length;function ct(lt,Tt,xt){let yt,vt,L,z=lt.x-Tt.x,Z=lt.y-Tt.y,at=xt.x-lt.x,F=xt.y-lt.y,T=z*z+Z*Z,$=z*F-Z*at;if(Math.abs($)>Number.EPSILON){let et=Math.sqrt(T),Q=Math.sqrt(at*at+F*F),tt=Tt.x-Z/et,It=Tt.y+z/et,wt=xt.x-F/Q,At=xt.y+at/Q,R=((wt-tt)*F-(At-It)*at)/(z*F-Z*at);yt=tt+z*R-lt.x,vt=It+Z*R-lt.y;let w=yt*yt+vt*vt;if(w<=2)return new Pt(yt,vt);L=Math.sqrt(w/2)}else{let et=!1;z>Number.EPSILON?at>Number.EPSILON&&(et=!0):z<-Number.EPSILON?at<-Number.EPSILON&&(et=!0):Math.sign(Z)===Math.sign(F)&&(et=!0),et?(yt=-Z,vt=z,L=Math.sqrt(T)):(yt=z,vt=Z,L=Math.sqrt(T/2))}return new Pt(yt/L,vt/L)}let J=[];for(let lt=0,Tt=K.length,xt=Tt-1,yt=lt+1;lt<Tt;lt++,xt++,yt++)xt===Tt&&(xt=0),yt===Tt&&(yt=0),J[lt]=ct(K[lt],K[xt],K[yt]);let rt=[],mt,Ft=J.concat();for(let lt=0,Tt=I;lt<Tt;lt++){let xt=U[lt];mt=[];for(let yt=0,vt=xt.length,L=vt-1,z=yt+1;yt<vt;yt++,L++,z++)L===vt&&(L=0),z===vt&&(z=0),mt[yt]=ct(xt[yt],xt[L],xt[z]);rt.push(mt),Ft=Ft.concat(mt)}let Et;if(m===0)Et=dn.triangulateShape(K,U);else{let lt=[],Tt=[];for(let xt=0;xt<m;xt++){let yt=xt/m,vt=d*Math.cos(yt*Math.PI/2),L=p*Math.sin(yt*Math.PI/2)+x;for(let z=0,Z=K.length;z<Z;z++){let at=G(K[z],J[z],L);bt(at.x,at.y,-vt),yt===0&&lt.push(at)}for(let z=0,Z=I;z<Z;z++){let at=U[z];mt=rt[z];let F=[];for(let T=0,$=at.length;T<$;T++){let et=G(at[T],mt[T],L);bt(et.x,et.y,-vt),yt===0&&F.push(et)}yt===0&&Tt.push(F)}}Et=dn.triangulateShape(lt,Tt)}let O=Et.length,ft=p+x;for(let lt=0;lt<V;lt++){let Tt=h?G(P[lt],Ft[lt],ft):P[lt];_?(M.copy(E.normals[0]).multiplyScalar(Tt.x),S.copy(E.binormals[0]).multiplyScalar(Tt.y),b.copy(v[0]).add(M).add(S),bt(b.x,b.y,b.z)):bt(Tt.x,Tt.y,0)}for(let lt=1;lt<=u;lt++)for(let Tt=0;Tt<V;Tt++){let xt=h?G(P[Tt],Ft[Tt],ft):P[Tt];_?(M.copy(E.normals[lt]).multiplyScalar(xt.x),S.copy(E.binormals[lt]).multiplyScalar(xt.y),b.copy(v[lt]).add(M).add(S),bt(b.x,b.y,b.z)):bt(xt.x,xt.y,f/u*lt)}for(let lt=m-1;lt>=0;lt--){let Tt=lt/m,xt=d*Math.cos(Tt*Math.PI/2),yt=p*Math.sin(Tt*Math.PI/2)+x;for(let vt=0,L=K.length;vt<L;vt++){let z=G(K[vt],J[vt],yt);bt(z.x,z.y,f+xt)}for(let vt=0,L=U.length;vt<L;vt++){let z=U[vt];mt=rt[vt];for(let Z=0,at=z.length;Z<at;Z++){let F=G(z[Z],mt[Z],yt);_?bt(F.x,F.y+v[u-1].y,v[u-1].x+xt):bt(F.x,F.y,f+xt)}}}St(),_t();function St(){let lt=i.length/3;if(h){let Tt=0,xt=V*Tt;for(let yt=0;yt<O;yt++){let vt=Et[yt];$t(vt[2]+xt,vt[1]+xt,vt[0]+xt)}Tt=u+m*2,xt=V*Tt;for(let yt=0;yt<O;yt++){let vt=Et[yt];$t(vt[0]+xt,vt[1]+xt,vt[2]+xt)}}else{for(let Tt=0;Tt<O;Tt++){let xt=Et[Tt];$t(xt[2],xt[1],xt[0])}for(let Tt=0;Tt<O;Tt++){let xt=Et[Tt];$t(xt[0]+V*u,xt[1]+V*u,xt[2]+V*u)}}n.addGroup(lt,i.length/3-lt,0)}function _t(){let lt=i.length/3,Tt=0;pt(K,Tt),Tt+=K.length;for(let xt=0,yt=U.length;xt<yt;xt++){let vt=U[xt];pt(vt,Tt),Tt+=vt.length}n.addGroup(lt,i.length/3-lt,1)}function pt(lt,Tt){let xt=lt.length;for(;--xt>=0;){let yt=xt,vt=xt-1;vt<0&&(vt=lt.length-1);for(let L=0,z=u+m*2;L<z;L++){let Z=V*L,at=V*(L+1),F=Tt+yt+Z,T=Tt+vt+Z,$=Tt+vt+at,et=Tt+yt+at;Ht(F,T,$,et)}}}function bt(lt,Tt,xt){l.push(lt),l.push(Tt),l.push(xt)}function $t(lt,Tt,xt){Ot(lt),Ot(Tt),Ot(xt);let yt=i.length/3,vt=y.generateTopUV(n,i,yt-3,yt-2,yt-1);zt(vt[0]),zt(vt[1]),zt(vt[2])}function Ht(lt,Tt,xt,yt){Ot(lt),Ot(Tt),Ot(yt),Ot(Tt),Ot(xt),Ot(yt);let vt=i.length/3,L=y.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);zt(L[0]),zt(L[1]),zt(L[3]),zt(L[1]),zt(L[2]),zt(L[3])}function Ot(lt){i.push(l[lt*3+0]),i.push(l[lt*3+1]),i.push(l[lt*3+2])}function zt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ac[i.type]().fromJSON(i)),new s(n,t.options)}},Im={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-f),new Pt(h,1-p),new Pt(x,1-g)]:[new Pt(a,1-l),new Pt(u,1-f),new Pt(d,1-p),new Pt(m,1-g)]}};function Lm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var un=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Dr=class s extends xe{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new A,h=new Pt,d=new A,p=new A,x=new A,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let v=n+y*u*i,_=Math.sin(v),E=Math.cos(v);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*_,f.y=t[S].y,f.z=t[S].x*E,o.push(f.x,f.y,f.z),h.x=y/e,h.y=S/(t.length-1),a.push(h.x,h.y);let M=l[3*S+0]*_,b=l[3*S+1],D=l[3*S+0]*E;c.push(M,b,D)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,E=_,S=_+t.length,M=_+t.length+1,b=_+1;r.push(E,S,b),r.push(M,b,S)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Nr=class s extends As{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ke=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,h=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*h-o;for(let v=0;v<c;v++){let _=v*f-r;p.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;d.push(v,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ui=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],f=t,h=(e-t)/i,d=new A,p=new Pt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,_=y+n+1,E=y+n+2,S=y+1;a.push(v,_,S),a.push(_,E,S)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hr=class s extends xe{constructor(t=new Ti([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(u){let f=i.length/3,h=u.extractPoints(e),d=h.shape,p=h.holes;dn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];dn.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=dn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],v=y[0]+f,_=y[1]+f,E=y[2]+f;n.push(v,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Dm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ce=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new A,h=new A,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,_=o+v*a,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let D=b/e,P=i+D*r;f.x=-S*Math.cos(P),f.y=E,f.z=S*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(D+M,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=u[g][y+1],_=u[g][y],E=u[g+1][y],S=u[g+1][y+1];(g!==0||o>0)&&d.push(v,_,S),(g!==n-1||l<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Me=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new A,d=new A,p=new A;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,y,_),l.push(y,v,_)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Cu(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Cu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=Qi(s[e]);for(let i in n)t[i]=n[i]}return t}function Cu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Td={clone:Qi,merge:rn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yi=class extends yn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ur=class extends yn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fe=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ga=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ko(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ri=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends Ri{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-n;break;case Rc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*n-e;break;case Rc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+y*o[c+E]+v*o[l+E]+_*o[f+E];return r}},Ma=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},va=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends Ri{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*h+p*2,y=f[g],v=f[g+1],_=t*h+p*2,E=u[_],S=u[_+1],M=Bm(n,e,y,E,i);r[p]=Rd(M,x,v,S,m)}return r}};function Rd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Fm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Bm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Rd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Fm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ko(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ko(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ko(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&zp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ko(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Pu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Iu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ta;var Ai=class extends En{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=ar;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Ea.prototype.ValueTypeName="color";var wa=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};wa.prototype.ValueTypeName="number";var Sa=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends En{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ar;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};ba.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Ta,Ra=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wc=new oe,Lu=new A,Du=new A,Br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new A,Vo=new He,qn=new A,Or=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Vo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Go,Vo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new A,Nu=new Pt,Hu=new Pt,nn=class extends Or{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Hu),e.subVectors(Hu,Nu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lc=class extends Br{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},zr=class extends Is{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kr=class extends Or{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dc=class extends Br{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,vs=1,Ds=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Ms,vs,t,e);i.layers=this.layers,this.add(i);let r=new nn(Ms,vs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ms,vs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ms,vs,t,e);a.layers=this.layers,this.add(a);let l=new nn(Ms,vs,t,e);l.layers=this.layers,this.add(l);let c=new nn(Ms,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Aa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",Om=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",zm="[^"+ch.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",hh),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Xm=new RegExp("^"+km+Gm+Vm+Wm+"$"),qm=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Nc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var Vr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ie("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var gh=class gh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};gh.prototype.isMatrix2=!0;var Hc=gh;function uh(s,t,e,n){let i=Ym(n);switch(e){case th:return s*t;case Fa:return s*t/i.components*i.byteLength;case Ba:return s*t/i.components*i.byteLength;case Ii:return s*t*2/i.components*i.byteLength;case Oa:return s*t*2/i.components*i.byteLength;case eh:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case za:return s*t*4/i.components*i.byteLength;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(s,16)*Math.max(t,8)/4;case ka:case Va:return Math.max(s,8)*Math.max(t,8)/2;case Xa:case qa:case $a:case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Jr:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jr:case gl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(s){switch(s){case fn:case Kc:return{byteLength:1,components:1};case Fs:case Jc:case Wn:return{byteLength:2,components:1};case Ha:case Ua:return{byteLength:2,components:4};case Vn:case Na:case Un:return{byteLength:4,components:1};case jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zm(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,Ex=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Km,alphahash_pars_fragment:Jm,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:y0,common:M0,defaultnormal_vertex:v0,displacementmap_pars_vertex:_0,displacementmap_vertex:E0,emissivemap_fragment:w0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:T0,envmap_fragment:R0,envmap_common_pars_fragment:A0,envmap_pars_fragment:C0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:k0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:H0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:$0,lights_fragment_maps:Z0,lights_fragment_end:K0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:Eg,opaque_fragment:wg,packing:Sg,premultiplied_alpha_fragment:bg,project_vertex:Tg,dithering_fragment:Rg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Hg,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Bg,specularmap_fragment:Og,specularmap_pars_fragment:zg,tonemapping_fragment:kg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:$g,background_vert:Zg,background_frag:Kg,backgroundCube_vert:Jg,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:tx,depth_vert:ex,depth_frag:nx,distance_vert:ix,distance_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:yx,meshphysical_vert:Mx,meshphysical_frag:vx,meshtoon_vert:_x,meshtoon_frag:Ex,points_vert:wx,points_frag:Sx,shadow_vert:bx,shadow_frag:Tx,sprite_vert:Rx,sprite_frag:Ax},Wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Jn={basic:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:rn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:rn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:rn([Wt.points,Wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:rn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:rn([Wt.common,Wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:rn([Wt.sprite,Wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:rn([Wt.common,Wt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:rn([Wt.lights,Wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Jn.physical={uniforms:rn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var yl={r:0,b:0,g:0},Cx=new oe,Jd=new re;Jd.set(-1,0,0,0,1,0,0,0,1);function Px(s,t,e,n,i,r){let o=new Nt(0),a=i===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function p(y){let v=!1,_=d(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,v){let _=d(v);_&&_.isCubeTexture?(c===void 0&&(c=new N(new Yt(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Qi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=ge.getTransfer(_.colorSpace)!==Se,(u!==_||f!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new N(new Ke(2,2),new Hn({name:"BackgroundMaterial",uniforms:Qi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(yl,lh(s)),e.buffers.color.setClear(yl.r,yl.g,yl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Ix(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(U,k,Y,I,K){let G=!1,V=f(U,I,Y,k);r!==V&&(r=V,c(r.object)),G=d(U,I,Y,K),G&&p(U,I,Y,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(U,k,Y,I),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function f(U,k,Y,I){let K=I.wireframe===!0,G=n[k.id];G===void 0&&(G={},n[k.id]=G);let V=U.isInstancedMesh===!0?U.id:0,ct=G[V];ct===void 0&&(ct={},G[V]=ct);let J=ct[Y.id];J===void 0&&(J={},ct[Y.id]=J);let rt=J[K];return rt===void 0&&(rt=h(l()),J[K]=rt),rt}function h(U){let k=[],Y=[],I=[];for(let K=0;K<e;K++)k[K]=0,Y[K]=0,I[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,k,Y,I){let K=r.attributes,G=k.attributes,V=0,ct=Y.getAttributes();for(let J in ct)if(ct[J].location>=0){let mt=K[J],Ft=G[J];if(Ft===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Ft=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Ft=U.instanceColor)),mt===void 0||mt.attribute!==Ft||Ft&&mt.data!==Ft.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function p(U,k,Y,I){let K={},G=k.attributes,V=0,ct=Y.getAttributes();for(let J in ct)if(ct[J].location>=0){let mt=G[J];mt===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor));let Ft={};Ft.attribute=mt,mt&&mt.data&&(Ft.data=mt.data),K[J]=Ft,V++}r.attributes=K,r.attributesNum=V,r.index=I}function x(){let U=r.newAttributes;for(let k=0,Y=U.length;k<Y;k++)U[k]=0}function m(U){g(U,0)}function g(U,k){let Y=r.newAttributes,I=r.enabledAttributes,K=r.attributeDivisors;Y[U]=1,I[U]===0&&(s.enableVertexAttribArray(U),I[U]=1),K[U]!==k&&(s.vertexAttribDivisor(U,k),K[U]=k)}function y(){let U=r.newAttributes,k=r.enabledAttributes;for(let Y=0,I=k.length;Y<I;Y++)k[Y]!==U[Y]&&(s.disableVertexAttribArray(Y),k[Y]=0)}function v(U,k,Y,I,K,G,V){V===!0?s.vertexAttribIPointer(U,k,Y,K,G):s.vertexAttribPointer(U,k,Y,I,K,G)}function _(U,k,Y,I){x();let K=I.attributes,G=Y.getAttributes(),V=k.defaultAttributeValues;for(let ct in G){let J=G[ct];if(J.location>=0){let rt=K[ct];if(rt===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor)),rt!==void 0){let mt=rt.normalized,Ft=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;let O=Et.buffer,ft=Et.type,St=Et.bytesPerElement,_t=ft===s.INT||ft===s.UNSIGNED_INT||rt.gpuType===Na;if(rt.isInterleavedBufferAttribute){let pt=rt.data,bt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,$t=rt.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ht=0;Ht<J.locationSize;Ht++)g(J.location+Ht,pt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ht=0;Ht<J.locationSize;Ht++)m(J.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,O);for(let Ht=0;Ht<J.locationSize;Ht++)v(J.location+Ht,Ft/J.locationSize,ft,mt,bt*St,($t+Ft/J.locationSize*Ht)*St,_t)}else{if(rt.isInstancedBufferAttribute){for(let pt=0;pt<J.locationSize;pt++)g(J.location+pt,rt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<J.locationSize;pt++)m(J.location+pt);s.bindBuffer(s.ARRAY_BUFFER,O);for(let pt=0;pt<J.locationSize;pt++)v(J.location+pt,Ft/J.locationSize,ft,mt,Ft*St,Ft/J.locationSize*pt*St,_t)}}else if(V!==void 0){let mt=V[ct];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(J.location,mt);break;case 3:s.vertexAttrib3fv(J.location,mt);break;case 4:s.vertexAttrib4fv(J.location,mt);break;default:s.vertexAttrib1fv(J.location,mt)}}}}y()}function E(){D();for(let U in n){let k=n[U];for(let Y in k){let I=k[Y];for(let K in I){let G=I[K];for(let V in G)u(G[V].object),delete G[V];delete I[K]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let Y in k){let I=k[Y];for(let K in I){let G=I[K];for(let V in G)u(G[V].object),delete G[V];delete I[K]}}delete n[U.id]}function M(U){for(let k in n){let Y=n[k];for(let I in Y){let K=Y[I];if(K[U.id]===void 0)continue;let G=K[U.id];for(let V in G)u(G[V].object),delete G[V];delete K[U.id]}}}function b(U){for(let k in n){let Y=n[k],I=U.isInstancedMesh===!0?U.id:0,K=Y[I];if(K!==void 0){for(let G in K){let V=K[G];for(let ct in V)u(V[ct].object),delete V[ct];delete K[G]}delete Y[I],Object.keys(Y).length===0&&delete n[k]}}}function D(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Lx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==wn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let b=M===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==fn&&M!==Un&&!b&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Nx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Gn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=g.clippingState||null;l.value=_,_=u(p,h,v,d);for(let E=0;E!==v;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var eo=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yt(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:$i});r.uniforms.tEquirect.value=e;let o=new N(i,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=cn),new Ds(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Cd=256,Hx=3,Ux=20,jd=256,Qd=16,Fx=3,Bx=new A,Ox=new Nt,vl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new N(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Bx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ox));let m=new Ds(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cd,xd(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===Us?this._setSize(t.image.length===0?Cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pd(t,!1,!1),n=Math.log2(t)-Hx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ki||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Fx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Pd(s,t,e){return new eo(s,{minFilter:di,generateMipmaps:t,type:Wn,colorSpace:lr,depthBuffer:e})}function no(s,t,e){return new Hn({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:We,blending:$i,depthTest:!1,depthWrite:!1})}function zx(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function kx(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function Gx(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Id(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ia||d===La)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new eo(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ia||d===La,x=d===Ki||d===Us;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new vl(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new vl(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Ia?h.mapping=Ki:d===La&&(h.mapping=Us),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Wx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&sr("WebGLRenderer: "+n+" extension not supported."),i}}}function Xx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?gr:mr,_=new v(Math.ceil(y/3)*6,1),E=_.array;if(x!==null){let M=x.array;g=x.version;for(let b=0,D=0;b<y;b+=3){let P=M[b+0],U=M[b+1],k=M[b+2];E[D++]=P,E[D++]=U,E[D++]=U,E[D++]=k,E[D++]=k,E[D++]=P}}else{g=m.version;for(let M=0,b=0;M<y;M+=3){let D=M+0,P=M+1,U=M+2;E[b++]=D,E[b++]=P,E[b++]=P,E[b++]=U,E[b++]=U,E[b++]=D}}_.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function qx(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*o,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $x(s,t,e){let n=new WeakMap,i=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let D=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*f),M=new dr(S,_,E,f);M.type=Un,M.needsUpdate=!0;let b=v*4;for(let P=0;P<f;P++){let U=m[P],k=g[P],Y=y[P],I=_*E*4*P;for(let K=0;K<U.count;K++){let G=K*b;d===!0&&(i.fromBufferAttribute(U,K),S[I+G+0]=i.x,S[I+G+1]=i.y,S[I+G+2]=i.z,S[I+G+3]=0),p===!0&&(i.fromBufferAttribute(k,K),S[I+G+4]=i.x,S[I+G+5]=i.y,S[I+G+6]=i.z,S[I+G+7]=0),x===!0&&(i.fromBufferAttribute(Y,K),S[I+G+8]=i.x,S[I+G+9]=i.y,S[I+G+10]=i.z,S[I+G+11]=Y.itemSize===4?i.w:1)}}h={count:f,texture:M,size:new Pt(_,E)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Zx(s,t,e,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Kx={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function Jx(s,t,e,n,i,r){let o=new xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new xe;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let f=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new N(u,f),d=new kr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],_=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let M=0;M<v.length;M++){let b=v[M];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){v=E,_=v.length>0&&v[0].isRenderPass===!0;let S=o.width,M=o.height;v.length>0&&a===null&&(a=new xn(S,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(S,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&v.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new hi(S,M),r===!0&&(c.format=fi,c.type=Ji)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<v.length;D++){let P=v[D];P.setSize&&P.setSize(S,M),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===Zn&&v.length===0)return!1;if(y=S,S!==null){let M=S.width,b=S.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return _===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Zn,!0},this.hasRenderPass=function(){return _},this.end=function(E,S){E.toneMapping=g,m=!0;let M=o,b=a;for(let D=0;D<v.length;D++){let P=v[D];P.enabled!==!1&&(P.render(E,b,M,S),P.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},ge.getTransfer(p)===Se&&(f.defines.SRGB_TRANSFER="");let D=Kx[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(y),E.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var tf=new hn,ef=new hi(1,1),nf=new _r(1),sf=new dr,rf=new sa,of=new vr,Dd=[],Nd=[],Hd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function zs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Dd[i];if(r===void 0&&(r=new Float32Array(i),Dd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function El(s,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function ny(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Fd.set(n),s.uniformMatrix2fv(this.addr,!1,Fd),qe(e,n)}}function iy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ud.set(n),s.uniformMatrix3fv(this.addr,!1,Ud),qe(e,n)}}function sy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Hd.set(n),s.uniformMatrix4fv(this.addr,!1,Hd),qe(e,n)}}function ry(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function oy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function ay(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function cy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function wl(s){return s.version===0&&(s.compareFunction=sh,s.needsUpdate=!0),s}function fy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wl(ef):r=tf,e.setTexture2D(t||r,i)}function py(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rf,i)}function my(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wl(nf):r=of,e.setTextureCube(t||r,i)}function gy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sf,i)}function xy(s){switch(s){case 5126:return jx;case 35664:return Qx;case 35665:return ty;case 35666:return ey;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ay;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function yy(s,t){s.uniform1fv(this.addr,t)}function My(s,t){let e=zs(t,this.size,2);s.uniform2fv(this.addr,e)}function vy(s,t){let e=zs(t,this.size,3);s.uniform3fv(this.addr,e)}function _y(s,t){let e=zs(t,this.size,4);s.uniform4fv(this.addr,e)}function Ey(s,t){let e=zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wy(s,t){let e=zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sy(s,t){let e=zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function by(s,t){s.uniform1iv(this.addr,t)}function Ty(s,t){s.uniform2iv(this.addr,t)}function Ry(s,t){s.uniform3iv(this.addr,t)}function Ay(s,t){s.uniform4iv(this.addr,t)}function Cy(s,t){s.uniform1uiv(this.addr,t)}function Py(s,t){s.uniform2uiv(this.addr,t)}function Iy(s,t){s.uniform3uiv(this.addr,t)}function Ly(s,t){s.uniform4uiv(this.addr,t)}function Dy(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=wl(ef):o=tf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Ny(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rf,r[o])}function Hy(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wl(nf):o=of;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Uy(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sf,r[o])}function Fy(s){switch(s){case 5126:return yy;case 35664:return My;case 35665:return vy;case 35666:return _y;case 35674:return Ey;case 35675:return wy;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return Ry;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Uy}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xy(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fy(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Bd(s,t){s.seq.push(t),s.map[t.id]=t}function By(s,t,e){let n=s.name,i=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Bd(e,c===void 0?new Mh(a,s,t):new vh(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new _h(a),Bd(e,f)),e=f}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);By(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Od(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Oy=37297,zy=0;function ky(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zd=new re;function Gy(s){ge._getMatrix(zd,ge.workingColorSpace,s);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ky(s.getShaderSource(t),a)}else return r}function Vy(s,t){let e=Gy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wy={[Gc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[Xc]:"ACESFilmic",[Yc]:"AgX",[$c]:"Neutral",[qc]:"Custom"};function Xy(s,t){let e=Wy[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new A;function qy(){ge.getLuminanceCoefficients(Ml);let s=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function $y(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function to(s){return s!==""}function Gd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(Ky,Jy)}function Jy(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(s){return s.replace(jy,Qy)}function Qy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var tM={[Wr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function eM(s){return tM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nM={[Us]:"ENVMAP_MODE_REFRACTION"};function iM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":nM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sM={[Xr]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function rM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sM[s.combine]||"ENVMAP_BLENDING_NONE"}function oM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=eM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iM(e),f=rM(e),h=Yy(e),d=$y(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(to).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(to).join(`
`),m.length>0&&(m+=`
`)):(x=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ue.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Vy("linearToOutputTexel",e.outputColorSpace),qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=Eh(o),o=Gd(o,e),o=Vd(o,e),a=Eh(a),a=Gd(a,e),a=Vd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,_=Od(i,i.VERTEX_SHADER,y),E=Od(i,i.FRAGMENT_SHADER,v);i.attachShader(p,_),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",k=i.getShaderInfoLog(_)||"",Y=i.getShaderInfoLog(E)||"",I=U.trim(),K=k.trim(),G=Y.trim(),V=!0,ct=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let J=kd(i,_,"vertex"),rt=kd(i,E,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+J+`
`+rt)}else I!==""?ie("WebGLProgram: Program Info Log:",I):(K===""||G==="")&&(ct=!1);ct&&(P.diagnostics={runnable:V,programLog:I,vertexShader:{log:K,prefix:x},fragmentShader:{log:G,prefix:m}})}i.deleteShader(_),i.deleteShader(E),M=new Os(i,p),b=Zy(i,p)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,Oy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var aM=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=aM++,this.code=t,this.usedTimes=0}};function lM(s){return s===Ii||s===Jr||s===jr}function cM(s,t,e,n,i,r){let o=new fr,a=new wh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,D,P,U,k){let Y=P.fog,I=U.geometry,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||K,G),ct=h[M.type],J=n.precision;M.precision!==null&&(J=n.getMaxPrecision(M.precision),J!==M.precision&&ie("WebGLProgram.getParameters:",M.precision,"not supported, using",J,"instead."));let rt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,mt=rt!==void 0?rt.length:0,Ft=0;I.morphAttributes.position!==void 0&&(Ft=1),I.morphAttributes.normal!==void 0&&(Ft=2),I.morphAttributes.color!==void 0&&(Ft=3);let Et,O,ft,St;if(ct){let Vt=Jn[ct];Et=Vt.vertexShader,O=Vt.fragmentShader}else{Et=M.vertexShader,O=M.fragmentShader;let Vt=a.getVertexShaderStage(M),ve=a.getFragmentShaderStage(M);a.update(M,Vt,ve),ft=Vt.id,St=ve.id}let _t=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),bt=U.isInstancedMesh===!0,$t=U.isBatchedMesh===!0,Ht=!!M.map,Ot=!!M.matcap,zt=!!V,lt=zt&&V.isPMREMTexture===!0,Tt=!!M.aoMap,xt=!!M.lightMap,yt=!!M.bumpMap&&M.wireframe===!1,vt=!!M.normalMap,L=!!M.displacementMap,z=!!M.emissiveMap,Z=!!M.metalnessMap,at=!!M.roughnessMap,F=M.anisotropy>0,T=M.clearcoat>0,$=M.diffuseRoughness>0,et=M.dispersion>0,Q=M.retroreflectivity>0,tt=M.iridescence>0,It=M.sheen>0,wt=M.transmission>0,At=F&&!!M.anisotropyMap,R=T&&!!M.clearcoatMap,w=T&&!!M.clearcoatNormalMap,B=T&&!!M.clearcoatRoughnessMap,q=$&&!!M.diffuseRoughnessMap,W=tt&&!!M.iridescenceMap,nt=tt&&!!M.iridescenceThicknessMap,gt=It&&!!M.sheenColorMap,j=It&&!!M.sheenRoughnessMap,it=!!M.specularMap,Mt=!!M.specularColorMap,H=!!M.specularIntensityMap,ut=wt&&!!M.transmissionMap,ht=wt&&!!M.thicknessMap,Rt=!!M.gradientMap,Ct=!!M.alphaMap,Lt=M.alphaTest>0,qt=!!M.alphaHash,ne=!!M.extensions,Dt=Zn;M.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Dt=s.toneMapping);let jt=lt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ae={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:Et,fragmentShader:O,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:J,batching:$t,batchingColor:$t&&U._colorsTexture!==null,instancing:bt,instancingColor:bt&&U.instanceColor!==null,instancingMorph:bt&&U.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:Ot,envMap:zt,envMapMode:zt&&V.mapping,envMapPMREM:lt,envMapMaxLod:lt?jt.length-1:null,envMapSize:lt?jt[0].width:null,aoMap:Tt,lightMap:xt,bumpMap:yt,normalMap:vt,displacementMap:L,emissiveMap:z,normalMapObjectSpace:vt&&M.normalMapType===od,normalMapTangentSpace:vt&&M.normalMapType===ji,packedNormalMap:vt&&M.normalMapType===ji&&lM(M.normalMap.format),metalnessMap:Z,roughnessMap:at,anisotropy:F,anisotropyMap:At,clearcoat:T,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:$,diffuseRoughnessMap:q,dispersion:et,retroreflection:Q,iridescence:tt,iridescenceMap:W,iridescenceThicknessMap:nt,sheen:It,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:it,specularColorMap:Mt,specularIntensityMap:H,transmission:wt,transmissionMap:ut,thicknessMap:ht,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Lt,alphaHash:qt,combine:M.combine,mapUv:Ht&&d(M.map.channel),aoMapUv:Tt&&d(M.aoMap.channel),lightMapUv:xt&&d(M.lightMap.channel),bumpMapUv:yt&&d(M.bumpMap.channel),normalMapUv:vt&&d(M.normalMap.channel),displacementMapUv:L&&d(M.displacementMap.channel),emissiveMapUv:z&&d(M.emissiveMap.channel),metalnessMapUv:Z&&d(M.metalnessMap.channel),roughnessMapUv:at&&d(M.roughnessMap.channel),anisotropyMapUv:At&&d(M.anisotropyMap.channel),clearcoatMapUv:R&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(M.sheenRoughnessMap.channel),specularMapUv:it&&d(M.specularMap.channel),specularColorMapUv:Mt&&d(M.specularColorMap.channel),specularIntensityMapUv:H&&d(M.specularIntensityMap.channel),transmissionMapUv:ut&&d(M.transmissionMap.channel),thicknessMapUv:ht&&d(M.thicknessMap.channel),alphaMapUv:Ct&&d(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(vt||F),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Ht||Ct),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&vt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:z&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===be,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ne&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&M.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let b=h[M.type],D;if(b){let P=Jn[b];D=Td.clone(P.uniforms)}else D=M.uniforms;return D}function v(M,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new oM(s,b,M,i),c.push(D),u.set(b,D)),D}function _(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function hM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function uM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(h,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(h,d,p,x,m,g){let y=a(h,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||uM),n.length>1&&n.sort(d||qd),i.length>1&&i.sort(d||qd)}function f(){for(let h=t,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function dM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Yd,s.set(n,[o])):i>=r.length?(o=new Yd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function fM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Nt};break;case"SpotLight":e={position:new A,direction:new A,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function pM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var mM=0;function gM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xM(s){let t=new fM,e=pM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new oe,o=new oe;function a(c){let u=0,f=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,_=0,E=0,S=0,M=0,b=0,D=0,P=0;c.sort(gM);for(let k=0,Y=c.length;k<Y;k++){let I=c[k],K=I.color,G=I.intensity,V=I.distance,ct=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?ct=I.shadow.map.texture:ct=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=K.r*G,f+=K.g*G,h+=K.b*G;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],G);P++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[p]=mt,n.sunShadowMap[p]=ct;let Ft=rt.getViewportCount();for(let Et=0;Et<Ft;Et++)n.sunShadowMatrix[x+Et]=rt.getMatrix(Et),n.sunShadowCascade[x+Et]=rt._cascadeData[Et];x+=Ft,p++}n.sun[d]=J,d++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.directionalShadow[m]=mt,n.directionalShadowMap[m]=ct,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(K).multiplyScalar(G),J.distance=V,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[y]=J;let rt=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,rt.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[y]=rt.matrix,I.castShadow){let mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.spotShadow[y]=mt,n.spotShadowMap[y]=ct,M++}y++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(K).multiplyScalar(G),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=J,v++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let rt=I.shadow,mt=e.get(I);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,mt.shadowCameraNear=rt.camera.near,mt.shadowCameraFar=rt.camera.far,n.pointShadow[g]=mt,n.pointShadowMap[g]=ct,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(G),J.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[_]=J,_++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let U=n.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==v||U.hemiLength!==_||U.numSunShadows!==p||U.numDirectionalShadows!==E||U.numPointShadows!==S||U.numSpotShadows!==M||U.numSpotMaps!==b||U.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,U.sunLength=d,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=v,U.hemiLength=_,U.numSunShadows=p,U.numDirectionalShadows=E,U.numPointShadows=S,U.numSpotShadows=M,U.numSpotMaps=b,U.numLightProbes=P,n.version=mM++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let _=c[y];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),h++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function $d(s){let t=new xM(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new $d(s),t.set(i,[a])):r>=o.length?(a=new $d(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,_M=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],EM=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Zd=new oe,Qr=new A,yh=new A;function wM(s,t,e){let n=new Si,i=new Pt,r=new Pt,o=new Pe,a=new ga,l=new xa,c={},u=e.maxTextureSize,f={[Pi]:We,[We]:Pi,[be]:be},h=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:MM,fragmentShader:vM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new N(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let g=this.type;this.render=function(S,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pa&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),k=s.state;k.setBlending($i),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=g!==this.type;Y&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(K=>K.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,K=S.length;I<K;I++){let G=S[I],V=G.shadow;if(V===void 0){ie("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ct=V.getFrameExtents();i.multiply(ct),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ct.x),i.x=r.x*ct.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ct.y),i.y=r.y*ct.y,V.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||Y===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ns){if(G.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new xn(i.x,i.y,{format:Ii,type:Wn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new hi(i.x,i.y,Un),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=li,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke}else G.isPointLight?(V.map=new eo(i.x),V.map.depthTexture=new _r(i.x,Vn)):(V.map=new xn(i.x,i.y),V.map.depthTexture=new hi(i.x,i.y,Vn)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=li,this.type===Wr?(V.map.depthTexture.compareFunction=J?ih:nh,V.map.depthTexture.minFilter=cn,V.map.depthTexture.magFilter=cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let rt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,b);let mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Ft=0;Ft<rt;Ft++){let Et=V.getCamera(Ft);if(G.isPointLight){let O=V.camera,ft=V.matrix,St=G.distance||O.far;St!==O.far&&(O.far=St,O.updateProjectionMatrix()),Qr.setFromMatrixPosition(G.matrixWorld),O.position.copy(Qr),yh.copy(O.position),yh.add(_M[Ft]),O.up.copy(EM[Ft]),O.lookAt(yh),O.updateMatrixWorld(),ft.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Zd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zd,O.coordinateSystem,O.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Ft),s.clear();else{Ft===0&&(s.setRenderTarget(V.map),s.clear());let O=V.getViewport(Ft);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),k.viewport(o)}n=V.getFrustum(Ft),_(M,b,Et,G,mt,this.type)}V.isPointLightShadow!==!0&&this.type===Ns&&y(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,P,U)};function y(S,M){let b=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(i.x,i.y,{format:Ii,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(M,null,b,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(M,null,b,d,x,null)}function v(S,M,b,D){let P=null,U=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)P=U;else if(P=b.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=P.uuid,Y=M.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let K=I[Y];K===void 0&&(K=P.clone(),I[Y]=K,M.addEventListener("dispose",E)),P=K}if(P.visible=M.visible,P.wireframe=M.wireframe,D===Ns?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:f[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=s.properties.get(P);k.light=b}return P}function _(S,M,b,D,P,U){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Ns)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=t.update(S),K=S.material;if(Array.isArray(K)){let G=I.groups;for(let V=0,ct=G.length;V<ct;V++){let J=G[V],rt=K[J.materialIndex];if(rt&&rt.visible){let mt=v(S,rt,D,U);S.onBeforeShadow(s,S,M,b,I,mt,J),s.renderBufferDirect(b,null,I,mt,S,J),S.onAfterShadow(s,S,M,b,I,mt,J)}}}else if(K.visible){let G=v(S,K,D,U);S.onBeforeShadow(s,S,M,b,I,G,null),s.renderBufferDirect(b,null,I,G,S,null),S.onAfterShadow(s,S,M,b,I,G,null)}}let Y=S.children;for(let I=0,K=Y.length;I<K;I++)_(Y[I],M,b,D,P,U)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let D=c[b],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function SM(s,t){function e(){let H=!1,ut=new Pe,ht=null,Rt=new Pe(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!H&&(s.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,Lt,qt,ne,Dt){Dt===!0&&(Ct*=ne,Lt*=ne,qt*=ne),ut.set(Ct,Lt,qt,ne),Rt.equals(ut)===!1&&(s.clearColor(Ct,Lt,qt,ne),Rt.copy(ut))},reset:function(){H=!1,ht=null,Rt.set(-1,0,0,0)}}}function n(){let H=!1,ut=!1,ht=null,Rt=null,Ct=null;return{setReversed:function(Lt){if(ut!==Lt){let qt=t.get("EXT_clip_control");Lt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ut=Lt;let ne=Ct;Ct=null,this.setClear(ne)}},getReversed:function(){return ut},setTest:function(Lt){Lt?pt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Lt){ht!==Lt&&!H&&(s.depthMask(Lt),ht=Lt)},setFunc:function(Lt){if(ut&&(Lt=gd[Lt]),Rt!==Lt){switch(Lt){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case $o:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case Zo:s.depthFunc(s.EQUAL);break;case Ko:s.depthFunc(s.GEQUAL);break;case Jo:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=Lt}},setLocked:function(Lt){H=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,ut&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){H=!1,ht=null,Rt=null,Ct=null,ut=!1}}}function i(){let H=!1,ut=null,ht=null,Rt=null,Ct=null,Lt=null,qt=null,ne=null,Dt=null;return{setTest:function(jt){H||(jt?pt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!H&&(s.stencilMask(jt),ut=jt)},setFunc:function(jt,ae,Vt){(ht!==jt||Rt!==ae||Ct!==Vt)&&(s.stencilFunc(jt,ae,Vt),ht=jt,Rt=ae,Ct=Vt)},setOp:function(jt,ae,Vt){(Lt!==jt||qt!==ae||ne!==Vt)&&(s.stencilOp(jt,ae,Vt),Lt=jt,qt=ae,ne=Vt)},setLocked:function(jt){H=jt},setClear:function(jt){Dt!==jt&&(s.clearStencil(jt),Dt=jt)},reset:function(){H=!1,ut=null,ht=null,Rt=null,Ct=null,Lt=null,qt=null,ne=null,Dt=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,_=null,E=null,S=null,M=null,b=new Nt(0,0,0),D=0,P=!1,U=null,k=null,Y=null,I=null,K=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ct=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=ct>=1):J.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=ct>=2);let rt=null,mt={},Ft=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),O=new Pe().fromArray(Ft),ft=new Pe().fromArray(Et);function St(H,ut,ht,Rt){let Ct=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(H,Lt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<ht;qt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(ut+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Lt}let _t={};_t[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(Es),yt(!1),vt(Uc),pt(s.CULL_FACE),Tt($i);function pt(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function bt(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function $t(H,ut){return h[H]!==ut?(s.bindFramebuffer(H,ut),h[H]=ut,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ht(H,ut){let ht=p,Rt=!1;if(H){ht=d.get(ut),ht===void 0&&(ht=[],d.set(ut,ht));let Ct=H.textures;if(ht.length!==Ct.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,qt=Ct.length;Lt<qt;Lt++)ht[Lt]=s.COLOR_ATTACHMENT0+Lt;ht.length=Ct.length,Rt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(ht)}function Ot(H){return x!==H?(s.useProgram(H),x=H,!0):!1}let zt={[Zi]:s.FUNC_ADD,[Ou]:s.FUNC_SUBTRACT,[zu]:s.FUNC_REVERSE_SUBTRACT};zt[ku]=s.MIN,zt[Gu]=s.MAX;let lt={[Vu]:s.ZERO,[Wu]:s.ONE,[Xu]:s.SRC_COLOR,[zc]:s.SRC_ALPHA,[Ju]:s.SRC_ALPHA_SATURATE,[Zu]:s.DST_COLOR,[Yu]:s.DST_ALPHA,[qu]:s.ONE_MINUS_SRC_COLOR,[kc]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[$u]:s.ONE_MINUS_DST_ALPHA,[ju]:s.CONSTANT_COLOR,[Qu]:s.ONE_MINUS_CONSTANT_COLOR,[td]:s.CONSTANT_ALPHA,[ed]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(H,ut,ht,Rt,Ct,Lt,qt,ne,Dt,jt){if(H===$i){m===!0&&(bt(s.BLEND),m=!1);return}if(m===!1&&(pt(s.BLEND),m=!0),H!==Bu){if(H!==g||jt!==P){if((y!==Zi||E!==Zi)&&(s.blendEquation(s.FUNC_ADD),y=Zi,E=Zi),jt)switch(H){case Hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFunc(s.ONE,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",H);break}else switch(H){case Hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",H);break}v=null,_=null,S=null,M=null,b.set(0,0,0),D=0,g=H,P=jt}return}Ct=Ct||ut,Lt=Lt||ht,qt=qt||Rt,(ut!==y||Ct!==E)&&(s.blendEquationSeparate(zt[ut],zt[Ct]),y=ut,E=Ct),(ht!==v||Rt!==_||Lt!==S||qt!==M)&&(s.blendFuncSeparate(lt[ht],lt[Rt],lt[Lt],lt[qt]),v=ht,_=Rt,S=Lt,M=qt),(ne.equals(b)===!1||Dt!==D)&&(s.blendColor(ne.r,ne.g,ne.b,Dt),b.copy(ne),D=Dt),g=H,P=!1}function xt(H,ut){H.side===be?bt(s.CULL_FACE):pt(s.CULL_FACE);let ht=H.side===We;ut&&(ht=!ht),yt(ht),H.blending===Hs&&H.transparent===!1?Tt($i):Tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Rt=H.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(H){U!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),U=H)}function vt(H){H!==Uu?(pt(s.CULL_FACE),H!==k&&(H===Uc?s.cullFace(s.BACK):H===Fu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),k=H}function L(H){H!==Y&&(V&&s.lineWidth(H),Y=H)}function z(H,ut,ht){H?(pt(s.POLYGON_OFFSET_FILL),(I!==ut||K!==ht)&&(I=ut,K=ht,o.getReversed()&&(ut=-ut,ht=-ht),s.polygonOffset(ut,ht))):bt(s.POLYGON_OFFSET_FILL)}function Z(H){H?pt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function at(H){H===void 0&&(H=s.TEXTURE0+G-1),rt!==H&&(s.activeTexture(H),rt=H)}function F(H,ut,ht){ht===void 0&&(rt===null?ht=s.TEXTURE0+G-1:ht=rt);let Rt=mt[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},mt[ht]=Rt),(Rt.type!==H||Rt.texture!==ut)&&(rt!==ht&&(s.activeTexture(ht),rt=ht),s.bindTexture(H,ut||_t[H]),Rt.type=H,Rt.texture=ut)}function T(){let H=mt[rt];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function $(){try{s.compressedTexImage2D(...arguments)}catch(H){se("WebGLState:",H)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(H){se("WebGLState:",H)}}function Q(){try{s.texSubImage2D(...arguments)}catch(H){se("WebGLState:",H)}}function tt(){try{s.texSubImage3D(...arguments)}catch(H){se("WebGLState:",H)}}function It(){try{s.compressedTexSubImage2D(...arguments)}catch(H){se("WebGLState:",H)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){se("WebGLState:",H)}}function At(){try{s.texStorage2D(...arguments)}catch(H){se("WebGLState:",H)}}function R(){try{s.texStorage3D(...arguments)}catch(H){se("WebGLState:",H)}}function w(){try{s.texImage2D(...arguments)}catch(H){se("WebGLState:",H)}}function B(){try{s.texImage3D(...arguments)}catch(H){se("WebGLState:",H)}}function q(H){return f[H]!==void 0?f[H]:s.getParameter(H)}function W(H,ut){f[H]!==ut&&(s.pixelStorei(H,ut),f[H]=ut)}function nt(H){O.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function gt(H){ft.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ft.copy(H))}function j(H,ut){let ht=c.get(ut);ht===void 0&&(ht=new WeakMap,c.set(ut,ht));let Rt=ht.get(H);Rt===void 0&&(Rt=s.getUniformBlockIndex(ut,H.name),s.uniformBlockBinding(ut,Rt,Rt),ht.set(H,Rt))}function it(H,ut,ht){let Ct=c.get(ut).get(H);l[Ct]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ct,ht),l[Ct]=ht)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},rt=null,mt={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,_=null,E=null,S=null,M=null,b=new Nt(0,0,0),D=0,P=!1,U=null,k=null,Y=null,I=null,K=null,O.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:bt,bindFramebuffer:$t,drawBuffers:Ht,useProgram:Ot,setBlending:Tt,setMaterial:xt,setFlipSided:yt,setCullFace:vt,setLineWidth:L,setPolygonOffset:z,setScissorTest:Z,activeTexture:at,bindTexture:F,unbindTexture:T,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:w,texImage3D:B,pixelStorei:W,getParameter:q,updateUBOMapping:j,uniformBlockBinding:it,texStorage2D:At,texStorage3D:R,texSubImage2D:Q,texSubImage3D:tt,compressedTexSubImage2D:It,compressedTexSubImage3D:wt,scissor:nt,viewport:gt,reset:Mt}}function bM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):hr("canvas")}function y(R,w,B){let q=1,W=At(R);if((W.width>B||W.height>B)&&(q=B/Math.max(W.width,W.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let nt=Math.floor(q*W.width),gt=Math.floor(q*W.height);h===void 0&&(h=g(nt,gt));let j=w?g(nt,gt):h;return j.width=nt,j.height=gt,j.getContext("2d").drawImage(R,0,0,nt,gt),ie("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+nt+"x"+gt+")."),j}else return"data"in R&&ie("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function v(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,w,B,q,W,nt=!1){if(R!==null){if(s[R]!==void 0)return s[R];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;q&&(gt=t.get("EXT_texture_norm16"),gt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),B===s.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),w===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),B===s.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),w===s.RGB&&(B===s.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),B===s.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),w===s.RGBA){let it=nt?cr:ge.getTransfer(W);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=it===Se?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),B===s.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,w){let B;return R?w===null||w===Vn||w===Ji?B=s.DEPTH24_STENCIL8:w===Un?B=s.DEPTH32F_STENCIL8:w===Fs&&(B=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vn||w===Ji?B=s.DEPTH_COMPONENT24:w===Un?B=s.DEPTH_COMPONENT32F:w===Fs&&(B=s.DEPTH_COMPONENT16),B}function b(R,w){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function D(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function P(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function U(R){Y(R.target)}function k(R){I(R.target)}function Y(R){R.removeEventListener("dispose",U),P(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function I(R){R.removeEventListener("dispose",k),P(R),ct(R)}function K(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):Y(w))}p.clear(),f.clear()}function G(R){let w=n.get(R);if(w.__webglInit===void 0)return;let B=R.source,q=d.get(B);if(q){let W=q[w.__cacheKey];W.usedTimes--,W.usedTimes===0&&V(R),Object.keys(q).length===0&&d.delete(B)}n.remove(R)}function V(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let B=R.source,q=d.get(B);delete q[w.__cacheKey],o.memory.textures--}function ct(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&Y(B),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let nt=0;nt<w.__webglFramebuffer[W].length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[W][nt]);else s.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)s.deleteFramebuffer(w.__webglFramebuffer[W]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=R.textures;for(let W=0,nt=q.length;W<nt;W++){let gt=n.get(q[W]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(q[W])}n.remove(R)}let J=0;function rt(){J=0}function mt(){return J}function Ft(R){J=R}function Et(){let R=J;return R>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,R}function O(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ft(R,w){let B=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let q=R.image;if(q===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(B,R,w);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+w)}function St(R,w){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,w);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+w)}function _t(R,w){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,w);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+w)}function pt(R,w){let B=n.get(R);if(R.version>0&&B.__version!==R.version){yt(B,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+w)}let bt={[Dn]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},$t={[ke]:s.NEAREST,[sd]:s.NEAREST_MIPMAP_NEAREST,[qr]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Da]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},Ht={[ld]:s.NEVER,[sh]:s.ALWAYS,[cd]:s.LESS,[nh]:s.LEQUAL,[hd]:s.EQUAL,[ih]:s.GEQUAL,[ud]:s.GREATER,[dd]:s.NOTEQUAL};function Ot(R,w){if(w.type===Un&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===Da||w.magFilter===qr||w.magFilter===di||w.minFilter===cn||w.minFilter===Da||w.minFilter===qr||w.minFilter===di)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,bt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,bt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,bt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,$t[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,$t[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ke||w.minFilter!==qr&&w.minFilter!==di||w.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function zt(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",U),D(w));let q=w.source,W=d.get(q);W===void 0&&(W={},d.set(q,W));let nt=O(w);if(nt!==R.__cacheKey){W[nt]===void 0&&(W[nt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),W[nt].usedTimes++;let gt=W[R.__cacheKey];gt!==void 0&&(W[R.__cacheKey].usedTimes--,gt.usedTimes===0&&V(w)),R.__cacheKey=nt,R.__webglTexture=W[nt].texture}return B}function lt(R,w,B){return Math.floor(Math.floor(R/B)/w)}function Tt(R,w,B,q){let nt=R.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,B,q,w.data);else{nt.sort((H,ut)=>H.start-ut.start);let gt=0;for(let H=1;H<nt.length;H++){let ut=nt[gt],ht=nt[H],Rt=ut.start+ut.count,Ct=lt(ht.start,w.width,4),Lt=lt(ut.start,w.width,4);ht.start<=Rt+1&&Ct===Lt&&lt(ht.start+ht.count-1,w.width,4)===Ct?ut.count=Math.max(ut.count,ht.start+ht.count-ut.start):(++gt,nt[gt]=ht)}nt.length=gt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let H=0,ut=nt.length;H<ut;H++){let ht=nt[H],Rt=Math.floor(ht.start/4),Ct=Math.ceil(ht.count/4),Lt=Rt%w.width,qt=Math.floor(Rt/w.width),ne=Ct,Dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,qt,ne,Dt,B,q,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function xt(R,w,B){let q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=s.TEXTURE_3D);let W=zt(R,w),nt=w.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+B);let gt=n.get(nt);if(nt.version!==gt.__version||W===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Dt=ge.getPrimaries(ge.workingColorSpace),jt=w.colorSpace===pi?null:ge.getPrimaries(w.colorSpace),ae=w.colorSpace===pi||Dt===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let it=y(w.image,!1,i.maxTextureSize);it=wt(w,it);let Mt=r.convert(w.format,w.colorSpace),H=r.convert(w.type),ut=S(w.internalFormat,Mt,H,w.normalized,w.colorSpace,w.isVideoTexture);Ot(q,w);let ht,Rt=w.mipmaps,Ct=w.isVideoTexture!==!0,Lt=gt.__version===void 0||W===!0,qt=nt.dataReady,ne=b(w,it);if(w.isDepthTexture)ut=M(w.format===fi,w.type),Lt&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,ut,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,ut,it.width,it.height,0,Mt,H,null));else if(w.isDataTexture)if(Rt.length>0){Ct&&Lt&&e.texStorage2D(s.TEXTURE_2D,ne,ut,Rt[0].width,Rt[0].height);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,H,ht.data):e.texImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,Mt,H,ht.data);w.generateMipmaps=!1}else Ct?(Lt&&e.texStorage2D(s.TEXTURE_2D,ne,ut,it.width,it.height),qt&&Tt(w,it,Mt,H)):e.texImage2D(s.TEXTURE_2D,0,ut,it.width,it.height,0,Mt,H,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,ut,Rt[0].width,Rt[0].height,it.depth);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)if(ht=Rt[Dt],w.format!==wn)if(Mt!==null)if(Ct){if(qt)if(w.layerUpdates.size>0){let ae=uh(ht.width,ht.height,w.format,w.type);for(let Vt of w.layerUpdates){let ve=ht.data.subarray(Vt*ae/ht.data.BYTES_PER_ELEMENT,(Vt+1)*ae/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,Vt,ht.width,ht.height,1,Mt,ve)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,ht.width,ht.height,it.depth,Mt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Dt,ut,ht.width,ht.height,it.depth,0,ht.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?qt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,ht.width,ht.height,it.depth,Mt,H,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Dt,ut,ht.width,ht.height,it.depth,0,Mt,H,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Lt&&e.texStorage2D(s.TEXTURE_2D,ne,ut,Rt[0].width,Rt[0].height);for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],w.format!==wn?Mt!==null?Ct?qt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,ht.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,ht.width,ht.height,Mt,H,ht.data):e.texImage2D(s.TEXTURE_2D,Dt,ut,ht.width,ht.height,0,Mt,H,ht.data)}else if(w.isDataArrayTexture)if(Ct){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,ut,it.width,it.height,it.depth),qt)if(w.layerUpdates.size>0){let Dt=uh(it.width,it.height,w.format,w.type);for(let jt of w.layerUpdates){let ae=it.data.subarray(jt*Dt/it.data.BYTES_PER_ELEMENT,(jt+1)*Dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,it.width,it.height,1,Mt,H,ae)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,H,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,it.width,it.height,it.depth,0,Mt,H,it.data);else if(w.isData3DTexture)Ct?(Lt&&e.texStorage3D(s.TEXTURE_3D,ne,ut,it.width,it.height,it.depth),qt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,H,it.data)):e.texImage3D(s.TEXTURE_3D,0,ut,it.width,it.height,it.depth,0,Mt,H,it.data);else if(w.isFramebufferTexture){if(Lt)if(Ct)e.texStorage2D(s.TEXTURE_2D,ne,ut,it.width,it.height);else{let Dt=it.width,jt=it.height;for(let ae=0;ae<ne;ae++)e.texImage2D(s.TEXTURE_2D,ae,ut,Dt,jt,0,Mt,H,null),Dt>>=1,jt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let Dt=s.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),it.parentNode!==Dt){Dt.appendChild(it),f.add(w),Dt.onpaint=jt=>{let ae=jt.changedElements;for(let Vt of f)ae.includes(Vt.image)&&(Vt.needsUpdate=!0)},Dt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let ae=s.RGBA,Vt=s.RGBA,ve=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Vt,ve,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Ct&&Lt){let Dt=At(Rt[0]);e.texStorage2D(s.TEXTURE_2D,ne,ut,Dt.width,Dt.height)}for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ht=Rt[Dt],Ct?qt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,Mt,H,ht):e.texImage2D(s.TEXTURE_2D,Dt,ut,Mt,H,ht);w.generateMipmaps=!1}else if(Ct){if(Lt){let Dt=At(it);e.texStorage2D(s.TEXTURE_2D,ne,ut,Dt.width,Dt.height)}qt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,H,it)}else e.texImage2D(s.TEXTURE_2D,0,ut,Mt,H,it);v(w)&&w.mipmapsAutoUpdate===!0&&_(q),gt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function yt(R,w,B){if(w.image.length!==6)return;let q=zt(R,w),W=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);let nt=n.get(W);if(W.version!==nt.__version||q===!0){e.activeTexture(s.TEXTURE0+B);let gt=ge.getPrimaries(ge.workingColorSpace),j=w.colorSpace===pi?null:ge.getPrimaries(w.colorSpace),it=w.colorSpace===pi||gt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Mt=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let Vt=0;Vt<6;Vt++)!Mt&&!H?ut[Vt]=y(w.image[Vt],!0,i.maxCubemapSize):ut[Vt]=H?w.image[Vt].image:w.image[Vt],ut[Vt]=wt(w,ut[Vt]);let ht=ut[0],Rt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Lt=S(w.internalFormat,Rt,Ct,w.normalized,w.colorSpace),qt=w.isVideoTexture!==!0,ne=nt.__version===void 0||q===!0,Dt=W.dataReady,jt=b(w,ht);Ot(s.TEXTURE_CUBE_MAP,w);let ae;if(w.isDepthTexture){if(Lt=M(w.format===fi,w.type),ne)if(qt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,ht.width,ht.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,ht.width,ht.height,0,Rt,Ct,null)}else if(Mt){qt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,ht.width,ht.height);for(let Vt=0;Vt<6;Vt++){ae=ut[Vt].mipmaps;for(let ve=0;ve<ae.length;ve++){let Ee=ae[ve];w.format!==wn?Rt!==null?qt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve,0,0,Ee.width,Ee.height,Rt,Ee.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve,Lt,Ee.width,Ee.height,0,Ee.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve,0,0,Ee.width,Ee.height,Rt,Ct,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve,Lt,Ee.width,Ee.height,0,Rt,Ct,Ee.data)}}}else{if(ae=w.mipmaps,qt&&ne){ae.length>0&&jt++;let Vt=At(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Lt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(H){qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ut[Vt].width,ut[Vt].height,Rt,Ct,ut[Vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,ut[Vt].width,ut[Vt].height,0,Rt,Ct,ut[Vt].data);for(let ve=0;ve<ae.length;ve++){let pn=ae[ve].image[Vt].image;qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve+1,0,0,pn.width,pn.height,Rt,Ct,pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve+1,Lt,pn.width,pn.height,0,Rt,Ct,pn.data)}}else{qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Rt,Ct,ut[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Lt,Rt,Ct,ut[Vt]);for(let ve=0;ve<ae.length;ve++){let Ee=ae[ve];qt?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve+1,0,0,Rt,Ct,Ee.image[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ve+1,Lt,Rt,Ct,Ee.image[Vt])}}}v(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),nt.__version=W.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function vt(R,w,B,q,W,nt){let gt=r.convert(B.format,B.colorSpace),j=r.convert(B.type),it=S(B.internalFormat,gt,j,B.normalized,B.colorSpace),Mt=n.get(w),H=n.get(B);if(H.__renderTarget=w,!Mt.__hasExternalTextures){let ut=Math.max(1,w.width>>nt),ht=Math.max(1,w.height>>nt);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?e.texImage3D(W,nt,it,ut,ht,w.depth,0,gt,j,null):e.texImage2D(W,nt,it,ut,ht,0,gt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,W,H.__webglTexture,0,Q(w)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,W,H.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function L(R,w,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let q=w.depthTexture,W=q&&q.isDepthTexture?q.type:null,nt=M(w.stencilBuffer,W),gt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;tt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q(w),nt,w.width,w.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q(w),nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let q=w.textures;for(let W=0;W<q.length;W++){let nt=q[W],gt=r.convert(nt.format,nt.colorSpace),j=r.convert(nt.type),it=S(nt.internalFormat,gt,j,nt.normalized,nt.colorSpace);tt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q(w),it,w.width,w.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q(w),it,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,it,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function z(R,w,B){let q=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(w.depthTexture);W.__renderTarget=w;let nt=q?w.depthTexture.image[0]:w.depthTexture.image;(!W.__webglTexture||nt.width!==w.width||nt.height!==w.height)&&(nt.width=w.width,nt.height=w.height,w.depthTexture.needsUpdate=!0),q?pt(w.depthTexture,0):ft(w.depthTexture,0);let gt=W.__webglTexture,j=Q(w),it=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,Mt=w.depthTexture.format===fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===li)tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,it,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,it,gt,0);else if(w.depthTexture.format===fi)tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,it,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,it,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){let w=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let W=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",W)};q.addEventListener("dispose",W),w.__depthDisposeCallback=W}w.__boundDepthTexture=q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let q=0;q<6;q++)z(w.__webglFramebuffer[q],R,q);else R.texture.mipmaps.length>0?z(w.__webglFramebuffer[0],R,0):z(w.__webglFramebuffer,R,0);else if(B){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=s.createRenderbuffer(),L(w.__webglDepthbuffer[q],R,!1);else{let W=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,nt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),L(w.__webglDepthbuffer,R,!1);else{let W=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,w,B){let q=n.get(R);w!==void 0&&vt(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Z(R)}function F(R){let w=R.texture,B=n.get(R),q=n.get(w);R.addEventListener("dispose",k),D(R);let W=R.textures,nt=R.isWebGLCubeRenderTarget===!0,gt=W.length>1;if(gt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=w.version,o.memory.textures++),nt){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let it=0;it<w.mipmaps.length;it++)B.__webglFramebuffer[j][it]=s.createFramebuffer()}else B.__webglFramebuffer[j]=s.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[j]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(gt)for(let j=0,it=W.length;j<it;j++){let Mt=n.get(W[j]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&tt(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<W.length;j++){let it=W[j];B.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let Mt=r.convert(it.format,it.colorSpace),H=r.convert(it.type),ut=S(it.internalFormat,Mt,H,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),ht=Q(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ut,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,B.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),L(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)vt(B.__webglFramebuffer[j][it],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else vt(B.__webglFramebuffer[j],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,it=W.length;j<it;j++){let Mt=W[j],H=n.get(Mt),ut=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,H.__webglTexture),Ot(ut,Mt),vt(B.__webglFramebuffer,R,Mt,s.COLOR_ATTACHMENT0+j,ut,0),v(Mt)&&_(ut)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Ot(j,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)vt(B.__webglFramebuffer[it],R,w,s.COLOR_ATTACHMENT0,j,it);else vt(B.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,j,0);v(w)?_(j):w.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Z(R)}function T(R){let w=R.textures;for(let B=0,q=w.length;B<q;B++){let W=w[B];if(v(W)&&W.mipmapsAutoUpdate===!0){let nt=E(R),gt=n.get(W).__webglTexture;e.bindTexture(nt,gt),_(nt),e.unbindTexture()}}}let $=[];function et(R){if(R.samples>0){if(tt(R)===!1){let w=R.textures,B=R.width,q=R.height,W=s.COLOR_BUFFER_BIT,nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),j=w.length>1;if(j)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let H=n.get(w[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,W,s.NEAREST),l===!0&&($.length=0,$.push(s.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&$.push(nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let H=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Q(R){return Math.min(i.maxSamples,R.samples)}function tt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function wt(R,w){let B=R.colorSpace,q=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==lr&&B!==pi&&(ge.getTransfer(B)===Se?(q!==wn||W!==fn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",B)),w}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=rt,this.getTextureUnits=mt,this.setTextureUnits=Ft,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=_t,this.setTextureCube=pt,this.rebindTextures=at,this.setupRenderTarget=F,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=tt,this.dispose=K}function TM(s,t){function e(n,i=pi){let r,o=ge.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return s.BYTE;if(n===Jc)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===Na)return s.INT;if(n===Vn)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===th)return s.ALPHA;if(n===eh)return s.RGB;if(n===wn)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===fi)return s.DEPTH_STENCIL;if(n===Fa)return s.RED;if(n===Ba)return s.RED_INTEGER;if(n===Ii)return s.RG;if(n===Oa)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Kr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Jr||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===jr||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:RM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Yn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new bh,g={},y=e.getContextAttributes(),v=null,_=null,E=[],S=[],M=new Pt,b=null,D=null,P=new nn;P.viewport=new Pe;let U=new nn;U.viewport=new Pe;let k=[P,U],Y=new Aa,I=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ft=E[O];return ft===void 0&&(ft=new Ts,E[O]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(O){let ft=E[O];return ft===void 0&&(ft=new Ts,E[O]=ft),ft.getGripSpace()},this.getHand=function(O){let ft=E[O];return ft===void 0&&(ft=new Ts,E[O]=ft),ft.getHandSpace()};function G(O){let ft=S.indexOf(O.inputSource);if(ft===-1)return;let St=E[ft];St!==void 0&&(St.update(O.inputSource,O.frame,c||o),St.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ct);for(let O=0;O<E.length;O++){let ft=S[O];ft!==null&&(S[O]=null,E[O].disconnect(ft))}I=null,K=null,m.reset();for(let O in g)delete g[O];if(t.setRenderTarget(v),d=null,h=null,f=null,i=null,_=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),D!==null){let O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,_t=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?fi:li,_t=y.stencil?Ji:Vn);let bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(bt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new xn(h.textureWidth,h.textureHeight,{format:wn,type:fn,depthTexture:new hi(h.textureWidth,h.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new xn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(O){for(let ft=0;ft<O.removed.length;ft++){let St=O.removed[ft],_t=S.indexOf(St);_t>=0&&(S[_t]=null,E[_t].disconnect(St))}for(let ft=0;ft<O.added.length;ft++){let St=O.added[ft],_t=S.indexOf(St);if(_t===-1){for(let bt=0;bt<E.length;bt++)if(bt>=S.length){S.push(St),_t=bt;break}else if(S[bt]===null){S[bt]=St,_t=bt;break}if(_t===-1)break}let pt=E[_t];pt&&pt.connect(St)}}function J(O,ft){ft===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ft.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let ft=O.near,St=O.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(St=m.depthFar)),Y.near=U.near=P.near=ft,Y.far=U.far=P.far=St,(I!==Y.near||K!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),I=Y.near,K=Y.far),Y.layers.mask=O.layers.mask|6,P.layers.mask=Y.layers.mask&-5,U.layers.mask=Y.layers.mask&-3;let _t=O.parent,pt=Y.cameras;J(Y,_t);for(let bt=0;bt<pt.length;bt++)J(pt[bt],_t);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),rt(O,Y,_t)};function rt(O,ft,St){St===null?O.matrix.copy(ft.matrixWorld):(O.matrix.copy(St.matrixWorld),O.matrix.invert(),O.matrix.multiply(ft.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ft.projectionMatrix),O.projectionMatrixInverse.copy(ft.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ea*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(O){return g[O]};let mt=null;function Ft(O,ft){if(u=ft.getViewerPose(c||o),p=ft,u!==null){let St=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let _t=!1;St.length!==Y.cameras.length&&(Y.cameras.length=0,_t=!0);for(let Ht=0;Ht<St.length;Ht++){let Ot=St[Ht],zt=null;if(d!==null)zt=d.getViewport(Ot);else{let Tt=f.getViewSubImage(h,Ot);zt=Tt.viewport,Ht===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let lt=k[Ht];lt===void 0&&(lt=new nn,lt.layers.enable(Ht),lt.viewport=new Pe,k[Ht]=lt),lt.matrix.fromArray(Ot.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ot.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(zt.x,zt.y,zt.width,zt.height),Ht===0&&(Y.matrix.copy(lt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),_t===!0&&Y.cameras.push(lt)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ht=f.getDepthInformation(St[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,i.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Ht=0;Ht<St.length;Ht++){let Ot=St[Ht].camera;if(Ot){let zt=g[Ot];zt||(zt=new Er,g[Ot]=zt);let lt=f.getCameraImage(Ot);zt.sourceTexture=lt}}}}for(let St=0;St<E.length;St++){let _t=S[St],pt=E[St];_t!==null&&pt!==void 0&&pt.update(_t,ft,c||o)}mt&&mt(O,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Et=new Kd;Et.setAnimationLoop(Ft),this.setAnimationLoop=function(O){mt=O},this.dispose=function(){}}},CM=new oe,af=new re;af.set(-1,0,0,0,1,0,0,0,1);function PM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,v,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===We&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===We&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(af),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function IM(s,t,e,n){let i={},r={};function o(y,v){let _=v.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,v){let _=i[y.id];_===void 0&&(p(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=s.createBuffer(),_=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(y){let v=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,M=_.length;S<M;S++){let b=_[S];if(Array.isArray(b))for(let D=0,P=b.length;D<P;D++)u(b[D],S,D,E);else u(b,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,v,_,E){if(h(y,v,_,E)===!0){let S=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let D=0;D<M.length;D++){let P=M[D],U=x(P,!0);f(P,y.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function f(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function h(y,v,_,E){let S=y.value,M=v+"_"+_;if(Array.isArray(S)){E[M]===void 0&&(E[M]=[]);let b=E[M],D=!1;for(let P=0;P<S.length;P++)d(S[P],b,P)===!0&&(D=!0);return D}return d(S,E,M)}function d(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let E=v[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let v=y.uniforms,_=0,E=16;for(let M=0,b=v.length;M<b;M++){let D=Array.isArray(v[M])?v[M]:[v[M]];for(let P=0,U=D.length;P<U;P++){let k=D[P],Y=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(v[M])||Array.isArray(k.value),K=_;for(let V=0,ct=Y.length;V<ct;V++){let J=Y[V],rt=x(J,I),mt=_%E,Ft=mt%rt.boundary,Et=mt+Ft;_+=Ft,Et!==0&&E-Et<rt.storage&&(_+=E-Et),V===0&&(K=_),_+=rt.storage}let G=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new G((_-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}let S=_%E;return S>0&&(_+=E-S),y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let v=y.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function DM(){return Kn===null&&(Kn=new Wi(LM,16,16,Ii,Wn),Kn.name="DFG_LUT",Kn.minFilter=cn,Kn.magFilter=cn,Kn.wrapS=Pn,Kn.wrapT=Pn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var _l=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([za,Oa,Ba]),g=new Set([fn,Vn,Fs,Ji,Ha,Ua]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,S=null,M=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,k=null,Y=null,I=null,K=null;this._outputColorSpace=De;let G=0,V=0,ct=null,J=-1,rt=null,mt=new Pe,Ft=new Pe,Et=null,O=new Nt(0),ft=0,St=e.width,_t=e.height,pt=1,bt=null,$t=null,Ht=new Pe(0,0,St,_t),Ot=new Pe(0,0,St,_t),zt=!1,lt=new Si,Tt=new oa,xt=!1,yt=!1,vt=new oe,L=new A,z=new Pe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function F(){return ct===null?pt:1}let T=n;function $(C,X){return e.getContext(C,X)}let et,Q,tt,It,wt,At,R,w,B,q,W,nt,gt,j,it,Mt,H,ut,ht,Rt,Ct,Lt,qt;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),T===null){let X="webgl2";if(T=$(X,C),T===null)throw $(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),se("WebGLRenderer: "+C.message),C}function ne(){et=new Wx(T),et.init(),Ct=new TM(T,et),Q=new Dx(T,et,t,Ct),tt=new SM(T,et),Q.reversedDepthBuffer&&h&&tt.buffers.depth.setReversed(!0),Y=T.createFramebuffer(),I=T.createFramebuffer(),K=T.createFramebuffer(),It=new Yx(T),wt=new hM,At=new bM(T,et,tt,wt,Q,Ct,It),R=new Vx(P),w=new Zm(T),Lt=new Ix(T,w),B=new Xx(T,w,It,Lt),q=new Zx(T,B,w,Lt,It),ut=new $x(T,Q,At),it=new Nx(wt),W=new cM(P,R,et,Q,Lt,it),nt=new PM(P,wt),gt=new dM,j=new yM(et),H=new Px(P,R,tt,q,p,l),Mt=new wM(P,q,Q),qt=new IM(T,It,Q,tt),ht=new Lx(T,et,It),Rt=new qx(T,et,It),It.programs=W.programs,P.capabilities=Q,P.extensions=et,P.properties=wt,P.renderLists=gt,P.shadowMap=Mt,P.state=tt,P.info=It}x!==fn&&(D=new Jx(x,e.width,e.height,a,i,r));let Dt=new Th(P,T);this.xr=Dt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(C){C!==void 0&&(pt=C,this.setSize(St,_t,!1))},this.getSize=function(C){return C.set(St,_t)},this.setSize=function(C,X,dt=!0){if(Dt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,_t=X,e.width=Math.floor(C*pt),e.height=Math.floor(X*pt),dt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(St*pt,_t*pt).floor()},this.setDrawingBufferSize=function(C,X,dt){St=C,_t=X,pt=dt,e.width=Math.floor(C*dt),e.height=Math.floor(X*dt),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(x===fn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(mt)},this.getViewport=function(C){return C.copy(Ht)},this.setViewport=function(C,X,dt,st){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,X,dt,st),tt.viewport(mt.copy(Ht).multiplyScalar(F()).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,X,dt,st){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,X,dt,st),tt.scissor(Ft.copy(Ot).multiplyScalar(F()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(C){tt.setScissorTest(zt=C)},this.setOpaqueSort=function(C){bt=C},this.setTransparentSort=function(C){$t=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,dt=!0){let st=0;if(C){let ot=!1;if(ct!==null){let Gt=ct.texture.format;ot=m.has(Gt)}if(ot){let Gt=ct.texture.type,Zt=g.has(Gt),kt=H.getClearColor(),Xt=H.getClearAlpha(),te=kt.r,le=kt.g,pe=kt.b;Zt?(y[0]=te,y[1]=le,y[2]=pe,y[3]=Xt,T.clearBufferuiv(T.COLOR,0,y)):(v[0]=te,v[1]=le,v[2]=pe,v[3]=Xt,T.clearBufferiv(T.COLOR,0,v))}else st|=T.COLOR_BUFFER_BIT}X&&(st|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(st|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&T.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),H.dispose(),gt.dispose(),j.dispose(),At.dispose(),wt.dispose(),R.dispose(),q.dispose(),B.dispose(),Lt.dispose(),qt.dispose(),W.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Xs),Dt.removeEventListener("sessionend",Xh),Ui.stop()};function jt(C){C.preventDefault(),ur("WebGLRenderer: Context Lost."),U=!0}function ae(){ur("WebGLRenderer: Context Restored."),U=!1;let C=It.autoReset,X=Mt.enabled,dt=Mt.autoUpdate,st=Mt.needsUpdate,ot=Mt.type;ne(),It.autoReset=C,Mt.enabled=X,Mt.autoUpdate=dt,Mt.needsUpdate=st,Mt.type=ot}function Vt(C){se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ve(C){let X=C.target;X.removeEventListener("dispose",ve),Ee(X)}function Ee(C){pn(C),wt.remove(C)}function pn(C){let X=wt.get(C).programs;X!==void 0&&(X.forEach(function(dt){W.releaseProgram(dt)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,dt,st,ot,Gt){X===null&&(X=Z);let Zt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,kt=Up(C,X,dt,st,ot);tt.setMaterial(st,Zt);let Xt=dt.index,te=1;if(st.wireframe===!0){if(Xt=B.getWireframeAttribute(dt),Xt===void 0)return;te=2}let le=dt.drawRange,pe=dt.attributes.position,Kt=le.start*te,me=(le.start+le.count)*te;Gt!==null&&(Kt=Math.max(Kt,Gt.start*te),me=Math.min(me,(Gt.start+Gt.count)*te)),Xt!==null?(Kt=Math.max(Kt,0),me=Math.min(me,Xt.count)):pe!=null&&(Kt=Math.max(Kt,0),me=Math.min(me,pe.count));let Oe=me-Kt;if(Oe<0||Oe===1/0)return;Lt.setup(ot,st,kt,dt,Xt);let Ae,Re=ht;if(Xt!==null&&(Ae=w.get(Xt),Re=Rt,Re.setIndex(Ae)),ot.isMesh)st.wireframe===!0?(tt.setLineWidth(st.wireframeLinewidth*F()),Re.setMode(T.LINES)):Re.setMode(T.TRIANGLES);else if(ot.isLine){let je=st.linewidth;je===void 0&&(je=1),tt.setLineWidth(je*F()),ot.isLineSegments?Re.setMode(T.LINES):ot.isLineLoop?Re.setMode(T.LINE_LOOP):Re.setMode(T.LINE_STRIP)}else ot.isPoints?Re.setMode(T.POINTS):ot.isSprite&&Re.setMode(T.TRIANGLES);if(ot.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Re.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let je=ot._multiDrawStarts,Jt=ot._multiDrawCounts,an=ot._multiDrawCount,we=Xt?w.get(Xt).bytesPerElement:1,Fi=wt.get(st).currentProgram.getUniforms();for(let Qe=0;Qe<an;Qe++)Fi.setValue(T,"_gl_DrawID",Qe),Re.render(je[Qe]/we,Jt[Qe])}else if(ot.isInstancedMesh)Re.renderInstances(Kt,Oe,ot.count);else if(dt.isInstancedBufferGeometry){let je=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Jt=Math.min(dt.instanceCount,je);Re.renderInstances(Kt,Oe,Jt)}else Re.render(Kt,Oe)};function Hi(C,X,dt,st){k!==null&&C.isNodeMaterial&&k.setObject(st,C),xt===!0&&it.setState(C,dt,!1),C.transparent===!0&&C.side===be&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,qs(C,X,st),C.side=Pi,C.needsUpdate=!0,qs(C,X,st),C.side=be):qs(C,X,st)}this.compile=function(C,X,dt=null){dt===null&&(dt=C),k!==null&&k.renderStart(C,X,dt),S=j.get(dt),S.init(X),b.push(S),dt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(S.pushLight(ot),ot.castShadow&&S.pushShadow(ot))}),C!==dt&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(S.pushLight(ot),ot.castShadow&&S.pushShadow(ot))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),yt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,yt),xt===!0&&it.setGlobalState(this.clippingPlanes,X),k!==null&&Mt.render(S.state.shadowsArray,dt,X);let st=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Gt=ot.material;if(Gt)if(Array.isArray(Gt))for(let Zt=0;Zt<Gt.length;Zt++){let kt=Gt[Zt];Hi(kt,dt,X,ot),st.add(kt)}else Hi(Gt,dt,X,ot),st.add(Gt)}),S=b.pop(),k!==null&&k.renderEnd(),st},this.compileAsync=function(C,X,dt=null){let st=this.compile(C,X,dt);return new Promise(ot=>{function Gt(){if(st.forEach(function(Zt){let Xt=wt.get(Zt).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete(Zt)}),st.size===0){ot(C);return}setTimeout(Gt,10)}et.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ns=null;function fo(C){ns&&ns(C)}function Xs(){Ui.stop()}function Xh(){Ui.start()}let Ui=new Kd;Ui.setAnimationLoop(fo),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(C){ns=C,Dt.setAnimationLoop(C),C===null?Ui.stop():Ui.start()},Dt.addEventListener("sessionstart",Xs),Dt.addEventListener("sessionend",Xh),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(C,X);let dt=Dt.enabled===!0&&Dt.isPresenting===!0,st=D!==null&&(ct===null||dt)&&D.begin(P,ct);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(X),X=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,X,ct),S=j.get(C,b.length),S.init(X),S.state.textureUnits=At.getTextureUnits(),b.push(S),vt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Tt.setFromArrayCamera(X):lt.setFromProjectionMatrix(vt,In,X.reversedDepth),yt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,yt),E=gt.get(C,M.length),E.init(),M.push(E),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Zt=P.xr.getDepthSensingMesh();Zt!==null&&Kl(Zt,X,-1/0,P.sortObjects)}Kl(C,X,0,P.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(bt,$t),at=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,at&&H.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let ot=S.state.shadowsArray;if(Mt.render(ot,C,X),xt===!0&&it.endShadows(),(st&&D.hasRenderPass())===!1){let Zt=E.opaque,kt=E.transmissive;if(S.setupLights(),X.isArrayCamera){let Xt=X.cameras;if(kt.length>0)for(let te=0,le=Xt.length;te<le;te++){let pe=Xt[te];Yh(Zt,kt,C,pe)}at&&H.render(C);for(let te=0,le=Xt.length;te<le;te++){let pe=Xt[te];qh(E,C,pe,pe.viewport)}}else kt.length>0&&Yh(Zt,kt,C,X),at&&H.render(C),qh(E,C,X)}ct!==null&&V===0&&(At.updateMultisampleRenderTarget(ct),At.updateRenderTargetMipmap(ct)),st&&D.end(P),C.isScene===!0&&C.onAfterRender(P,C,X),Lt.resetDefaultState(),J=-1,rt=null,b.pop(),b.length>0?(S=b[b.length-1],At.setTextureUnits(S.state.textureUnits),xt===!0&&it.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?E=M[M.length-1]:E=null,k!==null&&k.renderEnd()};function Kl(C,X,dt,st){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)dt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Zt=X.isArrayCamera?Tt:lt;if(!C.frustumCulled||C.intersectsFrustum(Zt)){st&&z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let kt=q.update(C),Xt=C.material;Xt.visible&&E.push(C,kt,Xt,dt,z.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Zt=X.isArrayCamera?Tt:lt;if(!C.frustumCulled||C.intersectsFrustum(Zt)){let kt=q.update(C),Xt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),z.copy(C.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),z.copy(kt.boundingSphere.center)),z.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Xt)){let te=kt.groups;for(let le=0,pe=te.length;le<pe;le++){let Kt=te[le],me=Xt[Kt.materialIndex];me&&me.visible&&E.push(C,kt,me,dt,z.z,Kt,X)}}else Xt.visible&&E.push(C,kt,Xt,dt,z.z,null,X)}}}let Gt=C.children;for(let Zt=0,kt=Gt.length;Zt<kt;Zt++)Kl(Gt[Zt],X,dt,st)}function qh(C,X,dt,st){let{opaque:ot,transmissive:Gt,transparent:Zt}=C;S.setupLightsView(dt),xt===!0&&it.setGlobalState(P.clippingPlanes,dt),st&&tt.viewport(mt.copy(st)),ot.length>0&&po(ot,X,dt),Gt.length>0&&po(Gt,X,dt),Zt.length>0&&po(Zt,X,dt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Yh(C,X,dt,st){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[st.id]===void 0){let Kt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[st.id]=new xn(1,1,{generateMipmaps:!0,type:Kt?Wn:fn,minFilter:di,samples:Math.max(4,Q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Gt=S.state.transmissionRenderTarget[st.id],Zt=st.viewport||mt;Gt.setSize(Zt.z*P.transmissionResolutionScale,Zt.w*P.transmissionResolutionScale);let kt=P.getRenderTarget(),Xt=P.getActiveCubeFace(),te=P.getActiveMipmapLevel();P.setRenderTarget(Gt),P.getClearColor(O),ft=P.getClearAlpha(),ft<1&&P.setClearColor(16777215,.5),P.clear(),at&&H.render(dt);let le=P.toneMapping;P.toneMapping=Zn;let pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),xt===!0&&it.setGlobalState(P.clippingPlanes,st),po(C,dt,st),At.updateMultisampleRenderTarget(Gt),At.updateRenderTargetMipmap(Gt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let me=0,Oe=X.length;me<Oe;me++){let Ae=X[me],{object:Re,geometry:je,material:Jt,group:an}=Ae;if(Jt.side===be&&Re.layers.test(st.layers)){let we=Jt.side;Jt.side=We,Jt.needsUpdate=!0,$h(Re,dt,st,je,Jt,an),Jt.side=we,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(At.updateMultisampleRenderTarget(Gt),At.updateRenderTargetMipmap(Gt))}P.setRenderTarget(kt,Xt,te),P.setClearColor(O,ft),pe!==void 0&&(st.viewport=pe),P.toneMapping=le}function po(C,X,dt){let st=X.isScene===!0?X.overrideMaterial:null;for(let ot=0,Gt=C.length;ot<Gt;ot++){let Zt=C[ot],{object:kt,geometry:Xt,group:te}=Zt,le=Zt.material;le.allowOverride===!0&&st!==null&&(le=st),kt.layers.test(dt.layers)&&$h(kt,X,dt,Xt,le,te)}}function $h(C,X,dt,st,ot,Gt){k!==null&&ot.isNodeMaterial&&k.setObject(C,ot),C.onBeforeRender(P,X,dt,st,ot,Gt),C.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(P,X,dt,st,C,Gt),ot.transparent===!0&&ot.side===be&&ot.forceSinglePass===!1?(ot.side=We,ot.needsUpdate=!0,P.renderBufferDirect(dt,X,st,ot,C,Gt),ot.side=Pi,ot.needsUpdate=!0,P.renderBufferDirect(dt,X,st,ot,C,Gt),ot.side=be):P.renderBufferDirect(dt,X,st,ot,C,Gt),C.onAfterRender(P,X,dt,st,ot,Gt)}function Zh(C){let X=0;for(let dt of C)dt.texture!==null&&X++;return X}function qs(C,X,dt){X.isScene!==!0&&(X=Z);let st=wt.get(C),ot=S.state.lights,Gt=S.state.shadowsArray,Zt=ot.state.version,kt=W.getParameters(C,ot.state,Gt,X,dt,S.state.lightProbeGridArray),Xt=W.getProgramCacheKey(kt),te=st.programs;st.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,st.fog=X.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;st.envMap=R.get(C.envMap||st.environment,le),st.envMapRotation=st.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",ve),te=new Map,st.programs=te,st.programVariants=new Map);let pe=te.get(Xt);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===Zt)return Jh(C,kt),pe}else kt.uniforms=W.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,dt,kt),C.onBeforeCompile(kt,P),pe=W.acquireProgram(kt,Xt),te.set(Xt,pe),st.uniforms=kt.uniforms;let Kt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=it.uniform),Jh(C,kt),st.needsLights=Bp(C),st.lightsStateVersion=Zt,st.needsLights&&(Kt.ambientLightColor.value=ot.state.ambient,Kt.lightProbe.value=ot.state.probe,Kt.sunLights.value=ot.state.sun,Kt.sunLightShadows.value=ot.state.sunShadow,Kt.directionalLights.value=ot.state.directional,Kt.directionalLightShadows.value=ot.state.directionalShadow,Kt.spotLights.value=ot.state.spot,Kt.spotLightShadows.value=ot.state.spotShadow,Kt.rectAreaLights.value=ot.state.rectArea,Kt.ltc_1.value=ot.state.rectAreaLTC1,Kt.ltc_2.value=ot.state.rectAreaLTC2,Kt.pointLights.value=ot.state.point,Kt.pointLightShadows.value=ot.state.pointShadow,Kt.hemisphereLights.value=ot.state.hemi,Kt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Kt.sunShadowCascade.value=ot.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ot.state.spotLightMatrix,Kt.spotLightMap.value=ot.state.spotLightMap,Kt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Zh(S.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function Hp(C,X,dt,st,ot){let Gt=wt.get(C),Zt=Gt.currentProgram.id+","+st+","+ot,kt=Gt.programVariants.get(Zt);return kt===void 0?(kt=qs(C,X,dt),Gt.programVariants.set(Zt,kt)):(Gt.currentProgram=kt,Gt.uniformsList=null,Gt.outputColorSpace=st,Gt.toneMapping=ot),kt}function Kh(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Os.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Jh(C,X){let dt=wt.get(C);dt.outputColorSpace=X.outputColorSpace,dt.batching=X.batching,dt.batchingColor=X.batchingColor,dt.instancing=X.instancing,dt.instancingColor=X.instancingColor,dt.instancingMorph=X.instancingMorph,dt.skinning=X.skinning,dt.morphTargets=X.morphTargets,dt.morphNormals=X.morphNormals,dt.morphColors=X.morphColors,dt.morphTargetsCount=X.morphTargetsCount,dt.numClippingPlanes=X.numClippingPlanes,dt.numIntersection=X.numClipIntersection,dt.vertexAlphas=X.vertexAlphas,dt.vertexTangents=X.vertexTangents,dt.toneMapping=X.toneMapping}function Up(C,X,dt,st,ot){X.isScene!==!0&&(X=Z),At.resetTextureUnits();let Gt=X.fog,Zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?X.environment:null,kt=ct===null?P.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ge.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,te=R.get(st.envMap||Zt,Xt),le=st.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pe=!!dt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Kt=!!dt.morphAttributes.position,me=!!dt.morphAttributes.normal,Oe=!!dt.morphAttributes.color,Ae=Zn;st.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ae=P.toneMapping);let Re=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,je=Re!==void 0?Re.length:0,Jt=wt.get(st),an=S.state.lights;if(xt===!0&&(yt===!0||C!==rt)){let Le=C===rt&&st.id===J;it.setState(st,C,Le)}let we=!1,Fi=!1;st.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==an.state.version||ot.isBatchedMesh&&Jt.batching===!1||!ot.isBatchedMesh&&Jt.batching===!0||ot.isBatchedMesh&&Jt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Jt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Jt.instancing===!1||!ot.isInstancedMesh&&Jt.instancing===!0||ot.isSkinnedMesh&&Jt.skinning===!1||!ot.isSkinnedMesh&&Jt.skinning===!0||ot.isInstancedMesh&&Jt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Jt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Jt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Jt.instancingMorph===!1&&ot.morphTexture!==null||Jt.envMap!==te||st.fog===!0&&Jt.fog!==Gt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==it.numPlanes||Jt.numIntersection!==it.numIntersection)||Jt.vertexAlphas!==le||Jt.vertexTangents!==pe||Jt.morphTargets!==Kt||Jt.morphNormals!==me||Jt.morphColors!==Oe||Jt.morphTargetsCount!==je||Jt.numLightProbeGrids!==Zh(S.state.lightProbeGridArray)?we=!0:(Jt.outputColorSpace!==kt||Jt.toneMapping!==Ae)&&(Fi=!0):(we=!0,Jt.__version=st.version);let Qe=Jt.currentProgram;(we===!0||Fi===!0)&&(Qe=Fi===!0?Hp(st,X,ot,kt,Ae):qs(st,X,ot),k&&st.isNodeMaterial&&k.onUpdateProgram(st,Qe,Jt));let mo=!1,xi=!1,Bi=!1,_e=Qe.getUniforms(),Je=Jt.uniforms;if(tt.useProgram(Qe.program)&&(mo=!0,xi=!0,Bi=!0),st.id!==J&&(J=st.id,xi=!0),mo||rt!==C){tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_e.setValue(T,"projectionMatrix",C.projectionMatrix),_e.setValue(T,"viewMatrix",C.matrixWorldInverse);let Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(T,L.setFromMatrixPosition(C.matrixWorld)),Q.logarithmicDepthBuffer&&_e.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&_e.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),rt!==C&&(rt=C,xi=!0,Bi=!0)}if(Jt.needsLights&&(an.state.sunShadowMap.length>0&&_e.setValue(T,"sunShadowMap",an.state.sunShadowMap,At),an.state.directionalShadowMap.length>0&&_e.setValue(T,"directionalShadowMap",an.state.directionalShadowMap,At),an.state.spotShadowMap.length>0&&_e.setValue(T,"spotShadowMap",an.state.spotShadowMap,At),an.state.pointShadowMap.length>0&&_e.setValue(T,"pointShadowMap",an.state.pointShadowMap,At)),ot.isSkinnedMesh){_e.setOptional(T,ot,"bindMatrix"),_e.setOptional(T,ot,"bindMatrixInverse");let Le=ot.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(T,"boneTexture",Le.boneTexture,At))}ot.isBatchedMesh&&(_e.setOptional(T,ot,"batchingTexture"),_e.setValue(T,"batchingTexture",ot._matricesTexture,At),_e.setOptional(T,ot,"batchingIdTexture"),_e.setValue(T,"batchingIdTexture",ot._indirectTexture,At),_e.setOptional(T,ot,"batchingColorTexture"),ot._colorsTexture!==null&&_e.setValue(T,"batchingColorTexture",ot._colorsTexture,At));let Bn=dt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ut.update(ot,dt,Qe),(xi||Jt.receiveShadow!==ot.receiveShadow)&&(Jt.receiveShadow=ot.receiveShadow,_e.setValue(T,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&X.environment!==null&&(Je.envMapIntensity.value=X.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=DM()),xi){if(_e.setValue(T,"toneMappingExposure",P.toneMappingExposure),Jt.needsLights&&Fp(Je,Bi),Gt&&st.fog===!0&&nt.refreshFogUniforms(Je,Gt),nt.refreshMaterialUniforms(Je,st,pt,_t,S.state.transmissionRenderTarget[C.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Le=_,Ye=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Le.textures[Ye]=ti.texture,Le.min[Ye]=ti.boundingBox.min,Le.max[Ye]=ti.boundingBox.max,Le.resolution[Ye]=ti.resolution,Ye++);for(let ti in Le)Le[ti].length=Ye;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution}Os.upload(T,Kh(Jt),Je,At)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Os.upload(T,Kh(Jt),Je,At),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&_e.setValue(T,"center",ot.center),_e.setValue(T,"modelViewMatrix",ot.modelViewMatrix),_e.setValue(T,"normalMatrix",ot.normalMatrix),_e.setValue(T,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let Le=st.uniformsGroups;for(let Ye=0,ti=Le.length;Ye<ti;Ye++){let Qh=Le[Ye];qt.update(Qh,Qe),qt.bind(Qh,Qe)}}return Qe}function Fp(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Bp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(C,X,dt){let st=wt.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),wt.get(C.texture).__webglTexture=X,wt.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:dt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let dt=wt.get(C);dt.__webglFramebuffer=X,dt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,dt=0){ct=C,G=X,V=dt;let st=null,ot=!1,Gt=!1;if(C){let kt=wt.get(C);if(kt.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(T.FRAMEBUFFER,kt.__webglFramebuffer),mt.copy(C.viewport),Ft.copy(C.scissor),Et=C.scissorTest,tt.viewport(mt),tt.scissor(Ft),tt.setScissorTest(Et),J=-1;return}else if(kt.__webglFramebuffer===void 0)At.setupRenderTarget(C);else if(kt.__hasExternalTextures)At.rebindTextures(C,wt.get(C.texture).__webglTexture,wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(kt.__boundDepthTexture!==le){if(le!==null&&wt.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Gt=!0);let te=wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[X])?st=te[X][dt]:st=te[X],ot=!0):C.samples>0&&At.useMultisampledRTT(C)===!1?st=wt.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?st=te[dt]:st=te,mt.copy(C.viewport),Ft.copy(C.scissor),Et=C.scissorTest}else mt.copy(Ht).multiplyScalar(pt).floor(),Ft.copy(Ot).multiplyScalar(pt).floor(),Et=zt;if(dt!==0&&(st=Y),tt.bindFramebuffer(T.FRAMEBUFFER,st)&&tt.drawBuffers(C,st),tt.viewport(mt),tt.scissor(Ft),tt.setScissorTest(Et),ot){let kt=wt.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+X,kt.__webglTexture,dt)}else if(Gt){let kt=X;for(let Xt=0;Xt<C.textures.length;Xt++){let te=wt.get(C.textures[Xt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Xt,te.__webglTexture,dt,kt)}}else if(C!==null&&dt!==0){let kt=wt.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,kt.__webglTexture,dt)}J=-1};function jh(C){let X=wt.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=Q.textureFormatReadable(C.format),X.__typeReadable=Q.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,dt,st,ot,Gt,Zt,kt=0){if(!(C&&C.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){tt.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let te=C.textures[kt],le=te.format,pe=te.type;C.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+kt);let Kt=jh(te);if(Kt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-st&&dt>=0&&dt<=C.height-ot&&T.readPixels(X,dt,st,ot,Ct.convert(le),Ct.convert(pe),Gt)}finally{let te=ct!==null?wt.get(ct).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(C,X,dt,st,ot,Gt,Zt,kt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(X>=0&&X<=C.width-st&&dt>=0&&dt<=C.height-ot){tt.bindFramebuffer(T.FRAMEBUFFER,Xt);let te=C.textures[kt],le=te.format,pe=te.type;C.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+kt);let Kt=jh(te);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.bufferData(T.PIXEL_PACK_BUFFER,Gt.byteLength,T.STREAM_READ),T.readPixels(X,dt,st,ot,Ct.convert(le),Ct.convert(pe),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Oe=ct!==null?wt.get(ct).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,Oe);let Ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await md(T,Ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,me),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Gt),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(me),T.deleteSync(Ae),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,dt=0){let st=Math.pow(2,-dt),ot=Math.floor(C.image.width*st),Gt=Math.floor(C.image.height*st),Zt=X!==null?X.x:0,kt=X!==null?X.y:0;At.setTexture2D(C,0),T.copyTexSubImage2D(T.TEXTURE_2D,dt,0,0,Zt,kt,ot,Gt),tt.unbindTexture()},this.copyTextureToTexture=function(C,X,dt=null,st=null,ot=0,Gt=0){let Zt,kt,Xt,te,le,pe,Kt,me,Oe,Ae=C.isCompressedTexture?C.mipmaps[Gt]:C.image;if(dt!==null)Zt=dt.max.x-dt.min.x,kt=dt.max.y-dt.min.y,Xt=dt.isBox3?dt.max.z-dt.min.z:1,te=dt.min.x,le=dt.min.y,pe=dt.isBox3?dt.min.z:0;else{let _e=Math.pow(2,-ot);Zt=Math.floor(Ae.width*_e),kt=Math.floor(Ae.height*_e),C.isDataArrayTexture?Xt=Ae.depth:C.isData3DTexture?Xt=Math.floor(Ae.depth*_e):Xt=1,te=0,le=0,pe=0}st!==null?(Kt=st.x,me=st.y,Oe=st.z):(Kt=0,me=0,Oe=0);let Re=Ct.convert(X.format),je=Ct.convert(X.type),Jt;X.isData3DTexture?(At.setTexture3D(X,0),Jt=T.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(At.setTexture2DArray(X,0),Jt=T.TEXTURE_2D_ARRAY):(At.setTexture2D(X,0),Jt=T.TEXTURE_2D),tt.activeTexture(T.TEXTURE0),tt.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,X.flipY),tt.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),tt.pixelStorei(T.UNPACK_ALIGNMENT,X.unpackAlignment);let an=tt.getParameter(T.UNPACK_ROW_LENGTH),we=tt.getParameter(T.UNPACK_IMAGE_HEIGHT),Fi=tt.getParameter(T.UNPACK_SKIP_PIXELS),Qe=tt.getParameter(T.UNPACK_SKIP_ROWS),mo=tt.getParameter(T.UNPACK_SKIP_IMAGES);tt.pixelStorei(T.UNPACK_ROW_LENGTH,Ae.width),tt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ae.height),tt.pixelStorei(T.UNPACK_SKIP_PIXELS,te),tt.pixelStorei(T.UNPACK_SKIP_ROWS,le),tt.pixelStorei(T.UNPACK_SKIP_IMAGES,pe);let xi=C.isDataArrayTexture||C.isData3DTexture,Bi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let _e=wt.get(C),Je=wt.get(X),Bn=wt.get(_e.__renderTarget),Le=wt.get(Je.__renderTarget);tt.bindFramebuffer(T.READ_FRAMEBUFFER,Bn.__webglFramebuffer),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ye=0;Ye<Xt;Ye++)xi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,wt.get(C).__webglTexture,ot,pe+Ye),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,wt.get(X).__webglTexture,Gt,Oe+Ye)),T.blitFramebuffer(te,le,te+Zt,le+kt,Kt,me,Kt+Zt,me+kt,T.DEPTH_BUFFER_BIT,T.NEAREST);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(ot!==0||C.isRenderTargetTexture||wt.has(C)){let _e=wt.get(C),Je=wt.get(X);tt.bindFramebuffer(T.READ_FRAMEBUFFER,I),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,K);for(let Bn=0;Bn<Xt;Bn++)xi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.__webglTexture,ot,pe+Bn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,_e.__webglTexture,ot),Bi?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Je.__webglTexture,Gt,Oe+Bn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Je.__webglTexture,Gt),ot!==0?T.blitFramebuffer(te,le,te+Zt,le+kt,Kt,me,Kt+Zt,me+kt,T.COLOR_BUFFER_BIT,T.NEAREST):Bi?T.copyTexSubImage3D(Jt,Gt,Kt,me,Oe+Bn,te,le,Zt,kt):T.copyTexSubImage2D(Jt,Gt,Kt,me,te,le,Zt,kt);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?T.texSubImage3D(Jt,Gt,Kt,me,Oe,Zt,kt,Xt,Re,je,Ae.data):X.isCompressedArrayTexture?T.compressedTexSubImage3D(Jt,Gt,Kt,me,Oe,Zt,kt,Xt,Re,Ae.data):T.texSubImage3D(Jt,Gt,Kt,me,Oe,Zt,kt,Xt,Re,je,Ae):C.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Gt,Kt,me,Zt,kt,Re,je,Ae.data):C.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Gt,Kt,me,Ae.width,Ae.height,Re,Ae.data):T.texSubImage2D(T.TEXTURE_2D,Gt,Kt,me,Zt,kt,Re,je,Ae);tt.pixelStorei(T.UNPACK_ROW_LENGTH,an),tt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we),tt.pixelStorei(T.UNPACK_SKIP_PIXELS,Fi),tt.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),tt.pixelStorei(T.UNPACK_SKIP_IMAGES,mo),Gt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&T.generateMipmap(Jt),tt.unbindTexture()},this.initRenderTarget=function(C){wt.get(C).__webglFramebuffer===void 0&&At.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?At.setTextureCube(C,0):C.isData3DTexture?At.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?At.setTexture2DArray(C,0):At.setTexture2D(C,0),tt.unbindTexture()},this.resetState=function(){G=0,V=0,ct=null,tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var NM=[{id:"fire",label:"\u2694\uFE0F",r:34,b:120,s:96,hold:!0},{id:"jump",label:"\u2912",r:150,b:40,s:76,hold:!0},{id:"aim",label:"\u{1F3AF}",r:150,b:140,s:64,hold:!0},{id:"weapon",label:"\u21C4",r:40,b:238,s:60},{id:"interact",label:"\u{1F388}",r:112,b:238,s:56},{id:"stone",label:"\u{1FAA8}",r:236,b:46,s:56},{id:"curveL",label:"\u21B6",r:236,b:116,s:52,hold:!0},{id:"curveR",label:"\u21B7",r:236,b:176,s:52,hold:!0},{id:"grenade",label:"\u{1F4A3}",r:236,b:116,s:56},{id:"prone",label:"\u{1F6CC}",r:236,b:176,s:52},{id:"shield",label:"\u{1F6E1}\uFE0F",r:236,b:236,s:56,hold:!0},{id:"crouch",label:"\u{1F9CE}",r:300,b:46,s:52,hold:!0},{id:"blower",label:"\u{1F32C}\uFE0F",r:300,b:116,s:52},{id:"reload",label:"\u{1F504}",r:112,b:300,s:52},{id:"down",label:"\u2913",r:40,b:30,s:60,hold:!0}],Sl=class{constructor(){if(this.enabled="ontouchstart"in window||navigator.maxTouchPoints>0,this.held={},this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.used=!1,!this.enabled)return;let t=document.createElement("div");t.id="touch",t.innerHTML=`
      <div class="tzone"></div>
      <div class="stick"><div class="knob"></div></div>
      <button class="tbtn tpause" data-id="pause">\u23F8</button>
      ${NM.map(i=>`<button class="tbtn" data-id="${i.id}" style="right:${i.r}px;bottom:${i.b}px;width:${i.s}px;height:${i.s}px;font-size:${Math.round(i.s*.42)}px">${i.label}</button>`).join("")}`,document.body.appendChild(t),this.root=t,this.stickEl=t.querySelector(".stick"),this.knob=t.querySelector(".knob");for(let i of t.querySelectorAll(".tbtn")){let r=i.dataset.id,o=l=>{l.preventDefault(),l.stopPropagation(),this.used=!0,this.held[r]=!0,this.pressed.add(r),i.classList.add("on");try{i.setPointerCapture(l.pointerId)}catch{}},a=l=>{l.preventDefault(),this.held[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("lostpointercapture",a)}let e=t.querySelector(".tzone");this.stickId=null,this.lookId=null,e.addEventListener("pointerdown",i=>{i.preventDefault(),this.used=!0,i.clientX<window.innerWidth*.45&&this.stickId===null?(this.stickId=i.pointerId,this.sx=i.clientX,this.sy=i.clientY,this.stickEl.style.left=`${i.clientX}px`,this.stickEl.style.top=`${i.clientY}px`,this.stickEl.classList.add("on"),this.knob.style.transform="translate(-50%,-50%)"):this.lookId===null&&(this.lookId=i.pointerId,this.lx=i.clientX,this.ly=i.clientY);try{e.setPointerCapture(i.pointerId)}catch{}}),e.addEventListener("pointermove",i=>{if(i.pointerId===this.stickId){let r=i.clientX-this.sx,o=i.clientY-this.sy,a=60,l=Math.hypot(r,o);l>a&&(r*=a/l,o*=a/l),this.move.x=r/a,this.move.y=-o/a,this.knob.style.transform=`translate(calc(-50% + ${r}px), calc(-50% + ${o}px))`}else i.pointerId===this.lookId&&(this.lookDX+=i.clientX-this.lx,this.lookDY+=i.clientY-this.ly,this.lx=i.clientX,this.ly=i.clientY)});let n=i=>{i.pointerId===this.stickId?(this.stickId=null,this.move.x=0,this.move.y=0,this.stickEl.classList.remove("on")):i.pointerId===this.lookId&&(this.lookId=null)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),this.setVisible(!1)}setVisible(t){this.root&&t!==this.visible&&(this.visible=t,this.root.style.display=t?"block":"none",t||(this.held={},this.move.x=0,this.move.y=0,this.stickId=null,this.lookId=null))}setContext({weapon:t,balloon:e}){if(!this.root)return;let n=`${t}|${e}`;if(n===this._ctx)return;this._ctx=n;let i=(l,c)=>{let u=this.root.querySelector(`[data-id="${l}"]`);u&&(u.style.display=c?"flex":"none")};i("stone",t==="sling"),i("curveL",!1),i("curveR",!1),i("aim",t!=="sword"&&t!=="cannon");let o=this.root.querySelector('[data-id="aim"]');o&&(o.textContent=t==="scythe"?"\u{1F680}":"\u{1F3AF}"),i("down",!!e),i("prone",!e),i("grenade",!e),i("shield",!e),i("crouch",!e),i("blower",!e),i("reload",t==="revolver");let a=this.root.querySelector('[data-id="fire"]');a.textContent=t==="nunchaku"?"\u{1F962}":t==="spistol"?"\u{1F31F}":t==="netgun"?"\u{1F578}\uFE0F":t==="revolver"?"\u{1F52B}":t==="bsniper"?"\u{1F4A5}":t==="hmini"?"\u{1F4AB}":t==="minigun"?"\u{1F300}":t==="hsniper"?"\u{1F52D}":t==="rpg"?"\u{1F9E8}":t==="giga"?"\u{1F531}":t==="fart"?"\u{1F4A8}":t==="ear"?"\u2734\uFE0F":t==="scythe"?"\u{1F319}":t==="blitz"?"\u{1F329}\uFE0F":t==="pistols"?"\u{1F4A0}":t==="cannon"?"\u{1F4A5}":t==="sword"?"\u2694\uFE0F":t==="sling"?"\u{1FA83}":t==="sniper"?"\u{1F3AF}":"\u26A1"}apply(t){if(!this.enabled||!this.visible)return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!1;let e=this.held,n=this.pressed;Math.abs(this.move.x)+Math.abs(this.move.y)>.05&&(t.moveX=this.move.x,t.moveY=this.move.y,Math.hypot(this.move.x,this.move.y)>.92&&(t.sprint=!0)),t.mouseLookX+=this.lookDX*.0042,t.mouseLookY+=this.lookDY*.0042,t.fire=t.fire||!!e.fire||n.has("fire"),t.aim=t.aim||!!e.aim||n.has("aim"),t.jump=t.jump||n.has("jump"),t.jumpHeld=t.jumpHeld||!!e.jump,t.ascend=t.ascend||!!e.jump,t.descend=t.descend||!!e.down,t.curveLeft=t.curveLeft||!!e.curveL,t.curveRight=t.curveRight||!!e.curveR,t.interact=t.interact||n.has("interact"),t.weaponSwitch=t.weaponSwitch||n.has("weapon"),t.stoneCycle=t.stoneCycle||n.has("stone"),t.grenade=t.grenade||n.has("grenade"),t.prone=t.prone||n.has("prone"),t.shield=t.shield||!!e.shield,t.crouch=t.crouch||!!e.crouch,t.reload=t.reload||n.has("reload"),t.placeBlower=t.placeBlower||n.has("blower"),t.pause=t.pause||n.has("pause");let i=n.size>0||this.lookDX||this.lookDY||this.move.x||this.move.y;return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!!i}};var Rh=.18;function lf(s,t){let e=Math.hypot(s,t);if(e<Rh)return[0,0];let n=Math.min(1,(e-Rh)/(1-Rh))/e;return[s*n,t*n]}var bl=class{constructor(t){this.canvas=t,this.keys=new Set,this.keysPressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=new Set,this.mouseWheel=0,this.pointerLocked=!1,this.prevPad=[],this.padConnected=!1,this.padName="",this.state=this.blank(),this.lastDevice="keyboard",this.mouseSensitivity=.0025,this.touch=new Sl,window.addEventListener("keydown",e=>{e.target&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName)||(this.keys.has(e.code)||this.keysPressed.add(e.code),this.keys.add(e.code),this.lastDevice="keyboard",["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault())}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons.clear()}),t.addEventListener("mousedown",e=>{this.mouseButtons.add(e.button),this.lastDevice="keyboard"}),window.addEventListener("mouseup",e=>this.mouseButtons.delete(e.button)),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.pointerLocked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("wheel",e=>{this.mouseWheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t})}requestPointerLock(){if(!this.pointerLocked&&this.canvas.requestPointerLock)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releasePointerLock(){document.pointerLockElement&&document.exitPointerLock()}blank(){return{moveX:0,moveY:0,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,jump:!1,jumpHeld:!1,fire:!1,aim:!1,curveLeft:!1,curveRight:!1,curveReset:!1,curveWheel:0,interact:!1,sprint:!1,pause:!1,ascend:!1,descend:!1,menuUp:!1,menuDown:!1,menuLeft:!1,menuRight:!1,confirm:!1,back:!1,toggleMusic:!1,anyKey:!1,weaponSwitch:!1,weapon1:!1,weapon2:!1,weapon3:!1,weapon4:!1,weapon5:!1,weapon6:!1,weapon7:!1,weapon8:!1,weapon9:!1,weapon0:!1,weaponHS:!1,weaponRPG:!1,weaponMini:!1,weaponHMini:!1,weaponBS:!1,weaponRev:!1,weaponNet:!1,weaponNun:!1,weaponStar:!1,reload:!1,shield:!1,crouch:!1,placeBlower:!1,grenade:!1,prone:!1,shopExit:!1,buy:!1,stoneCycle:!1,wheel:!1,wheelX:0,wheelY:0}}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}rumble(t=.5,e=.5,n=120){let i=this.getPad();if(!(!i||!i.vibrationActuator))try{i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:t,weakMagnitude:e})}catch{}}update(){let t=this.blank(),e=this.keys,n=this.keysPressed;t.moveX=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),t.moveY=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0),t.lookX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0),t.lookY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0),t.jump=n.has("Space"),t.jumpHeld=e.has("Space"),t.fire=this.mouseButtons.has(0)||e.has("KeyJ"),t.aim=this.mouseButtons.has(2)||e.has("KeyK"),t.curveLeft=e.has("KeyQ"),t.curveRight=e.has("KeyE"),t.curveReset=n.has("KeyR"),t.curveWheel=this.mouseWheel,t.interact=n.has("KeyF"),t.sprint=e.has("ControlLeft")||e.has("ControlRight"),t.crouch=e.has("ShiftLeft")||e.has("ShiftRight"),t.pause=n.has("Escape")||n.has("KeyP"),t.ascend=e.has("Space"),t.descend=e.has("KeyC"),t.menuUp=n.has("ArrowUp")||n.has("KeyW"),t.menuDown=n.has("ArrowDown")||n.has("KeyS"),t.menuLeft=n.has("ArrowLeft")||n.has("KeyA"),t.menuRight=n.has("ArrowRight")||n.has("KeyD"),t.confirm=n.has("Enter")||n.has("Space"),t.back=n.has("Escape")||n.has("Backspace"),t.toggleMusic=n.has("KeyN"),t.prone=n.has("KeyM"),t.shopExit=n.has("KeyT"),t.buy=n.has("KeyK")||n.has("KeyA"),t.weaponSwitch=n.has("Tab")||this.pointerLocked&&this.mouseWheel!==0,t.weapon1=n.has("Digit1"),t.weapon2=n.has("Digit2"),t.weapon3=n.has("Digit3"),t.weapon4=n.has("Digit4"),t.weapon5=n.has("Digit5"),t.weapon6=n.has("Digit6"),t.weapon7=n.has("Digit7"),t.weapon8=n.has("Digit8"),t.weapon9=n.has("Digit9"),t.weapon0=n.has("Digit0"),t.grenade=n.has("KeyG"),t.weaponHS=n.has("Minus")||n.has("KeyZ"),t.weaponRPG=n.has("Equal")||n.has("KeyX"),t.weaponMini=n.has("KeyB"),t.weaponHMini=n.has("KeyH"),t.weaponBS=n.has("KeyL"),t.weaponRev=n.has("KeyU"),t.weaponNet=n.has("KeyI"),t.weaponNun=n.has("KeyY"),t.weaponStar=n.has("Comma"),t.reload=n.has("KeyR"),t.shield=e.has("KeyC"),t.placeBlower=n.has("KeyO"),t.wheel=e.has("KeyV"),t.wheelX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0)+this.mouseDX*.05,t.wheelY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0)+this.mouseDY*.05,t.anyKey=n.size>0,t.mouseLookX=this.mouseDX*this.mouseSensitivity,t.mouseLookY=this.mouseDY*this.mouseSensitivity,this.touch.apply(t)&&(this.lastDevice="touch",document.body.classList.add("touchmode"));let i=this.getPad();if(this.padConnected=!!i,i){this.padName=i.id;let r=E=>!!(i.buttons[E]&&(i.buttons[E].pressed||i.buttons[E].value>.5)),o=this.prevPad,a=E=>r(E)&&!o[E],[l,c]=lf(i.axes[0]||0,i.axes[1]||0),[u,f]=lf(i.axes[2]||0,i.axes[3]||0),h=!1;for(let E=0;E<i.buttons.length;E++)a(E)&&(h=!0);(h||Math.abs(l)+Math.abs(c)+Math.abs(u)+Math.abs(f)>.3)&&(this.lastDevice="gamepad"),Math.abs(l)>Math.abs(t.moveX)&&(t.moveX=l),Math.abs(c)>Math.abs(t.moveY)&&(t.moveY=-c);let d=E=>Math.sign(E)*Math.pow(Math.abs(E),1.6);Math.abs(u)>0&&(t.lookX=d(u)),Math.abs(f)>0&&(t.lookY=d(f)),t.jump=t.jump||a(0),t.jumpHeld=t.jumpHeld||r(0),t.ascend=t.ascend||r(0),t.descend=t.descend||r(1),t.fire=t.fire||r(7),t.aim=t.aim||r(6),t.curveLeft=t.curveLeft||r(14),t.shield=t.shield||r(4),t.placeBlower=t.placeBlower||a(15),t.crouch=t.crouch||r(11),t.wheel=t.wheel||r(13),r(13)&&(t.wheelX=i.axes[2]||0,t.wheelY=i.axes[3]||0),t.interact=t.interact||a(3),t.sprint=t.sprint||r(10)||r(2),t.pause=t.pause||a(9),t.toggleMusic=t.toggleMusic||a(8),t.weaponSwitch=t.weaponSwitch||a(12),t.grenade=t.grenade||a(5),t.prone=t.prone||a(1),t.reload=t.reload||a(14);let p=performance.now(),x=i.axes[1]||0,m=i.axes[0]||0;this._stickT||(this._stickT=0);let g=a(12),y=a(13),v=a(14),_=a(15);Math.abs(x)>.6||Math.abs(m)>.6?p>this._stickT&&(x<-.6?g=!0:x>.6?y=!0:m<-.6?v=!0:m>.6&&(_=!0),this._stickT=p+220):this._stickT=0,t.menuUp=t.menuUp||g,t.menuDown=t.menuDown||y,t.menuLeft=t.menuLeft||v,t.menuRight=t.menuRight||_,t.confirm=t.confirm||a(0),t.back=t.back||a(1),t.anyKey=t.anyKey||h,this.prevPad=i.buttons.map((E,S)=>r(S))}else this.prevPad=[];return this.keysPressed.clear(),this.mouseDX=0,this.mouseDY=0,this.mouseWheel=0,this.state=t,t}};var Tl=class{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.musicOn=!0,this.musicTimer=null,this.stretchOsc=null,this.blower=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let e=this.ctx.sampleRate*1.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.startMusic()}get t(){return this.ctx?this.ctx.currentTime:0}tone(t,e,n="sine",i=.3,r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,a),r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfx),l.start(a),l.stop(a+e+.02)}noiseBurst(t,e=.3,n=2e3,i="bandpass",r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createBufferSource();l.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(n,a),r&&c.frequency.exponentialRampToValueAtTime(r,a+t),c.Q.value=1.2;let u=this.ctx.createGain();u.gain.setValueAtTime(e,a),u.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(u),u.connect(this.sfx),l.start(a,Math.random()*.5),l.stop(a+t+.02)}att(t){return Math.max(.05,Math.min(1,18/(t+6)))}zap(t){if(this.ctx)if(t==="ear")this.tone(900,.09,"sawtooth",.16,2400),this.noiseBurst(.06,.12,6e3);else if(t==="blitz")this.tone(1400,.16,"sawtooth",.22,120),this.tone(2600,.08,"square",.08,400),this.noiseBurst(.12,.18,5e3);else{let e=this.t;if(this._zapT&&e-this._zapT<.028)return;this._zapT=e,this.tone(2200+Math.random()*600,.045,"square",.07,900)}}fart(t=0){if(!this.ctx)return;let e=this.att(t),n=this.t,i=.3+Math.random()*.35,r=this.ctx.createOscillator();r.type="sawtooth";let o=65+Math.random()*55;r.frequency.setValueAtTime(o*1.5,n),r.frequency.exponentialRampToValueAtTime(o*.7,n+i);let a=this.ctx.createOscillator();a.frequency.value=16+Math.random()*16;let l=this.ctx.createGain();l.gain.value=o*.4,a.connect(l),l.connect(r.frequency);let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=650,c.Q.value=5;let u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(.5*e,n+.02),u.gain.setValueAtTime(.45*e,n+i*.7),u.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(c),c.connect(u),u.connect(this.sfx),r.start(n),a.start(n),r.stop(n+i+.05),a.stop(n+i+.05),this.noiseBurst(i*.8,.1*e,320,"lowpass")}boom(t=0){let e=this.att(t);this.noiseBurst(.9,.6*e,260,"lowpass",60),this.tone(90,.6,"sine",.5*e,30),this.noiseBurst(.25,.25*e,3e3,"bandpass",800)}rocket(){this.noiseBurst(.35,.25,900,"bandpass",2500),this.tone(300,.25,"sawtooth",.08,700)}sniperShot(){this.tone(1800,.12,"square",.12,300),this.noiseBurst(.25,.35,2500,"bandpass",600)}giga(){this.ctx&&(this._gigaT&&this.t-this._gigaT<.05||(this._gigaT=this.t,this.tone(3200+Math.random()*800,.06,"square",.05,2600),this.tone(110,.07,"sawtooth",.08,90)))}shoot(t){this.tone(180+t*200,.18,"triangle",.35,60),this.noiseBurst(.08,.2,3e3)}jump(){this.tone(300,.18,"sine",.25,620)}boing(){this.tone(160,.45,"sine",.4,900),this.tone(240,.3,"triangle",.15,1200,.05)}land(){this.noiseBurst(.06,.12,400,"lowpass")}squeak(t=0){let e=this.att(t);this.tone(900+Math.random()*300,.12,"square",.12*e,1500),this.tone(700,.15,"sine",.2*e,400,.05)}hiss(t=0){this.noiseBurst(.5,.12*this.att(t),6e3,"highpass")}pop(t=0){let e=this.att(t);this.noiseBurst(.18,.7*e,1200,"lowpass",200),this.tone(120,.25,"sine",.6*e,40),[784,988,1175,1568].forEach((n,i)=>this.tone(n,.18,"triangle",.12*e,null,.06+i*.05))}thud(t=0){this.noiseBurst(.07,.2*this.att(t),700,"lowpass")}splash(t=0){this.noiseBurst(.35,.3*this.att(t),1500,"bandpass",400)}hurt(){this.tone(500,.25,"square",.12,250),this.noiseBurst(.3,.15,5e3,"highpass")}enemyShoot(t){this.tone(260,.14,"triangle",.18*this.att(t),120)}pickup(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.15,"triangle",.2,null,e*.06))}win(){[523,659,784,1047,784,1047,1319].forEach((t,e)=>this.tone(t,.25,"triangle",.25,null,e*.12))}lose(){this.noiseBurst(1.2,.3,4e3,"bandpass",300),this.tone(400,1.2,"sawtooth",.08,80)}click(){this.tone(660,.05,"square",.08)}burner(){this.noiseBurst(.4,.25,500,"lowpass",900)}stretch(t){if(this.ctx){if(t<=0){this.stretchOsc&&(this.stretchG.gain.setTargetAtTime(0,this.t,.02),this.stretchOsc.stop(this.t+.1),this.stretchOsc=null);return}if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchOsc.type="sawtooth",this.stretchG=this.ctx.createGain(),this.stretchG.gain.value=0;let e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.stretchOsc.connect(e),e.connect(this.stretchG),this.stretchG.connect(this.sfx),this.stretchOsc.start()}this.stretchOsc.frequency.setTargetAtTime(70+t*160,this.t,.03),this.stretchG.gain.setTargetAtTime(.03+t*.04,this.t,.03)}}blowerSound(t,e=1){if(this.ctx){if(!this.blower){let n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.6;let r=this.ctx.createGain();r.gain.value=0,n.connect(i),i.connect(r),r.connect(this.sfx),n.start(),this.blower={src:n,f:i,g:r}}this.blower.g.gain.setTargetAtTime(t?.12*e:0,this.t,.1),this.blower.f.frequency.setTargetAtTime(600+e*900,this.t,.1)}}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.t,.2)}startMusic(){if(!this.ctx)return;let e=60/128/2,n=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],i=[72,74,76,79,76,74,72,-1,71,72,74,79,74,71,67,-1,69,71,72,76,72,71,69,-1,65,67,69,72,74,72,69,67,76,76,79,76,74,72,74,-1,74,74,79,74,71,67,71,-1,72,72,76,72,69,72,76,81,77,76,74,72,69,67,65,-1],r=u=>440*Math.pow(2,(u-69)/12),o=this.ctx.currentTime+.1,a=0,l=(u,f,h,d,p)=>{let x=this.ctx.createOscillator(),m=this.ctx.createGain();x.type=d,x.frequency.value=u,m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(p,f+.015),m.gain.exponentialRampToValueAtTime(1e-4,f+h),x.connect(m),m.connect(this.musicGain),x.start(f),x.stop(f+h+.05)},c=()=>{for(;o<this.ctx.currentTime+.3;){let u=Math.floor(a/8)%4,f=n[u],h=a%8;(h===0||h===4)&&l(r(f[0]-24),o,e*1.8,"triangle",.5),h%2===1&&f.forEach(x=>l(r(x),o,e*.6,"square",.04));let d=a%64;if(Math.floor(a/64)%3!==2&&i[d]>0&&l(r(i[d]),o,e*.9,"triangle",.22),h%2===0){let x=this.ctx.createBufferSource();x.buffer=this.noise;let m=this.ctx.createBiquadFilter();m.type="highpass",m.frequency.value=7e3;let g=this.ctx.createGain();g.gain.setValueAtTime(.08,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.04),x.connect(m),m.connect(g),g.connect(this.musicGain),x.start(o,Math.random()),x.stop(o+.05)}o+=e,a++}};this.musicTimer=setInterval(c,100)}};var Sn=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.color=[1,1,1]}setColor(t){if(t instanceof Nt)this.color=[t.r,t.g,t.b];else if(Array.isArray(t))this.color=t;else{let e=new Nt(t);this.color=[e.r,e.g,e.b]}return this}tri(t,e,n,i,r,o,a=!1){a&&([e,n]=[n,e],[r,o]=[o,r]);let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],f=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],p=c*d-u*h,x=u*f-l*d,m=l*h-c*f,g=Math.hypot(p,x,m)||1;p/=g,x/=g,m/=g;for(let[y,v]of[[t,i],[e,r],[n,o]])this.p.push(y[0],y[1],y[2]),this.n.push(p,x,m),this.uv.push(v[0],v[1]),this.c.push(this.color[0],this.color[1],this.color[2])}quad(t,e,n,i,r=[0,0],o=[1,0],a=[1,1],l=[0,1],c=!1){this.tri(t,e,n,r,o,a,c),this.tri(t,n,i,r,a,l,c)}box(t,e,n,i,r,o,a={}){let l=a.su||1,c=a.sv||l,u=a.vOff||0,f=a.suz||l,h=a.ux0??0,d=a.uz0??0,p=a.faces||"nsewtb",x=(e-u)/c,m=(r-u)/c,g=(t-h)/l,y=(i-h)/l,v=(n-d)/f,_=(o-d)/f;p.includes("s")&&this.quad([t,e,o],[i,e,o],[i,r,o],[t,r,o],[g,x],[y,x],[y,m],[g,m]),p.includes("n")&&this.quad([i,e,n],[t,e,n],[t,r,n],[i,r,n],[-y,x],[-g,x],[-g,m],[-y,m]),p.includes("e")&&this.quad([i,e,o],[i,e,n],[i,r,n],[i,r,o],[-_,x],[-v,x],[-v,m],[-_,m]),p.includes("w")&&this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[v,x],[_,x],[_,m],[v,m]),p.includes("t")&&this.quad([t,r,o],[i,r,o],[i,r,n],[t,r,n],[g,-_],[y,-_],[y,-v],[g,-v]),p.includes("b")&&this.quad([t,e,n],[i,e,n],[i,e,o],[t,e,o],[g,v],[y,v],[y,_],[g,_])}gableRoof(t,e,n,i,r,o,a="z",l=.6,c=2){if(a==="z"){let g=(e+i)/2,y=(i-e)/2,v=r+y*o,_=r-l*o,E=Math.hypot(y+l,v-_)/c,S=t-l,M=n+l;return this.quad([S,_,i+l],[M,_,i+l],[M,v,g],[S,v,g],[S/c,0],[M/c,0],[M/c,E],[S/c,E]),this.quad([M,_,e-l],[S,_,e-l],[S,v,g],[M,v,g],[-M/c,0],[-S/c,0],[-S/c,E],[-M/c,E]),this.quad([S,_,i+l],[S,r,i],[M,r,i],[M,_,i+l],[0,0],[0,.2],[1,.2],[1,0]),this.quad([M,_,e-l],[M,r,e],[S,r,e],[S,_,e-l],[0,0],[0,.2],[1,.2],[1,0]),v}let u=(t+n)/2,f=(n-t)/2,h=r+f*o,d=r-l*o,p=Math.hypot(f+l,h-d)/c,x=e-l,m=i+l;return this.quad([n+l,d,m],[n+l,d,x],[u,h,x],[u,h,m],[-m/c,0],[-x/c,0],[-x/c,p],[-m/c,p]),this.quad([t-l,d,x],[t-l,d,m],[u,h,m],[u,h,x],[x/c,0],[m/c,0],[m/c,p],[x/c,p]),this.quad([n+l,d,x],[n,r,x],[n,r,m],[n+l,d,m],[0,0],[0,.2],[1,.2],[1,0]),this.quad([t-l,d,m],[t,r,m],[t,r,x],[t-l,d,x],[0,0],[0,.2],[1,.2],[1,0]),h}gableEnds(t,e,n,i,r,o,a="z",l=3.4,c=3.1,u=0){if(a==="z"){let f=(e+i)/2,h=r+(i-e)/2*o,d=p=>(p-u)/c;this.tri([n,r,i],[n,r,e],[n,h,f],[-i/l,d(r)],[-e/l,d(r)],[-f/l,d(h)]),this.tri([t,r,e],[t,r,i],[t,h,f],[e/l,d(r)],[i/l,d(r)],[f/l,d(h)])}else{let f=(t+n)/2,h=r+(n-t)/2*o,d=p=>(p-u)/c;this.tri([t,r,i],[n,r,i],[f,h,i],[t/l,d(r)],[n/l,d(r)],[f/l,d(h)]),this.tri([n,r,e],[t,r,e],[f,h,e],[-n/l,d(r)],[-t/l,d(r)],[-f/l,d(h)])}}archFill(t,e,n,i,r,o,a,l,c="x",u=10){let f=[];for(let p=0;p<=u;p++){let x=p/u;f.push([t+(e-t)*x,i+o*Math.sin(Math.PI*x)])}let h=(p,x,m)=>c==="x"?[p,x,n+m]:[n+m,x,p],d=c==="z";for(let p=0;p<u;p++){let[x,m]=f[p],[g,y]=f[p+1];this.quad(h(x,m,0),h(g,y,0),h(g,r,0),h(x,r,0),[0,0],[1,0],[1,1],[0,1],l>0?!d:d),this.quad(h(x,m,l*a),h(g,y,l*a),h(g,r,l*a),h(x,r,l*a),[0,0],[1,0],[1,1],[0,1],l>0?d:!d),this.quad(h(x,m,0),h(x,m,l*a),h(g,y,l*a),h(g,y,0),[0,0],[0,1],[1,1],[1,0],l>0?d:!d)}}build(){let t=new xe;return t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("uv",new Qt(this.uv,2)),t.setAttribute("color",new Qt(this.c,3)),t.computeBoundingSphere(),t}};var he=class{constructor(t,e,n,i,r,o,a={}){this.minX=t,this.minY=e,this.minZ=n,this.maxX=i,this.maxY=r,this.maxZ=o,this.roof=a.roof||null,this.tag=a.tag||null,this.data=a.data||null}topAt(t,e){if(!this.roof)return this.maxY;let n=this.roof,i=n.axis==="z"?Math.abs(e-n.center):Math.abs(t-n.center);return Math.min(this.maxY,n.eave+Math.max(0,n.half-i)*n.slope)}containsXZ(t,e,n=0){return t>=this.minX-n&&t<=this.maxX+n&&e>=this.minZ-n&&e<=this.maxZ+n}},bn=class extends he{constructor(t,e,n,i={}){let r=1/0,o=1/0,a=-1/0,l=-1/0;for(let c=0;c<t.length;c+=2)r=Math.min(r,t[c]),a=Math.max(a,t[c]),o=Math.min(o,t[c+1]),l=Math.max(l,t[c+1]);super(r,e,o,a,n,l,i),this.poly=t}containsXZ(t,e,n=0){if(t<this.minX-n||t>this.maxX+n||e<this.minZ-n||e>this.maxZ+n)return!1;let i=this.poly,r=i.length,o=!1;for(let a=0,l=r-2;a<r;l=a,a+=2){let c=i[a],u=i[a+1],f=i[l],h=i[l+1];u>e!=h>e&&t<(f-c)*(e-u)/(h-u)+c&&(o=!o)}return o}closest(t,e){let n=this.poly,i=n.length,r=n[0],o=n[1],a=1/0;for(let l=0,c=i-2;l<i;c=l,l+=2){let u=n[c],f=n[c+1],h=n[l],d=n[l+1],p=h-u,x=d-f,m=p*p+x*x||1e-9,g=Math.max(0,Math.min(1,((t-u)*p+(e-f)*x)/m)),y=u+p*g,v=f+x*g,_=(t-y)*(t-y)+(e-v)*(e-v);_<a&&(a=_,r=y,o=v)}return[r,o]}},Rl=class{constructor(t){this.terrain=t,this.colliders=[],this.grid=new Map,this._stamp=0}add(t){this.colliders.push(t),t._stamp=0;let e=Math.floor(t.minX/16),n=Math.floor(t.maxX/16),i=Math.floor(t.minZ/16),r=Math.floor(t.maxZ/16);for(let o=e;o<=n;o++)for(let a=i;a<=r;a++){let l=o*100003+a,c=this.grid.get(l);c||(c=[],this.grid.set(l,c)),c.push(t)}return t}remove(t){let e=this.colliders.indexOf(t);e>=0&&this.colliders.splice(e,1);for(let n of this.grid.values()){let i=n.indexOf(t);i>=0&&n.splice(i,1)}}query(t,e,n,i=[]){i.length=0;let r=++this._stamp,o=Math.floor((t-n)/16),a=Math.floor((t+n)/16),l=Math.floor((e-n)/16),c=Math.floor((e+n)/16);for(let u=o;u<=a;u++)for(let f=l;f<=c;f++){let h=this.grid.get(u*100003+f);if(h)for(let d of h)d._stamp!==r&&(d._stamp=r,i.push(d))}return i}groundAt(t,e,n,i=.5){let r=this.terrain(t,e),o=null,a=this.query(t,e,0,this._q1||(this._q1=[]));for(let l of a){if(!l.containsXZ(t,e))continue;let c=l.topAt(t,e);c<=n+i&&c>r&&(r=c,o=l)}return{h:r,collider:o}}resolveCylinder(t,e,n,i,r=.5){let o=!1,a=this.query(t.x,t.z,e+1,this._q2||(this._q2=[]));for(let l=0;l<2;l++)for(let c of a){if(c.tag==="nocollide")continue;if(c.poly){this.resolvePoly(c,t,e,n,i,r)&&(o=!0);continue}let u=Math.max(c.minX,Math.min(t.x,c.maxX)),f=Math.max(c.minZ,Math.min(t.z,c.maxZ)),h=t.x-u,d=t.z-f,p=h*h+d*d;if(p>=e*e)continue;let x=p<1e-9,m=c.topAt(x?t.x:u,x?t.z:f),g=t.y,y=t.y+n;if(!(g>=m-r)&&!(y<=c.minY)){if(i&&i.y>0&&c.minY>g+.2&&y-c.minY<.6&&x){t.y=c.minY-n,i.y=0,o=!0;continue}if(x){let v=t.x-c.minX+e,_=c.maxX-t.x+e,E=t.z-c.minZ+e,S=c.maxZ-t.z+e,M=Math.min(v,_,E,S);M===v?t.x-=v:M===_?t.x+=_:M===E?t.z-=E:t.z+=S}else{let v=Math.sqrt(p),_=e-v;if(h/=v,d/=v,t.x+=h*_,t.z+=d*_,i){let E=i.x*h+i.z*d;E<0&&(i.x-=E*h,i.z-=E*d)}}}}return o}resolvePoly(t,e,n,i,r,o){if(e.x<t.minX-n||e.x>t.maxX+n||e.z<t.minZ-n||e.z>t.maxZ+n)return!1;let a=e.y,l=e.y+i;if(a>=t.maxY-o||l<=t.minY)return!1;let c=t.containsXZ(e.x,e.z),[u,f]=t.closest(e.x,e.z),h=e.x-u,d=e.z-f,p=Math.hypot(h,d);if(!c&&p>=n)return!1;if(r&&r.y>0&&c&&t.minY>a+.2&&l-t.minY<.6)return e.y=t.minY-i,r.y=0,!0;if(p<1e-6)return!1;h/=p,d/=p,c&&(h=-h,d=-d);let x=c?p+n:n-p;if(e.x+=h*x,e.z+=d*x,r){let m=r.x*h+r.z*d;m<0&&(r.x-=m*h,r.z-=m*d)}return!1}pointBlocked(t,e,n){if(e<this.terrain(t,n))return"terrain";let i=this.query(t,n,0,this._q3||(this._q3=[]));for(let r of i)if(r.tag!=="nocollide"&&r.containsXZ(t,n)&&e>=r.minY&&e<=r.topAt(t,n))return r;return null}segmentFree(t,e,n,i,r,o,a=16){for(let l=1;l<=a;l++){let c=l/a;if(this.pointBlocked(t+(i-t)*c,e+(r-e)*c,n+(o-n)*c))return(l-1)/a}return 1}};function Tn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Rn(s,t=!0){let e=new Mn(s);return t&&(e.wrapS=e.wrapT=Dn),e.colorSpace=De,e.anisotropy=8,e}function Xn(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ks(s,t,e,n,i,r,o=2){for(let a=0;a<n;a++)s.fillStyle=i[Math.floor(r()*i.length)],s.fillRect(r()*t,r()*e,1+r()*o,1+r()*o)}function cf(){let[s,t]=Tn(128,128),e=Xn(7);t.fillStyle="#d9d2b6",t.fillRect(0,0,128,128),ks(t,128,128,900,["#cfc7a8","#e2dcc3","#c9c19f","#d4ccae"],e),t.strokeStyle="rgba(120,110,80,0.25)",t.lineWidth=1;for(let i=0;i<128;i+=16)t.beginPath(),t.moveTo(0,i+.5),t.lineTo(128,i+.5),t.stroke();for(let i=0;i<128;i+=16){let r=i/16%2?0:20;for(let o=r;o<128;o+=40)t.beginPath(),t.moveTo(o+.5,i),t.lineTo(o+.5,i+16),t.stroke()}t.fillStyle="#c4b998",t.fillRect(38,22,52,76),t.fillStyle="#4f8a4a",t.fillRect(22,26,15,68),t.fillRect(91,26,15,68),t.fillStyle="rgba(0,0,0,0.18)";for(let i=30;i<92;i+=6)t.fillRect(24,i,11,2),t.fillRect(93,i,11,2);let n=t.createLinearGradient(0,26,0,94);n.addColorStop(0,"#9cc6e0"),n.addColorStop(1,"#4d6f8c"),t.fillStyle=n,t.fillRect(43,27,42,66),t.fillStyle="#f4f1e6",t.fillRect(62,27,4,66),t.fillRect(43,52,42,4),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(46,30,8,18),t.fillStyle="#7a4a2a",t.fillRect(36,96,56,9);for(let i=0;i<26;i++)t.fillStyle=e()<.65?"#e5303a":e()<.5?"#ff6f91":"#3f8f3a",t.beginPath(),t.arc(38+e()*52,92+e()*6,2.5+e()*2.5,0,Math.PI*2),t.fill();return t.fillStyle="#c8bf9f",t.fillRect(0,120,128,8),Rn(s)}function hf(){let[s,t]=Tn(128,128),e=Xn(11);t.fillStyle="#cfc6a6",t.fillRect(0,0,128,128),ks(t,128,128,500,["#c2b997","#d8d0b2"],e),t.fillStyle="#5a3c26",t.fillRect(8,30,70,70),t.fillStyle="#ffe9a8",t.fillRect(12,34,62,60);let n=["#e94f37","#3f88c5","#f6ae2d","#44bba4","#ff6f91","#8e5bd6"];for(let i=0;i<14;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(14+e()*52,60+e()*26,6+e()*6,6+e()*6);return t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(16,38,10,30),t.fillStyle="#6b3f22",t.fillRect(86,26,34,102),t.fillStyle="#8a5530",t.fillRect(90,32,26,40),t.fillRect(90,78,26,44),t.fillStyle="#e8c15a",t.beginPath(),t.arc(112,80,2.5,0,Math.PI*2),t.fill(),t.fillStyle=n[2],t.fillRect(10,8,66,16),t.fillStyle="#5a3c26",t.font="bold 11px sans-serif",t.fillText("LADE",28,20),Rn(s)}function uf(){let[s,t]=Tn(128,128),e=Xn(3);t.fillStyle="#a8432e",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=12){let i=n/12%2?0:8;for(let r=-8+i;r<128;r+=16){let o=Math.floor(e()*40);t.fillStyle=`rgb(${150+o},${55+o*.6},${38+o*.3})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+15,n),t.lineTo(r+15,n+9),t.quadraticCurveTo(r+8,n+14,r+1,n+9),t.closePath(),t.fill(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(r+1,n+10,14,2)}}return Rn(s)}function df(){let[s,t]=Tn(256,256),e=Xn(5);t.fillStyle="#8d8676",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){let i=n/16%2?0:9;for(let r=-9+i;r<256;r+=18){let o=Math.floor(e()*45);t.fillStyle=`rgb(${150+o},${143+o},${128+o})`,t.beginPath(),t.ellipse(r+9,n+8,7.6+e(),6.6+e(),e()*.4,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.12)",t.beginPath(),t.ellipse(r+7,n+6,3.5,2.5,0,0,Math.PI*2),t.fill()}}return Rn(s)}function ff(){let[s,t]=Tn(256,256),e=Xn(9);return t.fillStyle="#ffffff",t.fillRect(0,0,256,256),ks(t,256,256,6e3,["#e8f0e0","#f6fbef","#dfe8d4","#ffffff","#eef4e6"],e,3),Rn(s)}function Al(){let[s,t]=Tn(64,64),e=Xn(13);t.fillStyle="#9a6a3c",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=8)t.fillStyle=`rgba(60,35,15,${.25+e()*.2})`,t.fillRect(0,n,64,1);return ks(t,64,64,200,["#8a5c30","#ad7a48"],e,3),Rn(s)}function pf(s){let[t,e]=Tn(256,128),n=12;for(let r=0;r<n;r++)e.fillStyle=s[r%s.length],e.fillRect(r*256/n,0,256/n+1,128);e.fillStyle="rgba(255,255,255,0.85)",e.fillRect(0,60,256,8),e.fillStyle="#ffffff";for(let r=0;r<6;r++){let o=20+r*43,a=36;e.beginPath();for(let l=0;l<10;l++){let c=l/10*Math.PI*2-Math.PI/2,u=l%2?4:9;e.lineTo(o+Math.cos(c)*u,a+Math.sin(c)*u)}e.fill()}let i=Rn(t);return i.wrapT=Pn,i}function mf(){let[s,t]=Tn(256,128),e=Xn(21);for(let n=0;n<40;n++){let i=40+e()*176,r=50+e()*40,o=18+e()*30,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}return Rn(s,!1)}function gf(){let[s,t]=Tn(128,128);t.fillStyle="#1f3c7a",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#f2c94c",t.lineWidth=6,t.beginPath(),t.arc(64,64,56,0,Math.PI*2),t.stroke(),t.fillStyle="#f2c94c";for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.fillRect(64+Math.cos(n)*46-3,64+Math.sin(n)*46-3,6,6)}return t.strokeStyle="#f2c94c",t.lineWidth=5,t.beginPath(),t.moveTo(64,64),t.lineTo(64,26),t.stroke(),t.beginPath(),t.moveTo(64,64),t.lineTo(90,70),t.stroke(),Rn(s,!1)}function xf(){let[s,t]=Tn(128,128),e=Xn(21);t.fillStyle="#f4efe2",t.fillRect(0,0,128,128),ks(t,128,128,500,["#ece5d4","#f8f4ea","#e6dfcc"],e,3),t.fillStyle="#6b4a33",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.save(),t.translate(8,8),t.rotate(.62),t.fillRect(0,-3,70,6),t.restore(),t.save(),t.translate(120,8),t.rotate(Math.PI-.62),t.fillRect(0,-3,70,6),t.restore(),t.fillStyle="#7a5537",t.fillRect(44,40,40,46);let n=t.createLinearGradient(0,44,0,82);n.addColorStop(0,"#bfe0ee"),n.addColorStop(1,"#5d86a3"),t.fillStyle=n,t.fillRect(48,44,32,38),t.fillStyle="#7a5537",t.fillRect(62,44,4,38),t.fillRect(48,61,32,4),t.fillStyle="#6b4a33",t.fillRect(40,86,48,5);for(let i=0;i<9;i++)t.fillStyle=["#ff7a8a","#ffd166","#ffffff"][i%3],t.beginPath(),t.arc(44+i*5,84,2.6,0,6.3),t.fill();return Rn(s)}function yf(){let[s,t]=Tn(128,128),e=Xn(33);t.fillStyle="#9d9a93",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=21){let i=n/21%2?0:18;for(let r=-18+i;r<128;r+=36){let o=Math.floor(e()*40);t.fillStyle=`rgb(${190+o},${188+o},${180+o})`,t.fillRect(r+2,n+2,32,17),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(r+2,n+2,32,3)}}return Rn(s)}function Mf(){let[s,t]=Tn(128,128),e=Xn(44);t.fillStyle="#b9b9b9",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=10){let i=n/10%2?0:7;for(let r=-7+i;r<128;r+=14){let o=Math.floor(e()*35);t.fillStyle=`rgb(${215+o*.5},${215+o*.5},${215+o*.5})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+13,n),t.lineTo(r+13,n+8),t.quadraticCurveTo(r+7,n+12,r+1,n+8),t.closePath(),t.fill()}}return Rn(s)}function vf(){let[s,t]=Tn(128,128),e=Xn(55);return t.fillStyle="#ffffff",t.fillRect(0,0,128,128),ks(t,128,128,1400,["#efe6d6","#e2d6c0","#f7f1e6","#d9cbb2"],e,4),Rn(s)}var Te=2,Ef=8,Cl=class{constructor(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=h=>{for(let d=0;d<h.length;d+=2)e=Math.min(e,h[d]),i=Math.max(i,h[d]),n=Math.min(n,h[d+1]),r=Math.max(r,h[d+1])};for(let h of t.buildings)o(h[3]);for(let h of t.water)o(h);this.x0=Math.floor(e-60),this.z0=Math.floor(n-60),this.nx=Math.ceil((i-e+120)/Te),this.nz=Math.ceil((r-n+120)/Te);let a=this.nx*this.nz;this.water=new Uint8Array(a);for(let h of t.water)this.fill(h,this.water,1);let l=new Float32Array(a).fill(0),c=1e9;for(let h=0;h<a;h++)l[h]=this.water[h]?c:0;let u=this.nx,f=this.nz;for(let h=0;h<f;h++)for(let d=0;d<u;d++){let p=h*u+d;if(!l[p])continue;let x=l[p];d>0&&(x=Math.min(x,l[p-1]+1)),h>0&&(x=Math.min(x,l[p-u]+1)),d>0&&h>0&&(x=Math.min(x,l[p-u-1]+1.414)),d<u-1&&h>0&&(x=Math.min(x,l[p-u+1]+1.414)),l[p]=x}for(let h=f-1;h>=0;h--)for(let d=u-1;d>=0;d--){let p=h*u+d;if(!l[p])continue;let x=l[p];d<u-1&&(x=Math.min(x,l[p+1]+1)),h<f-1&&(x=Math.min(x,l[p+u]+1)),d<u-1&&h<f-1&&(x=Math.min(x,l[p+u+1]+1.414)),d>0&&h<f-1&&(x=Math.min(x,l[p+u-1]+1.414)),l[p]=x}this.h=new Float32Array(a);for(let h=0;h<a;h++){if(!this.water[h])continue;let d=l[h]*Te;this.h[h]=d<Ef?-(d/Ef)*9:-9}this.green=new Uint8Array(a);for(let h of t.green)this.fill(h,this.green,1);if(this.terrain=t.terrain||null,this.terrain){for(let h=0;h<f;h++)for(let d=0;d<u;d++){let p=h*u+d,x=this.terrain(this.x0+(d+.5)*Te,this.z0+(h+.5)*Te);this.h[p]=this.water[p]?Math.min(x,this.h[p]):x}this.village=new Uint8Array(a);for(let h of t.village||[])this.fill(h,this.village,1)}}fill(t,e,n){let i=this.nx,r=this.nz,o=t.length/2;for(let a=0;a<r;a++){let l=this.z0+(a+.5)*Te,c=[];for(let u=0,f=o-1;u<o;f=u++){let h=t[u*2+1],d=t[f*2+1];if(h>l!=d>l){let p=t[u*2],x=t[f*2];c.push(p+(l-h)/(d-h)*(x-p))}}c.sort((u,f)=>u-f);for(let u=0;u+1<c.length;u+=2){let f=Math.max(0,Math.ceil((c[u]-this.x0)/Te-.5)),h=Math.min(i-1,Math.floor((c[u+1]-this.x0)/Te-.5));for(let d=f;d<=h;d++)e[a*i+d]=n}}}cell(t,e){let n=Math.floor((t-this.x0)/Te),i=Math.floor((e-this.z0)/Te);return n<0||i<0||n>=this.nx||i>=this.nz?-1:i*this.nx+n}height(t,e){let n=(t-this.x0)/Te-.5,i=(e-this.z0)/Te-.5,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.edgeHeight(t,e);let a=n-r,l=i-o,c=o*this.nx+r,u=this.h;return(u[c]*(1-a)+u[c+1]*a)*(1-l)+(u[c+this.nx]*(1-a)+u[c+this.nx+1]*a)*l}edgeHeight(t,e){if(this.terrain)return this.terrain(t,e);let n=Math.max(this.x0-t,t-(this.x0+this.nx*Te),0),i=Math.max(this.z0-e,e-(this.z0+this.nz*Te),0),r=Math.max(n,i);return r*.6+Math.sin(t*.03)*Math.min(r,6)}isWater(t,e){let n=this.cell(t,e);return n>=0&&this.water[n]===1}isVillage(t,e){let n=this.cell(t,e);return!!this.village&&n>=0&&this.village[n]===1}isGreen(t,e){let n=this.cell(t,e);return n>=0&&this.green[n]===1}};function bf(){return[-1.7,-1]}function Pl(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var wf=["#f3ead2","#efe0c0","#e9d3b0","#f2e6dc","#e6d8c3","#dfe6d6","#f0dccc","#e8c9a8","#d9c7b0","#f5efe4","#d8b99a","#c9d6dc"],Sf=["#b5533c","#a8472f","#c0613f","#9c4a36","#b85c43"],HM=[[/rathaus/i,"#c23b2a"],[/münster|muenster/i,"#b0604f"],[/spalentor|st\. alban-tor|st\.johanns-tor/i,"#c9a27a"]],io=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2};function Il(s,t){let e=0,n=0,i=s.length/2;for(let r=0;r<s.length;r+=2)e+=s[r],n+=s[r+1];if(e/=i,n/=i,t.containsXZ(e,n))return[e,n];for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=(s[r]+s[o])/2,l=(s[r+1]+s[o+1])/2,c=a+(e-a)*.15,u=l+(n-l)*.15;if(t.containsXZ(c,u))return[c,u]}return null}function Tf(s,t,e){let n=s.scene,i=s.collision,r=s.b,o=Pl(4051),a=new Nt;{let Et=e.nx*Te+1200,O=e.nz*Te+1200,ft=e.x0+e.nx*Te/2,St=e.z0+e.nz*Te/2,_t=Math.round(Et/4),pt=Math.round(O/4),bt=new Ke(Et,O,_t,pt);bt.rotateX(-Math.PI/2),bt.translate(ft,0,St);let $t=bt.attributes.position,Ht=bt.attributes.uv,Ot=[],zt=new Nt("#bdb5a3"),lt=new Nt("#7cc456"),Tt=new Nt("#b9ab86"),xt=new Nt("#6f8463"),yt=new Nt("#86b95a");for(let L=0;L<$t.count;L++){let z=$t.getX(L),Z=$t.getZ(L),at=e.height(z,Z);$t.setY(L,at),Ht.setXY(L,z/6,Z/6),e.cell(z,Z)<0?a.copy(yt):at<-.2?a.copy(Tt).lerp(xt,Math.min(1,-at/9)):e.isGreen(z,Z)?a.copy(lt):a.copy(zt),Ot.push(a.r,a.g,a.b)}bt.setAttribute("color",new Qt(Ot,3)),bt.computeVertexNormals();let vt=new N(bt,new fe({vertexColors:!0,map:s.tex.cobble}));vt.receiveShadow=!0,n.add(vt),s.groundSize=[Et,O,ft,St]}let l=new fe({color:"#8d8a86",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new fe({map:s.tex.cobble,color:"#e5ddcb",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=new fe({color:"#55504b",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),f=(Et,O,ft,St)=>{let _t=[],pt=[],bt=[];for(let $t=0;$t+3<Et.length;$t+=2){let Ht=Et[$t],Ot=Et[$t+1],zt=Et[$t+2],lt=Et[$t+3],Tt=zt-Ht,xt=lt-Ot,yt=Math.hypot(Tt,xt)||1,vt=-xt/yt*O/2,L=Tt/yt*O/2,z=_t.length/3,Z=Tt/yt*O*.3,at=xt/yt*O*.3;_t.push(Ht-Z+vt,ft,Ot-at+L,Ht-Z-vt,ft,Ot-at-L,zt+Z-vt,ft,lt+at-L,zt+Z+vt,ft,lt+at+L);for(let F=0;F<4;F++)pt.push(_t[(z+F)*3]/St,_t[(z+F)*3+2]/St);bt.push(z,z+2,z+1,z,z+3,z+2)}return{P:_t,U:pt,I:bt}},h=(Et,O)=>{let ft=[],St=[],_t=[];for(let $t of Et){let Ht=ft.length/3;ft.push(...$t.P),St.push(...$t.U);for(let Ot of $t.I)_t.push(Ot+Ht)}if(!ft.length)return;let pt=new xe;pt.setAttribute("position",new Qt(ft,3)),pt.setAttribute("uv",new Qt(St,2)),pt.setIndex(_t),pt.computeVertexNormals();let bt=new N(pt,O);bt.receiveShadow=!0,n.add(bt)},d=[],p=[],x=[],m=[];for(let Et of t.roads){let[O,ft,,St]=Et;if(ft){m.push(Et);continue}O>=7?d.push(f(St,O,.03,8)):p.push(f(St,O,.035,6))}for(let Et of t.tram)x.push(f(Et,1.6,.05,4));h(d,l),h(p,c),h(x,u);let g=r.stone;for(let[Et,,,O]of m){let ft=Math.max(Et,6)+1;for(let St=0;St+3<O.length;St+=2){let _t=O[St],pt=O[St+1],bt=O[St+2],$t=O[St+3],Ht=bt-_t,Ot=$t-pt,zt=Math.hypot(Ht,Ot)||1,lt=-Ot/zt*ft/2,Tt=Ht/zt*ft/2,xt=Ht/zt*1.2,yt=Ot/zt*1.2,vt=[_t-xt+lt,pt-yt+Tt,_t-xt-lt,pt-yt-Tt,bt+xt-lt,$t+yt-Tt,bt+xt+lt,$t+yt+Tt],L=io(vt)<0?[vt[6],vt[7],vt[4],vt[5],vt[2],vt[3],vt[0],vt[1]]:vt;g.setColor("#b8b0a2");let z=.06,Z=-1.1;g.quad([L[0],z,L[1]],[L[2],z,L[3]],[L[4],z,L[5]],[L[6],z,L[7]]),g.quad([L[0],z,L[1]],[L[6],z,L[7]],[L[4],z,L[5]],[L[2],z,L[3]]),g.setColor("#9e9486");for(let F=0;F<4;F++){let T=[L[F*2],L[F*2+1]],$=[L[(F+1)%4*2],L[(F+1)%4*2+1]];g.quad([$[0],Z,$[1]],[T[0],Z,T[1]],[T[0],z,T[1]],[$[0],z,$[1]])}i.add(new bn(L,Z,z,{tag:"bridge"})),g.setColor("#7d746a");for(let F of[1,-1]){let T=_t+lt*F,$=pt+Tt*F,et=bt+lt*F,Q=$t+Tt*F;g.quad([T,z,$],[et,z,Q],[et,1,Q],[T,1,$]),g.quad([et,z,Q],[T,z,$],[T,1,$],[et,1,Q])}let at=Math.max(1,Math.floor(zt/30));for(let F=1;F<=at;F++){let T=F/(at+1),$=_t+Ht*T,et=pt+Ot*T;e.height($,et)>-5||(g.setColor("#a39886"),g.box($-2.2,-10,et-2.2,$+2.2,Z,et+2.2,{faces:"nsew"}))}for(let F=.2;F<1;F+=.35)s.spots.bridge.push(new A(_t+Ht*F,z,pt+Ot*F))}}let y=r.facade,v=r.roof,_=[];for(let Et of t.buildings){let[O,ft,St,_t,pt]=Et;if(_t.length<6)continue;let bt=wf[Math.floor(o()*wf.length)];if(pt)for(let[xt,yt]of HM)xt.test(pt)&&(bt=yt);St===1&&!pt&&(bt="#c9b39a");let $t=O>26;y.setColor(bt);let Ht=0;for(let xt=0,yt=_t.length-2;xt<_t.length;yt=xt,xt+=2){let vt=_t[yt],L=_t[yt+1],z=_t[xt],Z=_t[xt+1],at=Math.hypot(z-vt,Z-L),F=Ht/3.4,T=(Ht+at)/3.4;y.quad([z,ft,Z],[vt,ft,L],[vt,O,L],[z,O,Z],[T,ft/3.1],[F,ft/3.1],[F,O/3.1],[T,O/3.1]),Ht+=at}let Ot=[];for(let xt=0;xt<_t.length;xt+=2)Ot.push(new Pt(_t[xt],_t[xt+1]));let zt;try{zt=dn.triangulateShape(Ot,[])}catch{zt=[]}v.setColor($t||St===2?"#9a9a96":Sf[Math.floor(o()*Sf.length)]);for(let[xt,yt,vt]of zt){let L=[_t[xt*2],O,_t[xt*2+1]],z=[_t[yt*2],O,_t[yt*2+1]],Z=[_t[vt*2],O,_t[vt*2+1]],at=(z[2]-L[2])*(Z[0]-L[0])-(z[0]-L[0])*(Z[2]-L[2]);v.tri(L,z,Z,[L[0]/4,L[2]/4],[z[0]/4,z[2]/4],[Z[0]/4,Z[2]/4],at<0)}let lt=i.add(new bn(_t,ft,O,{tag:"house"})),Tt=Math.abs(io(_t));if(Tt>40){let xt=Il(_t,lt);if(xt){let yt=new A(xt[0],O,xt[1]);O>=32?s.spots.tower.push(yt):O>5&&(s.spots.roof.push(yt),_.push([yt,Tt]))}}if(pt&&/münster|muenster/i.test(pt)&&St===1){let xt=0;for(let L=0;L<_t.length;L+=2)_t[L]<_t[xt]&&(xt=L);let yt=_t[xt]+7,vt=_t[xt+1];for(let L of[-8.5,8.5]){y.setColor("#b0604f"),y.box(yt-3.5,0,vt+L-3.5,yt+3.5,52,vt+L+3.5,{su:3.4,sv:3.1,faces:"nsew"}),v.setColor("#8a4a3c");let z=[yt,66,vt+L],Z=[[yt-3.5,vt+L-3.5],[yt+3.5,vt+L-3.5],[yt+3.5,vt+L+3.5],[yt-3.5,vt+L+3.5]];for(let at=0;at<4;at++){let F=Z[at],T=Z[(at+1)%4];v.tri([T[0],52,T[1]],[F[0],52,F[1]],z,[0,0],[1,0],[.5,1])}i.add(new he(yt-3.5,0,vt+L-3.5,yt+3.5,52,vt+L+3.5,{tag:"house"})),s.spots.tower.push(new A(yt,52,vt+L))}}}let E=(Et,O)=>{if(e.isWater(Et,O)||e.cell(Et,O)<0)return!1;let ft=i.query(Et,O,1.5,[]);for(let St of ft)if(St.tag!=="bridge"&&St.containsXZ(Et,O,1.2))return!1;return!0};for(let[Et,O,,ft,St]of t.roads)if(!(O||Et<3))for(let _t=0;_t+3<ft.length;_t+=2){let pt=ft[_t],bt=ft[_t+1],$t=ft[_t+2],Ht=ft[_t+3],Ot=Math.hypot($t-pt,Ht-bt);for(let zt=4;zt<Ot;zt+=11){let lt=pt+($t-pt)*zt/Ot,Tt=bt+(Ht-bt)*zt/Ot;if(!E(lt,Tt))continue;let xt=new A(lt,0,Tt);Et>=8&&/platz/i.test(St||"")&&s.spots.square.push(xt),s.spots.street.push(xt)}}for(let Et of s.spots.street)for(let[O,ft]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(Et.x+O,Et.z+ft)){s.spots.bank.push(Et);break}s.spots.arcade=s.spots.street.filter((Et,O)=>O%3===0);let S=r.stone;for(let[Et,O]of t.fountains)E(Et,O)&&(S.setColor("#9fb3a6"),S.box(Et-1.6,0,O-1.6,Et+1.6,.8,O+1.6,{faces:"nsewt"}),S.setColor("#7c8f84"),S.box(Et-.25,.8,O-.25,Et+.25,2.4,O+.25,{faces:"nsewt"}),i.add(new he(Et-1.6,0,O-1.6,Et+1.6,.8,O+1.6,{tag:"fountain"})));let M=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],b=new Bt(1.4,1.4,.15,24),D=new Bt(1.5,1.2,.5,24,1,!0),P=new fe({color:"#2b2d42",side:be}),U=[],k=s.spots.street;for(let Et=0;Et<k.length&&U.length<160;Et+=7){let O=k[Et];if(U.some(bt=>bt.distanceTo(O)<45)||!_.some(([bt])=>Math.hypot(bt.x-O.x,bt.z-O.z)<22&&bt.y<26))continue;let ft=new ee,St=new N(b,new fe({color:M[U.length%M.length]}));St.position.y=.55;let _t=new N(D,P);_t.position.y=.25,ft.add(St,_t),ft.position.set(O.x,0,O.z),ft.traverse(bt=>{bt.castShadow=!0,bt.receiveShadow=!0}),n.add(ft);let pt=i.add(new he(O.x-1.4,0,O.z-1.4,O.x+1.4,.6,O.z+1.4,{tag:"trampoline",data:{mesh:St}}));s.trampolines.push(pt),U.push(O)}let Y=[];for(let Et=0;Et<9e3&&Y.length<900;Et++){let O=e.x0+o()*e.nx*Te,ft=e.z0+o()*e.nz*Te;!e.isGreen(O,ft)||!E(O,ft)||Y.push([O,ft,.8+o()*.7])}for(let Et of s.spots.bank)o()<.25&&Y.length<1200&&Y.push([Et.x+(o()-.5)*3,Et.z+(o()-.5)*3,.9+o()*.5]);let I=new Bt(.25,.4,3,6);I.translate(0,1.5,0);let K=new un(2.6,1);K.translate(0,4.6,0);let G=new Ge(I,new fe({color:"#7a5434"}),Y.length),V=new Ge(K,new fe({color:"#ffffff",flatShading:!0}),Y.length),ct=new oe,J=new He,rt=new A,mt=new A,Ft=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"];Y.forEach(([Et,O,ft],St)=>{mt.set(Et,-.1,O),rt.set(ft,ft,ft),J.setFromAxisAngle(new A(0,1,0),o()*6.28),ct.compose(mt,J,rt),G.setMatrixAt(St,ct),V.setMatrixAt(St,ct),V.setColorAt(St,a.set(Ft[St%Ft.length])),i.add(new he(Et-.4*ft,-1,O-.4*ft,Et+.4*ft,3*ft,O+.4*ft))}),G.castShadow=V.castShadow=!0,n.add(G,V)}var UM=(()=>{let s=new Uint8Array([105,105,105,255,185,185,185,255,255,255,255,255]),t=new Wi(s,3,1,wn);return t.minFilter=t.magFilter=ke,t.generateMipmaps=!1,t.needsUpdate=!0,t})();function Fe(s={}){return new Ur({gradientMap:UM,...s})}var Rf=new WeakMap;function Af(s){if(!s||s.isMeshToonMaterial||s.userData.noToon||!(s.isMeshLambertMaterial||s.isMeshStandardMaterial||s.isMeshPhongMaterial))return s;let t=Rf.get(s);return t||(t=Fe({color:s.color,map:s.map||null,vertexColors:s.vertexColors,side:s.side,transparent:s.transparent,opacity:s.opacity,depthWrite:s.depthWrite,emissive:s.emissive||new Nt(0),emissiveIntensity:s.emissiveIntensity??1,polygonOffset:s.polygonOffset,polygonOffsetFactor:s.polygonOffsetFactor,polygonOffsetUnits:s.polygonOffsetUnits}),t.color=s.color,s.emissive&&(t.emissive=s.emissive),Rf.set(s,t),t)}function Cf(s){s.traverse(t=>{!t.isMesh||t.userData.outline||(Array.isArray(t.material)?t.material=t.material.map(Af):t.material=Af(t.material))})}var Ah=new ye({color:"#1d1a2b",side:We});Ah.userData.noToon=!0;Ah.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.028;")};function so(s){if(s.userData.outlined)return;s.userData.outlined=!0;let t=[];s.traverse(e=>{e.isMesh&&!e.userData.outline&&!e.isInstancedMesh&&e.geometry.attributes.normal&&!(e.material&&e.material.transparent)&&t.push(e)});for(let e of t){let n=new N(e.geometry,Ah);n.userData.outline=!0,n.castShadow=!1,n.raycast=()=>{},e.add(n)}}function FM(){let s=document.createElement("canvas");s.width=256,s.height=512;let t=s.getContext("2d");t.fillStyle="#e8eef7",t.fillRect(0,0,256,512);for(let n=0;n<900;n++){let i=Math.random()*256,r=Math.random()*512,o=40+Math.random()*300;t.fillStyle=Math.random()<.5?`rgba(255,255,255,${.15+Math.random()*.35})`:`rgba(150,170,200,${.05+Math.random()*.15})`,t.fillRect(i,r-o/2,.6+Math.random()*1.6,o)}for(let n=0;n<60;n++)t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(Math.random()*256,Math.random()*512,2+Math.random()*6,1+Math.random()*3);let e=new Mn(s);return e.wrapS=e.wrapT=Dn,e.colorSpace=De,e}function BM(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.fillStyle="#f2efe9",t.fillRect(0,0,128,128);for(let n=0;n<1400;n++){let i=200+Math.random()*55;t.fillStyle=`rgb(${i},${i-4},${i-10})`,t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1+Math.random()*2)}for(let n=0;n<25;n++){t.strokeStyle="rgba(120,110,100,0.35)",t.beginPath();let i=Math.random()*128,r=Math.random()*128;t.moveTo(i,r);for(let o=0;o<4;o++)i+=(Math.random()-.5)*30,r+=(Math.random()-.5)*30,t.lineTo(i,r);t.stroke()}let e=new Mn(s);return e.wrapS=e.wrapT=Dn,e.colorSpace=De,e}var Pf=(s,t,e,n,i=0)=>{let r=[];for(let o=0;o<n;o++){let a=i+o/n*Math.PI*2;r.push(s+Math.cos(a)*e,t+Math.sin(a)*e)}return r};function If(s,t){let e=s.scene,n=s.collision,i=t.x,r=t.z,o=t.h,a=FM(),l=BM(),c=new Ut({color:"#f4f8ff",map:a,emissive:"#c9dcff",emissiveIntensity:.35,roughness:.35}),u=new Ut({color:"#ffffff",map:l,roughness:.95}),f=new ee;e.add(f);let h=q=>(q.castShadow=!0,q.receiveShadow=!0,f.add(q),q),d=[[13,16],[11,14],[9.5,14],[8,12]],p=o;d.forEach(([q,W],nt)=>{let gt=h(new N(new Bt(q*.97,q,W,8,1),c.clone()));gt.material.map=a.clone(),gt.material.map.needsUpdate=!0,gt.material.map.repeat.set(3,W/14),gt.position.set(i,p+W/2,r),gt.rotation.y=nt*.2,n.add(new bn(Pf(i,r,q*.93,8,-nt*.2+Math.PI/8),p-1,p+W,{tag:"selenit"})),p+=W;let j=h(new N(new Bt(q*.9,q*1.02,1.1,8,1),u));j.position.set(i,p-.4,r),j.rotation.y=nt*.2+.1,nt<d.length-1&&s.spots.tower.push(new A(i+q*.75,p,r))});let x=p+1.2,m=18;h(new N(new Bt(m,m*.8,2.2,24,1),u)).position.set(i,x-1.1,r),h(new N(new Bt(m-.4,m-.4,.12,24),new Ut({color:"#e9e2d6",roughness:.8}))).position.set(i,x+.02,r),n.add(new bn(Pf(i,r,m,24),x-2.2,x,{tag:"selenit"}));let v=19.6,_=22.6,E=.4,S=Math.ceil((x-o)/E),M=1.15/((v+_)/2),b=Math.PI/2,D=b-S*M,P=new Yt(_-v,.35,1.25),U=new Ut({color:"#f1f5fb",map:a,emissive:"#c9dcff",emissiveIntensity:.25,roughness:.4}),k=new Ge(P,U,S),Y=new Bt(.06,.06,1.1,6),I=new Ut({color:"#d4af37",metalness:.7,roughness:.3}),K=new Ge(Y,I,S*2),G=new Bt(.35,.45,1,8),V=[],ct=new oe,J=new He,rt=new A,mt=new A(1,1,1),Ft=new A(0,1,0),Et=(q,W,nt)=>n.add(new he(q-.18,nt,W-.18,q+.18,nt+1.1,W+.18,{tag:"rail"}));for(let q=0;q<S;q++){let W=D+(q+.5)*M,nt=o+(q+1)*E,gt=(v+_)/2;rt.set(i+Math.cos(W)*gt,nt-.175,r+Math.sin(W)*gt),J.setFromAxisAngle(Ft,-W),ct.compose(rt,J,mt),k.setMatrixAt(q,ct);for(let j of[v+.5,gt,_-.5]){let it=i+Math.cos(W)*j,Mt=r+Math.sin(W)*j;n.add(new he(it-.62,nt-.5,Mt-.62,it+.62,nt,Mt+.62,{tag:"stair"}))}[v-.05,_+.05].forEach((j,it)=>{let Mt=i+Math.cos(W)*j,H=r+Math.sin(W)*j;rt.set(Mt,nt+.55,H),ct.compose(rt,new He,mt),K.setMatrixAt(q*2+it,ct),q%2===0&&q<S-2&&Et(Mt,H,nt)}),q%12===6&&V.push([i+Math.cos(W)*gt,r+Math.sin(W)*gt,nt-.35])}k.castShadow=k.receiveShadow=!0,K.castShadow=!0,f.add(k,K);for(let[q,W,nt]of V){let gt=h(new N(G,c));gt.scale.y=nt-o,gt.position.set(q,o+(nt-o)/2,W),n.add(new he(q-.35,o-1,W-.35,q+.35,nt-.5,W+.35))}let O=i+Math.cos(b)*19.5,ft=r+Math.sin(b)*19.5;h(new N(new Yt(4,.4,6.5),U)).position.set(O,x-.2,ft),n.add(new he(O-2,x-.5,ft-3.25,O+2,x,ft+3.25,{tag:"stair"})),s.spots.street.push(new A(i+Math.cos(D)*26,o,r+Math.sin(D)*26));for(let q=0;q<64;q++){let W=q/64*Math.PI*2,nt=W-b;if(nt=Math.atan2(Math.sin(nt),Math.cos(nt)),Math.abs(nt)<.12)continue;let gt=i+Math.cos(W)*(m-.3),j=r+Math.sin(W)*(m-.3);h(new N(Y,I)).position.set(gt,x+.55,j),q%2===0&&Et(gt,j,x)}let _t=h(new N(new Me(m-.3,.05,6,80,Math.PI*2-.3),I));_t.rotation.x=-Math.PI/2,_t.rotation.z=-(b+.15),_t.position.set(i,x+1.1,r);let pt=i-2,bt=r-3,$t=15,Ht=10,Ot=4.2,zt=3.6,lt=new Ut({color:"#fbfaf7",roughness:.6}),Tt=new Ut({color:"#8a5a36",roughness:.7}),xt=new Ut({color:"#8fd0ff",emissive:"#2a6fa8",emissiveIntensity:.25,roughness:.1,metalness:.2,transparent:!0,opacity:.55});xt.userData.noToon=!0;let yt=(q,W,nt,gt,j,it,Mt,H=!0)=>{let ut=h(new N(new Yt(gt-q,j-W,it-nt),Mt));return ut.position.set((q+gt)/2,(W+j)/2,(nt+it)/2),H&&n.add(new he(q,W,nt,gt,j,it,{tag:"villa"})),ut},vt=pt-$t/2,L=pt+$t/2,z=bt-Ht/2,Z=bt+Ht/2,at=.35,F=x;yt(vt,F,z,L,F+Ot,z+at,lt),yt(vt,F,z,vt+at,F+Ot,Z,lt),yt(L-at,F,z,L,F+Ot,Z,lt),yt(vt,F,Z-at,pt-1.4,F+1,Z,lt),yt(pt+1.4,F,Z-at,L,F+1,Z,lt),yt(vt,F+3,Z-at,L,F+Ot,Z,lt),yt(vt,F+1,Z-at*.6,pt-1.4,F+3,Z-at*.4,xt,!0),yt(pt+1.4,F+1,Z-at*.6,L,F+3,Z-at*.4,xt,!0),yt(vt,F+Ot,z,L,F+Ot+.3,Z,lt);let T=vt+1.5,$=L-1.5,et=F+Ot+.3;yt(T,et,z,$,et+zt,z+at,lt),yt(T,et,z,T+at,et+zt,Z-1,lt),yt($-at,et,z,$,et+zt,Z-1,lt),yt(T,et,Z-1-at,pt-1.2,et+zt,Z-1,lt),yt(pt+1.2,et,Z-1-at,$,et+zt,Z-1,lt),yt(pt-1.2,et+2.6,Z-1-at,pt+1.2,et+zt,Z-1,lt),yt(T-.6,et+zt,z-.6,$+.6,et+zt+.35,Z-.4,lt),yt(T-.6,et+zt+.35,Z-.6,$+.6,et+zt+.55,Z-.4,Tt,!1),s.spots.roof.push(new A(pt,et+zt+.35,bt-1));let Q=Z+2.4;yt(pt-4,et-.3,Z-1,pt+4,et,Q,Tt),yt(pt-4,et,Q-.1,pt+4,et+1.05,Q,xt),yt(pt-4,et,Z,pt-3.9,et+1.05,Q,xt),yt(pt+3.9,et,Z,pt+4,et+1.05,Q,xt),s.spots.roof.push(new A(pt,et,Z+1)),yt(vt+1,F,z+1,vt+4.5,F+.8,z+2.2,new Ut({color:"#5b7bd5"}),!1),yt(pt-1,F,bt-.6,pt+1,F+.75,bt+.6,Tt,!1),yt(L-4.5,F,z+1,L-1,F+.6,z+3.2,new Ut({color:"#f2b5c8"}),!1);let tt=h(new N(new ce(1.5,18,8,0,Math.PI*2,0,Math.PI/2),Fe({color:"#c04cd8"})));tt.scale.y=.55,tt.position.set(L+2.5,x+.4,Z+1);let It=n.add(new he(L+1,x,Z-.5,L+4,x+.6,Z+2.5,{tag:"trampoline",data:{mesh:tt}}));s.trampolines.push(It);let wt=i+9,At=r+8;yt(wt-3.5,x,At-2.2,wt+3.5,x+.35,At+2.2,lt,!0),h(new N(new Yt(6.4,.05,3.8),new Ut({color:"#3fc3e8",emissive:"#1a8ab0",emissiveIntensity:.35,roughness:.1}))).position.set(wt,x+.37,At);let w=(q,W)=>{let nt=h(new N(new Bt(.18,.28,5,8),Tt));nt.position.set(q,x+2.5,W),nt.rotation.z=.12;for(let j=0;j<7;j++){let it=h(new N(new Ve(.45,3.2,4),new Ut({color:"#3f9a3a"}))),Mt=j/7*Math.PI*2;it.position.set(q+.3+Math.cos(Mt)*1.2,x+5,W+Math.sin(Mt)*1.2),it.rotation.set(Math.sin(Mt)*1.2,0,-Math.cos(Mt)*1.2)}h(new N(new Bt(.7,.5,.9,10),new Ut({color:"#c76b3c"}))).position.set(q,x+.45,W),n.add(new he(q-.6,x,W-.6,q+.6,x+4.5,W+.6))};w(i+14,r+1),w(i+3,r+14),w(i-13,r+6);for(let q of[-1.5,1.5])yt(wt+q-.5,x,At+3,wt+q+.5,x+.45,At+5,new Ut({color:"#ffd166"}),!1);s.spots.square.push(new A(i+6,x,r+12));for(let q=0;q<18;q++){let W=q/18*Math.PI*2+.3,nt=28+q%3*5,gt=2.5+q*7%5,j=h(new N(new Bt(.5,.9,gt,6),c)),it=i+Math.cos(W)*nt,Mt=r+Math.sin(W)*nt;j.position.set(it,o+gt/2-.3,Mt),j.rotation.set(Math.sin(q)*.25,q,Math.cos(q)*.25),n.add(new he(it-.7,o-1,Mt-.7,it+.7,o+gt-.4,Mt+.7))}let B=new zr("#dce8ff",2.5,90,1.5);return B.position.set(i,o+30,r),f.add(B),{top:x,stairStart:[i+Math.cos(D)*21,r+Math.sin(D)*21]}}var Ll=["#c8553d","#3f72b5","#5d8a3a","#8b5a3c","#b8433a","#d08a2e","#6b4f9e"];function Df(s,t,e){let n=s.scene,i=s.collision,r=Pl(t.seed^1540483477),o=(F,T)=>e.height(F,T),a=new Nt,l={timber:xf(),stone:yf(),shingle:Mf(),dirt:vf(),grass:s.tex.grass,cobble:s.tex.cobble};{let F=e.nx*Te+900,T=e.nz*Te+900,$=e.x0+e.nx*Te/2,et=e.z0+e.nz*Te/2,Q=new Ke(F,T,Math.round(F/4),Math.round(T/4));Q.rotateX(-Math.PI/2),Q.translate($,0,et);let tt=Q.attributes.position,It=Q.attributes.uv,wt=[],At=new Nt("#7fc24f"),R=new Nt("#a9d45a"),w=new Nt("#4f9a3e"),B=new Nt("#c9b98c"),q=new Nt("#a49c8c"),W=new Nt("#e0d19a"),nt=new Nt("#6d8f86"),gt=new Nt("#c6d66a");for(let it=0;it<tt.count;it++){let Mt=tt.getX(it),H=tt.getZ(it),ut=o(Mt,H);tt.setY(it,ut),It.setXY(it,Mt/7,H/7);let ht=Math.hypot(o(Mt+2,H)-o(Mt-2,H),o(Mt,H+2)-o(Mt,H-2))/4,Rt=.5+.5*Math.sin(Mt*.045+Math.sin(H*.03)*2)*Math.cos(H*.05);ut<-.4?a.copy(W).lerp(nt,Math.min(1,-ut/7)):e.isVillage(Mt,H)?a.copy(B).lerp(At,.25):e.isGreen(Mt,H)?a.copy(w):a.copy(At).lerp(R,Rt*.7),ut>14&&a.lerp(gt,Math.min(1,(ut-14)/20)*.5),ht>.55&&a.lerp(q,Math.min(1,(ht-.55)*2.5)),wt.push(a.r,a.g,a.b)}Q.setAttribute("color",new Qt(wt,3)),Q.computeVertexNormals();let j=new N(Q,Fe({vertexColors:!0,map:l.grass}));j.receiveShadow=!0,n.add(j),s.groundSize=[F,T,$,et]}let c=(F,T,$,et,Q)=>{for(let tt=0;tt+3<F.length;tt+=2){let It=F[tt],wt=F[tt+1],At=F[tt+2],R=F[tt+3],w=At-It,B=R-wt,q=Math.hypot(w,B)||1,W=-B/q*T/2,nt=w/q*T/2,gt=w/q*T*.25,j=B/q*T*.25,it=Math.max(1,Math.ceil(q/3));for(let Mt=0;Mt<it;Mt++){let H=Mt/it,ut=(Mt+1)/it,ht=It+w*H-(Mt===0?gt:0),Rt=wt+B*H-(Mt===0?j:0),Ct=It+w*ut+(Mt===it-1?gt:0),Lt=wt+B*ut+(Mt===it-1?j:0),qt=[[ht+W,Rt+nt],[ht-W,Rt-nt],[Ct-W,Lt-nt],[Ct+W,Lt+nt]],ne=Q.P.length/3;for(let[Dt,jt]of qt)Q.P.push(Dt,o(Dt,jt)+$,jt),Q.U.push(Dt/et,jt/et);Q.I.push(ne,ne+2,ne+1,ne,ne+3,ne+2)}}},u=(F,T)=>{if(!F.P.length)return;let $=new xe;$.setAttribute("position",new Qt(F.P,3)),$.setAttribute("uv",new Qt(F.U,2)),$.setIndex(F.I),$.computeVertexNormals();let et=new N($,T);et.receiveShadow=!0,n.add(et)},f={P:[],U:[],I:[]},h={P:[],U:[],I:[]},d=[];for(let F of t.roads){let[T,$,,et,Q]=F;if($){d.push(F);continue}/platz|hof/i.test(Q||"")?c(et,T,.08,5,h):c(et,T,.07,6,f)}let p={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};u(f,Fe({map:l.dirt,color:"#c9a46e",...p})),u(h,Fe({map:l.cobble,color:"#e4dccb",...p}));let x={timber:new Sn,stone:new Sn,roof:new Sn,wood:new Sn},m={timber:Fe({map:l.timber,vertexColors:!0}),stone:Fe({map:l.stone,vertexColors:!0}),roof:Fe({map:l.shingle,vertexColors:!0,side:be}),wood:Fe({map:s.tex.wood,vertexColors:!0})},g=(F,T,$,et,Q,tt)=>{let It=0;for(let wt=0,At=T.length-2;wt<T.length;At=wt,wt+=2){let R=T[At],w=T[At+1],B=T[wt],q=T[wt+1],W=Math.hypot(B-R,q-w);F.quad([B,$,q],[R,$,w],[R,et,w],[B,et,q],[(It+W)/Q,$/tt],[It/Q,$/tt],[It/Q,et/tt],[(It+W)/Q,et/tt]),It+=W}},y=(F,T,$,et=4)=>{let Q=[];for(let It=0;It<T.length;It+=2)Q.push(new Pt(T[It],T[It+1]));let tt;try{tt=dn.triangulateShape(Q,[])}catch{tt=[]}for(let[It,wt,At]of tt){let R=[T[It*2],$,T[It*2+1]],w=[T[wt*2],$,T[wt*2+1]],B=[T[At*2],$,T[At*2+1]],q=(w[2]-R[2])*(B[0]-R[0])-(w[0]-R[0])*(B[2]-R[2]);F.tri(R,w,B,[R[0]/et,R[2]/et],[w[0]/et,w[2]/et],[B[0]/et,B[2]/et],q<0)}},v=(F,T)=>{for(let $=0,et=F.length-2;$<F.length;et=$,$+=2){let Q=F[et],tt=F[et+1],It=F[$],wt=F[$+1],At=Math.hypot(It-Q,wt-tt),R=Math.max(1,Math.floor(At/2.2));for(let w=0;w<R;w+=2){let B=w/R,q=Math.min(1,(w+1)/R),W=Q+(It-Q)*B,nt=tt+(wt-tt)*B,gt=Q+(It-Q)*q,j=tt+(wt-tt)*q;x.stone.box(Math.min(W,gt)-.35,T,Math.min(nt,j)-.35,Math.max(W,gt)+.35,T+1.1,Math.max(nt,j)+.35,{su:3,faces:"nsewt"})}}},_=F=>{let T=1/0,$=-1/0;for(let et=0;et<F.length;et+=2){let Q=o(F[et],F[et+1]);T=Math.min(T,Q),$=Math.max($,Q)}return[T,$]},E=[];for(let F of t.buildings){let[T,$,et,Q]=F;if(et===5){let[tt,It]=_(Q),wt=tt-.6,At=It+T;x.timber.setColor(["#ffffff","#fff6e8","#f3f7ff","#fff0f0"][Math.floor(r()*4)]),g(x.timber,Q,wt,At,3,3),x.stone.setColor("#cfc8b8"),g(x.stone,Q,wt,It+.7,3,3);let R=[[Q[0],Q[1]],[Q[2],Q[3]],[Q[4],Q[5]],[Q[6],Q[7]]],w=Math.hypot(R[1][0]-R[0][0],R[1][1]-R[0][1]),B=Math.hypot(R[2][0]-R[1][0],R[2][1]-R[1][1]),[q,W,nt,gt]=w>=B?[0,1,2,3]:[1,2,3,0],j=Math.min(w,B),it=j*.6,Mt=.6,H=(Ee,pn,Hi)=>{let ns=Ee[0]-pn,fo=Ee[1]-Hi,Xs=Math.hypot(ns,fo)||1;return[Ee[0]+ns/Xs*Mt,Ee[1]+fo/Xs*Mt]},ut=(R[0][0]+R[2][0])/2,ht=(R[0][1]+R[2][1])/2,Rt=R.map(Ee=>H(Ee,ut,ht)),Ct=[(Rt[q][0]+Rt[gt][0])/2,(Rt[q][1]+Rt[gt][1])/2],Lt=[(Rt[W][0]+Rt[nt][0])/2,(Rt[W][1]+Rt[nt][1])/2],qt=At+it;x.roof.setColor(Ll[Math.floor(r()*Ll.length)]);let ne=Math.max(w,B);x.roof.quad([Rt[q][0],At,Rt[q][1]],[Rt[W][0],At,Rt[W][1]],[Lt[0],qt,Lt[1]],[Ct[0],qt,Ct[1]],[0,0],[ne/3,0],[ne/3,j/3],[0,j/3]),x.roof.quad([Rt[nt][0],At,Rt[nt][1]],[Rt[gt][0],At,Rt[gt][1]],[Ct[0],qt,Ct[1]],[Lt[0],qt,Lt[1]],[0,0],[ne/3,0],[ne/3,j/3],[0,j/3]),x.timber.setColor("#fff6e8");let Dt=[(R[q][0]+R[gt][0])/2,(R[q][1]+R[gt][1])/2],jt=[(R[W][0]+R[nt][0])/2,(R[W][1]+R[nt][1])/2];if(x.timber.tri([R[gt][0],At,R[gt][1]],[R[q][0],At,R[q][1]],[Dt[0],qt-.3,Dt[1]],[0,0],[j/3,0],[j/6,it/3]),x.timber.tri([R[W][0],At,R[W][1]],[R[nt][0],At,R[nt][1]],[jt[0],qt-.3,jt[1]],[0,0],[j/3,0],[j/6,it/3]),r()<.5){let Ee=.3+r()*.4,pn=Ct[0]+(Lt[0]-Ct[0])*Ee,Hi=Ct[1]+(Lt[1]-Ct[1])*Ee;x.stone.setColor("#b9b1a2"),x.stone.box(pn-.45,At+it*.4,Hi-.45,pn+.45,qt+1.2,Hi+.45,{su:3,faces:"nsewt"})}let ae=At+it*.5,Vt=i.add(new bn(Q,wt,ae,{tag:"house"})),ve=Il(Q,Vt);if(ve){let Ee=new A(ve[0],ae,ve[1]);s.spots.roof.push(Ee),E.push(Ee)}}else{let tt=$,It=T;if(et===1){let[B,q]=_(Q);tt=B-.6,It=q+T}let wt=et===1||et===7;x.stone.setColor(wt?"#e8e2d4":["#d9d3c4","#cfd6c0","#e0d8c8"][Math.floor(r()*3)]),g(x.stone,Q,tt,It,3,3),x.stone.setColor("#c9c2b2"),y(x.stone,Q,It,3);let At=Math.max(Math.hypot(Q[2]-Q[0],Q[3]-Q[1]),Math.hypot(Q[4]-Q[2],Q[5]-Q[3])),R=et===6&&It-tt>9;(wt||R)&&(x.stone.setColor("#ddd6c6"),v(Q,It));let w=i.add(new bn(Q,tt,It,{tag:"house"}));if(wt){s.spots.tower.push(new A((Q[0]+Q[4])/2,It,(Q[1]+Q[5])/2));let B=(Q[0]+Q[4])/2,q=(Q[1]+Q[5])/2;x.wood.setColor("#5a4030"),x.wood.box(B-.08,It,q-.08,B+.08,It+5,q+.08,{faces:"nsew"}),x.roof.setColor(Ll[Math.floor(r()*Ll.length)]),x.roof.tri([B,It+5,q],[B,It+3.8,q],[B+2.4,It+4.4,q],[0,0],[0,1],[1,.5])}else if(R&&At>8){let B=Il(Q,w);B&&s.spots.roof.push(new A(B[0],It,B[1]))}}}for(let[F,,,T]of d){let $=Math.max(F,6),et=T[0],Q=T[1],tt=T[2],It=T[3],wt=tt-et,At=It-Q,R=Math.hypot(wt,At)||1,w=-At/R*$/2,B=wt/R*$/2,q=wt/R*3,W=At/R*3,nt=Math.max(o(et,Q),o(tt,It),0)+.15,gt=nt-1.4,j=[et-q+w,Q-W+B,et-q-w,Q-W-B,tt+q-w,It+W-B,tt+q+w,It+W+B],it=io(j)<0?[j[6],j[7],j[4],j[5],j[2],j[3],j[0],j[1]]:j;x.stone.setColor("#d8d0bf"),y(x.stone,it,nt,3),g(x.stone,it,gt,nt,3,3),i.add(new bn(it,gt,nt,{tag:"bridge"}));for(let Mt of[1,-1]){let H=et-q+w*Mt,ut=Q-W+B*Mt,ht=tt+q+w*Mt,Rt=It+W+B*Mt,Ct=-w*Mt/($/2)*.5,Lt=-B*Mt/($/2)*.5,qt=io([H,ut,ht,Rt,ht+Ct,Rt+Lt,H+Ct,ut+Lt])<0?[H+Ct,ut+Lt,ht+Ct,Rt+Lt,ht,Rt,H,ut]:[H,ut,ht,Rt,ht+Ct,Rt+Lt,H+Ct,ut+Lt];x.stone.setColor("#cbc3b2"),g(x.stone,qt,nt,nt+1.1,3,3),y(x.stone,qt,nt+1.1,3),i.add(new bn(qt,nt,nt+1.1,{tag:"house"}))}for(let Mt of[.33,.66]){let H=et+wt*Mt,ut=Q+At*Mt;x.stone.setColor("#bdb5a4"),x.stone.box(H-2,-10,ut-2,H+2,gt,ut+2,{su:3,faces:"nsew"})}for(let Mt=.2;Mt<1;Mt+=.3)s.spots.bridge.push(new A(et+wt*Mt,nt,Q+At*Mt))}t.selenit&&(s.selenit=If(s,t.selenit));let S=(F,T)=>t.selenit&&Math.hypot(F-t.selenit.x,T-t.selenit.z)<40,M=(F,T)=>{if(e.isWater(F,T))return!1;let $=i.query(F,T,1.5,[]);for(let et of $)if(et.tag!=="bridge"&&et.containsXZ(F,T,1.2))return!1;return!0};for(let[F,T,,$,et]of t.roads)if(!(T||F<3))for(let Q=0;Q+3<$.length;Q+=2){let tt=$[Q],It=$[Q+1],wt=$[Q+2],At=$[Q+3],R=Math.hypot(wt-tt,At-It);for(let w=2;w<R;w+=11){let B=tt+(wt-tt)*w/R,q=It+(At-It)*w/R;if(!M(B,q))continue;let W=new A(B,o(B,q),q);/platz|hof/i.test(et||"")&&s.spots.square.push(W),s.spots.street.push(W)}}for(let F of s.spots.street)for(let[T,$]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(F.x+T,F.z+$)){s.spots.bank.push(F);break}s.spots.arcade=s.spots.street.filter((F,T)=>T%3===0);for(let[F,T]of t.fountains){let $=o(F,T);x.stone.setColor("#d6cfbf"),x.stone.box(F-1.8,$-.3,T-1.8,F+1.8,$+.8,T+1.8,{su:3,faces:"nsewt"}),x.stone.box(F-.3,$+.8,T-.3,F+.3,$+2.6,T+.3,{su:3,faces:"nsewt"}),i.add(new he(F-1.8,$-.3,T-1.8,F+1.8,$+.8,T+1.8,{tag:"fountain"}));let et=new N(new Nn(1.5,20),Fe({color:"#6fd3ea"}));et.rotation.x=-Math.PI/2,et.position.set(F,$+.82,T),n.add(et)}for(let F of Object.keys(x)){let T=new N(x[F].build(),m[F]);T.castShadow=T.receiveShadow=!0,n.add(T)}let b=new ce(1.7,20,10,0,Math.PI*2,0,Math.PI/2);b.scale(1,.55,1);let D=new Bt(.55,.75,.9,12);D.translate(0,-.1,0);let P=new ce(.22,8,6),U=Fe({color:"#f4ecd8"}),k=Fe({color:"#ffffff"}),Y=["#e8443a","#ff8a3d","#c04cd8","#3f8fe8","#ffcf3a"],I=(F,T)=>{let $=o(F,T),et=new ee,Q=new N(b,Fe({color:Y[s.trampolines.length%Y.length]}));Q.position.y=.55;for(let wt=0;wt<6;wt++){let At=wt*1.05+r(),R=.6+r()*.7,w=new N(P,k);w.position.set(Math.cos(At)*R,.9*Math.sqrt(Math.max(0,1-(R/1.7)**2))-.1,Math.sin(At)*R),w.scale.y=.4,Q.add(w)}let tt=new N(D,U);et.add(tt,Q),et.position.set(F,$,T),et.traverse(wt=>{wt.castShadow=!0}),n.add(et);let It=i.add(new he(F-1.5,$,T-1.5,F+1.5,$+.6,T+1.5,{tag:"trampoline",data:{mesh:Q}}));s.trampolines.push(It)},K=[],G=F=>K.every(T=>T.distanceTo(F)>35);for(let F of s.spots.street){if(s.trampolines.length>=70)break;if(!G(F)||!(E.some(tt=>Math.hypot(tt.x-F.x,tt.z-F.z)<18)||s.spots.tower.some(tt=>Math.hypot(tt.x-F.x,tt.z-F.z)<16)))continue;let $=r()*6.28,et=F.x+Math.cos($)*3.5,Q=F.z+Math.sin($)*3.5;M(et,Q)&&(I(et,Q),K.push(F))}for(let F=0;F<400&&s.trampolines.length<110;F++){let T=(r()-.5)*760,$=(r()-.5)*520,et=new A(T,o(T,$),$);!G(et)||!M(T,$)||e.isVillage(T,$)||(I(T,$),K.push(et))}let V=[],ct=[],J=[],rt=new Uint8Array(e.nx*e.nz);for(let[F,,,T]of t.roads){let $=F/2+1.5;for(let et=0;et+3<T.length;et+=2){let Q=T[et],tt=T[et+1],It=T[et+2],wt=T[et+3],At=Math.hypot(It-Q,wt-tt),R=Math.ceil(At/1.5);for(let w=0;w<=R;w++){let B=Q+(It-Q)*w/R,q=tt+(wt-tt)*w/R;for(let W=-$;W<=$;W+=Te)for(let nt=-$;nt<=$;nt+=Te){let gt=e.cell(B+nt,q+W);gt>=0&&(rt[gt]=1)}}}}let mt=(F,T)=>{let $=e.cell(F,T);return $>=0&&rt[$]===1};for(let F=0;F<3e4&&V.length+ct.length<2600;F++){let T=e.x0+r()*e.nx*Te,$=e.z0+r()*e.nz*Te;if(!e.isGreen(T,$)&&r()>.05||e.isVillage(T,$)||o(T,$)<-.3||!M(T,$)||mt(T,$)||S(T,$))continue;let Q=.8+r()*.8;(o(T,$)>10||r()<.35?ct:V).push([T,$,Q])}for(let F=0;F<4e3&&J.length<260;F++){let T=(r()-.5)*800,$=(r()-.5)*560;e.isVillage(T,$)||o(T,$)<-.3||!M(T,$)||mt(T,$)||S(T,$)||J.push([T,$,.6+r()*2.2])}let Ft=new oe,Et=new He,O=new A,ft=new A,St=new A(0,1,0),_t=(F,T,$,et,Q)=>{let tt=new Ge(F,T,$.length);$.forEach((It,wt)=>{et(It),Ft.compose(ft,Et,O),tt.setMatrixAt(wt,Ft),Q&&tt.setColorAt(wt,a.set(Q(wt)))}),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt)},pt=new Bt(.28,.45,3.4,7);pt.translate(0,1.7,0);let bt=new un(2.4,1),$t=bt.clone();$t.translate(0,4.6,0);let Ht=bt.clone();Ht.scale(.75,.75,.75),Ht.translate(1.5,3.9,.6);let Ot=bt.clone();Ot.scale(.7,.7,.7),Ot.translate(-1.3,4.1,-.8);let zt=Lf([$t,Ht,Ot]),lt=["#5fb444","#73c74b","#4ea83c","#8ccf4f","#69b84a"],Tt=([F,T,$])=>{ft.set(F,o(F,T)-.2,T),O.set($,$,$),Et.setFromAxisAngle(St,r()*6.28)};_t(pt,Fe({color:"#7a5434"}),V,Tt),_t(zt,Fe({color:"#ffffff"}),V,Tt,F=>lt[F%lt.length]);let xt=new Bt(.22,.35,2,6);xt.translate(0,1,0);let yt=new Ve(2.4,3.6,8);yt.translate(0,3.2,0);let vt=new Ve(1.9,3,8);vt.translate(0,5,0);let L=new Ve(1.3,2.6,8);L.translate(0,6.6,0);let z=Lf([yt,vt,L]),Z=([F,T,$])=>{ft.set(F,o(F,T)-.2,T),O.set($,$*(1+r()*.3),$),Et.setFromAxisAngle(St,r()*6.28)};_t(xt,Fe({color:"#6a4a30"}),ct,Z),_t(z,Fe({color:"#ffffff"}),ct,Z,F=>["#2f7d4a","#3a8a50","#2a6f45"][F%3]);for(let[F,T,$]of[...V,...ct])i.add(new he(F-.4*$,o(F,T)-1,T-.4*$,F+.4*$,o(F,T)+3*$,T+.4*$));let at=new wr(1,0);_t(at,Fe({color:"#ffffff"}),J,([F,T,$])=>{ft.set(F,o(F,T)-$*.25,T),O.set($*(1+r()*.5),$*(.6+r()*.4),$),Et.setFromEuler(new sn(r(),r()*6,r()))},F=>["#b9b4a8","#a8a397","#c4c0b4"][F%3]);for(let[F,T,$]of J)$>1.2&&i.add(new he(F-$*.8,o(F,T)-1,T-$*.8,F+$*.8,o(F,T)+$*.55,T+$*.8,{tag:"rock"}));s.grassField=OM(n,e,(F,T)=>!mt(F,T))}function Lf(s){let t=[],e=[],n=[];for(let r of s){let o=r.index?r.toNonIndexed():r,a=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let l=0;l<o.attributes.position.count;l++)n.push(a+l)}let i=new xe;return i.setAttribute("position",new Qt(t,3)),i.setAttribute("normal",new Qt(e,3)),i.setIndex(n),i}function OM(s,t,e){let o=new Ve(.09,.75,3);o.translate(0,.37,0);let a=Fe({color:"#ffffff"}),l=new Ge(o,a,7e3);l.frustumCulled=!1;let c=Pl(99),u=[],f=new Nt;for(let v=0;v<7e3;v++)u.push([c()*68,c()*68,.35+c()*.5,c()*6.28,(c()-.5)*.5]),l.setColorAt(v,f.set(["#8fd45a","#a6dc62","#76c24c","#b9e070"][v%4]));s.add(l);let h=new oe,d=new He,p=new A,x=new A,m=new sn,g=1/0,y=1/0;return{update(v,_){if(!(Math.hypot(v.x-g,v.z-y)<1.5&&Math.floor(_*4)===this._t)){this._t=Math.floor(_*4),g=v.x,y=v.z;for(let E=0;E<7e3;E++){let[S,M,b,D,P]=u[E],U=v.x+((S-v.x)%68+68*1.5)%68-68/2,k=v.z+((M-v.z)%68+68*1.5)%68-68/2,Y=t.height(U,k),I=b;(Y<-.3||t.isVillage(U,k)||!e(U,k))&&(I=.001);let K=Math.sin(_*1.8+U*.3+k*.2)*.12;m.set(P+K,D,K*.6),d.setFromEuler(m),x.set(U,Y-.05,k),p.set(I,I,I),h.compose(x,d,p),l.setMatrixAt(E,h)}l.instanceMatrix.needsUpdate=!0}}}}var Fn=null,Ie=-6.5,mi=245,ao=95,Nf=420,zM=300;function oo(s,t){return s<=mi?Math.min(Math.abs(t+ao),Math.abs(t-ao)):Math.abs(Math.hypot(s-mi,t)-ao)}function ro(s,t){return s<=mi?Math.abs(t)<ao:Math.hypot(s-mi,t)<ao}function kM(s){return s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)}function jn(s,t){if(Fn)return Fn.height(s,t);let e=oo(s,t),n;e<12?n=-9:e<17?n=-9+(e-12)/5*3:e<26?n=-6+kM((e-17)/9)*6:n=0;let i=Math.max(Math.abs(s)-385,Math.abs(t)-255,0);return i>0&&(n=Math.max(n,0)+i*.7+Math.sin(s*.05)*Math.min(i,4)),n}function Ul(s,t){if(Fn&&Fn.terrain)return[2,0];if(Fn)return bf(s,t);if(s<=mi)return t>0?[2,0]:[-2,0];let e=s-mi,n=t,i=Math.hypot(e,n)||1;return[-n/i*2*-1,e/i*2*-1]}function Ch(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Dl=["#ffffff","#f3ead2","#efe0c0","#e8eed8","#f6e3d3","#e9dcc6","#f2f0e2","#eadfb8"],Nl=["#ffffff","#f0d8d0","#e6c4b4","#ffe8de","#d8b8a8"],Di=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],Hl=class{constructor(t,e=null){this.scene=t,Fn=e?new Cl(e):null,this.map=Fn,this.collision=new Rl(jn),this.spots={street:[],arcade:[],roof:[],bridge:[],bank:[],square:[],tower:[]},this.trampolines=[],this.animated=[],this.r=Ch(1291),this.tex={facade:cf(),shop:hf(),roof:uf(),cobble:df(),grass:ff(),wood:Al()},this.mat={facade:new fe({map:this.tex.facade,vertexColors:!0}),shop:new fe({map:this.tex.shop,vertexColors:!0}),roof:new fe({map:this.tex.roof,vertexColors:!0}),stone:new fe({vertexColors:!0,side:be})},this.b={facade:new Sn,shop:new Sn,roof:new Sn,stone:new Sn},this.fantasy=!!(e&&e.style==="fantasy"),this.buildSky(),Fn?(this.buildWater(),this.fantasy?Df(this,e,Fn):Tf(this,e,Fn)):(this.buildTerrain(),this.buildTown(),this.buildTowers(),this.buildMuenster(),this.buildBridges(),this.buildFountainsAndProps(),this.buildOuterHouses(),this.buildTrees()),this.finishMeshes()}buildSky(){let t=this.scene,e=this.fantasy;t.background=new Nt(e?"#9fd4fa":"#8fd0ff"),t.fog=e?new Rs("#d3ecf8",170,950):new Rs("#bfe3ff",260,1100);let n=new ce(2e3,32,16),i=new Hn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new Nt(e?"#3d8ee8":"#2f8cff")},bottom:{value:new Nt(e?"#eef8ff":"#d9f0ff")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0); }"});this.sky=new N(n,i),this.sky.renderOrder=-10,t.add(this.sky);let r=e?new Ls("#eef7ff","#8fb06a",1.5):new Ls("#dff1ff","#9a8f6a",1.25);t.add(r);let o=new Gr(e?"#fff0d4":"#fff4dc",e?2.2:2.4);o.position.set(-120,220,140),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let a=o.shadow.camera;a.left=-90,a.right=90,a.top=90,a.bottom=-90,a.near=10,a.far=600,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,t.add(o),t.add(o.target),this.sun=o,this.sunOffset=o.position.clone();let l=new N(new Nn(60,32),new ye({color:"#fff7c2",fog:!1}));l.position.copy(this.sunOffset).normalize().multiplyScalar(1800),l.lookAt(0,0,0),t.add(l);let c=new Sn,u=Ch(77),f=90,h=0;for(let m=0;m<f;m++){let g=-.25*Math.PI+m/f*1.5*Math.PI,y=-.25*Math.PI+(m+1)/f*1.5*Math.PI,v=m===0?80+u()*120:h,_=70+u()*170+(Math.sin(m*.4)+1)*60;h=_;let E=1500,S=[Math.sin(g)*E,-20,Math.cos(g)*E],M=[Math.sin(y)*E,-20,Math.cos(y)*E],b=[S[0],v,S[2]],D=[M[0],_,M[2]];c.setColor(e?"#8d9cd0":"#7c93b8"),c.quad(S,M,[M[0],Math.min(v,_)*.55,M[2]],[S[0],Math.min(v,_)*.55,S[2]]),c.setColor("#f4f8ff"),c.quad([S[0],Math.min(v,_)*.55,S[2]],[M[0],Math.min(v,_)*.55,M[2]],D,b)}let d=new N(c.build(),new ye({vertexColors:!0,fog:!1,side:be}));t.add(d);let p=[[-.75,1350,300,380,"peak",3],[-.5,1300,280,420,"peak",4],[-.24,1150,300,600,"eiger",5],[.02,1200,330,620,"moench",6],[.3,1220,380,680,"jungfrau",7],[.58,1320,300,450,"peak",8],[.82,1380,280,400,"peak",9]];for(let[m,g,y,v,_,E]of p)t.add(GM(-Math.sin(m)*g,Math.cos(m)*g,y,v,_,E));let x=mf();this.clouds=[];for(let m=0;m<28;m++){let g=new Vi(new wi({map:x,transparent:!0,depthWrite:!1,fog:!1,opacity:.95})),y=120+this.r()*160;g.scale.set(y,y*.5,1),g.position.set((this.r()-.5)*2400,220+this.r()*160,(this.r()-.5)*2400),t.add(g),this.clouds.push(g)}}buildTerrain(){let t=Nf*2+200,e=zM*2+200,n=new Ke(t,e,260,190);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=[],o=new Nt("#7cc456"),a=new Nt("#a4d65e"),l=new Nt("#c9b98a"),c=new Nt("#bdb49c"),u=new Nt("#7b8f6a"),f=new Nt;for(let D=0;D<i.count;D++){let P=i.getX(D),U=i.getZ(D),k=jn(P,U);i.setY(D,k);let Y=oo(P,U);Y<17?f.copy(u).lerp(l,Math.max(0,(Y-12)/5)):Y<26?f.copy(l).lerp(o,(Y-17)/9):ro(P,U)?f.copy(c):f.copy(o).lerp(a,.5+.5*Math.sin(P*.03)*Math.cos(U*.04)),r.push(f.r,f.g,f.b)}n.setAttribute("color",new Qt(r,3)),n.computeVertexNormals();let h=n.attributes.uv;for(let D=0;D<h.count;D++)h.setXY(D,i.getX(D)/12,i.getZ(D)/12);let d=new N(n,new fe({vertexColors:!0,map:this.tex.grass}));d.receiveShadow=!0,this.scene.add(d);let p=this.tex.cobble,x=new fe({map:p,color:"#e8e2d2",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=mi+Nf+100,g=new Ke(m,138,1,1);g.rotateX(-Math.PI/2),g.translate(mi-m/2,.02,0);let y=new Nn(69,48,-Math.PI/2,Math.PI);y.rotateX(-Math.PI/2),y.translate(mi,.02,0);for(let D of[g,y]){let P=D.attributes.position,U=D.attributes.uv;for(let Y=0;Y<P.count;Y++)U.setXY(Y,P.getX(Y)/6,P.getZ(Y)/6);let k=new N(D,x);k.receiveShadow=!0,this.scene.add(k)}let v=document.createElement("canvas");v.width=v.height=128;let _=v.getContext("2d");_.fillStyle="#ffffff",_.fillRect(0,0,128,128);for(let D=0;D<60;D++){_.strokeStyle=`rgba(160,230,240,${.3+Math.random()*.4})`,_.lineWidth=1+Math.random()*2;let P=Math.random()*128,U=Math.random()*128;_.beginPath(),_.moveTo(U,P),_.quadraticCurveTo(U+10,P-3,U+22,P),_.stroke()}let E=new Mn(v);E.wrapS=E.wrapT=Dn,E.colorSpace=De,this.waterTex=E;let S=new Ke(t,e);S.rotateX(-Math.PI/2);let M=S.attributes.uv;for(let D=0;D<M.count;D++)M.setXY(D,M.getX(D)*t/14,M.getY(D)*e/14);let b=new N(S,new Yi({color:"#3cc3c9",map:E,transparent:!0,opacity:.88,shininess:90,specular:"#ffffff"}));b.material.userData.noToon=!0,this.fantasy&&(b.material.color.set("#4cc6dc"),b.material.opacity=.82),b.position.y=Ie,this.scene.add(b)}buildWater(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);for(let l=0;l<60;l++){e.strokeStyle=`rgba(160,220,230,${.3+Math.random()*.4})`,e.lineWidth=1+Math.random()*2;let c=Math.random()*128,u=Math.random()*128;e.beginPath(),e.moveTo(u,c),e.quadraticCurveTo(u+10,c-3,u+22,c),e.stroke()}let n=new Mn(t);n.wrapS=n.wrapT=Dn,n.colorSpace=De,this.waterTex=n;let i=6e3,r=new Ke(i,i);r.rotateX(-Math.PI/2);let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*i/14,o.getY(l)*i/14);let a=new N(r,new Yi({color:"#3fa7b5",map:n,transparent:!0,opacity:.9,shininess:90,specular:"#ffffff"}));a.material.userData.noToon=!0,this.fantasy&&(a.material.color.set("#4cc6dc"),a.material.opacity=.82),a.position.y=Ie,this.scene.add(a)}buildTown(){let t=[{front:9,dir:1,depth:11.5},{front:-9,dir:-1,depth:11.5},{front:32,dir:-1,depth:11.5},{front:-32,dir:1,depth:11.5},{front:44,dir:1,depth:16},{front:-44,dir:-1,depth:16}];this.alleys=[-200,-110,-30,40,110,175,235];let e=-255,n=300,i=this.r;for(let r of t){let o=e;for(;o<n;){let a=7+Math.floor(i()*7),l=this.alleys.find(u=>u+3>o&&u-3<o+a);if(l!==void 0)if(o<l-3-2.5)a=l-3-o;else{o=l+3;continue}if(r.front===44&&o+a>40&&o<142){o=142;continue}let c=Math.min(o+a,n);this.townHouse(o,c,r),o=c}}for(let r=-240;r<290;r+=9)if(this.onPlateau(r,0)){this.spots.street.push(new A(r,0,(i()-.5)*10));for(let o of[38,-38])this.onPlateau(r,o)&&this.spots.street.push(new A(r,0,o+(i()-.5)*6))}for(let r of this.alleys)for(let o=-60;o<=60;o+=10)this.onPlateau(r,o)&&this.spots.street.push(new A(r,0,o))}onPlateau(t,e,n=0){for(let[i,r]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]])if(jn(t+i,e+r)<-.01||!ro(t+i,e+r))return!1;return!0}townHouse(t,e,n){let i=this.r,{front:r,dir:o,depth:a}=n,l=r+o*a,c=Math.min(r,l),u=Math.max(r,l);if(!this.onPlateau(t,c)||!this.onPlateau(e,c)||!this.onPlateau(t,u)||!this.onPlateau(e,u))return;let f=3.6,h=3.5,d=i()<.15?2:i()<.6?3:4,p=3.1,x=f+d*p,m=.85+i()*.2,g=new Nt(Dl[Math.floor(i()*Dl.length)]),y=e-t,v=y/Math.max(1,Math.round(y/3.4)),_=a/Math.max(1,Math.round(a/3.4)),E=this.b;E.facade.setColor(g),E.facade.box(t,f,c,e,x,u,{su:v,suz:_,sv:p,vOff:f,ux0:t,uz0:c,faces:"nsew"});let S=o>0?r:r-h,M=o>0?r+h:r;E.stone.setColor(g.clone().multiplyScalar(.92)),E.stone.box(t,f-.05,S,e,f,M,{faces:"b"});let b=o>0?r+h:c,D=o>0?u:r-h;E.shop.setColor(g),E.shop.box(t,0,b,e,f,D,{su:y,sv:f,ux0:t,uz0:b,suz:D-b,faces:o>0?"n":"s"}),E.facade.setColor(g),E.facade.box(t,0,b,e,f,D,{su:v,suz:_,sv:p,vOff:0,ux0:t,uz0:c,faces:(o>0?"s":"n")+"ew"}),E.stone.setColor(g.clone().multiplyScalar(.95)),E.stone.box(t,0,S,t+.01,f,M,{faces:"e"}),E.stone.box(e-.01,0,S,e,f,M,{faces:"w"});let P=Math.max(1,Math.round(y/5.5)),U=.9,k=g.clone().multiplyScalar(.88),Y=o>0?r:r-U,I=o>0?r+U:r;for(let V=0;V<=P;V++){let ct=t+y*V/P,J=Math.max(t,ct-U/2),rt=Math.min(e,ct+U/2);if(E.stone.setColor(k),E.stone.box(J,0,Y,rt,f,I,{faces:"nsewt"}),this.collision.add(new he(J,0,Y,rt,f,I)),V<P){let mt=rt,Ft=t+y*(V+1)/P-U/2;E.stone.setColor(k),E.stone.archFill(mt,Math.min(Ft,e),r,2.5,f,.85,U,o,"x"),this.spots.arcade.push(new A((mt+Ft)/2,0,r+o*(h*.55)))}}E.stone.setColor(k),E.stone.box(t,f+0,r-(o>0?.25:-0),e,f+.35,r+(o>0?0:.25),{faces:o>0?"nt":"st"});let K=new Nt(Nl[Math.floor(i()*Nl.length)]);E.roof.setColor(K);let G=E.roof.gableRoof(t,c,e,u,x,m,"z",.7);if(E.facade.setColor(g),E.facade.gableEnds(t,c,e,u,x,m,"z",_,p,f),i()<.6){let V=t+1+i()*(y-3),ct=(c+u)/2+(i()-.5)*a*.4,J=x+(a/2-Math.abs(ct-(c+u)/2))*m;E.stone.setColor("#b5a58a"),E.stone.box(V,J-1,ct-.5,V+1,J+1.6,ct+.5,{faces:"nsewt"})}if(y>8&&i()<.7){let V=t+y/2-1.3,ct=t+y/2+1.3,J=r+o*1.2,rt=x+1.2*m,mt=Math.min(J,J+o*2.2),Ft=Math.max(J,J+o*2.2);E.facade.setColor(g),E.facade.box(V,rt-.3,mt,ct,rt+2.2,Ft,{su:2.6,sv:2.8,vOff:rt-.45,ux0:V,faces:o>0?"new":"sew"}),E.roof.setColor(K),E.roof.gableRoof(V,mt,ct,Ft,rt+2.2,.7,"x",.25)}this.collision.add(new he(t,f,c,e,G,u,{roof:{axis:"z",center:(c+u)/2,half:a/2,eave:x,slope:m},tag:"house"})),this.collision.add(new he(t,0,b,e,f,D,{tag:"house"})),this.spots.roof.push(new A((t+e)/2,G,(c+u)/2))}buildTowers(){let t=(e,n,i,r,o)=>{let a=e-6,l=e+6,c=-10,u=10,f=7,h=3.5,d=n,p=this.b.stone;p.setColor(i),p.box(a,0,c,l,f+.01,-h,{faces:"nsewt"}),p.box(a,0,h,l,f+.01,u,{faces:"nsewt"}),p.archFill(-h,h,a,f-1.6,f,1.4,12,1,"z"),p.box(a,f,c,l,d*.45,u,{faces:"nsewb"}),p.setColor(r),p.box(a,d*.45,c,l,d,u,{faces:"nsewt"}),this.collision.add(new he(a,0,c,l,f,-h,{tag:"tower"})),this.collision.add(new he(a,0,h,l,f,u,{tag:"tower"})),this.collision.add(new he(a,f,c,l,d,u,{tag:"tower"}));let x=this.b.roof;x.setColor("#d9a090");let m=6.5;p.setColor(i);for(let[E,S]of[[a,c],[l-1,c],[a,u-1],[l-1,u-1]])p.box(E,d,S,E+1,d+m,S+1,{faces:"nsew"}),this.collision.add(new he(E,d,S,E+1,d+m,S+1));p.box(a,d+m,c,l,d+m+.6,u,{faces:"nsewb"}),p.box(a,d,c,a+.3,d+1.1,u,{faces:"nsewt"}),p.box(l-.3,d,c,l,d+1.1,u,{faces:"nsewt"}),p.box(a,d,c,l,d+1.1,c+.3,{faces:"nsewt"}),p.box(a,d,u-.3,l,d+1.1,u,{faces:"nsewt"}),this.collision.add(new he(a,d+m,c,l,d+m+.6,u)),d+=m+.6;let g=[e,d+14,0],y=[[a-.5,d,c-.5],[l+.5,d,c-.5],[l+.5,d,u+.5],[a-.5,d,u+.5]];for(let E=0;E<4;E++)x.tri(y[(E+1)%4],y[E],g,[0,0],[6,0],[3,7]);this.spots.tower.push(new A(e,d-m-.6,0));let v=new N(new Nn(3,32),new fe({map:gf()}));for(let E of[-1,1]){let S=v.clone();S.position.set(e+E*6.05,(d-m)*.7,0),S.rotation.y=E*Math.PI/2,this.scene.add(S)}let _=new N(new ce(.8,16,12),new Ut({color:"#ffd23f",metalness:.7,roughness:.3}));_.position.set(e,d+14.5,0),this.scene.add(_)};t(-60,34,"#d8cfae","#d96c3f","Zytglogge"),t(-150,30,"#d8cfae","#e8d7a8","K\xE4figturm")}buildMuenster(){let t=this.b.stone,e=new Nt("#c9c4a2"),n=78,i=138,r=46,o=64,a=20;this.b.facade.setColor(e),t.setColor(e),t.box(n,0,r,i,a,o,{faces:"nsewt"});for(let m=n+4;m<i;m+=7)t.box(m,0,r-1.5,m+1.4,a-4,r,{faces:"nsewt"}),t.box(m,0,o,m+1.4,a-4,o+1.5,{faces:"nsewt"});let l=["#4361ee","#f72585","#ffd60a","#4cc9f0"];for(let m=n+6.5;m<i-2;m+=7)t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,r-.02,5,14,3,.01,-1,"x",6),t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,o+.02,5,14,3,.01,1,"x",6);this.b.roof.setColor("#9aa7a0");let c=this.b.roof.gableRoof(n,r,i,o,a,1.1,"z",.5);t.setColor(e),t.gableEnds(n,r,i,o,a,1.1,"z"),this.collision.add(new he(n,0,r,i,c,o,{roof:{axis:"z",center:(r+o)/2,half:(o-r)/2,eave:a,slope:1.1},tag:"house"})),this.spots.roof.push(new A(108,c,55));let u=63,f=78,h=47.5,d=62.5;t.setColor(e),t.box(u,0,h,f,48,d,{faces:"nsewt"}),t.setColor("#5a4632"),t.archFill(h+4,d-4,u-.02,.01,9,8,.01,-1,"z",8),this.collision.add(new he(u,0,h,f,48,d,{tag:"tower"}));let p=new N(new Bt(5.5,6.5,18,8),new fe({color:e}));p.position.set((u+f)/2,57,(h+d)/2),p.castShadow=!0,this.scene.add(p);let x=new N(new Ve(5.5,32,8),new fe({color:"#b9b394"}));x.position.set((u+f)/2,82,(h+d)/2),x.castShadow=!0,this.scene.add(x),this.collision.add(new he(u+2,48,h+2,f-2,66,d-2,{tag:"tower"})),this.spots.tower.push(new A(u+1.5,48,h+1.5)),this.spots.tower.push(new A(f-1.5,48,d-1.5));for(let m=44;m<60;m+=5)for(let g=48;g<64;g+=5)this.spots.square.push(new A(m,0,g));for(let m=80;m<140;m+=8)this.spots.square.push(new A(m,0,67))}bridge(t,e,n,i,r){let o=this.b.stone,a=new Nt("#cbbf9c"),l=r/2,c=(d,p,x,m,g,y,v="nsewtb")=>{t==="z"?o.box(i+x,p,d,i+y,g,m,{faces:v}):o.box(d,p,i+x,m,g,i+y,{faces:v})},u=(d,p,x,m,g,y,v)=>{t==="z"?this.collision.add(new he(i+x,p,d,i+y,g,m,v)):this.collision.add(new he(d,p,i+x,m,g,i+y,v))};o.setColor(a),c(e,-1.6,-l,n,.05,l),u(e,-1.6,-l,n,.05,l,{tag:"bridge"}),o.setColor("#bcb08c"),c(e,.05,-l,n,1.1,-l+.4,"nsewt"),c(e,.05,l-.4,n,1.1,l,"nsewt"),u(e,0,-l,n,1.1,-l+.4),u(e,0,l-.4,n,1.1,l);let f=n-e,h=Math.max(2,Math.round(f/16));o.setColor(a.clone().multiplyScalar(.9));for(let d=1;d<h;d++){let p=e+f*d/h,x=t==="z"?jn(i,p):jn(p,i);x>-.5||(c(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3,"nsewt"),u(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3))}for(let d=0;d<h;d++){let p=e+f*d/h+1.5,x=e+f*(d+1)/h-1.5,m=(p+x)/2,g=Math.max(t==="z"?jn(i,m):jn(m,i),-9);if(!(g>-1))for(let y of[-l+.3,l-.3])o.archFill(p,x,i+y,g+2,-1.6,Math.max(1,-g-5),.01,1,t==="z"?"z":"x",12)}for(let d=e+4;d<n;d+=14)for(let p of[-l+.2,l-.2]){let x=t==="z"?[i+p,0,d]:[d,0,i+p];o.setColor("#2f4858"),o.box(x[0]-.12,1.1,x[2]-.12,x[0]+.12,4.2,x[2]+.12,{faces:"nsew"}),o.setColor("#ffe58f"),o.box(x[0]-.35,4.2,x[2]-.35,x[0]+.35,4.9,x[2]+.35)}for(let d=e+6;d<n-4;d+=10)this.spots.bridge.push(t==="z"?new A(i+(this.r()-.5)*4,.05,d):new A(d,.05,i+(this.r()-.5)*4))}buildBridges(){this.bridge("z",-126,-64,-110,11),this.bridge("z",64,126,-30,12),this.bridge("x",302,372,0,10),this.bridge("z",-126,-64,175,8);for(let t=-300;t<240;t+=14)for(let e of[-110,110,-80,80]){let n=jn(t,e);n>-6&&n<-2&&this.spots.bank.push(new A(t,n,e))}for(let t=-300;t<240;t+=12)for(let e of[-140,140])this.spots.bank.push(new A(t,0,e))}buildFountainsAndProps(){let t=this.b.stone;[-215,-125,-95,5,72,150,215].forEach((a,l)=>{let c=l%2?4:-4,u=new N(new Bt(2.4,2.6,.9,8),new fe({color:"#cfc5a3"}));u.position.set(a,.45,c),u.castShadow=u.receiveShadow=!0,this.scene.add(u);let f=new N(new Bt(2.1,2.1,.05,8),new Yi({color:"#5fd3e0",shininess:80}));f.position.set(a,.8,c),this.scene.add(f),t.setColor("#3f7f5f"),t.box(a-.35,.9,c-.35,a+.35,5,c+.35,{faces:"nsew"});let h=new ee,d=Di[l%Di.length],p=Di[(l+3)%Di.length],x=new N(new Bt(.45,.6,1.6,10),new fe({color:d}));x.position.y=.8;let m=new N(new ce(.4,14,10),new fe({color:"#ffd9b3"}));m.position.y=1.9;let g=new N(new Ve(.45,.8,10),new fe({color:p}));g.position.y=2.5;let y=new N(new Yt(.05,.6,.9),new fe({color:p}));y.position.set(.6,2.2,.4),h.add(x,m,g,y),h.position.set(a,5,c),h.traverse(v=>{v.castShadow=!0}),this.scene.add(h),this.collision.add(new he(a-2.3,0,c-2.3,a+2.3,.9,c+2.3,{tag:"fountain"})),this.collision.add(new he(a-.5,.9,c-.5,a+.5,7.5,c+.5))});let n=[[-230,6],[-180,-6],[-135,7],[-80,-6],[-15,6],[25,-6],[55,5],[95,-6],[130,6],[190,-6],[255,5],[-200,38],[-110,-38],[-30,38],[40,-38],[110,38],[175,-38],[-175,-36],[70,36],[-200,0],[110,0]],i=new Bt(1.4,1.4,.15,24),r=new Bt(1.5,1.2,.5,24,1,!0);n.forEach(([a,l],c)=>{let u=new ee,f=new N(i,new fe({color:Di[c%Di.length]}));f.position.y=.55;let h=new N(r,new fe({color:"#2b2d42",side:be}));h.position.y=.25,u.add(f,h),u.position.set(a,0,l),u.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),this.scene.add(u);let d=this.collision.add(new he(a-1.4,0,l-1.4,a+1.4,.6,l+1.4,{tag:"trampoline",data:{mesh:f}}));this.trampolines.push(d)}),[[-230,-10],[-235,18],[46,50],[54,58],[-245,-5]].forEach(([a,l],c)=>{t.setColor("#8b5e34"),t.box(a-1.6,0,l-1,a+1.6,1,l+1,{faces:"nsewt"});for(let[u,f]of[[-1.5,-.9],[1.4,-.9],[-1.5,.8],[1.4,.8]])t.box(a+u,1,l+f,a+u+.1,2.4,l+f+.1,{faces:"nsew"});t.setColor(Di[c%Di.length]),t.box(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2),this.collision.add(new he(a-1.6,0,l-1,a+1.6,1,l+1)),this.collision.add(new he(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2))});for(let a=-240;a<270;a+=30)for(let l of[8.5,-8.5]){if(!this.onPlateau(a,l))continue;t.setColor("#5b4636"),t.box(a-.08,9,l-.08+(l>0?-2.2:0),a+.08,9.16,l+.08+(l>0?0:2.2),{faces:"nsewtb"});let c=l>0?l-2.2:l+2.2;t.setColor("#e63946"),t.quad([a,9,c],[a,9,c+(l>0?1.1:-1.1)],[a,6.6,c+(l>0?1.1:-1.1)],[a,6.6,c]),t.setColor("#ffd166"),t.quad([a+.01,9,c+(l>0?.55:-.55)],[a+.01,9,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?.55:-.55)])}}buildOuterHouses(){let t=this.r,e=0,n=0;for(this.outerHouses=[];e<55&&n<2e3;){n++;let i=(t()-.5)*2*370,r=(t()<.5?-1:1)*(130+t()*110),o=t()<.3?375+t()*5:i,a=10+t()*10,l=9+t()*6,c=o-a/2,u=r-l/2,f=o+a/2,h=r+l/2,d=!0;for(let[E,S]of[[c,u],[f,u],[c,h],[f,h]])(Math.abs(jn(E,S))>.01||ro(E,S)||oo(E,S)<30)&&(d=!1);for(let[E,S]of[[-110,-130],[-30,130],[175,-130],[380,0]])Math.hypot(o-E,r-S)<26&&(d=!1);for(let E of this.outerHouses)Math.abs(E[0]-o)<(a+E[2])/2+6&&Math.abs(E[1]-r)<(l+E[3])/2+6&&(d=!1);if(!d)continue;this.outerHouses.push([o,r,a,l]),e++;let x=(2+Math.floor(t()*2))*3.1,m=.8,g=new Nt(Dl[Math.floor(t()*Dl.length)]),y=a/Math.max(1,Math.round(a/3.4)),v=l/Math.max(1,Math.round(l/3.4));this.b.facade.setColor(g),this.b.facade.box(c,0,u,f,x,h,{su:y,suz:v,sv:3.1,ux0:c,uz0:u,faces:"nsew"}),this.b.roof.setColor(Nl[Math.floor(t()*Nl.length)]);let _=this.b.roof.gableRoof(c,u,f,h,x,m,"z",.6);this.b.facade.gableEnds(c,u,f,h,x,m,"z",v,3.1,0),this.collision.add(new he(c,0,u,f,_,h,{roof:{axis:"z",center:r,half:l/2,eave:x,slope:m},tag:"house"})),this.spots.roof.push(new A(o,_,r))}}buildTrees(){let t=this.r,e=[],n=0;for(;e.length<420&&n<6e3;){n++;let p=(t()-.5)*2*410,x=(t()-.5)*2*290,m=jn(p,x),g=oo(p,x);if(g<17||ro(p,x)&&g>25&&!(p<-262)||p<-262&&Math.abs(x)<60&&ro(p,x)&&t()<.6)continue;let y=!0;for(let v of this.outerHouses)Math.abs(v[0]-p)<v[2]/2+3&&Math.abs(v[1]-x)<v[3]/2+3&&(y=!1);for(let[v,_,E,S]of[[-110,-95,8,40],[-30,95,8,40],[337,0,40,8],[175,-95,6,40]])Math.abs(p-v)<E&&Math.abs(x-_)<S&&(y=!1);y&&e.push([p,m,x,.8+t()*.7])}let i=new Bt(.25,.4,3,6);i.translate(0,1.5,0);let r=new un(2.6,1);r.translate(0,4.6,0);let o=new Ge(i,new fe({color:"#7a5434"}),e.length),a=new Ge(r,new fe({color:"#ffffff",flatShading:!0}),e.length),l=new oe,c=new He,u=new A,f=new A,h=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"],d=new Nt;e.forEach(([p,x,m,g],y)=>{f.set(p,x-.2,m),u.set(g,g,g),c.setFromAxisAngle(new A(0,1,0),t()*6.28),l.compose(f,c,u),o.setMatrixAt(y,l),a.setMatrixAt(y,l),a.setColorAt(y,d.set(h[y%h.length])),this.collision.add(new he(p-.4*g,x-1,m-.4*g,p+.4*g,x+3*g,m+.4*g))}),o.castShadow=a.castShadow=!0,a.receiveShadow=!0,this.scene.add(o,a)}finishMeshes(){for(let t of Object.keys(this.b)){let e=new N(this.b[t].build(),this.mat[t]);e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e)}this.b=null}update(t,e,n){this.waterTex.offset.x=n*.05%1,this.waterTex.offset.y=Math.sin(n*.3)*.02;for(let i of this.clouds)i.position.x+=t*4,i.position.x>1300&&(i.position.x=-1300);this.sun.position.copy(e).add(this.sunOffset),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grassField&&this.grassField.update(e,n)}isInWater(t,e,n){return Fn?e<Ie+.1&&Fn.isWater(t,n):e<Ie+.1&&oo(t,n)<17}};function GM(s,t,e,n,i,r){let o=Ch(r*101+7),a=22,l=48,c=[2,3,5,7,11].map(G=>[G,(o()-.5)*(i==="moench"?.08:.22),o()*Math.PI*2]),u=Math.hypot(s,t),f=[-s/u,-t/u],h=[-f[1],f[0]],d=i==="jungfrau"?1.7:i==="moench"?1.35:i==="eiger"?1.25:1.2+o()*.5,p=(G,V)=>{let ct=Math.cos(V),J=Math.sin(V),rt;i==="moench"?rt=Math.pow(Math.cos(G*Math.PI/2),1.25):i==="jungfrau"?(rt=Math.pow(1-G,1.05)*(1-.18*Math.max(0,J)*G),rt=Math.max(rt,.82*Math.pow(Math.max(0,1-Math.hypot(G*J+.45,G*ct)/.55),.9))):i==="eiger"?(rt=Math.pow(1-G,.95),rt*=1-.32*Math.max(0,ct)*Math.min(1,G*1.6),rt*=1+.18*Math.max(0,-J)*G):rt=Math.pow(1-G,1.15+o()*.01);let mt=0;for(let[Ft,Et,O]of c)mt+=Et*Math.sin(Ft*V+O);return Math.max(0,rt*(1+mt*G))},x=[],m=[],g=[],y=[],v=(G,V,ct,J)=>{x.push(s+h[0]*G+f[0]*V,ct,t+h[1]*G+f[1]*V),m.push(1,1,1),y.push(J)};v(0,0,n-30,0);for(let G=1;G<=a;G++){let V=G/a;for(let ct=0;ct<l;ct++){let J=ct/l*Math.PI*2,rt=e*V*(1+.12*Math.sin(3*J+r)*V);v(Math.sin(J)*rt*d,Math.cos(J)*rt,n*p(V,J)-30,Math.cos(J))}}for(let G=0;G<l;G++)g.push(0,1+(G+1)%l,1+G);for(let G=1;G<a;G++)for(let V=0;V<l;V++){let ct=1+(G-1)*l+V,J=1+(G-1)*l+(V+1)%l,rt=ct+l,mt=J+l;g.push(ct,J,rt,J,mt,rt)}let _=new xe;_.setAttribute("position",new Qt(x,3)),_.setIndex(g),_.computeVertexNormals();let E=_.attributes.normal,S=_.attributes.position,M=new A(-.4,.8,.45).normalize(),b=new Nt("#f7faff"),D=new Nt("#8a90a0"),P=new Nt("#5a6070"),U=new Nt("#86a67c"),k=new Nt("#bcd0e6"),Y=i==="moench"?.25:i==="jungfrau"?.3:i==="eiger"?.55:.45,I=new Nt;for(let G=0;G<S.count;G++){let V=(S.getY(G)+30)/n,ct=E.getY(G),J=ct<(i==="eiger"?.7:.5),rt=i==="eiger"&&y[G]>.3;V>Y+(J?.2:0)+(rt?.25:0)+(o()-.5)*.1?I.copy(b):V<.1?I.copy(U):I.copy(J||rt?P:D);let mt=.6+.4*Math.max(0,E.getX(G)*M.x+ct*M.y+E.getZ(G)*M.z);I.multiplyScalar(mt).lerp(k,.3),m[G*3]=I.r,m[G*3+1]=I.g,m[G*3+2]=I.b}_.setAttribute("color",new Qt(m,3));let K=new N(_,new ye({vertexColors:!0,fog:!1}));return K.userData.noToon=!0,K}function VM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Hf=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function WM(s){let t=(n,i)=>{let r=Math.sin(n*127.1+i*311.7+s*.001)*43758.5453;return r-Math.floor(r)},e=(n,i)=>{let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=a*a*(3-2*a),u=l*l*(3-2*l),f=t(r,o),h=t(r+1,o),d=t(r,o+1),p=t(r+1,o+1);return(f*(1-c)+h*c)*(1-u)+(d*(1-c)+p*c)*u};return(n,i)=>{let r=0,o=.5,a=1;for(let l=0;l<4;l++)r+=e(n*a,i*a)*o,a*=2.03,o*=.5;return r/.9375}}var XM=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2},Ph=s=>{if(XM(s)>=0)return s;let t=[];for(let e=s.length-2;e>=0;e-=2)t.push(s[e],s[e+1]);return t},ts=(s,t,e,n,i=0)=>{let r=Math.cos(i),o=Math.sin(i),a=[];for(let[l,c]of[[-e,-n],[e,-n],[e,n],[-e,n]])a.push(+(s+l*r-c*o).toFixed(2),+(t+l*o+c*r).toFixed(2));return Ph(a)},qM=(s,t,e,n,i,r)=>{let o=i-e,a=r-n,l=o*o+a*a||1,c=Math.max(0,Math.min(1,((s-e)*o+(t-n)*a)/l));return Math.hypot(s-e-o*c,t-n-a*c)},Uf={x:390,z:270};function Ff(s,t={}){let e=!!t.selenit,n=VM(s),i=WM(s%1e5),r=Uf.x,o=Uf.z,a=(n()-.5)*140;e&&(a=(a<0?-1:1)*(175+Math.abs(a)*.3));let l=30+n()*40,c=.006+n()*.004,u=n()*6.28,f=10+n()*15,h=.017+n()*.01,d=n()*6.28,p=22,x=L=>a+l*Math.sin(L*c+u)+f*Math.sin(L*h+d),m=(L,z)=>{let Z=l*c*Math.cos(L*c+u)+f*h*Math.cos(L*h+d);return Math.abs(z-x(L))/Math.sqrt(1+Z*Z)},g=(L,z)=>Math.max(0,i(L/170+11,z/170+7)*46-16),y=[];for(let L=0;L<800&&y.length<6;L++){let z=(n()-.5)*2*(r-90),Z=(n()-.5)*2*(o-80);m(z,Z)<p+70||e&&Math.hypot(z,Z)<190||y.some(at=>Math.hypot(at.x-z,at.z-Z)<185)||y.push({x:z,z:Z,R:55+n()*25,h:Math.min(6,g(z,Z))})}let v=null,_=-1;for(let L=0;L<600;L++){let z=(n()-.5)*2*(r-70),Z=(n()-.5)*2*(o-70);if(m(z,Z)<p+80||y.some(F=>Math.hypot(F.x-z,F.z-Z)<F.R+90)||e&&Math.hypot(z,Z)<170)continue;let at=g(z,Z);at>_&&(_=at,v={x:z,z:Z,h:Math.min(18,at)})}v||(v={x:r-120,z:-o+110,h:6});let E=[...y.map(L=>({x:L.x,z:L.z,R:L.R+10,h:L.h})),{x:v.x,z:v.z,R:52,h:v.h}],S=e?{x:0,z:0,h:Math.min(5,g(0,0))}:null;S&&E.push({x:0,z:0,R:45,h:S.h});let M=(L,z)=>{let Z=g(L,z);Z*=Hf(p+4,p+70,m(L,z));for(let F of E){let T=Math.hypot(L-F.x,z-F.z);T<F.R+45&&(Z=F.h+(Z-F.h)*Hf(F.R,F.R+45,T))}let at=Math.max(Math.abs(L)-r,Math.abs(z)-o,0);return Z+(at<40?at*.9:36+(at-40)*.1)},b=[],D=[],P=[],U=[],k=[],Y=[];e&&Y.push([0,0,40]);let I=[],K=(L,z,Z)=>Y.every(([at,F,T])=>Math.hypot(at-L,F-z)>T+Z)&&I.every(([at,F,T,$,et])=>qM(L,z,at,F,T,$)>Z*.75+et/2+.6),G=(L,z,Z)=>{D.push([z,0,0,L.map(at=>+at.toFixed(2)),Z]);for(let at=0;at+3<L.length;at+=2)I.push([L[at],L[at+1],L[at+2],L[at+3],z])},V=(L,z,Z,at,F)=>{let T=Math.hypot(at,F)/2;if(!K(L,z,T)||m(L,z)<p+12)return!1;Y.push([L,z,T]);let $=5+n()*3.5+(n()<.2?3:0);return b.push([$,0,5,ts(L,z,at/2,F/2,Z)]),!0};y.forEach((L,z)=>{G([L.x-13,L.z,L.x+13,L.z],10,"Dorfplatz"),G([L.x,L.z-13,L.x,L.z+13],10,"Dorfplatz"),G([L.x-13,L.z-13*.6,L.x+13,L.z-13*.6],8,"Dorfplatz"),G([L.x-13,L.z+13*.6,L.x+13,L.z+13*.6],8,"Dorfplatz"),U.push([+(L.x+5).toFixed(1),+(L.z+5).toFixed(1)]),Y.push([L.x,L.z,14]);let at=4+Math.floor(n()*3),F=n()*6.28;L.lanes=[];for(let Q=0;Q<at;Q++){let tt=F+Q/at*6.28+(n()-.5)*.4,It=[];for(let wt=13;wt<=L.R+8;wt+=12)It.push(L.x+Math.cos(tt)*wt+(n()-.5)*2,L.z+Math.sin(tt)*wt+(n()-.5)*2);G(It,5,"Gasse"),L.lanes.push([tt,It])}let T=[],$=L.R*.62;for(let Q=0;Q<=18;Q++){let tt=Q/18*6.28;T.push(L.x+Math.cos(tt)*$,L.z+Math.sin(tt)*$)}G(T,4.5,"Ringgasse");for(let[Q,tt]of L.lanes)for(let It=21;It<L.R;It+=11+n()*4)for(let wt of[1,-1]){let At=7+n()*4,R=6.5+n()*3.5,w=2.5+1.2+R/2,B=L.x+Math.cos(Q)*It-Math.sin(Q)*w*wt,q=L.z+Math.sin(Q)*It+Math.cos(Q)*w*wt;V(B,q,Q,At,R)}for(let Q=0;Q<26;Q++){let tt=Q/26*6.28,It=Q%2?1:-1,wt=7+n()*3,At=6.5+n()*3,R=2.25+1.2+At/2;V(L.x+Math.cos(tt)*($+R*It),L.z+Math.sin(tt)*($+R*It),tt+Math.PI/2,wt,At)}for(let Q=0;Q<30;Q++){let tt=n()*6.28,It=L.R*(.8+n()*.3),wt=L.x+Math.cos(tt)*It,At=L.z+Math.sin(tt)*It;if(K(wt,At,5)){Y.push([wt,At,5]),b.push([17+n()*8,0,1,ts(wt,At,3.2,3.2,tt)]),L.tower=[wt,At];break}}let et=[];for(let Q=0;Q<16;Q++){let tt=Q/16*6.28;et.push(L.x+Math.cos(tt)*(L.R+6),L.z+Math.sin(tt)*(L.R+6))}k.push(Ph(et.map(Q=>+Q.toFixed(1)))),L.name=z});{let{x:L,z}=v,Z=34,at=1.6,F=(T,$,et,Q)=>b.push([v.h+11,v.h-2,6,ts(T,$,et,Q)]);F(L,z-Z,Z,at),F(L-Z,z,at,Z),F(L+Z,z,at,Z),F(L-Z/2-3,z+Z,Z/2-3,at),F(L+Z/2+3,z+Z,Z/2-3,at);for(let[T,$]of[[-1,-1],[1,-1],[-1,1],[1,1]])b.push([v.h+19,v.h-2,7,ts(L+T*Z,z+$*Z,4.5,4.5)]);b.push([v.h+26,v.h-2,7,ts(L,z-8,9,9)]),G([L-22,z+14,L+22,z+14],9,"Burghof"),G([L,z+6,L,z+Z+30],6,"Burgweg"),Y.push([L,z,Z+6])}let ct=[...y.map(L=>[L.x,L.z,L.R]),[v.x,v.z+34+30,0]],J=[],rt=[0];for(;rt.length<ct.length;){let L=1/0,z=null;for(let Z of rt)for(let at=0;at<ct.length;at++){if(rt.includes(at))continue;let F=Math.hypot(ct[Z][0]-ct[at][0],ct[Z][1]-ct[at][1]);F<L&&(L=F,z=[Z,at])}J.push(z),rt.push(z[1])}ct.length>3&&J.push([0,ct.length-2]);let mt=[],Ft=(L,z,Z,at,F,T)=>{let $=Math.hypot(Z-L,at-z),et=Math.max(2,Math.round($/4)),Q=-(at-z)/$,tt=(Z-L)/$,It=(n()-.5)*$*.18,wt=n()*6.28,At=[];for(let W=0;W<=et;W++){let nt=W/et,gt=Math.sin(nt*Math.PI)*It+Math.sin(nt*9+wt)*3*Math.sin(nt*Math.PI);At.push([L+(Z-L)*nt+Q*gt,z+(at-z)*nt+tt*gt])}let R=[],w=!1,B=null,q=()=>{if(R.length>=2){let W=[];for(let nt=0;nt<R.length;nt+=2)W.push(...R[nt]);(R.length-1)%2&&W.push(...R[R.length-1]),G(W,F,T)}R=[]};for(let W of At){let nt=m(W[0],W[1])<p+3;if(nt&&!w&&(q(),w=!0),!nt&&w&&(w=!1,B)){let gt=[B[0],B[1],W[0],W[1]];D.push([7,1,1,gt.map(j=>+j.toFixed(2)),"Alte Br\xFCcke"]),mt.push(gt)}nt||(R.push(W),B=W)}q()};for(let[L,z]of J){let[Z,at,F]=ct[L],[T,$,et]=ct[z],Q=Math.hypot(T-Z,$-at),tt=(T-Z)/Q,It=($-at)/Q;Ft(Z+tt*F*.9,at+It*F*.9,T-tt*et*.9,$-It*et*.9,5,"Pfad")}if(!mt.length){let L=(n()-.5)*160;Ft(L,x(L)-110,L+20,x(L+20)+110,6,"Pfad")}for(let L of[1,-1]){let z=[];for(let at=-r+10;at<=r-10;at+=8)z.push(at,x(at)+L*(p+9));let Z=[];for(let at=0;at<z.length;at+=2)K(z[at],z[at+1],1)?Z.push(z[at],z[at+1]):(Z.length>=4&&G(Z,4,"Uferweg"),Z=[]);Z.length>=4&&G(Z,4,"Uferweg")}let Et=[];for(let L=0;L<400&&Et.length<12;L++){let z=(n()-.5)*2*(r-40),Z=(n()-.5)*2*(o-40);if(m(z,Z)<p+20||!K(z,Z,14)||e&&Math.hypot(z,Z)<80)continue;let at=M(z,Z),F=n()*3.14;for(let T=0;T<3+Math.floor(n()*4);T++){let $=z+(n()-.5)*18,et=Z+(n()-.5)*18;n()<.55?b.push([at+3+n()*7,at-2,6,ts($,et,1.1,1.1,F)]):b.push([at+2+n()*3.5,at-2,6,ts($,et,4+n()*3,.8,F+(n()<.5?0:1.57))])}Y.push([z,Z,14]),Et.push([z,Z])}let O=[];for(let L=0;L<300&&O.length<14;L++){let z=(n()-.5)*2*r,Z=(n()-.5)*2*o,at=28+n()*45;if(m(z,Z)<p+10||e&&Math.hypot(z,Z)<60+at||y.some(T=>Math.hypot(T.x-z,T.z-Z)<T.R+at)||Math.hypot(v.x-z,v.z-Z)<60+at)continue;let F=[];for(let T=0;T<14;T++){let $=T/14*6.28,et=at*(.7+n()*.4);F.push(+(z+Math.cos($)*et).toFixed(1),+(Z+Math.sin($)*et).toFixed(1))}P.push(Ph(F)),O.push([z,Z,at])}let ft=[],St=[];for(let L=-560;L<=560;L+=8)ft.push(L,+(x(L)-p).toFixed(2)),St.push(L,+(x(L)+p).toFixed(2));let _t=[[...ft,...(()=>{let L=[];for(let z=St.length-2;z>=0;z-=2)L.push(St[z],St[z+1]);return L})()]],pt=[...y].sort((L,z)=>Math.hypot(L.x,L.z)-Math.hypot(z.x,z.z)),bt=L=>pt[L%pt.length],$t=(L,z,Z)=>{let at=Math.hypot(L,z)||1;return[L-L/at*Z,z-z/at*Z]},Ht=(L,z,Z=230,at=100)=>({start:$t(L,z,at),region:{c:[L,z],r:Z},boss:[L,z]}),Ot=mt[Math.floor(mt.length/2)]||[0,x(0)-30,0,x(0)+30],zt=[(Ot[0]+Ot[2])/2,(Ot[1]+Ot[3])/2],lt=Math.abs(zt[0])>150?-zt[0]*.6:zt[0]>0?zt[0]-200:zt[0]+200,Tt=Et.length?Et[Math.floor(n()*Et.length)]:[0,0],xt=O.length?O.reduce((L,z)=>z[2]>L[2]?z:L):[0,0],yt=bt(2).tower||[bt(2).x,bt(2).z],vt=[Ht(bt(0).x,bt(0).z),{...Ht(zt[0],zt[1],240,90),start:(()=>{let L=Ot[0]-Ot[2],z=Ot[1]-Ot[3],Z=Math.hypot(L,z)||1;return[zt[0]+L/Z*75,zt[1]+z/Z*75]})()},Ht(bt(1).x,bt(1).z,220),e?{...Ht(0,0,240,70)}:Ht(yt[0],yt[1],230),Ht(lt,x(lt)+p+9,300),Ht(Tt[0],Tt[1],260,110),Ht(xt[0],xt[1],260,110),Ht(v.x,v.z+20,300,140)];return{style:"fantasy",seed:s,buildings:b,roads:D,water:_t,green:P,village:k,tram:[],fountains:U,names:{},credit:"",terrain:M,riverDist:m,riverZ:x,riverHW:p,castle:v,villages:y,anchors:vt,selenit:S}}var Fl=["#ff5964","#ffe74c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6","#ffffff"],Bl=class{constructor(t){this.max=2500;let e=new Ke(.22,.14);this.mesh=new Ge(e,new fe({side:be}),this.max),this.mesh.instanceMatrix.setUsage(Bs),this.mesh.frustumCulled=!1,t.add(this.mesh),this.p=[];let n=new Nt;for(let i=0;i<this.max;i++)this.p.push({alive:!1,pos:new A,vel:new A,rot:new sn,spin:new A,life:0,kind:0,scale:1,grow:0}),this.mesh.setColorAt(i,n.set(Fl[i%Fl.length]));this.next=0,this.puffMax=400,this.puffMesh=new Ge(new un(.5,1),new fe({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}),this.puffMax),this.puffMesh.instanceMatrix.setUsage(Bs),this.puffMesh.frustumCulled=!1,t.add(this.puffMesh),this.puffs=[];for(let i=0;i<this.puffMax;i++)this.puffs.push({alive:!1,pos:new A,vel:new A,life:0,max:1,size:1,grav:0}),this.puffMesh.setColorAt(i,n.set("#ffffff"));this.nextPuff=0,this._m=new oe,this._q=new He,this._s=new A,this._zero=new oe().makeScale(0,0,0);for(let i=0;i<this.max;i++)this.mesh.setMatrixAt(i,this._zero);for(let i=0;i<this.puffMax;i++)this.puffMesh.setMatrixAt(i,this._zero)}confetti(t,e=80,n=9,i=null){let r=new Nt;for(let o=0;o<e;o++){let a=this.next;this.next=(this.next+1)%this.max;let l=this.p[a];l.alive=!0,l.pos.copy(t);let c=Math.random()*Math.PI*2,u=Math.random()*.9+.1;l.vel.set(Math.cos(c)*n*u,n*(.5+Math.random()*.9),Math.sin(c)*n*u),l.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),l.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),l.life=3+Math.random()*2,l.scale=1+Math.random()*.8,i?this.mesh.setColorAt(a,r.set(i[o%i.length])):this.mesh.setColorAt(a,r.set(Fl[Math.random()*Fl.length|0]))}this.mesh.instanceColor.needsUpdate=!0}puff(t,e,n=1,i=.6,r="#ffffff",o=0){let a=this.nextPuff;this.nextPuff=(this.nextPuff+1)%this.puffMax;let l=this.puffs[a];l.alive=!0,l.pos.copy(t),l.vel.copy(e),l.life=i,l.max=i,l.size=n,l.grav=o,this.puffMesh.setColorAt(a,new Nt(r)),this.puffMesh.instanceColor.needsUpdate=!0}dust(t,e=6,n="#e8e0cc"){for(let i=0;i<e;i++)this.puff(t,new A((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),.4+Math.random()*.4,.5,n)}splash(t){for(let e=0;e<14;e++)this.puff(t,new A((Math.random()-.5)*4,4+Math.random()*5,(Math.random()-.5)*4),.25+Math.random()*.3,.9,"#bff3ff",14)}update(t,e){let n=this._m,i=this._q,r=this._s;for(let o=0;o<this.max;o++){let a=this.p[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.mesh.setMatrixAt(o,this._zero);continue}a.vel.y-=9*t,a.vel.multiplyScalar(1-2.2*t),a.vel.x+=Math.sin(a.life*7+o)*3*t,a.pos.addScaledVector(a.vel,t);let l=e(a.pos.x,a.pos.z,a.pos.y);a.pos.y<l+.02&&(a.pos.y=l+.02,a.vel.set(0,0,0),a.spin.multiplyScalar(.8)),a.rot.x+=a.spin.x*t,a.rot.y+=a.spin.y*t,a.rot.z+=a.spin.z*t,i.setFromEuler(a.rot);let c=a.scale*Math.min(1,a.life*2);r.set(c,c,c),n.compose(a.pos,i,r),this.mesh.setMatrixAt(o,n)}this.mesh.instanceMatrix.needsUpdate=!0,i.identity();for(let o=0;o<this.puffMax;o++){let a=this.puffs[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.puffMesh.setMatrixAt(o,this._zero);continue}a.vel.y-=a.grav*t,a.vel.multiplyScalar(1-1.5*t),a.pos.addScaledVector(a.vel,t);let l=a.life/a.max,c=a.size*(.4+(1-l)*1.2)*Math.min(1,l*3);r.set(c,c,c),n.compose(a.pos,i,r),this.puffMesh.setMatrixAt(o,n)}this.puffMesh.instanceMatrix.needsUpdate=!0}};var Be={kiesel:{name:"Kiesel",icon:"\u{1FAA8}",color:"#b5b5b5",trail:null,desc:"unbegrenzt"},eis:{name:"Eisstein",icon:"\u{1F9CA}",color:"#9be7ff",trail:"#d8f6ff",desc:"friert 2 s ein"},klebe:{name:"Klebestein",icon:"\u{1F36F}",color:"#f2a33a",trail:"#ffd08a",desc:"halb so schnell"},magnet:{name:"Magnetstein",icon:"\u{1F9F2}",color:"#e63946",trail:"#ff9aa2",desc:"zielsuchend"}},Ni=["kiesel","eis","klebe","magnet"],Bf=2,Of=1,zf=6,kf=28,Gf=5;var YM=4.5,Gs=14,$M=18;function Vf(s,t,e,n,i=Gs){let r=t.x,o=t.z,a=Math.hypot(r,o);if(e!==0&&a>.01){let l=e*$M;t.x+=-o/a*l*n,t.z+=r/a*l*n;let c=Math.hypot(t.x,t.z);t.x*=a/c,t.z*=a/c}t.y-=i*n,s.addScaledVector(t,n)}var Ol=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.list=[],this.stoneGeo=new ce(.11,8,6),this.stoneMat=new Ut({color:"#b5b5b5",roughness:.8}),this.foamGeo=new ce(.26,12,8),this.foamMats=["#ff70a6","#ff9f1c","#c77dff","#70d6ff"].map(r=>new Ut({color:r,roughness:.6})),this.trailGeo=new xe,this.kindMats={};for(let r of Object.keys(Be))this.kindMats[r]=new Ut({color:Be[r].color,roughness:r==="eis"?.1:.7,emissive:r==="kiesel"?"#000000":Be[r].color,emissiveIntensity:.35});this.energyGeo=new vn(.06,.7,2,6),this.energyGeo.rotateX(Math.PI/2),this.energyMats={blitz:new ye({color:"#bff8ff"}),pistolR:new ye({color:"#ff7be3"}),pistolL:new ye({color:"#7ff0ff"}),hyper:new ye({color:"#ffd84a"}),mini:new ye({color:"#ffb347"})},this.homing=null,this.assist=null}spawn(t,e,n,i=0,r=Gs){let o=t==="player",a=new N(o?this.stoneGeo:this.foamGeo,o?this.stoneMat:this.foamMats[Math.random()*this.foamMats.length|0]);a.castShadow=!0,a.position.copy(e),this.scene.add(a);let l={owner:t,pos:e.clone(),vel:n.clone(),curve:i,grav:r,mesh:a,life:6,start:e.clone(),dead:!1,trailT:0,damage:1};return this.list.push(l),o&&this.newPlayer&&this.newPlayer.push(l),l}setEnergy(t,e,n){t.energyMat=e,t.mesh.geometry=this.energyGeo,t.mesh.material=this.energyMats[e],t.mesh.castShadow=!1,t.energy=!0,t.bounces=n,t.life=1.4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setNet(t){this.netGeo||(this.netGeo=new un(.35,1),this.netMat=new ye({color:"#e8d49a",wireframe:!0})),t.mesh.geometry=this.netGeo,t.mesh.material=this.netMat,t.mesh.castShadow=!1,t.rocket=!0,t.net=!0,t.life=3,t.trailColor="#e8d49a"}setGrenade(t,e){this.grenadeGeo||(this.grenadeGeo=new ce(.16,10,8),this.grenadeGeo.scale(1,1.2,1),this.grenadeMat=new fe({color:"#4f6b2e"})),t.mesh.geometry=this.grenadeGeo,t.mesh.material=this.grenadeMat,t.rocket=!0,t.grenade=!0,t.fuse=e,t.bounces=6,t.life=e,t.trailColor="#ffd166"}setRocket(t){this.rocketGeo||(this.rocketGeo=new vn(.09,.45,3,8),this.rocketGeo.rotateX(Math.PI/2),this.rocketMat=new ye({color:"#ff7bf2"})),t.mesh.geometry=this.rocketGeo,t.mesh.material=this.rocketMat,t.mesh.castShadow=!1,t.rocket=!0,t.trailColor="#d9d4cc",t.life=4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setFart(t){this.fartGeo||(this.fartGeo=new ce(.32,10,8),this.fartMat=new fe({color:"#9bd65a",emissive:"#4f7a1e",emissiveIntensity:.4,transparent:!0,opacity:.85})),t.mesh.geometry=this.fartGeo,t.mesh.material=this.fartMat,t.mesh.castShadow=!1,t.fart=!0,t.trailColor="#b5e07a"}setStone(t,e){t.stone=e,t.mesh.material=this.kindMats[e],e!=="kiesel"&&(t.mesh.scale.setScalar(1.4),t.trailColor=Be[e].trail)}update(t,e){let i=t/4;for(let r of this.list){if(r.dead)continue;r.life-=t;let o=r.stone==="magnet"&&this.homing,a=!o&&r.owner==="player"&&this.assist;if(o||a){let l=o?this.homing(r):this.assist(r);if(l){let c=r.vel.length(),u=r.vel.clone().normalize(),f=l.clone().sub(r.pos).normalize(),h=u.angleTo(f),d=(o?Gf:YM)*t;if(h>1e-4){let p=Math.min(1,d/h);u.lerp(f,p).normalize(),r.vel.copy(u.multiplyScalar(c))}}}for(let l=0;l<4&&!r.dead;l++){let c=r.pos.x,u=r.pos.y,f=r.pos.z;if(Vf(r.pos,r.vel,r.curve,i,r.grav),e(r)){r.dead=!0;break}let h=this.world.collision,d=r.pierce?null:h.pointBlocked(r.pos.x,r.pos.y,r.pos.z);if(d&&r.bounces>0&&d.tag!=="trampoline"){let p=h.pointBlocked(r.pos.x,u,f),x=h.pointBlocked(c,r.pos.y,f),m=h.pointBlocked(c,u,r.pos.z);p&&(r.vel.x=-r.vel.x),x&&(r.vel.y=-r.vel.y),m&&(r.vel.z=-r.vel.z),!p&&!x&&!m&&r.vel.multiplyScalar(-1),r.grenade&&(r.vel.multiplyScalar(.45),r.vel.length()<1.5&&(r.vel.set(0,0,0),r.grav=0)),r.pos.set(c,u,f),r.bounces--,r.mesh.lookAt(r.pos.clone().add(r.vel)),Math.random()<.5&&this.particles.puff(r.pos,new A(0,.5,0),.12,.25,"#bff8ff");continue}if(d){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.dust(r.pos,5),r.owner==="player"&&this.audio.thud(0),d.tag==="trampoline"&&d.data&&(d.data.mesh.userData.wobble=1);break}if(r.pos.y<Ie&&this.world.isInWater(r.pos.x,r.pos.y,r.pos.z)){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.splash(new A(r.pos.x,Ie,r.pos.z));break}}if(r.life<=0&&!r.dead&&(r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r)),r.mesh.position.copy(r.pos),!r.energy&&r.owner==="player"&&(r.curve!==0||r.sniper||r.trailColor)&&(r.trailT-=t,r.trailT<=0)){r.trailT=r.sniper?.008:.03;let l=r.sniper?"#ffffff":r.trailColor||(r.curve>0?"#ffd166":"#8ecae6");this.particles.puff(r.pos,new A(0,.3,0),r.sniper?.08:r.fart?.35:r.rocket?.3:.12,r.sniper?.25:r.fart?.7:r.rocket?.8:.35,l)}}for(let r=this.list.length-1;r>=0;r--)this.list[r].dead&&(this.scene.remove(this.list[r].mesh),this.list.splice(r,1))}clear(){for(let t of this.list)this.scene.remove(t.mesh);this.list.length=0}},zl=class{constructor(t){this.n=70,this.dots=new Ge(new ce(.07,6,4),new ye({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!0}),this.n),this.dots.frustumCulled=!1,this.dots.instanceMatrix.setUsage(Bs);let e=new Nt;for(let n=0;n<this.n;n++)this.dots.setColorAt(n,e.set("#ffffff"));t.add(this.dots),this.ring=new N(new ui(.55,.8,32),new ye({color:"#ffe74c",transparent:!0,opacity:.9,side:be,depthTest:!1})),this.ring.renderOrder=5,t.add(this.ring),this.visible=!1,this.m=new oe,this.zero=new oe().makeScale(0,0,0),this.hitEnemy=null,this.setVisible(!1)}setVisible(t){this.visible=t,this.dots.visible=t,this.ring.visible=t}update(t,e,n,i,r,o,a=Gs){let l=t.clone(),c=e.clone(),u=1/60,f=0,h=0,d=null;this.hitEnemy=null;let p=new Nt,x=1/4;for(h=0;h<300;h++){for(let y=0;y<4;y++)Vf(l,c,n,u*x,a);let m=r(l);if(m){d=l.clone(),this.hitEnemy=m;break}if(i.collision.pointBlocked(l.x,l.y,l.z)||l.y<Ie&&i.isInWater(l.x,l.y,l.z)){d=l.clone();break}if(h%3===0&&f<this.n){let v=((h/3-o*8)%4+4)%4<1?1.5:1;this.m.makeScale(v,v,v).setPosition(l),this.dots.setMatrixAt(f,this.m),this.dots.setColorAt(f,p.set(n===0?"#ffffff":n>0?"#ffd166":"#8ecae6")),f++}}for(let m=f;m<this.n;m++)this.dots.setMatrixAt(m,this.zero);if(this.dots.instanceMatrix.needsUpdate=!0,this.dots.instanceColor&&(this.dots.instanceColor.needsUpdate=!0),d){this.ring.visible=this.visible,this.ring.position.copy(d);let m=i.collision.groundAt(d.x,d.z,d.y+.3,.5).h;Math.abs(m-d.y)<.5?(this.ring.position.y=m+.08,this.ring.rotation.set(-Math.PI/2,0,0)):this.ring.lookAt(t),this.ring.material.color.set(this.hitEnemy?"#ff3d3d":"#ffe74c");let g=this.hitEnemy?1.3+Math.sin(o*12)*.2:1;this.ring.scale.set(g,g,g)}else this.ring.visible=!1;return d}};function Vs(s){return new Ut({color:s,roughness:.32,metalness:0})}function Ue(s,t=.75,e={}){return new Ut({color:s,roughness:t,...e})}function lo(s,t,e){let n=new ee;return n.position.set(s,t,e),n}function Wf(){let s=new ee,t=new ee;s.add(t);let e=Ue("#f1c27d",.6),n=Ue("#1f5fbf",.85),i=Ue("#ffcd00",.6),r=Ue("#6b5a45"),o=Ue("#4a3020",.7),a=Ue("#f0cf6a",.75),l=Ue("#5a3a22",.6),c=Ue("#e0b84a",.3,{metalness:.7}),u=Ue("#123f8c",.9,{side:be}),f=St=>{let _t=lo(St,.9,0),pt=new N(new vn(.11,.42,4,8),r);pt.position.y=-.33;let bt=new N(new Bt(.13,.14,.36,10),o);bt.position.y=-.7;let $t=new N(new ce(.13,10,8),o);$t.scale.set(1,.6,1.4),$t.position.set(0,-.84,.08);let Ht=new N(new Me(.14,.035,6,14),o);return Ht.rotation.x=Math.PI/2,Ht.position.y=-.52,_t.add(pt,bt,$t,Ht),_t},h=f(-.14),d=f(.14),p=new N(new Bt(.28,.34,.66,16),n);p.position.y=1.28;let x=new N(new Bt(.35,.46,.34,16,1,!0),n);x.position.y=.86;let m=new N(new Me(.46,.025,6,24),i);m.rotation.x=Math.PI/2,m.position.y=.69;let g=new N(new Me(.2,.05,8,18),i);g.rotation.x=Math.PI/2,g.position.y=1.6;let y=new N(new Bt(.355,.355,.09,16),l);y.position.y=1;let v=new N(new Yt(.12,.1,.04),c);v.position.set(0,1,.35);let _=new N(new Yt(.16,.18,.12),l);_.position.set(-.3,.9,.18),_.rotation.y=-.5;let E=new N(new Yt(.07,.8,.02),l);E.position.set(0,1.3,.3),E.rotation.z=.7;let S=St=>{let _t=lo(St,1.52,0),pt=new N(new vn(.09,.3,4,8),n);pt.position.y=-.2;let bt=new N(new vn(.075,.26,4,8),e);bt.position.y=-.48;let $t=new N(new ce(.09,10,8),l);return $t.position.y=-.66,_t.add(pt,bt,$t),_t},M=S(-.38),b=S(.38),D=new N(new ce(.27,20,16),e);D.position.y=1.88,D.scale.set(1,1.05,1);let P=new N(new ce(.29,18,12,0,Math.PI*2,0,Math.PI*.52),a);P.position.set(0,1.9,-.02),P.rotation.x=-.25;let U=new N(new ce(.27,14,10),a);U.scale.set(1,1,.7),U.position.set(0,1.84,-.1);let k=new Ve(.07,.22,6),Y=[];for(let St=-2;St<=2;St++){let _t=new N(k,a);_t.position.set(St*.08,2.08,.2),_t.rotation.set(1.9,0,St*.25),Y.push(_t)}let I=new ye({color:"#2a1d14"}),K=new N(new ce(.035,8,6),I),G=K.clone();K.position.set(-.095,1.9,.245),G.position.set(.095,1.9,.245);let V=new Yt(.09,.02,.02),ct=new N(V,a),J=new N(V,a);ct.position.set(-.095,1.96,.245),J.position.set(.095,1.96,.245);let rt=new N(new ce(.035,8,6),e);rt.position.set(0,1.85,.27);let mt=new N(new Me(.05,.012,4,10,Math.PI),I);mt.position.set(0,1.79,.245),mt.rotation.z=Math.PI;let Ft=new Ke(.5,.85,2,6);Ft.translate(0,-.42,0);let Et=new N(Ft,u),O=lo(0,1.62,-.3);O.add(Et),O.rotation.x=.12;let ft=new N(new ce(.16,10,8),l);return ft.position.set(.25,.95,-.3),t.add(h,d,p,x,m,g,y,v,_,E,M,b,D,P,U,...Y,K,G,ct,J,rt,mt,O,ft),s.traverse(St=>{St.isMesh&&(St.castShadow=!0)}),s.userData={inner:t,legL:h,legR:d,armL:M,armR:b,cape:O,flashMats:[n,e]},s}function Xf(s={}){let t=new ee,e=new ee;t.add(e);let n=Ue(s.skin||"#e9b48f",.6),i=Ue(s.cloth||"#5d6b3f",.85),r=Ue(s.pants||"#3d4530",.85),o=Ue("#2b2420",.7),a=Ue(s.helmet||"#56603a",.55),l=Ue("#3a2c1e",.7),c=I=>{let K=lo(I,.62,0),G=new N(new vn(.1,.34,4,8),r);G.position.y=-.26;let V=new N(new Yt(.2,.16,.3),o);return V.position.set(0,-.56,.05),K.add(G,V),K},u=c(-.13),f=c(.13),h=new N(new Bt(.25,.27,.62,12),i);h.position.y=.95;let d=new N(new Bt(.275,.275,.08,12),l);d.position.y=.68;let p=I=>{let K=lo(I,1.2,0),G=new N(new vn(.075,.36,4,8),i);G.position.y=-.24;let V=new N(new ce(.08,8,6),Ue("#3a3a32",.8));return V.position.y=-.48,K.add(G,V),K},x=p(-.36),m=p(.36);x.rotation.z=-.35,m.rotation.z=.35;let g=new N(new Bt(.08,.09,.12,8),n);g.position.y=1.31;let y=new N(new ce(.21,16,12),n);y.scale.set(1,1.08,1),y.position.y=1.5;let v=new ye({color:"#1d1d1d"}),_=new N(new ce(.03,8,6),v),E=_.clone();_.position.set(-.075,1.53,.19),E.position.set(.075,1.53,.19);let S=new N(new Yt(.2,.025,.02),Ue("#3a2a1e"));S.position.set(0,1.585,.2);let M=new ee,b=new N(new ce(.25,16,10,0,Math.PI*2,0,Math.PI/2),a),D=new N(new Bt(.3,.3,.035,18),a);if(M.add(b,D),M.position.y=1.6,s.plume){let I=new N(new Ve(.07,.35,8),Ue(s.plume,.6));I.position.y=.38,M.add(I)}let P=new ee,U=new N(new Bt(.035,.035,.3,8),Ue("#2f2f2f",.8)),k=new N(new vn(.08,.45,4,10),Ue(s.foam||"#ff7b3a",.7));k.position.y=-.36,P.add(U,k),P.position.set(0,-.56,.12),P.rotation.x=1.25,m.add(P),e.add(u,f,h,d,x,m,g,y,_,E,S,M);let Y=(s.chambers||[]).map(I=>{let K=new Ut({color:I.color||"#c9b26b",roughness:.3}),G=new N(new ce(I.r*.92,20,14),K);G.position.set(I.pos[0],I.pos[1]+.15,I.pos[2]),G.scale.set(1,.95,.85);let V=new N(new Me(I.r*.9,I.r*.08,6,24),Ue("#2b2b2b",.5));return V.rotation.x=Math.PI/2,G.add(V),e.add(G),{mesh:G,mat:K,local:new A(I.pos[0],I.pos[1]+.15,I.pos[2]),r:I.r,hp:I.hp||1,maxHp:I.hp||1,alive:!0,wobble:0}});return t.traverse(I=>{I.isMesh&&(I.castShadow=!0)}),t.userData={inner:e,legL:u,legR:f,armL:x,armR:m,hat:M,chambers:Y,flashMats:Y.map(I=>I.mat)},t}function qf(s="#ffbe0b"){let t=new ee,e=new N(new Me(1.6,.45,12,32),Vs(s));e.rotation.x=Math.PI/2,e.scale.set(1.5,1,1),e.position.y=.45;let n=new N(new Bt(1.7,1.7,.1,24),Vs("#333333"));n.scale.set(1.5,1,1),n.position.y=.15;let i=new N(new Me(1.6,.47,6,32,Math.PI*2),Vs("#ffffff"));return i.rotation.x=Math.PI/2,i.scale.set(1.5,1,.15),i.position.y=.45,t.add(e,n,i),t.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),t}function Yf(){let s=new ee,t=new N(new ce(4,28,18),Vs("#c77dff"));t.scale.set(2.4,1,1),t.position.y=6;let e=new N(new Me(4.02,.25,8,40),Vs("#ffe74c"));e.rotation.y=Math.PI/2,e.position.y=6;let n=Vs("#ff70a6");for(let[r,o]of[[0,0],[0,Math.PI/2]]){let a=new N(new Yt(2.5,3.2,.3),n);a.position.set(-9,6,0),a.rotation.x=o,s.add(a)}let i=new N(new Yt(3.2,.9,2),Ue("#8b5e34"));i.position.y=.45,s.add(t,e,i);for(let r of[-1.4,1.4])for(let o of[-.9,.9]){let a=new xe().setFromPoints([new A(r,.9,o),new A(r*1.5,2.5,o*1.5)]);s.add(new Xi(a,new bi({color:"#333"})))}return s.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),s.userData={hull:t},s}function $f(s,t=1){return new Ut({color:s,emissive:s,emissiveIntensity:t,roughness:.3})}function Zf(){let s=new ee,t=new Ut({color:"#8a5a2b",roughness:.8}),e=new Ut({color:"#8fd14f",roughness:.4}),n=new Ut({color:"#c9a227",metalness:.7,roughness:.3}),i=new N(new Bt(.08,.11,.6,12,1,!0),t);i.rotation.x=Math.PI/2,i.position.z=.3,i.material.side=be;let r=new N(new Me(.1,.025,6,14),n);r.position.z=.6;let o=new N(new ce(.17,14,10),e);o.scale.set(1,.85,1.2),o.position.z=-.08;let a=new N(new Me(.11,.02,6,14),n);a.position.z=.03;let l=new N(new Yt(.06,.16,.08),t);return l.position.set(0,-.14,.12),l.rotation.x=-.3,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function Kf(){let s=new ee,t=new Ut({color:"#ffd54a",metalness:.8,roughness:.25,emissive:"#7a5600",emissiveIntensity:.4}),e=new Ut({color:"#ffffff",emissive:"#7df9ff",emissiveIntensity:2.2}),n=new N(new Yt(.1,.13,.36),t);n.position.z=.1;let i=new N(new Bt(.04,.05,.3,10),t);i.rotation.x=Math.PI/2,i.position.set(0,.02,.38);let r=new N(new Bt(.03,.03,.32,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.075,.12);let o=["#ff4d6d","#ffd23f","#4cd964","#3ec5ff","#b06bff"].map((l,c)=>{let u=new N(new Me(.06,.012,6,14),new Ut({color:l,emissive:l,emissiveIntensity:1.5}));return u.position.set(0,.02,.27+c*.05),u}),a=new N(new Yt(.07,.18,.09),t);return a.position.set(0,-.12,-.02),a.rotation.x=-.25,s.add(n,i,r,...o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function kl(){return{shell:new Ut({color:"#1c1f2b",metalness:.6,roughness:.3}),gold:new Ut({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),glow:new Ut({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8})}}function Ih(s=!1){let t=new ee,{shell:e,gold:n}=kl(),i=s?new Ut({color:"#ff8a2a",emissive:"#ff4a00",emissiveIntensity:1.8}):kl().glow,r=new N(new Yt(.1,.15,.7),e);r.position.z=.1;let o=new N(new Bt(.03,.04,1.4,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.1);let a=new N(new Yt(.1,.07,.16),n);a.position.set(0,.02,1.82);let l=new N(new Bt(.065,.065,.55,14),e);l.rotation.x=Math.PI/2,l.position.set(0,.17,.12);let c=new N(new Nn(.062,16),i);c.position.set(0,.17,.4);let u=[-.12,.36].map(g=>{let y=new N(new Me(.07,.014,6,16),n);return y.position.set(0,.17,g),y}),f=[-.055,.055].map(g=>{let y=new N(new Yt(.012,.02,.65),i);return y.position.set(g,0,.1),y}),h=[.7,1,1.3].map(g=>{let y=new N(new Me(.045,.012,6,14),n);return y.position.set(0,.02,g),y}),d=new N(new Yt(.09,.16,.36),e);d.position.set(0,-.02,-.4);let p=new N(new Yt(.1,.18,.04),n);p.position.set(0,-.02,-.6);let x=new N(new Yt(.07,.17,.09),e);x.position.set(0,-.14,-.05),x.rotation.x=-.25;let m=[-1,1].map(g=>{let y=new N(new Bt(.012,.012,.3,5),e);return y.position.set(g*.06,-.13,.62),y.rotation.z=g*.35,y});if(t.add(r,o,a,l,c,...u,...f,...h,d,p,x,...m),s){let g=new N(new Bt(.11,.11,.14,14),i);g.rotation.z=Math.PI/2,g.position.set(0,-.13,.22);let y=new N(new Ve(.05,.12,10),i);y.rotation.x=Math.PI/2,y.position.set(0,.02,1.96),t.add(g,y)}return t.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),t}function Jf(){let s=new ee,{shell:t,gold:e,glow:n}=kl(),i=new N(new Bt(.1,.1,1.2,14),t);i.rotation.x=Math.PI/2,i.position.z=.25;let r=new N(new Bt(.13,.1,.16,14),e);r.rotation.x=Math.PI/2,r.position.z=.88;let o=new N(new Me(.115,.02,6,18),n);o.position.z=.96;let a=new N(new Ve(.08,.28,12),n);a.rotation.x=Math.PI/2,a.position.z=1.08;let l=new N(new Bt(.1,.14,.14,14),e);l.rotation.x=Math.PI/2,l.position.z=-.38;let c=[0,.3,.6].map(h=>{let d=new N(new Me(.105,.015,6,18),n);return d.position.z=h,d}),u=new N(new Yt(.05,.1,.16),t);u.position.set(.11,.1,.35);let f=new N(new Yt(.07,.17,.09),t);return f.position.set(0,-.17,.05),f.rotation.x=-.25,s.add(i,r,o,a,l,...c,u,f),s.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),s}function jf(){let s=new ee,t=new Ut({color:"#e8542a",roughness:.5}),e=new Ut({color:"#26282c",roughness:.6}),n=new Ut({color:"#9aa0a8",metalness:.5,roughness:.4}),i=new N(new Yt(.9,.42,1.3),t);i.position.y=.36;let r=new N(new Yt(.8,.05,1.1),e);r.position.y=.6;let o=new N(new Bt(.26,.26,.3,16),e);o.rotation.z=Math.PI/2,o.position.set(.55,.36,.1);let a=[0,1,2,3].map(x=>{let m=new N(new Yt(.04,.5,.06),n);return m.position.set(.62+x*0,.36,-.12+x*.12),m}),l=new N(new Me(.22,.03,6,20),n);l.rotation.y=Math.PI/2,l.position.set(-.47,.36,.05);let c=new ee;c.position.set(-.47,.36,.05),c.rotation.y=Math.PI/2;for(let x=0;x<5;x++){let m=new N(new Yt(.05,.36,.02),e);m.rotation.z=x/5*Math.PI,c.add(m)}let u=new N(new Bt(.11,.14,1.3,14),t);u.rotation.x=Math.PI/2-.5,u.position.set(0,.22,-1.1);let f=new N(new Bt(.13,.11,.12,14),e);f.rotation.x=Math.PI/2-.5,f.position.set(0,-.05,-1.65);let h=new N(new Me(.2,.035,6,14,Math.PI),e);h.position.set(0,.62,.55),h.rotation.y=Math.PI/2;let d=new N(new ce(.06,8,6),e);d.position.set(-.47,.55,.45);let p=new N(new Yt(.3,.16,.35),n);return p.position.set(.3,.12,.45),s.add(i,r,o,...a,l,c,u,f,h,d,p),s.userData.fan=c,s.userData.nozzleLocal=new A(0,-.1,-1.7),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Qf(){let s=new ee,t=new Ut({color:"#5d6470",metalness:.8,roughness:.3}),e=new Ut({color:"#7a4a28",roughness:.6}),n=new Ut({color:"#d4a537",metalness:.7,roughness:.3}),i=new N(new Yt(.07,.12,.26),t);i.position.z=.02;let r=new N(new Bt(.025,.025,.42,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.03,.34);let o=new N(new Bt(.065,.065,.12,6),t);o.rotation.x=Math.PI/2,o.position.set(0,0,.08);let a=new N(new Yt(.012,.03,.02),n);a.position.set(0,.07,.53);let l=new N(new Yt(.06,.18,.08),e);l.position.set(0,-.12,-.08),l.rotation.x=-.35;let c=new N(new Yt(.02,.05,.04),t);return c.position.set(0,.07,-.1),s.add(i,r,o,a,l,c),s.userData.drum=o,s.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),s}function tp(){let s=new ee,t=new Ut({color:"#3d7a4a",roughness:.6}),e=new Ut({color:"#2a2d33",roughness:.5}),n=new Ut({color:"#d9c38a",roughness:.9}),i=new N(new Yt(.14,.18,.5),t);i.position.z=.05;let r=new N(new Bt(.09,.09,.5,12),e);r.rotation.x=Math.PI/2,r.position.set(0,.03,.45);let o=new N(new Bt(.2,.1,.2,12,1,!0),e);o.rotation.x=Math.PI/2,o.position.set(0,.03,.78);let a=new N(new ce(.16,8,6),new ye({color:"#d9c38a",wireframe:!0}));a.position.set(0,.03,.8);let l=new N(new Yt(.07,.17,.09),e);l.position.set(0,-.15,-.05),l.rotation.x=-.25;let c=new N(new Me(.1,.025,6,14),n);return c.position.set(0,.03,.3),s.add(i,r,o,a,l,c),s.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),s}function ep(){let s=new ee,t=new Ut({color:"#2f5fb0",roughness:.7}),e=new Ut({color:"#c9ccd2",metalness:.7,roughness:.3}),n=new Ut({color:"#ffcf4a",emissive:"#a87400",emissiveIntensity:.3}),i=new N(new Bt(.55,.55,.07,28),t),r=new N(new Me(.55,.045,8,32),e);r.rotation.x=Math.PI/2;let o=new N(new ce(.14,16,10,0,Math.PI*2,0,Math.PI/2),e);o.position.y=.035,s.add(i,r,o);for(let a=0;a<8;a++){let l=a/8*Math.PI*2,c=new N(new Yt(.06,.02,.22),n);c.position.set(Math.sin(l)*.3,.045,Math.cos(l)*.3),c.rotation.y=l,s.add(c)}return s.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),s}function Lh(s=!1){let t=new ee,e=s?kl():null,n=e?e.shell:new Ut({color:"#2b2f36",metalness:.7,roughness:.3}),i=e?e.gold:new Ut({color:"#8d96a3",metalness:.8,roughness:.25}),r=e?e.glow:new Ut({color:"#ff8a1f",emissive:"#ff6a00",emissiveIntensity:.6}),o=new N(new Yt(.2,.22,.5),n);o.position.z=.05;let a=new N(new Yt(.16,.18,.22),r);a.position.set(-.16,-.04,0);let l=new N(new Me(.08,.018,6,14,Math.PI),n);l.position.set(0,.13,.05),l.rotation.y=Math.PI/2;let c=new N(new Yt(.07,.17,.09),n);c.position.set(0,-.16,-.08),c.rotation.x=-.25;let u=new ee;u.position.z=.3;for(let f=0;f<6;f++){let h=f/6*Math.PI*2,d=new N(new Bt(.022,.022,.8,8),i);d.rotation.x=Math.PI/2,d.position.set(Math.cos(h)*.06,Math.sin(h)*.06,.4),u.add(d)}for(let f of[.1,.55,.78]){let h=new N(new Bt(.095,.095,.05,14),n);h.rotation.x=Math.PI/2,h.position.z=f,u.add(h)}return t.add(o,a,l,c,u),t.userData.spin=u,t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}function np(){let s=new ee,t=new Ut({color:"#1c1f2b",metalness:.6,roughness:.3}),e=new Ut({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),n=new Ut({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8}),i=new N(new Yt(.11,.16,.62),t);i.position.z=.12;let r=new N(new Bt(.035,.045,1,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,.9);let o=new N(new Bt(.06,.05,.12,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.42);let a=[.55,.75,.95].map(x=>{let m=new N(new Me(.055,.014,6,16),n);return m.position.set(0,.02,x),m}),l=new N(new Bt(.05,.05,.42,12),t);l.rotation.x=Math.PI/2,l.position.set(0,.15,.12);let c=new N(new Nn(.048,14),n);c.position.set(0,.15,.335);let u=new N(new Yt(.012,.02,.55),e);u.position.set(-.058,0,.12);let f=u.clone();f.position.x=.058;let h=new N(new Yt(.09,.14,.3),t);h.position.set(0,-.03,-.32);let d=new N(new Yt(.07,.17,.09),t);d.position.set(0,-.14,-.02),d.rotation.x=-.25;let p=new N(new Yt(.06,.16,.1),n);return p.position.set(0,-.13,.2),s.add(i,r,o,...a,l,c,u,f,h,d,p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function ip(){let s=new ee,t=new Ut({color:"#e9eef5",metalness:.4,roughness:.25}),e=new Ut({color:"#202833",metalness:.6,roughness:.35}),n=$f("#3ee8ff",1.4),i=new N(new Yt(.16,.2,.75),t);i.position.z=.15;let r=new N(new Yt(.1,.06,.6),e);r.position.set(0,.13,.15);let o=new N(new Bt(.05,.065,.5,12),e);o.rotation.x=Math.PI/2,o.position.z=.75;let a=new N(new Me(.085,.022,8,18),n);a.position.z=.62;let l=a.clone();l.position.z=.78;let c=a.clone();c.position.z=.94;let u=new N(new Yt(.012,.05,.6),n);u.position.set(-.085,0,.15);let f=u.clone();f.position.x=.085;let h=new N(new Bt(.06,.06,.2,12),n);h.position.set(0,-.15,.05);let d=new N(new Yt(.08,.2,.1),e);d.position.set(0,-.14,-.12),d.rotation.x=-.3;let p=new N(new Yt(.12,.16,.3),t);return p.position.set(0,-.03,-.35),s.add(i,r,o,a,l,c,u,f,h,d,p),s.userData.muzzle=new A(0,0,1.02),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Dh(s="#ff4fd8"){let t=new ee,e=new Ut({color:"#f2f4f8",metalness:.4,roughness:.25}),n=new Ut({color:"#232a35",metalness:.6,roughness:.35}),i=$f(s,1.5),r=new N(new Yt(.1,.13,.36),e);r.position.z=.1;let o=new N(new Bt(.035,.045,.12,10),i);o.rotation.x=Math.PI/2,o.position.z=.32;let a=new N(new Me(.06,.015,8,16),i);a.position.z=.22;let l=new N(new Yt(.012,.05,.28),i);l.position.set(0,.085,.1);let c=new N(new Yt(.07,.16,.09),n);return c.position.set(0,-.11,-.02),c.rotation.x=-.25,t.add(r,o,a,l,c),t.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),t}function sp(){let s=new ee,t=new Ut({color:"#2b2f3a",metalness:.5,roughness:.4}),e=new Ut({color:"#c9a227",metalness:.8,roughness:.3}),n=new Ut({color:"#c7b6ff",emissive:"#8b5cff",emissiveIntensity:1.6,metalness:.3,roughness:.2}),i=new N(new Bt(.03,.035,1.7,8),t);i.rotation.x=Math.PI/2,i.position.z=.55;let r=new N(new ce(.05,10,8),e);r.position.z=-.3;let o=new N(new Bt(.05,.05,.1,10),e);o.rotation.x=Math.PI/2,o.position.z=1.38;let a=new N(new Me(.42,.045,6,20,Math.PI*.62),n);return a.scale.set(1,1,.35),a.rotation.set(0,Math.PI/2,0),a.position.set(0,-.42,1.38),s.add(i,r,o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function rp(){let s=new ee,t=new Ut({color:"#dfe6ee",metalness:.85,roughness:.25}),e=new Ut({color:"#c9a227",metalness:.7,roughness:.35}),n=new Ut({color:"#2f6f9f",roughness:.8}),i=new N(new Bt(.035,.035,.2,8),n);i.rotation.x=Math.PI/2;let r=new N(new ce(.05,10,8),e);r.position.z=-.12;let o=new N(new Yt(.3,.05,.05),e);o.position.z=.11;let a=new N(new Yt(.07,.018,.85),t);a.position.z=.56;let l=new N(new Ve(.05,.14,4),t);return l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.scale.set(1,1,.26),l.position.z=1.05,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function op(){let s=new ee,t=new Ut({color:"#8a5a2b",roughness:.8}),e=new N(new Bt(.035,.04,.28,8),t);e.position.y=-.14;let n=new N(new Bt(.03,.035,.24,8),t);n.position.set(-.07,.09,0),n.rotation.z=.5;let i=n.clone();i.position.x=.07,i.rotation.z=-.5,s.add(e,n,i);let r=new A(-.13,.19,0),o=new A(.13,.19,0),a=new xe().setFromPoints([r,new A(0,.19,0),o]),l=new Xi(a,new bi({color:"#ff3d7f",linewidth:2}));s.add(l);let c=new N(new ce(.06,8,6),new Ut({color:"#5b3a1e"}));c.position.set(0,.19,0),s.add(c);let u=new N(new ce(.07,8,6),new Ut({color:"#9c9c9c",roughness:.9}));return c.add(u),s.userData={band:l,bandGeo:a,pouch:c,tipL:r,tipR:o,stone:u},s.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),s}function ap(s,t){let e=s.userData,n=-.05-t*.55;e.pouch.position.set(0,.19-t*.05,n);let i=e.bandGeo.attributes.position.array;i[3]=0,i[4]=.19-t*.05,i[5]=n,e.bandGeo.attributes.position.needsUpdate=!0,e.stone.visible=t>.02}function lp(s){let t=new ee,e=[];for(let _=0;_<=24;_++){let E=_/24,S=E*Math.PI,M=Math.max(Math.sin(S)*6.2*(.7+.3*E),E<.35?1:.01),b=-Math.cos(S)*7.5;e.push(new Pt(M,b))}let n=new Dr(e,32),i=new N(n,new Ut({map:pf(s),roughness:.55,side:be}));i.position.y=13.5,t.add(i);let r=new Ut({map:Al(),roughness:.9}),o=new N(new Yt(2.4,1.2,2.4),r);o.position.y=.6,t.add(o);let a=new N(new Me(1.7,.1,6,4),new Ut({color:"#6b4423"}));a.rotation.x=Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=1.2,t.add(a);let l=new bi({color:"#4a3b2a"});for(let[_,E]of[[-1.15,-1.15],[1.15,-1.15],[1.15,1.15],[-1.15,1.15]]){let S=new xe().setFromPoints([new A(_,1.2,E),new A(_*1.8,6.4,E*1.8)]);t.add(new Xi(S,l))}let c=new N(new Bt(.35,.35,.5,12),new Ut({color:"#9aa0a6",metalness:.7,roughness:.3}));c.position.y=4.2,t.add(c);let u=new N(new Ve(.4,1.6,10),new ye({color:"#ffb703",transparent:!0,opacity:.85}));u.position.y=5.2,u.visible=!1,t.add(u);let f=ZM(1.3);f.position.set(0,1,-1.6),t.add(f);let h=f.userData.fan,d=new Ut({color:"#4a5560",metalness:.8,roughness:.35}),p=new ee;p.position.set(0,1.45,1.35);let x=new N(new Bt(.28,.34,.3,14),d),m=new ee;m.position.y=.25;let g=new N(new Bt(.13,.17,1.6,14),d);g.rotation.x=Math.PI/2,g.position.z=.7;let y=new N(new Me(.16,.05,8,16),new Ut({color:"#ffd23f",metalness:.6,roughness:.4}));y.position.z=1.5;let v=new N(new ce(.24,12,10),d);return m.add(g,y,v),p.add(x,m),t.add(p),t.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),t.userData={env:i,flame:u,blower:f,fan:h,cannon:p,cannonPitch:m,muzzleLocal:new A(0,0,1.6),nozzleLocal:new A(0,1,-5.2)},t}function cp(){let s=new Ti;s.moveTo(0,-.35),s.bezierCurveTo(-.1,-.2,-.45,-.05,-.4,.18),s.bezierCurveTo(-.35,.4,-.08,.4,0,.22),s.bezierCurveTo(.08,.4,.35,.4,.4,.18),s.bezierCurveTo(.45,-.05,.1,-.2,0,-.35);let t=new Lr(s,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});t.center();let e=new N(t,new Ut({color:"#ff2e63",roughness:.3,emissive:"#5a0010"}));e.castShadow=!0;let n=new ee;return n.add(e),e.position.y=1,e.scale.setScalar(1.3),n}function ZM(s=1){let t=new ee,e=new Ut({color:"#d7261e",roughness:.45}),n=new Ut({color:"#1e1e1e",roughness:.5}),i=new Ut({color:"#3a3a3a",roughness:.6}),r=new N(new Yt(.5,.55,.9),e),o=new N(new Bt(.33,.33,.52,20),e);o.rotation.z=Math.PI/2,o.position.set(0,-.08,.15);let a=new N(new Bt(.2,.2,.54,16),i);a.rotation.z=Math.PI/2,a.position.copy(o.position);let l=new N(new Me(.28,.06,8,16,Math.PI*1.1),e);l.rotation.y=Math.PI/2,l.position.set(0,.25,.35);let c=new N(new Bt(.07,.07,.36,10),n);c.rotation.x=Math.PI/2,c.position.set(0,.52,.38);let u=new N(new Yt(.42,.18,.5),n);u.position.set(0,-.36,.42);let f=new N(new Bt(.1,.15,2.2,16),n);f.rotation.x=Math.PI/2,f.position.z=-1.5;let h=new N(new Bt(.17,.17,.12,16),n);h.rotation.x=Math.PI/2,h.position.z=-.45;let d=new N(new Me(.11,.03,6,16),n);d.position.z=-2.6;let p=new N(new Yt(.56,.3,.05),new Ut({color:"#555"}));return p.rotation.y=Math.PI/2,p.position.copy(o.position),t.add(r,o,a,l,c,u,f,h,d,p),t.scale.setScalar(s),t.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),t.userData={fan:p,nozzle:new A(0,0,-2.7)},t}function hp(){let s=new ee,t=new Ut({color:"#2b1a12",roughness:.5}),e=new Ut({color:"#d4a537",metalness:.6,roughness:.3}),n=new Ut({color:"#c9ccd2",metalness:.8,roughness:.3}),i=()=>{let c=new ee,u=new N(new Bt(.035,.04,.42,10),t),f=new N(new Bt(.043,.043,.03,10),e);return f.position.y=.19,c.add(u,f),c},r=i();r.rotation.x=Math.PI/2,r.position.z=.06;let o=new ee;o.position.z=.29;let a=new N(new Bt(.008,.008,.14,4),n);a.rotation.x=Math.PI/2,a.position.z=.07;let l=i();return l.rotation.x=Math.PI/2,l.position.z=.35,o.add(a,l),s.add(r,o),s.userData.spin=o,s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function up(){let s=new ee,t=new Ut({color:"#ffcf4a",metalness:.8,roughness:.25,emissive:"#7a5200",emissiveIntensity:.3}),e=new Ut({color:"#3a2a10",roughness:.5}),n=new ye({color:"#fff6a0"}),i=new N(new Yt(.07,.11,.34),t);i.position.z=.1;let r=new N(new Bt(.03,.03,.18,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,.33);let o=new N(new Yt(.06,.17,.08),e);o.position.set(0,-.12,-.03),o.rotation.x=-.3;let a=new Ti;for(let u=0;u<10;u++){let f=u%2?.035:.08,h=u/10*Math.PI*2+Math.PI/2,d=Math.cos(h)*f,p=Math.sin(h)*f;u?a.lineTo(d,p):a.moveTo(d,p)}let l=new N(new Hr(a),n);l.position.set(.04,.02,.1),l.rotation.y=Math.PI/2;let c=l.clone();return c.position.x=-.04,c.rotation.y=-Math.PI/2,s.add(i,r,o,l,c),s.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),s}var KM=30,JM=10.5,jM=9.5,QM=48,tv=64,ho=.3,ev=.45,nv=2.2,Nh=.55,co=class{constructor(t,e,n,i){this.world=e,this.audio=n,this.particles=i,this.model=Wf(),t.add(this.model),this.sling=op(),this.model.userData.armR.add(this.sling),this.sling.position.set(0,-.72,.06),this.sword=rp(),this.model.userData.armR.add(this.sword),this.sword.position.set(0,-.72,.08),this.sword.rotation.x=.52,this.weapon="sword",this.rifle=ip(),this.rifle.position.set(0,-.7,.02),this.rifle.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rifle),this.hyper=np(),this.hyper.position.set(0,-.7,.02),this.hyper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hyper),this.fartGun=Zf(),this.fartGun.position.set(0,-.7,.04),this.fartGun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.fartGun),this.hsniper=Ih(),this.hsniper.position.set(0,-.7,.02),this.hsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hsniper),this.bsniper=Ih(!0),this.bsniper.position.set(0,-.7,.02),this.bsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.bsniper),this.rpg=Jf(),this.rpg.position.set(0,-.7,.02),this.rpg.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rpg),this.giga=Kf(),this.giga.position.set(0,-.7,.04),this.giga.rotation.x=Math.PI/2,this.model.userData.armR.add(this.giga),this.minigun=Lh(),this.minigun.position.set(0,-.7,.02),this.minigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.minigun),this.hminigun=Lh(!0),this.hminigun.position.set(0,-.7,.02),this.hminigun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hminigun),this.miniSpin=0,this.revolver=Qf(),this.revolver.position.set(0,-.7,.04),this.revolver.rotation.x=Math.PI/2,this.model.userData.armR.add(this.revolver),this.netgun=tp(),this.netgun.position.set(0,-.7,.02),this.netgun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.netgun),this.nunchaku=hp(),this.nunchaku.position.set(0,-.7,.02),this.nunchaku.rotation.x=Math.PI/2,this.model.userData.armR.add(this.nunchaku),this.spistol=up(),this.spistol.position.set(0,-.7,.02),this.spistol.rotation.x=Math.PI/2,this.model.userData.armR.add(this.spistol),this.netT=0,this.shieldMesh=ep(),this.shieldMesh.position.set(0,-.72,.12),this.shieldMesh.scale.setScalar(1.15),this.shieldMesh.rotation.x=Math.PI,this.model.userData.armL.add(this.shieldMesh),this.shieldMesh.visible=!1,this.shield=!1,this.pistolR=Dh("#ff4fd8"),this.pistolL=Dh("#3ee8ff");for(let[r,o]of[[this.pistolR,"armR"],[this.pistolL,"armL"]])r.position.set(0,-.7,.04),r.rotation.x=Math.PI/2,this.model.userData[o].add(r);this.scythe=sp(),this.model.userData.armR.add(this.scythe),this.scythe.position.set(0,-.72,.06),this.scythe.rotation.x=.4,this.dashT=0,this.fireT=0,this.swingT=0,this.maxHearts=6,this.pos=new A,this.vel=new A,this.reset(new A,0)}reset(t,e){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.grounded=!1,this.jumps=0,this.hearts=this.maxHearts,this.hurtT=0,this.regenT=0,this.swimming=!1,this.dashT=0,this.prone=!1,this.balloon=null,this.animT=0,this.dizzy=0,this.squash=0,this.model.visible=!0,this.model.rotation.set(0,e,0),this.model.userData.inner.scale.set(1,1,1)}get alive(){return this.hearts>0}center(t=new A){return t.set(this.pos.x,this.pos.y+1.2,this.pos.z)}handPos(t=new A){return this.sling.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.sling.matrixWorld).add(new A(0,.2,0))}hit(t=1){return this.hurtT>0||this.hearts<=0?!1:(this.hearts=Math.max(0,this.hearts-t),this.hurtT=1,this.squash=1,!0)}dash(t,e,n,i){this.vel.set(t,Math.max(this.vel.y,e),n),this.dashT=i,this.grounded=!1,this.jumps=1,this.squash=.5}heal(t=1){this.hearts=Math.min(this.maxHearts,this.hearts+t)}update(t,e,n,i,r){let o=this.model.userData;if(this.hurtT>0&&(this.hurtT-=t),this.hearts<=0){this.dizzy+=t;let P=this.dizzy;this.model.rotation.y+=t*Math.max(0,10-P*6),this.model.rotation.x=Math.min(Math.PI/2,Math.max(0,P-1.2)*3),Math.random()<.3&&this.particles.puff(new A(this.pos.x+Math.sin(P*8)*.5,this.pos.y+2.3,this.pos.z+Math.cos(P*8)*.5),new A(0,.5,0),.12,.5,"#ffe74c"),this.model.position.copy(this.pos);return}if(this.balloon||this.ride){this.crouch=!1,this.grounded=!0,this.vel.set(0,0,0),this.animatePose(t,0,i,r,n);return}let a=-Math.sin(n),l=-Math.cos(n),c=Math.cos(n),u=-Math.sin(n),f=c*e.moveX+a*e.moveY,h=u*e.moveX+l*e.moveY,d=Math.hypot(f,h);d>1&&(f/=d,h/=d);let p=e.sprint?14:9;this.prone&&(this.swimming||!this.grounded)&&(this.prone=!1),(i||r>0)&&(p=6.5),this.swimming&&(p=4.5),this.prone&&(p=2.2),this.shield&&(p=Math.min(p,5)),this.crouch=!!e.crouch&&!this.swimming&&!this.prone,this.crouch&&(p=Math.min(p,3.5)),this.netT>0&&(this.netT-=t,p=0,e={...e,jump:!1});let x=this.grounded||this.swimming?45:14,m=f*p,g=h*p;if(this.dashT>0)this.dashT-=t,Math.random()<.6&&this.particles.puff(this.pos.clone().add(new A(0,1,0)),new A(0,.2,0),.3,.35,"#b7a3ff");else{let P=Math.hypot(this.vel.x,this.vel.z)>p+1?x*.45:x;this.vel.x+=Math.max(-P*t,Math.min(P*t,m-this.vel.x)),this.vel.z+=Math.max(-P*t,Math.min(P*t,g-this.vel.z))}e.jump&&this.prone&&(this.prone=!1,e={...e,jump:!1}),e.jump&&(this.grounded||this.swimming?(this.vel.y=this.swimming?8:JM,this.grounded=!1,this.jumps=1,this.audio.jump()):this.jumps<2&&(this.vel.y=jM,this.jumps=2,this.audio.jump(),this.particles.dust(this.pos,6,"#ffffff"))),this.swimming||(this.vel.y-=KM*t);let y=this.vel.y,v=this.pos.x,_=this.pos.y,E=this.pos.z,S=this.crouch&&this.grounded&&this.vel.y<=0;if(this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-415,Math.min(415,this.pos.x)),this.pos.z=Math.max(-295,Math.min(295,this.pos.z)),this.world.collision.resolveCylinder(this.pos,ev,nv,this.vel,Nh),S){let P=this.world.collision,U=(k,Y)=>{let I=P.groundAt(k,Y,_,Nh).h;return I<_-.7?!1:!(I<Ie&&this.world.isInWater(k,Ie-.3,Y))};U(this.pos.x,this.pos.z)||(U(this.pos.x,E)?(this.pos.z=E,this.vel.z=0):U(v,this.pos.z)?(this.pos.x=v,this.vel.x=0):(this.pos.x=v,this.pos.z=E,this.vel.x=0,this.vel.z=0))}let M=this.grounded,b=this.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y,Nh),D=M?.6:.02;if(this.vel.y<=0&&this.pos.y<=b.h+D?(this.pos.y=b.h,b.collider&&b.collider.tag==="trampoline"?(this.vel.y=e.jumpHeld?tv:QM,this.grounded=!1,this.jumps=1,this.audio.boing(),b.collider.data.mesh.userData.wobble=1,this.squash=.8):(!M&&y<-8&&(this.audio.land(),this.particles.dust(this.pos,5),this.squash=Math.min(1,-y/30)),this.vel.y=0,this.grounded=!0,this.jumps=0)):this.pos.y>b.h+D&&(this.grounded=!1),this.swimming=!1,this.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)){let P=Ie-.9;if(this.pos.y<P+.3){!this.wasSwimming&&this.vel.y<-4&&(this.particles.splash(new A(this.pos.x,Ie,this.pos.z)),this.audio.splash(0)),this.swimming=!0,this.pos.y+=(P+Math.sin(this.animT*3)*.08-this.pos.y)*Math.min(1,t*6),this.vel.y<0&&(this.vel.y*=.8);let[U,k]=Ul(this.pos.x,this.pos.z);this.pos.x+=U*t,this.pos.z+=k*t,this.grounded=!1,this.jumps=0}}this.wasSwimming=this.swimming,i||r>0||this.prone?this.yaw=gi(this.yaw,n+Math.PI,Math.min(1,t*18)):d>.1&&(this.yaw=gi(this.yaw,Math.atan2(f,h),Math.min(1,t*12))),this.animatePose(t,Math.hypot(this.vel.x,this.vel.z),i,r,n)}animatePose(t,e,n,i,r){let o=this.model.userData;this.animT+=t*(2+e*1.6);let a=this.grounded&&!this.balloon?Math.sin(this.animT)*Math.min(1,e/6)*.9:0;o.legL.rotation.x=a,o.legR.rotation.x=-a,o.armL.rotation.x=-a*.6,!this.grounded&&!this.swimming&&!this.balloon&&(o.legL.rotation.x=-.5,o.legR.rotation.x=.3);let l=this.weapon==="blitz"||this.weapon==="pistols"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="minigun"||this.weapon==="hmini"||this.weapon==="bsniper"||this.weapon==="revolver"||this.weapon==="netgun"||this.weapon==="spistol";if(this.sword.visible=this.weapon==="sword",this.scythe.visible=this.weapon==="scythe",this.sling.visible=this.weapon!=="sword"&&this.weapon!=="scythe"&&this.weapon!=="nunchaku"&&!l,this.rifle.visible=this.weapon==="blitz",this.hyper.visible=this.weapon==="ear",this.fartGun.visible=this.weapon==="fart",this.giga.visible=this.weapon==="giga",this.hsniper.visible=this.weapon==="hsniper",this.rpg.visible=this.weapon==="rpg",this.minigun.visible=this.weapon==="minigun",this.hminigun.visible=this.weapon==="hmini",this.bsniper.visible=this.weapon==="bsniper",this.revolver.visible=this.weapon==="revolver",this.netgun.visible=this.weapon==="netgun",this.spistol.visible=this.weapon==="spistol",this.nunchaku.visible=this.weapon==="nunchaku",this.nunchaku.userData.spin.rotation.y+=(this.nunSpin?28:3)*t,this.minigun.userData.spin.rotation.z+=this.miniSpin*t,this.hminigun.userData.spin.rotation.z+=this.miniSpin*t,this.miniSpin=Math.max(0,this.miniSpin-t*40),this.pistolR.visible=this.pistolL.visible=this.weapon==="pistols",this.fireT=Math.max(0,this.fireT-t),this.swingT>0){this.swingT=Math.max(0,this.swingT-t);let d=1-this.swingT/ho,p=d<.25?d/.25:1-(d-.25)/.75*.4;o.armR.rotation.set(-2.7+(d<.25?0:(d-.25)/.75)*2.3-(d<.25?(1-p)*.3:0),0,.25-d*.4)}else this.weapon==="sword"||this.weapon==="scythe"?(o.armR.rotation.set(a*.6-.35,0,.12),o.armL.rotation.z=-.12):l&&(n||this.fireT>0)||this.weapon==="nunchaku"&&this.nunSpin?(o.armR.rotation.set(-Math.PI/2+.05,0,.05),this.weapon==="pistols"?o.armL.rotation.set(-Math.PI/2+.05,0,-.05):o.armL.rotation.set(-Math.PI/2+.3,0,-.45)):n||i>0?(o.armR.rotation.set(-Math.PI/2+.1,0,.1),o.armL.rotation.set(-Math.PI/2+.2,0,-.2)):(o.armR.rotation.set(a*.6,0,.12),o.armL.rotation.z=-.12);this.shieldMesh.visible=this.shield,this.shield&&o.armL.rotation.set(-Math.PI/2+.1,0,-.25);let c=this.prone?1:0;if(this.lieK=(this.lieK||0)+(c-(this.lieK||0))*Math.min(1,t*10),this.crouchK=(this.crouchK||0)+((this.crouch?1:0)-(this.crouchK||0))*Math.min(1,t*12),o.inner.rotation.x=this.lieK*Math.PI/2+this.crouchK*.35,o.inner.position.y=this.lieK*.3-this.crouchK*.25,this.prone){o.armR.rotation.set(-Math.PI+.08,0,.12),o.armL.rotation.set(-Math.PI+.25,0,-.3);let d=Math.sin(this.animT*1.5)*Math.min(1,e/2)*.35;o.legL.rotation.x=d,o.legR.rotation.x=-d}ap(this.sling,i),this.squash=Math.max(0,this.squash-t*4);let u=Math.sin(this.squash*Math.PI)*.18;o.inner.scale.set(1+u,1-u,1+u);let f=this.hurtT>0&&Math.floor(this.hurtT*14)%2===0;for(let d of o.flashMats)d.emissive.setRGB(f?.5:0,f?.4:0,f?.1:0);let h=Math.hypot(this.vel.x,this.vel.z);o.cape.rotation.x=.12+Math.min(.9,h*.08+(this.grounded?0:.4))+Math.sin(this.animT*1.3)*.05,this.model.position.copy(this.pos),this.model.rotation.set(0,this.yaw,0)}};function gi(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*e}var iv=.55,sv=1.4,Ws=["#c9b26b","#d98c3a","#b84a3a","#8a9a5b","#d9c48a","#a3763d","#9b5d8a","#c2563d"],dp=["#56603a","#6b5d3f","#4a5560","#5e4b3a","#3f4a3a"],fp=["#5d6b3f","#7a6a48","#55606b","#6b5440","#4b5a48"],rv={kleinwichtel:{scale:.6,speed:5.2,range:0,cd:[9,9],shots:1,heartMul:.5,stars:1},wichtel:{scale:1,speed:3.2,range:42,cd:[2.2,3.6],shots:1,heartMul:1,stars:1},flitzer:{scale:.8,speed:6.5,range:36,cd:[1.6,2.6],shots:1,heartMul:.7,stars:1},dicker:{scale:1.35,speed:2,range:46,cd:[3,4.2],shots:3,heartMul:1.8,stars:2},spaeher:{scale:.9,speed:3.6,range:70,cd:[1.8,2.8],shots:1,heartMul:.8,stars:2},boss:{scale:2.3,speed:2.6,range:90,cd:[1.1,1.9],shots:5,heartMul:2,stars:10}};function ov(){let s=document.createElement("canvas");s.width=256,s.height=64;let t=new Mn(s);t.colorSpace=De;let e=new Vi(new wi({map:t,transparent:!0,depthTest:!1}));return e.renderOrder=10,e.scale.set(2.4,.6,1),e.userData={c:s,tex:t,last:-1},e}function av(s,t,e){let n=s.userData,i=t*1e3+e;if(n.last===i)return;n.last=i;let r=n.c.getContext("2d");r.clearRect(0,0,256,64);let o=(a,l,c,u)=>{r.beginPath(),r.moveTo(a,l+c*.3),r.bezierCurveTo(a,l,a-c*.5,l,a-c*.5,l+c*.3),r.bezierCurveTo(a-c*.5,l+c*.6,a,l+c*.8,a,l+c),r.bezierCurveTo(a,l+c*.8,a+c*.5,l+c*.6,a+c*.5,l+c*.3),r.bezierCurveTo(a+c*.5,l,a,l,a,l+c*.3),r.fillStyle=u,r.fill(),r.lineWidth=3,r.strokeStyle="#ffffff",r.stroke()};if(e<=8){let l=e*30;for(let c=0;c<e;c++){let u=128-l/2+c*30+13;o(u,14,26,c<Math.ceil(t)?c<Math.floor(t)?"#ff2e63":"#ff9eb5":"rgba(60,60,60,0.5)")}}else{o(80,10,40,"#ff2e63"),r.font="bold 40px sans-serif",r.fillStyle="#ffffff",r.strokeStyle="#000",r.lineWidth=6;let a=`${Math.ceil(t)}/${e}`;r.strokeText(a,108,46),r.fillText(a,108,46)}n.tex.needsUpdate=!0}var Gl=class{constructor(t,e,n,i={}){this.game=t,this.type=e,this.cfg=rv[e],this.isBoss=e==="boss",this.mega=this.isBoss&&!!i.mega;let r=t.scaling;this.damage=r.enemyDamage*(this.isBoss?1.5:e==="dicker"?1.25:e==="kleinwichtel"?.5:1),this.accuracy=r.accuracy;let o=Math.random,a=Math.max(1,Math.round(r.enemyHearts*this.cfg.heartMul)),l;if(this.isBoss){let c=i.chambers||3;l=[{pos:[0,.85,.15],r:.62},{pos:[0,1.05,-.5],r:.5},{pos:[-.62,1.2,0],r:.36},{pos:[.62,1.2,0],r:.36},{pos:[0,2.25,0],r:.33},{pos:[0,.45,-.45],r:.35}].slice(0,c).map((f,h)=>({...f,color:this.mega?["#ffd23f","#2b2b2b"][h%2]:Ws[h*3%Ws.length],hp:a*(this.mega?2:1)}))}else l=[{pos:[0,.82,0],r:.6,hp:a,color:Ws[o()*Ws.length|0]}];this.root=Xf({chambers:l,helmet:this.mega?"#1a1a1a":this.isBoss?"#b8962e":dp[o()*dp.length|0],cloth:this.mega?"#2a2a2e":this.isBoss?"#6b1f2a":fp[o()*fp.length|0],pants:this.mega?"#141416":void 0,plume:this.mega?"#ffd23f":this.isBoss?"#e63946":null,foam:this.mega?"#ff2f2f":void 0}),this.scale=this.cfg.scale*(i.scale||1),this.root.scale.setScalar(this.scale),this.u=this.root.userData,this.chambers=this.u.chambers,this.maxHearts=this.chambers.reduce((c,u)=>c+u.maxHp,0),t.scene.add(this.root),this.ice=new N(new Yt(1.6,2.5,1.6),new Ut({color:"#bdf0ff",transparent:!0,opacity:.45,roughness:.05,metalness:.1})),this.ice.position.y=1.15,this.ice.visible=!1,this.root.add(this.ice),this.frozenT=0,this.slowT=0,this.hp=ov(),t.scene.add(this.hp),this.isBoss&&(this.hp.visible=!1),this.pos=n.clone(),this.home=n.clone(),this.vel=new A,this.yaw=o()*Math.PI*2,this.mode=i.mode||"walk",this.cooldown=1.5+o()*2,this.state="idle",this.t=o()*10,this.flinch=0,this.fleeT=0,this.removed=!1,this.strafe=o()<.5?1:-1,this.minionT=8,this.opts=i,this.mode==="boat"?(this.vehicle=qf(Ws[o()*Ws.length|0]),t.scene.add(this.vehicle),this.riverS=i.riverS??0,this.riverDir=1):this.mode==="fly"&&(this.vehicle=Yf(),t.scene.add(this.vehicle),this.flyCenter=n.clone(),this.flyR=i.flyR||45,this.flyH=i.flyH||38,this.flyA=0)}get alive(){return this.state!=="flee"&&this.state!=="gone"}get hearts(){return this.chambers.reduce((t,e)=>t+Math.max(0,e.hp),0)}chamberWorld(t,e){return t.mesh.getWorldPosition(e)}testHit(t,e=.7){if(!this.alive||t.distanceToSquared(this.pos)>64*this.scale*this.scale)return null;let n=this._tmp||(this._tmp=new A),i=this.root.worldToLocal(n.copy(t)),r=()=>{let u=null,f=1/0,h=new A;for(let d of this.chambers){if(!d.alive)continue;let p=this.chamberWorld(d,h).distanceToSquared(t);p<f&&(f=p,u=d)}return u},o=e/this.scale,a=i.x,l=i.y-1.32,c=i.z;if(a*a+l*l+c*c<(.3+o)*(.3+o)){let u=r();return u?{chamber:u,zone:"head"}:null}if(i.y>-.1&&i.y<.42&&Math.hypot(i.x,i.z)<.32+o){let u=r();return u?{chamber:u,zone:"legs"}:null}for(let u of this.chambers){if(!u.alive)continue;this.chamberWorld(u,n);let f=u.r*this.scale*u.mesh.scale.x+e;if(n.distanceToSquared(t)<f*f)return{chamber:u,zone:"body"}}return null}applyHit(t,e,n){let i=this.game;this.mega&&(e*=.5),t.hp-=e,t.wobble=1,this.flinch=.35,this.state="fight";let r=this.chamberWorld(t,new A),o=r.distanceTo(i.player.pos);if(t.hp<=0)t.alive=!1,t.mesh.visible=!1,i.particles.confetti(r,this.isBoss?140:90,this.isBoss?12:9,[t.mat.color.getStyle(),"#ffffff","#ffe74c","#ff70a6","#35a7ff"]),i.audio.pop(o),i.input.rumble(.4,.8,140),this.chambers.some(a=>a.alive)||this.defeat(n);else{i.audio.squeak(o),i.audio.hiss(o);for(let a=0;a<6;a++)i.particles.puff(r,new A((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3),.2,.5)}if(n){let a=n.clone().setY(0).normalize().multiplyScalar(this.isBoss?1:4);this.vel.x+=a.x,this.vel.z+=a.z}}defeat(){this.state="flee",this.fleeT=this.isBoss?3:2.2,this.hp.visible=!1,this.game.onEnemyDefeated(this)}update(t){let e=this.game,n=e.player;if(this.t+=t,this.state==="gone")return;for(let f of this.chambers){if(!f.alive)continue;let h=.55+.45*Math.max(0,f.hp)/f.maxHp;f.wobble=Math.max(0,f.wobble-t*3);let d=Math.sin(f.wobble*20)*f.wobble*.15;f.mesh.scale.set(h*(1+d),h*.92*(1-d),h*(1+d))}let i=new A().subVectors(n.pos,this.pos),r=i.length(),o=Math.hypot(i.x,i.z);if(this.state==="flee"){this.fleeT-=t;let f=Math.atan2(-i.x,-i.z);if(this.yaw=gi(this.yaw,f,t*8),this.mode==="walk"||this.mode==="static"){this.pos.x+=Math.sin(this.yaw)*7*t,this.pos.z+=Math.cos(this.yaw)*7*t,e.world.collision.resolveCylinder(this.pos,.5*this.scale,1.6*this.scale,null,.5);let h=e.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6);h.h<this.pos.y-.1?this.pos.y=Math.max(h.h,this.pos.y-9*t):this.pos.y=h.h}else this.mode==="fly"&&(this.pos.y+=t*6,this.vehicle.position.copy(this.pos).add(new A(0,-.2,0)),this.vehicle.userData.hull.scale.y=Math.max(.2,this.vehicle.userData.hull.scale.y-t*.3));if(this.u.armL.rotation.z=-2.6+Math.sin(this.t*25)*.3,this.u.armR.rotation.z=2.6-Math.sin(this.t*25)*.3,this.animateLegs(t,7),this.fleeT<=0){for(let h=0;h<18;h++)e.particles.puff(this.pos.clone().add(new A(0,1,0)),new A((Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6),.6,.8);this.remove();return}this.sync();return}if(this.frozenT>0){this.frozenT-=t,this.ice.visible=!0,this.sync();return}if(this.ice.visible=!1,this.netT>0){this.netT-=t,this.netMesh||(this.netMesh=new N(new ce(.75,10,8),new ye({color:"#e8d49a",wireframe:!0})),this.netMesh.scale.set(1,1.45,1),this.netMesh.position.y=1,this.root.add(this.netMesh)),this.netMesh.visible=!0,this.u.armL.rotation.z=-.3+Math.sin(this.t*14)*.25,this.u.armR.rotation.z=.3-Math.sin(this.t*14)*.25,this.sync();return}if(this.netMesh&&this.netMesh.visible&&(this.netMesh.visible=!1,this.u.armL.rotation.z=-.5,this.u.armR.rotation.z=.5),this.blindT>0){if(this.blindT-=t,!this.stars){this.stars=new ee;let h=new ye({color:"#fff35c"});for(let d=0;d<4;d++){let p=new N(new Nr(.11,0),h);p.position.set(Math.cos(d*Math.PI/2)*.42,0,Math.sin(d*Math.PI/2)*.42),this.stars.add(p)}this.stars.position.y=1.85,this.root.add(this.stars)}this.stars.visible=!0,this.stars.rotation.y+=t*7,this.windT=0;let f=this.state;this.state="idle",this.mode==="walk"&&this.walk(t*1.6,i,o),this.state=f,this.yaw+=Math.sin(this.t*9)*t*3,this.u.armL.rotation.z=-1.2+Math.sin(this.t*12)*.4,this.u.armR.rotation.z=1.2-Math.sin(this.t*12)*.4,this.sync();return}this.stars&&this.stars.visible&&(this.stars.visible=!1,this.u.armL.rotation.z=-.5,this.u.armR.rotation.z=.5);let a=1;this.slowT>0&&(this.slowT-=t,a=.5,Math.random()<.15&&e.particles.puff(this.pos.clone().add(new A((Math.random()-.5)*.8*this.scale,.2,(Math.random()-.5)*.8*this.scale)),new A(0,-.5,0),.18,.6,"#f2a33a"));let l=t*a,c=this.isBoss?110:60;r<c&&n.alive&&(this.state="fight"),this.mode==="walk"?this.walk(l,i,o):this.mode==="static"?this.state==="fight"?this.yaw=gi(this.yaw,Math.atan2(i.x,i.z),l*5):this.yaw+=l*.3:this.mode==="boat"?this.boat(l,i):this.mode==="fly"&&this.fly(l,i),this.flinch>0&&(this.flinch-=t);let u=this.mode==="walk";if(u&&this.state==="fight"&&n.alive){this.meleeCd=(this.meleeCd||0)-l;let f=this.meleeReach(),h=Math.abs(n.pos.y-this.pos.y);if(this.windT>0){if(this.windT-=l,this.u.armR.rotation.x=-2.8,this.windT<=0){if(this.throwT=1,this.meleeCd=sv/e.scaling.fireRate,o<f+.4&&h<1.8*this.scale){e.hurtPlayer(this.damage,n.center());let d=new A(i.x,0,i.z).normalize().multiplyScalar(7);n.vel.x+=d.x,n.vel.z+=d.z,n.vel.y+=4}e.audio.squeak(r)}}else this.meleeCd<=0&&o<f&&h<1.8*this.scale&&this.flinch<=0&&(this.windT=iv)}if(this.state==="fight"&&n.alive&&!u&&(this.cooldown-=l*(this.flinch>0?.3:1),this.cooldown<=0&&r<this.cfg.range*(e.scaling.rangeMul||1)&&(this.tryShoot(r)?this.cooldown=this.cfg.cd[0]+Math.random()*(this.cfg.cd[1]-this.cfg.cd[0]):this.cooldown=.5,this.cooldown/=e.scaling.fireRate),this.isBoss&&this.opts.minions&&(this.minionT-=t,this.minionT<=0&&(this.minionT=14,e.enemies.filter(f=>f.alive&&!f.isBoss).length<6))))for(let f=0;f<2;f++){let h=this.pos.clone().add(new A((Math.random()-.5)*8,0,(Math.random()-.5)*8));this.mode!=="walk"&&h.copy(e.world.spots.street[Math.random()*e.world.spots.street.length|0]),h.y=e.world.collision.groundAt(h.x,h.z,h.y+3,3).h,e.spawnEnemy("flitzer",h)}this.throwT=Math.max(0,(this.throwT||0)-t*3),this.windT>0||(this.u.armR.rotation.x=-this.throwT*2.5),this.sync()}meleeReach(){return 1.3+.55*this.scale}animateLegs(t,e){let n=Math.sin(this.t*(4+e*1.5))*Math.min(1,e/3)*.8;this.u.legL.rotation.x=n,this.u.legR.rotation.x=-n}walk(t,e,n){let i=this.game,r=0,o=0,a=this.cfg.speed*(i.scaling.speedMul||1);if(this.state==="fight"){let h=e.x/(n||1),d=e.z/(n||1),p=this.meleeReach()*.8,x=0;n>p?x=1:n<p*.5&&(x=-.5),Math.sin(this.t*.4)>.9&&(this.strafe*=-1);let m=n>6?this.strafe*.35:0;r=h*x+-d*m,o=d*x+h*m,this.yaw=gi(this.yaw,Math.atan2(e.x,e.z),t*6);let g=this.home.x-this.pos.x,y=this.home.z-this.pos.z;Math.hypot(g,y)>(this.isBoss?40:30)&&(r=g,o=y)}else{let h=Math.sin(this.t*.3+this.home.x)*Math.PI;r=Math.cos(h)*.3,o=Math.sin(h)*.3;let d=this.home.x-this.pos.x,p=this.home.z-this.pos.z;Math.hypot(d,p)>6&&(r=d*.1,o=p*.1),Math.hypot(r,o)>.05&&(this.yaw=gi(this.yaw,Math.atan2(r,o),t*3))}let l=Math.hypot(r,o);l>1&&(r/=l,o/=l);let c=this.state==="fight"?a:a*.4;this.vel.x+=(r*c-this.vel.x)*Math.min(1,t*5),this.vel.z+=(o*c-this.vel.z)*Math.min(1,t*5),this.vel.y-=30*t,this.pos.addScaledVector(this.vel,t);let u=i.world.collision;u.resolveCylinder(this.pos,.55*this.scale,1.7*this.scale,this.vel,.5);let f=u.groundAt(this.pos.x,this.pos.z,this.pos.y,.55);if(this.pos.y<=f.h+.3&&this.vel.y<=0&&(this.pos.y=f.h,this.vel.y=0),i.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)&&this.pos.y<Ie){this.pos.y=Ie-.4+Math.sin(this.t*2)*.1,this.vel.y=0;let[h,d]=Ul(this.pos.x,this.pos.z);this.pos.x+=h*t,this.pos.z+=d*t,this.home.copy(this.pos)}this.animateLegs(t,Math.hypot(this.vel.x,this.vel.z))}boat(t,e){let n=this.opts;this.riverS+=t*5*this.riverDir,this.riverS>(n.sMax??120)&&(this.riverDir=-1),this.riverS<(n.sMin??-120)&&(this.riverDir=1);let i=n.side??95,r=Math.sin(this.t*.5)*5;this.pos.set(this.riverS,Ie+.4,i+r),this.vehicle.position.set(this.pos.x,Ie-.1+Math.sin(this.t*2)*.1,this.pos.z),this.vehicle.rotation.y=this.riverDir>0?Math.PI/2:-Math.PI/2,this.vehicle.rotation.z=Math.sin(this.t*1.7)*.05,this.yaw=gi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}fly(t,e){this.flyA+=t*(this.isBoss?.12:.18);let n=this.flyCenter;this.pos.set(n.x+Math.cos(this.flyA)*this.flyR,this.flyH+Math.sin(this.t*.7)*4,n.z+Math.sin(this.flyA)*this.flyR*.7),this.vehicle.position.set(this.pos.x,this.pos.y-.2,this.pos.z),this.vehicle.rotation.y=-this.flyA,this.yaw=gi(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}tryShoot(t){let e=this.game,n=e.world.collision,i=this.pos.clone().add(new A(0,1.3*this.scale+.6,0)),r=e.player.center(),o=Math.min(1.2,t/25);r.addScaledVector(e.player.vel.clone().setY(0),o*.6);let a=(.6+t*.045)*this.accuracy,l=[Math.max(.5,t/20),Math.max(1,t/11),Math.max(1.6,t/7)];for(let c of l){let u=r.clone().add(new A((Math.random()-.5)*a,(Math.random()-.5)*a*.5,(Math.random()-.5)*a)),f=new A().subVectors(u,i).divideScalar(c);f.y+=.5*Gs*c;let h=!0;for(let p=1;p<10;p++){let x=c*p/10,m=i.x+f.x*x,g=i.y+f.y*x-.5*Gs*x*x,y=i.z+f.z*x;if(n.pointBlocked(m,g,y)){h=!1;break}}if(!h)continue;let d=this.cfg.shots;for(let p=0;p<d;p++){let x=f.clone();if(d>1){let g=(p-(d-1)/2)*.09,y=Math.cos(g),v=Math.sin(g);x.set(f.x*y-f.z*v,f.y,f.x*v+f.z*y)}let m=e.projectiles.spawn("enemy",i,x,0);m.damage=this.damage}return e.audio.enemyShoot(t),this.throwT=1,!0}return!1}sync(){this.root.position.copy(this.pos),this.mode==="boat"&&(this.root.position.y=this.vehicle.position.y+.15),this.mode==="fly"&&(this.root.position.y=this.vehicle.position.y+.1),this.root.rotation.y=this.yaw;let t=this.flinch>0?Math.sin(this.flinch*30)*.1:0;this.u.inner.rotation.z=t,this.u.inner.position.y=Math.abs(Math.sin(this.t*3))*.05,this.hp.position.set(this.pos.x,this.root.position.y+(this.isBoss?3.2:2.3)*this.scale,this.pos.z),av(this.hp,this.hearts,this.maxHearts),this.root.updateMatrixWorld(!0)}remove(){if(this.removed)return;this.removed=!0,this.state="gone";let t=this.game.scene;t.remove(this.root),t.remove(this.hp),this.vehicle&&t.remove(this.vehicle)}};var Vl=class{constructor(t){this.game=t,this.model=jf(),t.scene.add(this.model),this.pos=new A,this.vel=new A,this.yaw=0,this.occupied=!1,this.t=0,this.ring=new N(new ui(1.3,1.6,32),new ye({color:"#ff8a1f",transparent:!0,opacity:.8,side:be})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}place(t,e,n,i){let r=this.game.world.collision.groundAt(t,n,e+2,4);this.pos.set(t,r.h,n),this.vel.set(0,0,0),this.yaw=i}floor(){let t=this.game,e=t.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.6,.8).h;return t.world.isInWater(this.pos.x,Ie-.5,this.pos.z)&&(e=Math.max(e,Ie)),e}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=!1;if(this.occupied&&e){let u=-Math.sin(n),f=-Math.cos(n),h=Math.cos(n),d=-Math.sin(n),p=h*e.moveX+u*e.moveY,x=d*e.moveX+f*e.moveY,m=Math.hypot(p,x);m>1&&(p/=m,x/=m);let g=e.sprint?30:18,y=Math.min(1,t*3);this.vel.x+=(p*g-this.vel.x)*y,this.vel.z+=(x*g-this.vel.z)*y,o=m>.1;let v=n+Math.PI-this.yaw;v=Math.atan2(Math.sin(v),Math.cos(v)),this.yaw+=v*Math.min(1,t*6);let _=e.ascend?10:e.descend?-10:0;this.vel.y+=(_-this.vel.y)*Math.min(1,t*4),e.ascend&&(o=!0)}else this.vel.x*=1-Math.min(1,t*4),this.vel.z*=1-Math.min(1,t*4),this.vel.y-=30*t;this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-410,Math.min(410,this.pos.x)),this.pos.z=Math.max(-290,Math.min(290,this.pos.z)),this.pos.y>140&&(this.pos.y=140,this.vel.y=Math.min(0,this.vel.y)),r.resolveCylinder(this.pos,.8,2.6,this.vel,.6);let a=this.floor()+(this.occupied?.5:0);this.pos.y<a&&(this.pos.y=a,this.vel.y<0&&(this.vel.y=0));let l=this.occupied?Math.sin(this.t*7)*.04:0;this.model.position.set(this.pos.x,this.pos.y+l,this.pos.z),this.model.rotation.set(this.occupied?-Math.hypot(this.vel.x,this.vel.z)*.006:0,this.yaw,this.occupied?Math.sin(this.t*5)*.03:0);let c=this.model.userData;if(c.fan.rotation.z+=t*(this.occupied?70:0),this.occupied&&(i.audio.blowerSound(!0,o?1:.5),Math.random()<.8)){this.model.updateMatrixWorld(!0);let u=c.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld);i.particles.puff(u,new A((Math.random()-.5)*3,-6,(Math.random()-.5)*3),.35,.4,"#f1faee"),Math.random()<.12&&i.particles.confetti(u,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3}seat(t){return t.set(this.model.position.x,this.model.position.y+.62,this.model.position.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var pp=s=>{let t="";for(let e=0;e<s.length;e++)t+=String.fromCharCode(s[e]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},lv=s=>{for(s=s.replace(/-/g,"+").replace(/_/g,"/");s.length%4;)s+="=";let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function mp(s){let t=new TextEncoder().encode(JSON.stringify(s));if(typeof CompressionStream=="function"){let e=new Blob([t]).stream().pipeThrough(new CompressionStream("deflate-raw"));return"FNZ"+pp(new Uint8Array(await new Response(e).arrayBuffer()))}return"FNJ"+pp(t)}async function gp(s){s=s.replace(/\s+/g,"");let t=s.slice(0,3),e=lv(s.slice(3));if(t==="FNZ"){let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return JSON.parse(new TextDecoder().decode(await new Response(n).arrayBuffer()))}if(t==="FNJ")return JSON.parse(new TextDecoder().decode(e));throw new Error("Das ist kein Finalnight-Code")}var xp=s=>s.split(`\r
`).filter(t=>!/^a=(extmap|rtcp-fb|ssrc|msid|max-message-size)/.test(t)).join(`\r
`),Wl=class{constructor(){this.pc=null,this.dc=null,this.connected=!1,this.isHost=!1,this.onMessage=()=>{},this.onOpen=()=>{},this.onClose=()=>{}}_pc(){this.close();let t=new RTCPeerConnection({iceServers:[]});return this.pc=t,t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.connected&&(this.connected=!1,this.onClose())},t}_bind(t){this.dc=t,t.onopen=()=>{this.connected=!0,this.onOpen()},t.onclose=()=>{this.connected&&(this.connected=!1,this.onClose())},t.onmessage=e=>{try{this.onMessage(JSON.parse(e.data))}catch{}}}_gather(t){return new Promise(e=>{if(t.iceGatheringState==="complete")return e();let n=()=>{t.iceGatheringState==="complete"&&e()};t.addEventListener("icegatheringstatechange",n),setTimeout(e,4e3)})}async host(){this.isHost=!0;let t=this._pc();return this._bind(t.createDataChannel("fn",{ordered:!0})),await t.setLocalDescription(await t.createOffer()),await this._gather(t),mp({t:"o",s:xp(t.localDescription.sdp)})}async accept(t){let e=await gp(t);if(e.t!=="a")throw new Error("Das ist kein Antwort-Code");await this.pc.setRemoteDescription({type:"answer",sdp:e.s})}async join(t){this.isHost=!1;let e=await gp(t);if(e.t!=="o")throw new Error("Das ist kein Einladungs-Code");let n=this._pc();return n.ondatachannel=i=>this._bind(i.channel),await n.setRemoteDescription({type:"offer",sdp:e.s}),await n.setLocalDescription(await n.createAnswer()),await this._gather(n),mp({t:"a",s:xp(n.localDescription.sdp)})}send(t){this.dc&&this.dc.readyState==="open"&&this.dc.send(JSON.stringify(t))}close(){this.connected=!1;try{this.dc&&this.dc.close()}catch{}try{this.pc&&this.pc.close()}catch{}this.dc=null,this.pc=null}};var yp=[["#ff5964","#ffe74c","#35a7ff","#6bf178"],["#ff9f1c","#ffffff","#c77dff","#2ec4b6"],["#e63946","#ffd166","#ffffff","#06d6a0"]],Xl=class{constructor(t,e,n,i=0){this.game=t,this.model=lp(yp[i%yp.length]),t.scene.add(this.model);let r=t.world.collision.groundAt(e,n,200,300).h;this.pos=new A(e,r,n),this.vel=new A,this.yaw=0,this.battery=1,this.occupied=!1,this.t=Math.random()*10,this.burnT=0,this.ring=new N(new ui(2.4,2.9,40),new ye({color:"#ffe74c",transparent:!0,opacity:.8,side:be})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}aimCannon(t){let e=this.model.userData,n=Math.atan2(t.x,t.z);e.cannon.rotation.y=n-this.model.rotation.y,e.cannonPitch.rotation.x=-Math.asin(Math.max(-.95,Math.min(.95,t.y)))}muzzleWorld(){let t=this.model.userData;return t.cannonPitch.updateWorldMatrix(!0,!1),t.muzzleLocal.clone().applyMatrix4(t.cannonPitch.matrixWorld)}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=this.model.userData,a=!1,l=!1;if(this.occupied){let x=-Math.sin(n),m=-Math.cos(n),g=Math.cos(n),y=-Math.sin(n),v=g*e.moveX+x*e.moveY,_=y*e.moveX+m*e.moveY,E=Math.hypot(v,_);if(E>1&&(v/=E,_/=E),E>.1&&this.battery>0){a=!0,this.vel.x+=v*13*t,this.vel.z+=_*13*t;let M=Math.atan2(v,_)-this.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),this.yaw+=M*Math.min(1,t*3),this.battery=Math.max(0,this.battery-t/90*E)}e.ascend&&this.battery>0?(l=!0,this.vel.y=Math.min(7,this.vel.y+10*t),this.battery=Math.max(0,this.battery-t/160)):e.descend?this.vel.y=Math.max(-7,this.vel.y-10*t):this.vel.y+=((this.battery>0?-.4:-1.8)-this.vel.y)*Math.min(1,t*1.5)}else this.vel.x*=1-t*1.5,this.vel.z*=1-t*1.5,this.vel.y+=(-2-this.vel.y)*Math.min(1,t*2);let c=1-t*.6;this.vel.x*=c,this.vel.z*=c;let u=Math.hypot(this.vel.x,this.vel.z);u>15&&(this.vel.x*=15/u,this.vel.z*=15/u),this.pos.addScaledVector(this.vel,t),this.pos.y>130&&(this.pos.y=130,this.vel.y=Math.min(0,this.vel.y)),this.pos.x=Math.max(-400,Math.min(400,this.pos.x)),this.pos.z=Math.max(-280,Math.min(280,this.pos.z));let f=new A(this.pos.x,this.pos.y+6,this.pos.z);r.resolveCylinder(f,5.5,14,this.vel,0),this.pos.x=f.x,this.pos.z=f.z,r.resolveCylinder(this.pos,1.5,1.3,this.vel,.6);let d=r.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6).h;i.world.isInWater(this.pos.x,Ie-.5,this.pos.z)&&(d=Math.max(d,Ie)),this.grounded=!1,this.pos.y<=d&&(this.pos.y=d,this.vel.y<0&&(this.vel.y=0),this.vel.x*=1-t*3,this.vel.z*=1-t*3,this.grounded=!0),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw;let p=this.grounded?0:Math.sin(this.t*.9)*.03;if(this.model.rotation.z=p-(a?.04:0),o.env.rotation.y+=t*.05,o.flame.visible=l&&Math.random()<.9,o.flame.scale.setScalar(.8+Math.random()*.5),o.fan.rotation.x+=t*(a?60:2),this.burnT-=t,l&&this.burnT<=0&&(i.audio.burner(),this.burnT=.35),this.occupied&&i.audio.blowerSound(a,1),a&&Math.random()<.7){let x=o.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld),m=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(10);i.particles.puff(x,m.add(new A((Math.random()-.5)*2,(Math.random()-.5)*2,0)),.35,.5,"#f1faee"),Math.random()<.15&&i.particles.confetti(x,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3,this.model.updateMatrixWorld(!0)}seat(t){return t.set(this.pos.x,this.pos.y+.25,this.pos.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var ql=class{constructor(t,e){this.cam=t,this.col=e,this.yaw=0,this.pitch=-.15,this.forward=new A(0,0,-1),this.dist=6,this.shoulder=.9,this.fov=65,this.pivot=new A,this.shake=0}update(t,e,n,i,r=1){let o=(i==="scope"?.55:i==="aim"?1.5:2.8)*r;this.yaw-=n.lookX*o*t,this.pitch-=n.lookY*o*.75*t;let a=i==="scope"?.25:i==="aim"?.6:1;this.yaw-=n.mouseLookX*a,this.pitch-=n.mouseLookY*a,this.pitch=Math.max(-1.25,Math.min(1.1,this.pitch));let l=6.2,c=.75,u=1.75,f=65;i==="aim"&&(l=3.2,c=1,f=55),i==="scope"&&(l=.4,c=.25,f=16,u=1.8),i==="balloon"&&(l=17,c=0,u=4,f=68),this.prone&&i!=="balloon"&&(u=i==="scope"?.55:.85,i!=="scope"&&(l=Math.min(l,4.5))),this.heightS=(this.heightS??u)+(u-(this.heightS??u))*Math.min(1,t*8),u=this.heightS;let h=Math.min(1,t*9);this.dist+=(l-this.dist)*h,this.shoulder+=(c-this.shoulder)*h,this.fov+=(f-this.fov)*Math.min(1,t*12),this.pivot.set(e.x,e.y+u,e.z);let d=Math.cos(this.pitch),p=Math.sin(this.pitch),x=new A(-Math.sin(this.yaw)*d,p,-Math.cos(this.yaw)*d),m=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this.pivot.clone().addScaledVector(m,this.shoulder),y=g.clone().addScaledVector(x,-this.dist),v=this.col.segmentFree(g.x,g.y,g.z,y.x,y.y,y.z,14),_=Math.max(.3,this.dist*v-.25),E=g.clone().addScaledVector(x,-_),S=this.col.terrain(E.x,E.z);E.y<S+.4&&(E.y=S+.4),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),E.x+=(Math.random()-.5)*this.shake*.4,E.y+=(Math.random()-.5)*this.shake*.4),this.cam.position.copy(E),this.cam.lookAt(E.clone().add(x)),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix()),this.forward=x}};var Mp=["","I","II","III","IV","V","VI","VII"],Hh=[{name:"Dorfplatz",boss:"Dorfvogt Ruedi",intro:"Die Soldaten haben das gr\xF6sste Dorf besetzt. Lass ihre Gummi-R\xFCstungen platzen!",spots:["street","street","square"]},{name:"Alte Br\xFCcke",boss:"Br\xFCckenwart B\xE4nz",intro:"Auf der alten Steinbr\xFCcke wird es eng. F\xE4llst du in den Fluss \u2013 schwimmen geht!",spots:["bridge","bank","street"],bridge:!0},{name:"\xDCber den D\xE4chern",boss:"Dachdecker Dario",intro:"Sp\xE4her auf den D\xE4chern! Spring auf die Sprungpilze, um nach oben zu kommen.",spots:["roof","roof","street"],forceSpaeher:3},{name:"Wachturm",boss:"Turmw\xE4chter Toni",intro:"Rund um den alten Wachturm hat sich eine Soldaten-Armee verschanzt.",spots:["street","roof","street"]},{name:"Flussufer",boss:"Kapit\xE4nin K\xE4thi",intro:"Am Flussufer wimmelt es von Soldaten. Schnapp dir den Ballon mit Bordgesch\xFCtz!",spots:["bank","street","bridge"],balloon:!0},{name:"Ruinenfeld",boss:"Steinriese Max",intro:"Zwischen den alten Ruinen lauert der Steinriese mit seinen Soldaten.",spots:["street","street","roof"]},{name:"Waldlichtung",boss:"Pilzk\xF6nigin Fritzi",intro:"Tief im Wald tanzen die Soldaten um die Sprungpilze. Der Ballon hilft!",spots:["street","street","roof"],balloon:!0},{name:"Festung",boss:"Gummik\xF6nig Kuno",intro:"Das grosse Finale in der Festung auf dem H\xFCgel. Der K\xF6nig ruft st\xE4ndig Verst\xE4rkung!",spots:["street","square","roof"],minions:!0,bonusChambers:1}],es=null;function vp(s){es=s}function Yl(s){let t=s<=50?s:50+10*Math.log2(s/50);return{enemyHearts:1+(t-1)/3,enemyDamage:Math.min(3,.5*(1+Math.floor((t-1)/5))),accuracy:Math.max(.7,2-t*.026),fireRate:1+t*.008,speedMul:Math.min(1.5,1+t*.006),rangeMul:1+t*.004}}function uo(s){let t=(s-1)%Hh.length,e=Math.floor((s-1)/Hh.length)+1,n=Hh[t],i=Math.min(40,10+Math.floor(s*.5)),r=["wichtel"];s>=3&&r.push("flitzer"),s>=4&&r.push("spaeher"),s>=6&&r.push("dicker");let o=Math.min(6,3+Math.floor(Math.min(e-1,10)/2)+(n.bonusChambers||0)+(t===3||t===5?1:0)),a=!!n.balloon||s%3===0;return{L:s,theme:t,round:e,name:`${n.name}${e>1?" "+(e<Mp.length?Mp[e]:e):""}`,mega:s%10===0,bossName:s%10===0?"General Goliath \u{1F480}":n.boss+(e>1?` (${e}. Runde)`:""),intro:n.intro,start:es?es[t].start:[0,0],region:es?es[t].region:{c:[0,0],r:300},spots:n.spots,count:i,small:Math.min(25,6+Math.floor(s*.4)),types:r,forceSpaeher:n.forceSpaeher||0,boss:{near:es?es[t].boss:[0,0],bridge:!!n.bridge,minions:!!n.minions||s%10===0,chambers:s%10===0?6:o,mega:s%10===0},balloon:a,hearts:Math.min(8,2+Math.floor(s/10)),seed:s*7919}}var _p="finalnight-save-v1";function Ep(){let s={unlocked:1,stars:0,sniper:!1,ar:!1,blitz:!1,pistols:!1,scythe:!1,ear:!1,allies:0,giga:!1,fart:!1,hsniper:!1,rpg:!1,minigun:!1,hmini:!1,bsniper:!1,revolver:!1,revAmmo:0,netgun:!1,nunchaku:!1,spistol:!1,ammo:0,stones:{eis:0,klebe:0,magnet:0},extraHearts:0,stonePower:0,sniperPower:0,best:{},music:!0,world:"fantasy",totalStars:0};try{let t=JSON.parse(localStorage.getItem(_p)||"{}");return{...s,...t,stones:{...s.stones,...t.stones||{}}}}catch{return s}}function wp(s){try{localStorage.setItem(_p,JSON.stringify(s))}catch{}}var $l=[{id:"sniper",name:"Sniper-Schleuder",icon:"\u{1F3AF}",desc:"Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad \u2191 / Taste 3.",cost:()=>1e3,owned:s=>s.sniper,can:s=>!s.sniper,buy:s=>{s.sniper=!0,s.ammo+=100}},{id:"ar",name:"AR \u2013 Schnellfeuer-Schleuder",icon:"\u26A1",desc:"Automatisch, 8 Schuss/s: 1 Sekunde draufhalten l\xE4sst die R\xFCstung jedes Soldaten platzen. Inkl. 100 Schuss. D-Pad \u2191 / Taste 4.",cost:()=>1e3,owned:s=>s.ar,can:s=>!s.ar,buy:s=>{s.ar=!0,s.ammo+=100}},{id:"blitz",name:"Blitzkanone",icon:"\u{1F329}\uFE0F",desc:"Energiegewehr: 2 Treffer pro Soldat (Boss 10). Blitze prallen von W\xE4nden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.",cost:()=>4e3,owned:s=>s.blitz,can:s=>!s.blitz,buy:s=>{s.blitz=!0}},{id:"pistols",name:"Energie-Pistolen",icon:"\u{1F4A0}",desc:"Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Soldat (Boss 10). Sch\xFCsse fliegen durch W\xE4nde und blenden, Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 6.",cost:()=>7e3,owned:s=>s.pistols,can:s=>!s.pistols,buy:s=>{s.pistols=!0}},{id:"scythe",name:"Boost-Sense",icon:"\u{1F319}",desc:"Nahkampf wie das Schwert (5 Hiebe, Boss 10), etwas mehr Reichweite. Zielen-Taste = Boost: schleudert dich in Blickrichtung (nach oben schauen = h\xF6her), trifft Gegner im Vorbeiflug. Taste 7.",cost:()=>3e3,owned:s=>s.scythe,can:s=>!s.scythe,buy:s=>{s.scythe=!0}},{id:"ammo",name:"Munition \xD71000",icon:"\u{1F4E6}",desc:"1000 Schuss f\xFCr Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.",cost:()=>200,level:s=>`Vorrat ${s.ammo}`,can:s=>s.sniper||s.ar,buy:s=>{s.ammo+=1e3}},{id:"eis",name:"Eissteine \xD720",icon:"\u{1F9CA}",desc:"Friert getroffene Soldaten 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.",cost:()=>40,level:s=>`Vorrat ${s.stones.eis}`,can:()=>!0,buy:s=>{s.stones.eis+=20}},{id:"klebe",name:"Klebesteine \xD720",icon:"\u{1F36F}",desc:"Harz klebt: Soldaten laufen und werfen 6 s lang nur halb so schnell.",cost:()=>30,level:s=>`Vorrat ${s.stones.klebe}`,can:()=>!0,buy:s=>{s.stones.klebe+=20}},{id:"magnet",name:"Magnetsteine \xD720",icon:"\u{1F9F2}",desc:"Lenken im Flug ins n\xE4chste Ziel ein \u2013 praktisch gegen Flitzer.",cost:()=>50,level:s=>`Vorrat ${s.stones.magnet}`,can:()=>!0,buy:s=>{s.stones.magnet+=20}},{id:"heart",name:"Herzcontainer",icon:"\u2764\uFE0F",desc:"+1 maximales Herz (max. 20 Herzen).",cost:s=>15*(s.extraHearts+1),level:s=>`${6+s.extraHearts}/20`,can:s=>s.extraHearts<14,buy:s=>{s.extraHearts++}},{id:"stone",name:"Level-2-Steine",icon:"\u{1FAA8}",desc:"Soldaten platzen nach 1 statt 2 Sch\xFCssen, Bosse nach 5 statt 10 (gilt auch f\xFCr Eis-, Klebe-, Magnetsteine).",cost:()=>100,owned:s=>s.stonePower>0,can:s=>s.stonePower===0,buy:s=>{s.stonePower=1}},{id:"fart",name:"Furzkanone",icon:"\u{1F4A8}",desc:"Wie die Steinschleuder (2 Schuss pro Soldat, Boss 10, Zielfernrohr, Dauerfeuer), aber sie schiesst gr\xFCne Furzwolken \u2013 mit Sound. Taste 0.",cost:()=>500,owned:s=>s.fart,can:s=>!s.fart,buy:s=>{s.fart=!0}},{id:"hsniper",name:"Hyper-Sniper",icon:"\u{1F52D}",desc:"Sniper im Hyper-Skin: jeder Treffer = 1 Schuss pro Soldat (Boss 3). Riesiges Zielfernrohr, extrem schnelle Kugel, keine Munition. Taste \u2212 oder Z.",cost:()=>5e3,owned:s=>s.hsniper,can:s=>!s.hsniper,buy:s=>{s.hsniper=!0}},{id:"rpg",name:"Hyper-RPG",icon:"\u{1F9E8}",desc:"Raketenwerfer im Hyper-Skin: die Rakete explodiert und l\xE4sst alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Raketen. Keine Munition. Taste = oder X.",cost:()=>8e3,owned:s=>s.rpg,can:s=>!s.rpg,buy:s=>{s.rpg=!0}},{id:"minigun",name:"Minigun",icon:"\u{1F300}",desc:"Sechs drehende L\xE4ufe, 30 Schuss pro Sekunde, schnurgerade. Soldat: 3 Treffer, Boss: 40 Treffer. Keine Munition. Taste B.",cost:()=>3e3,owned:s=>s.minigun,can:s=>!s.minigun,buy:s=>{s.minigun=!0}},{id:"ear",name:"Energie-AR \u201EHypersniper\u201C",icon:"\u2734\uFE0F",desc:"Das st\xE4rkste Gewehr: Energie-Dauerfeuer (12/s), jeder Treffer schaltet einen Soldaten aus (1 Schuss), Bosse 5 Sch\xFCsse. Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 8.",cost:()=>1e4,owned:s=>s.ear,can:s=>!s.ear,buy:s=>{s.ear=!0}},{id:"revolver",name:"Revolver",icon:"\u{1F52B}",desc:"6 Schuss in der Trommel, schnurgerade. Soldat: 1 Schuss, Boss: 10. Nachladen mit Taste 1 oder R (Controller: D-Pad \u2190, iPad: \u{1F504}). Braucht Revolver-Munition \u2013 6 Schuss gratis dabei. Taste U.",cost:()=>2,owned:s=>s.revolver,can:s=>!s.revolver,buy:s=>{s.revolver=!0,s.revAmmo+=6}},{id:"revAmmo",name:"Revolver-Munition \xD71 000 000",icon:"\u{1F9F7}",desc:"Eine Million Patronen f\xFCr den Revolver.",cost:()=>5,level:s=>`Vorrat ${s.revAmmo.toLocaleString("de-CH")}`,can:s=>s.revolver,buy:s=>{s.revAmmo+=1e6}},{id:"netgun",name:"Netzkanone",icon:"\u{1F578}\uFE0F",desc:"Schiesst ein Netz: alle Soldaten im Umkreis von 4 m h\xE4ngen 10 Sekunden fest (Boss 4 s) \u2013 dann in Ruhe draufhauen. Keine Munition. Taste I.",cost:()=>2500,owned:s=>s.netgun,can:s=>!s.netgun,buy:s=>{s.netgun=!0}},{id:"spistol",name:"Sterne-Pistole",icon:"\u{1F31F}",desc:"Goldene Pistole: jeder Kill bringt 10 000 Final Stars (auch Bosse). Taste , (Komma).",cost:()=>1,owned:s=>s.spistol,can:s=>!s.spistol,buy:s=>{s.spistol=!0}},{id:"nunchaku",name:"Nunchaku",icon:"\u{1F962}",desc:"Feuer gedr\xFCckt halten: wirbelt, schl\xE4gt zu und schleudert Gegnersch\xFCsse zur\xFCck. Taste Y.",cost:()=>1500,owned:s=>s.nunchaku,can:s=>!s.nunchaku,buy:s=>{s.nunchaku=!0}},{id:"bsniper",name:"Raketen-Sniper",icon:"\u{1F4A5}",desc:"Sniper mit Serienfeuer (5 Schuss/s), jeder Schuss explodiert wie eine RPG-Rakete: alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Treffer. Zielfernrohr, keine Munition. Taste L.",cost:()=>2e4,owned:s=>s.bsniper,can:s=>!s.bsniper,buy:s=>{s.bsniper=!0}},{id:"hmini",name:"Hyper-Minigun",icon:"\u{1F4AB}",desc:"Die Minigun im Hyper-Skin: 30 Schuss pro Sekunde, jeder Treffer schaltet einen Soldaten aus (1 Schuss). Boss: 5 Treffer. Keine Munition. Taste H.",cost:()=>4e4,owned:s=>s.hmini,can:s=>!s.hmini,buy:s=>{s.hmini=!0}},{id:"giga",name:"Giga-Pistole",icon:"\u{1F531}",desc:"Unendlich viele Schuss pro Sekunde: ein Dauerstrahl, der alles im Fadenkreuz sofort trifft. Jeder Soldat: 1 Schuss. Boss: 2 Sekunden draufhalten. Taste 9.",cost:()=>4e4,owned:s=>s.giga,can:s=>!s.giga,buy:s=>{s.giga=!0}}];function Uh(s){return 1+.5*s.stonePower}var Sp=50;var bp=s=>{let t=document.createElement("div");return t.innerHTML=s.trim(),t.firstChild},Qn=class{constructor(t,e,n=1){this.items=t,this.onSelect=e,this.cols=n,this.i=0,t.forEach((i,r)=>{i.addEventListener("mouseenter",()=>{this.i=r,this.render()}),i.addEventListener("click",()=>{this.i=r,this.render(),this.onSelect(r)})}),this.render()}render(){this.items.forEach((e,n)=>e.classList.toggle("sel",n===this.i));let t=this.items[this.i];t&&t.scrollIntoView&&t.scrollIntoView({block:"nearest"})}handle(t){let e=this.items.length,n=!1;return t.menuDown&&(this.i=Math.min(e-1,this.i+this.cols),n=!0),t.menuUp&&(this.i=Math.max(0,this.i-this.cols),n=!0),this.cols>1&&t.menuRight&&(this.i=Math.min(e-1,this.i+1),n=!0),this.cols>1&&t.menuLeft&&(this.i=Math.max(0,this.i-1),n=!0),n?(this.render(),"move"):t.confirm?(this.onSelect(this.i),"select"):null}},Zl=class{constructor(t){this.game=t,this.root=document.getElementById("ui"),this.screens={},this.nav=null,this.toastT=0,this.bannerT=0,this.buildHud()}screen(t,e){this.screens[t]&&this.screens[t].remove();let n=bp(`<div class="screen ${e.cls}">${e.body}</div>`);return this.root.appendChild(n),this.screens[t]=n,n}hideAll(){for(let t in this.screens)this.screens[t].classList.remove("show");this.nav=null}show(t){this.current=t,this.hideAll(),this.screens[t]&&this.screens[t].classList.add("show")}handleNav(t){if(!this.nav)return null;let e=this.nav.handle(t);return e&&this.game.audio.click(),e}title(){this.screen("title",{cls:"title",body:`
      <div class="logo">FINALNIGHT</div>
      <div class="subtitle">Ein Steinschleuder-Abenteuer in der Altstadt</div>
      <div class="press">Dr\xFCcke <b>A</b> / <b>Enter</b> / Klick</div>
      <div class="hint" id="padinfo"></div>
      <div class="hint" style="font-size:12px;opacity:.7">Jeder Start = neue Zufallswelt</div>`}),this.show("title"),this.screens.title.addEventListener("click",()=>this.game.onTitleConfirm())}mainMenu(){let t=this.game.save,e=[["play",`Spielen \u2013 Level ${Math.min(t.unlocked,1e4)}`],["levels","Levelauswahl"],["shop","Shop"],["controls","Steuerung"],["music",`Musik: ${t.music?"an":"aus"}`],["settings","\u2699\uFE0F Einstellungen \xB7 \u{1F50C} LAN-Duell"],["world",`\u{1F30D} Welt: ${(t.world||"fantasy")==="selenit"?"2 \u2013 Selenitturm":"1 \u2013 Zufallswelt"}`],["fullscreen","Vollbild"]];window.finalnightDesktop&&e.push(["quit","Beenden"]);let n=this.screen("menu",{cls:"menu",body:`<h1>FINALNIGHT</h1>
      <div class="stars" style="font-size:22px;margin-bottom:14px">\u2B50 ${t.stars} Final Stars</div>
      ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}
      <div class="hint">A = Ausw\xE4hlen \xB7 B = Zur\xFCck</div>`});this.show("menu"),this.nav=new Qn([...n.querySelectorAll(".btn")],i=>this.game.menuAction(e[i][0]))}levelSelect(t=null){let e=this.game.save,n=50,i=Math.ceil(1e4/n);t===null&&(t=Math.floor((Math.min(e.unlocked,1e4)-1)/n)),t=Math.max(0,Math.min(i-1,t));let r=t*n+1,o=Math.min(1e4,r+n-1),a=`<div class="lv pg" data-pg="${t-1}">\u25C0<small>zur\xFCck</small></div>`;for(let h=r;h<=o;h++){let d=h>e.unlocked,p=e.best[h]!==void 0;a+=`<div class="lv ${d?"locked":""} ${p?"done":""}">${d?"\u{1F512}":h}<small>${d?"":uo(h).name.split(" ")[0]}</small></div>`}a+=`<div class="lv pg" data-pg="${t+1}">\u25B6<small>weiter</small></div>`;let l=this.screen("levels",{cls:"menu",body:`<h1>Levelauswahl</h1><div class="hint">Level ${r}\u2013${o} von ${1e4} \xB7 Seite ${t+1}/${i}</div><div class="grid">${a}</div><div class="hint" id="lvinfo"></div><div class="hint">B = Zur\xFCck</div>`});this.show("levels");let c=l.querySelector("#lvinfo"),u=[...l.querySelectorAll(".lv")];this.nav=new Qn(u,h=>{let d=u[h].dataset.pg;if(d!==void 0){this.levelSelect(+d);return}let p=r+h-1;p<=e.unlocked&&this.game.startLevel(p)},10);let f=this.nav.render.bind(this.nav);this.nav.render=()=>{f();let h=u[this.nav.i];if(h.dataset.pg!==void 0){c.innerHTML=h.dataset.pg<t?"Vorherige 50 Level":"N\xE4chste 50 Level";return}let d=r+this.nav.i-1,p=uo(d);c.innerHTML=d<=e.unlocked?`<b>Level ${d}: ${p.name}</b> \u2013 Boss: ${p.bossName}${e.best[d]!==void 0?` \xB7 Bestzeit ${Fh(e.best[d])}`:""}`:"Noch gesperrt"},this.nav.i=Math.max(1,Math.min(n,Math.min(e.unlocked,1e4)-r+1)),this.nav.render()}shop(t){let e=this.game.save,n=this.screen("shop",{cls:"menu",body:`<h1>Shop</h1><div class="stars" style="font-size:24px;margin-bottom:10px">\u2B50 ${e.stars} Final Stars</div>
      ${$l.map(r=>{let o=r.owned&&r.owned(e),a=r.can(e),l=o?"gekauft \u2714":a?`\u2B50 ${r.cost(e)}`:"\u2014";return`<div class="shopitem ${a?"":"dis"}"><div class="ic">${r.icon}</div><div><div class="nm">${r.name} ${r.level?`<small>(${r.level(e)})</small>`:""}</div><div class="ds">${r.desc}</div></div><div class="pr">${l}</div></div>`}).join("")}
      <div class="btn">Zur\xFCck</div>
      <div class="hint" id="shopmsg">Final Stars bekommst du f\xFCr geplatzte Gegner, Bosse und geschaffte Levels.</div><div class="hint">Kaufen: Linksklick \xB7 K oder A \xB7 \u{1F3AE} A \u2014 T = Shop verlassen</div>`});this.show("shop");let i=[...n.querySelectorAll(".shopitem, .btn")];this.nav=new Qn(i,r=>{if(r>=$l.length){t();return}let o=$l[r],a=n.querySelector("#shopmsg");if(!o.can(e)){a.textContent="Nicht verf\xFCgbar.";return}let l=o.cost(e);if(e.stars<l){a.textContent=`Dir fehlen noch ${l-e.stars} Final Stars.`;return}e.stars-=l,o.buy(e),this.game.persist(),this.game.audio.pickup();let c=this.nav.i;this.shop(t),this.nav.i=c,this.nav.render(),this.screens.shop.querySelector("#shopmsg").textContent=`${o.name} gekauft!`})}settings(){let t=this.game.save,e=[["lanHost","\u{1F50C} LAN-Duell: Spiel erstellen"],["lanJoin","\u{1F50C} LAN-Duell: Spiel beitreten"],["music",`Musik: ${t.music?"an":"aus"}`],["back","Zur\xFCck"]],n=this.screen("settings",{cls:"menu",body:`<h1>Einstellungen</h1>${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}
      <div class="hint">LAN-Duell: Beide Ger\xE4te im selben WLAN. Einer erstellt das Spiel, der andere tritt bei.<br>Die Codes schickt ihr euch einmal hin und her (z. B. AirDrop oder Nachricht).</div>`});this.show("settings"),this.nav=new Qn([...n.querySelectorAll(".btn")],i=>{let r=e[i][0],o=this.game;r==="back"?o.toMenu():r==="music"?(t.music=!t.music,o.audio.setMusic(t.music),o.persist(),this.settings(),this.nav.i=2,this.nav.render()):(this.lan(r==="lanHost"?"host":"join"),o.menuBack=()=>{o.net.close(),this.settings(),o.menuBack=()=>o.toMenu()})})}lan(t){let e=this.game,n=t==="host",i=this.screen("lan",{cls:"menu lan",body:n?`<h1>\u{1F50C} Spiel erstellen</h1>
        <div class="hint">1. Schick diesen Einladungs-Code deinem Bruder:</div>
        <textarea id="lanOut" readonly>Code wird erzeugt \u2026</textarea>
        <div class="btn" data-a="copy">\u{1F4CB} Code kopieren</div>
        <div class="hint">2. F\xFCge hier seinen Antwort-Code ein:</div>
        <textarea id="lanIn" placeholder="Antwort-Code hier einf\xFCgen"></textarea>
        <div class="btn" data-a="paste">\u{1F4E5} Einf\xFCgen</div>
        <div class="btn" data-a="go">\u{1F50C} Verbinden</div>
        <div class="btn" data-a="back">Zur\xFCck</div>
        <div class="hint" id="lanMsg"></div>`:`<h1>\u{1F50C} Spiel beitreten</h1>
        <div class="hint">1. F\xFCge hier den Einladungs-Code deines Bruders ein:</div>
        <textarea id="lanIn" placeholder="Einladungs-Code hier einf\xFCgen"></textarea>
        <div class="btn" data-a="paste">\u{1F4E5} Einf\xFCgen</div>
        <div class="btn" data-a="go">\u2705 Antwort-Code erzeugen</div>
        <div class="hint">2. Schick ihm diesen Antwort-Code zur\xFCck \u2013 dann startet das Duell:</div>
        <textarea id="lanOut" readonly></textarea>
        <div class="btn" data-a="copy">\u{1F4CB} Code kopieren</div>
        <div class="btn" data-a="back">Zur\xFCck</div>
        <div class="hint" id="lanMsg"></div>`});this.show("lan");let r=i.querySelector("#lanOut"),o=i.querySelector("#lanIn"),a=i.querySelector("#lanMsg"),l=u=>{a.textContent=u};typeof RTCPeerConnection!="function"?l("Dieser Browser kann kein LAN-Duell (WebRTC fehlt)."):n&&e.net.host().then(u=>{r.value=u,l("Code bereit. Kopieren und dem Bruder schicken.")}).catch(u=>l("Fehler: "+u.message));let c=[...i.querySelectorAll(".btn")];this.nav=new Qn(c,async u=>{let f=c[u].dataset.a;try{if(f==="back")e.menuBack&&e.menuBack();else if(f==="copy"){r.select();try{await navigator.clipboard.writeText(r.value)}catch{document.execCommand("copy")}l("Kopiert! \u2705")}else if(f==="paste")try{o.value=await navigator.clipboard.readText(),l("Eingef\xFCgt.")}catch{o.focus(),l("Bitte mit Cmd/Strg+V einf\xFCgen.")}else if(f==="go"){if(!o.value.trim()){l("Zuerst den Code einf\xFCgen.");return}n?(await e.net.accept(o.value),l("Verbinde \u2026 (beide Ger\xE4te im selben WLAN?)")):(l("Erzeuge Antwort-Code \u2026"),r.value=await e.net.join(o.value),l("Antwort-Code bereit. Kopieren und zur\xFCckschicken \u2013 das Duell startet, sobald er ihn einf\xFCgt."))}}catch(h){l("Fehler: "+h.message)}})}controls(){let t=this.screen("controls",{cls:"menu",body:`<h1>Steuerung</h1>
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
        <span>Waffe wechseln</span><span>D-Pad \u2191</span><span>1 Schwert \xB7 2 Schleuder \xB7 3 Sniper \xB7 4 AR \xB7 5 Blitz \xB7 6 Pistolen \xB7 7 Sense \xB7 8 Energie-AR \xB7 9 Giga \xB7 0 Furz \xB7 \u2212 Hyper-Sniper \xB7 = RPG \xB7 B Minigun \xB7 H Hyper-Minigun \xB7 L Raketen-Sniper \xB7 U Revolver (1/R = nachladen) \xB7 I Netzkanone \xB7 Y Nunchaku \xB7 , Sterne-Pistole \xB7 Tab \xB7 Mausrad</span>
        <span>Steinrad (Steinsorte)</span><span>D-Pad \u2193 halten + rechter Stick</span><span>V halten + Pfeile/Maus</span>
        <span>Ballon ein-/aussteigen</span><span>Y</span><span>F</span>
        <span>Ballon: Bordgesch\xFCtz</span><span>RT halten</span><span>Linke Maustaste</span>
        <span>Ballon steigen / sinken</span><span>A / B</span><span>Leertaste / C</span>
        <span>Pause</span><span>Men\xFC-Taste</span><span>Esc / P</span>
        <span>Musik an/aus</span><span>View-Taste</span><span>N</span>
      </div>
      <div class="hint">Trampoline schleudern dich auf die D\xE4cher \u2013 A halten f\xFCr extra H\xF6he!</div>
      <div class="btn" style="margin-top:16px">Zur\xFCck</div>`});this.show("controls"),this.nav=new Qn([...t.querySelectorAll(".btn")],()=>this.game.toMenu())}pause(){let t=[["resume","Weiter"],["restart","Level neu starten"],["controls","Steuerung"],["menu","Hauptmen\xFC"]],e=this.screen("pause",{cls:"menu",body:`<h1>Pause</h1>${t.map(([,n])=>`<div class="btn">${n}</div>`).join("")}`});this.show("pause"),this.nav=new Qn([...e.querySelectorAll(".btn")],n=>this.game.pauseAction(t[n][0]))}result(t){let e=t.won?[["next",t.L>=1e4?"Zum Hauptmen\xFC":`Weiter zu Level ${t.L+1}`],["shop","Shop"],["retry","Nochmal"],["menu","Hauptmen\xFC"]]:[["retry","Nochmal versuchen"],["shop","Shop"],["menu","Hauptmen\xFC"]],n=this.screen("result",{cls:"menu",body:t.won?`<h1>${t.L>=1e4?"FINALNIGHT GESCHAFFT!":"Level geschafft!"}</h1>
        <h2>${t.bossName} ist geplatzt! \u{1F389}</h2>
        <div style="font-size:20px;line-height:1.6;margin-bottom:14px;text-align:center">
          Zeit: <b>${Fh(t.time)}</b>${t.newBest?' <span class="stars">Neue Bestzeit!</span>':""}<br>
          Gegner geplatzt: <b>${t.popped}</b><br>
          ${t.lines.map(i=>`${i[0]}: <span class="stars">+${i[1]} \u2B50</span>`).join("<br>")}<br>
          <b>Total: <span class="stars">+${t.stars} \u2B50</span></b> (jetzt ${this.game.save.stars})
        </div>${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`:`<h1>Schwindlig!</h1><h2>Dir sind die Herzen ausgegangen.</h2>
        <div style="font-size:19px;margin-bottom:14px">Gesammelte Sterne bleiben dir: <span class="stars">+${t.stars} \u2B50</span>. Tipp: Im Shop gibt es mehr Herzen.</div>
        ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`});this.show("result"),this.nav=new Qn([...n.querySelectorAll(".btn")],i=>this.game.resultAction(e[i][0]))}buildHud(){this.hud=bp(`<div id="hud">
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
      <div class="wheel">${Ni.map((e,n)=>`<div class="seg s${n}" data-k="${e}"><div class="ic">${Be[e].icon}</div><div class="nm">${Be[e].name}</div><div class="ct"></div></div>`).join("")}<div class="hub">Steinrad</div></div>
      <div class="prompt"></div>
      <div class="toast"></div>
      <div class="banner"><div class="t1"></div><div class="t2"></div><div class="t3"></div></div>
      <div class="mini"></div>
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(e);this.h={hearts:t(".hearts"),lv:t(".lvname"),stars:t(".starcount"),enemies:t(".enemies"),time:t(".time"),boss:t(".bossbar"),bname:t(".bname"),bfill:t(".bossbar .fill"),tfill:t(".tfill"),cfill:t(".cfill"),clabel:t(".clabel"),weapon:t(".weapon"),battery:t(".battery"),bat:t(".battery .fill"),prompt:t(".prompt"),toast:t(".toast"),banner:t(".banner"),b1:t(".banner .t1"),b2:t(".banner .t2"),b3:t(".banner .t3"),scope:t(".scope"),bmark:t(".bossmark"),barrow:t(".bossmark .barrow"),blabel:t(".bossmark .blabel"),hurt:t(".hurt"),cross:t(".cross"),mini:t(".mini"),aim:t(".aimbox"),wheel:t(".wheel"),segs:[...this.hud.querySelectorAll(".wheel .seg")]},this._lastHearts=""}showHud(t){this.hud.classList.toggle("show",t)}toast(t,e=1.6){this.h.toast.textContent=t,this.h.toast.style.opacity=1,this.toastT=e}banner(t,e,n,i=5){this.h.b1.textContent=t,this.h.b2.textContent=e,this.h.b3.textContent=n,this.h.banner.style.opacity=1,this.bannerT=i}hurtFlash(){this.h.hurt.style.opacity=1,setTimeout(()=>{this.h.hurt.style.opacity=0},160)}updateHud(t,e){let n=this.h,i=`${e.hearts}/${e.maxHearts}`;if(i!==this._lastHearts){this._lastHearts=i;let a="";for(let l=0;l<e.maxHearts;l++){let c=e.hearts-l;a+=c>=1?'<span class="h">\u2764\uFE0F</span>':c>=.5?'<span class="h">\u{1F494}</span>':'<span class="h e">\u{1F90D}</span>',l%10===9&&(a+="<br>")}n.hearts.innerHTML=a}n.lv.textContent=e.levelName,n.stars.textContent=`\u2B50 ${e.stars}`,n.enemies.textContent=`Soldaten: ${e.enemiesLeft}`,n.time.textContent=Fh(e.time),n.boss.style.display=e.boss?"block":"none",e.boss&&(n.bname.textContent=`\u{1F451} ${e.boss.name}`,n.bfill.style.width=`${100*e.boss.hearts/e.boss.max}%`),n.tfill.style.width=`${e.tension*100}%`;let r=e.curve;if(n.cfill.style.left=r<0?`${50+r*50}%`:"50%",n.cfill.style.width=`${Math.abs(r)*50}%`,n.cfill.style.background=r<0?"#8ecae6":"#ffd166",n.clabel.textContent=r===0?"Kurve: gerade":`Kurve: ${r<0?"\u25C0 links":"rechts \u25B6"} ${Math.round(Math.abs(r)*100)}%`,n.weapon.textContent=(e.weapon==="revolver"&&e.rev?`\u{1F52B} Revolver ${e.rev.re?"\u{1F504} l\xE4dt \u2026":`${e.rev.mag}/6`} \xB7 \u{1F4E6} ${e.rev.ammo.toLocaleString("de-CH")}`:e.weapon==="nunchaku"?"\u{1F962} Nunchaku (halten = wirbeln \xB7 wehrt Sch\xFCsse ab)":e.weapon==="spistol"?"\u{1F31F} Sterne-Pistole (10 000 \u2B50 pro Kill \xB7 Boss 10)":e.weapon==="netgun"?"\u{1F578}\uFE0F Netzkanone (f\xE4ngt alle im Umkreis von 4 m)":e.weapon==="pistols"?"\u{1F4A0} Energie-Pistolen (100/s \xB7 durch W\xE4nde \xB7 Zielfernrohr)":e.weapon==="bsniper"?"\u{1F4A5} Raketen-Sniper (5/s \xB7 Explosion 7 m \xB7 Boss 4)":e.weapon==="hmini"?"\u{1F4AB} Hyper-Minigun (30/s \xB7 1 Schuss \xB7 Boss 5)":e.weapon==="minigun"?"\u{1F300} Minigun (30/s \xB7 3 Treffer \xB7 Boss 40)":e.weapon==="hsniper"?"\u{1F52D} Hyper-Sniper (1 Schuss \xB7 Boss 3)":e.weapon==="rpg"?"\u{1F9E8} Hyper-RPG (Explosion 7 m \xB7 Boss 4)":e.weapon==="giga"?"\u{1F531} Giga-Pistole (\u221E Schuss/s \xB7 1 Schuss \xB7 Boss 2 s)":e.weapon==="fart"?"\u{1F4A8} Furzkanone (2 Schuss \xB7 Boss 10)":e.weapon==="ear"?"\u2734\uFE0F Energie-AR (1 Schuss \xB7 Boss 5 \xB7 Zielfernrohr)":e.weapon==="scythe"?"\u{1F319} Boost-Sense (5 Hiebe \xB7 Boss 10 \xB7 Zielen = Boost)":e.weapon==="blitz"?"\u{1F329}\uFE0F Blitzkanone (2 Treffer \xB7 Boss 10 \xB7 prallt ab \xB7 blendet)":e.weapon==="pistols"?"\u{1F4A0} Energie-Pistolen (100/s \xB7 2 Treffer \xB7 Boss 10)":e.weapon==="cannon"?"\u{1F4A5} Bordgesch\xFCtz (1 Schuss \xB7 Boss 10)":e.weapon==="sword"?"\u{1F5E1}\uFE0F Schwert (5 Hiebe \xB7 Boss 10)":e.weapon==="sniper"?"\u{1F3AF} Sniper (Kopf 1 \xB7 Bauch 2 \xB7 Bein 5)":e.weapon==="ar"?"\u26A1 AR (1 s draufhalten)":`\u{1FA83} Schleuder (Zielfernrohr \xB7 ${e.dmg>1?1:2} Schuss)`)+(e.ammo!==null?` \xB7 \u{1F4E6} ${e.ammo}`:"")+(e.weapon==="sling"?` \xB7 ${Be[e.stone].icon} ${Be[e.stone].name}${e.stoneCount!==null?" \xD7"+e.stoneCount:""}`:""),n.cfill.parentElement.parentElement.style.display="none",n.wheel.style.display=e.wheel?"block":"none",e.wheel)for(let a of n.segs){let l=a.dataset.k;a.classList.toggle("sel",l===e.wheel),a.classList.toggle("empty",l!=="kiesel"&&e.stones[l]<=0),a.querySelector(".ct").textContent=l==="kiesel"?"\u221E":`\xD7${e.stones[l]}`}n.scope.style.display=e.scope?"block":"none";let o=e.bossMark;o&&!e.scope?(n.bmark.style.display="flex",n.bmark.style.left=`${o.x*100}%`,n.bmark.style.top=`${o.y*100}%`,n.barrow.style.display=o.inside?"none":"block",n.barrow.style.transform=`rotate(${o.ang}rad)`,n.blabel.textContent=`\u{1F451} Boss ${o.dist} m`):n.bmark.style.display="none",n.cross.style.display=e.scope?"none":"block",n.aim.style.display=e.scope?"none":"flex",n.battery.style.display=e.battery!==null?"block":"none",e.battery!==null&&(n.bat.style.width=`${e.battery*100}%`),e.prompt?(n.prompt.style.display="block",n.prompt.textContent=e.prompt):n.prompt.style.display="none",n.mini.textContent=e.device==="touch"?"":e.device==="gamepad"?"\u{1F3AE} Controller":"\u2328\uFE0F Tastatur/Maus \u2013 Klick ins Bild f\xFCr Maussteuerung",this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(n.toast.style.opacity=0)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&(n.banner.style.opacity=0))}};function Fh(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${String(e).padStart(2,"0")}`}var cv=160,hv=0,Tp=1.1,uv={head:1,body:.5,legs:.2},dv=8,fv=.2,pv=.28,mv=170,Bh=6,gv=1,xv=10,yv=60,Mv=.9,Oh=4,vv=.3,zh=2.4,_v=90,Ev=.35,wv=150,Sv=1e4,bv=1/30,Tv=180,Rv=3,Av=40,Cv=.4,Pv=2.6,Rp={normal:[2,1],boss:[10,5]},Ap=110,kh=.3,yS=Math.cos(7*Math.PI/180);var Iv=95,Lv=.3,Dv=10,Nv=Math.cos(8*Math.PI/180),Hv=.25,Uv=.01,Fv={blitz:150,pistols:120},Cp={normal:2,boss:10},Bv=3,Ov=1.5,Gh={normal:5,boss:10,small:2},zv=1.2,Pp=6,kv=5,Gv=1.8,Vv=.9,Ip=300,Wv=3,Xv=1,qv=70,Lp=7,Yv=4,$v=2,MS=Math.cos(5*Math.PI/180),Zv=80,Kv=.085,Jv=220,Dp=5,Vh=3.3,jv=.9,Np=34,Qv=.35,t_=120,e_=0,n_=.125;function i_(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Wh=class{constructor(){let t=document.getElementById("game");this.renderer=new _l({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pa,this.scene=new pr,this.camera=new nn(65,window.innerWidth/window.innerHeight,.1,4e3),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}),this.save=Ep(),this.input=new bl(t),this.audio=new Tl,this.audio.musicOn=this.save.music;let e=new URLSearchParams(location.search).get("seed");this.worldSeed=e?+e>>>0:Math.random()*1e9>>>0,this.buildWorld(this.save.world||"fantasy",this.worldSeed),this.particles=new Bl(this.scene),this.projectiles=new Ol(this.scene,this.world,this.particles,this.audio),this.projectiles.onRocket=n=>this.explodeRocket(n),this.preview=new zl(this.scene),this.projectiles.homing=n=>this.magnetTarget(n),this.stone="kiesel",this.wheelOpen=!1,this.wheelSel="kiesel",this.player=new co(this.scene,this.world,this.audio,this.particles),this.player.model.visible=!1,this.cam=new ql(this.camera,this.world.collision),this.ui=new Zl(this),this.scaling=Yl(1),this.enemies=[],this.balloons=[],this.pickups=[],this.state="title",this.net=new Wl,this.net.onOpen=()=>this.onNetOpen(),this.net.onMessage=n=>this.onNet(n),this.net.onClose=()=>this.onNetClose(),this.duel=null,this.remote=null,this.weapon="sword",this.tension=0,this.curve=0,this.fireHeld=!1,this.sniperCd=0,this.time=0,this.clock=new Vr,t.addEventListener("click",()=>{this.audio.init(),this.state==="playing"&&this.input.lastDevice!=="touch"&&this.input.requestPointerLock()}),document.getElementById("loading").remove(),this.ui.title(),this.loop()}persist(){wp(this.save)}buildWorld(t,e){if(this._worldObjs)for(let r of this._worldObjs)this.scene.remove(r);let n=new Set(this.scene.children),i=Ff(e,{selenit:t==="selenit"});vp(i.anchors),this.world=new Hl(this.scene,i),this._worldObjs=this.scene.children.filter(r=>!n.has(r)),this.worldKind=t,this.worldSeed=e,this.projectiles&&(this.projectiles.world=this.world),this.player&&(this.player.world=this.world),this.remote&&(this.remote.world=this.world),this.cam&&(this.cam.col=this.world.collision)}onTitleConfirm(){this.state==="title"&&(this.audio.init(),this.audio.setMusic(this.save.music),this.toMenu())}toMenu(){this.duel&&(this.net.send({t:"bye"}),this.net.close(),this.duel=null),this.remote&&(this.remote.model.visible=!1),this.state="menu",this.clearLevel(),this.ui.showHud(!1),this.input.releasePointerLock(),this.ui.mainMenu(),this.menuBack=null}menuAction(t){t==="play"?this.startLevel(Math.min(this.save.unlocked,1e4)):t==="levels"?(this.ui.levelSelect(),this.menuBack=()=>this.toMenu()):t==="shop"?(this.ui.shop(()=>this.toMenu()),this.menuBack=()=>this.toMenu()):t==="controls"?(this.ui.controls(),this.menuBack=()=>this.toMenu()):t==="music"?(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.mainMenu(),this.ui.nav.i=4,this.ui.nav.render()):t==="settings"?(this.ui.settings(),this.menuBack=()=>this.toMenu()):t==="world"?(this.save.world=(this.save.world||"fantasy")==="fantasy"?"selenit":"fantasy",this.persist(),this.buildWorld(this.save.world,Math.random()*1e9>>>0),this.ui.mainMenu(),this.ui.nav.i=6,this.ui.nav.render()):t==="fullscreen"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):t==="quit"&&window.finalnightDesktop&&window.finalnightDesktop.quit()}pauseAction(t){t==="resume"?this.resume():t==="restart"?this.duel?(this.resume(),this.duelRespawn()):this.startLevel(this.level.L):t==="controls"?(this.ui.controls(),this.ui.nav.onSelect=()=>this.ui.pause(),this.menuBack=()=>this.ui.pause()):t==="menu"&&this.toMenu()}resultAction(t){let e=this.level.L;if(t==="next")e>=1e4?this.toMenu():this.startLevel(e+1);else if(t==="retry")this.startLevel(e);else if(t==="menu")this.toMenu();else if(t==="shop"){let n=()=>{this.ui.result(this.lastResult),this.menuBack=null};this.ui.shop(n),this.menuBack=n}}pause(){this.ammoDirty&&(this.persist(),this.ammoDirty=!1),this.state="paused",this.audio.stretch(0),this.audio.blowerSound(!1),this.input.releasePointerLock(),this.ui.pause(),this.menuBack=()=>this.resume()}resume(){this.state="playing",this.ui.hideAll(),this.menuBack=null}clearLevel(){this.revMag>0&&(this.save.revAmmo+=this.revMag,this.revMag=0,this.persist());for(let t of this.enemies)t.remove();for(let t of this.balloons)t.remove();this.blower&&(this.blower.remove(),this.blower=null),this.player&&(this.player.ride=null);for(let t of this.pickups)this.scene.remove(t.mesh);this.enemies=[],this.balloons=[],this.pickups=[],this.projectiles.clear(),this.preview.setVisible(!1),this.boss=null,this.player.model.visible=!1,this.audio.stretch(0),this.audio.blowerSound(!1)}startLevel(t){this.clearLevel(),this.audio.init();let e=uo(t);this.level=e,this.scaling=Yl(t);let n=i_(e.seed),i=this.world,r=(y,v,_=i.spots.street)=>{let E=null,S=1/0;for(let M of _){let b=(M.x-y)**2+(M.z-v)**2;b<S&&(S=b,E=M)}return E?E.clone():new A(y,0,v)},o=r(e.start[0],e.start[1]);o.y=i.collision.groundAt(o.x,o.z,5,6).h;let a=e.region.c,l=Math.atan2(-(a[0]-o.x),-(a[1]-o.z)),c=l,u=-1/0;for(let y=0;y<24;y++){let v=l+y/24*Math.PI*2,_=-Math.sin(v),E=-Math.cos(v),M=i.collision.segmentFree(o.x,o.y+1.6,o.z,o.x+_*40,o.y+1.6,o.z+E*40,20)*40+Math.cos(v-l)*8;M>u&&(u=M,c=v)}this.player.maxHearts=6+this.save.extraHearts,this.player.reset(o,c+Math.PI),this.player.model.visible=!0,this.cam.yaw=c,this.cam.pitch=-.12,this.tension=0,this.curve=0,this.weapon="sword",this.sniperCd=0,this.swordCd=0,this.levelTime=0,this.levelStars=0,this.popped=0,this.damageTaken=!1,this.revMag=Math.min(Bh,this.save.revAmmo),this.save.revAmmo-=this.revMag,this.revReloadT=0,this.winT=0,this.loseT=0;let f=y=>Math.hypot(y.x-a[0],y.z-a[1])<=e.region.r,h=[],d=y=>{let v=(i.spots[y]||[]).filter(E=>f(E)&&E.distanceTo(o)>30&&h.every(S=>S.distanceTo(E)>7));if(!v.length)return null;let _=v[n()*v.length|0].clone();return h.push(_),_};for(let y=0;y<e.count;y++){let v=y<e.forceSpaeher?"spaeher":e.types[n()*e.types.length|0],_=e.spots[y%e.spots.length];v==="spaeher"&&(_=n()<.8?"roof":"tower");let E=d(_)||d("street");if(!E)continue;this.spawnEnemy(v,E,{mode:"walk"})}for(let y=0;y<e.small;y++){let v=d("street")||d("arcade");if(!v)break;this.spawnEnemy("kleinwichtel",v,{mode:"walk"})}let p=e.boss,x=r(p.near[0],p.near[1],p.bridge&&i.spots.bridge.length?i.spots.bridge:i.spots.street),m={mode:"walk",chambers:p.chambers,minions:!!p.minions,mega:!!p.mega,scale:p.mega?1.45:1};if(x.y=i.collision.groundAt(x.x,x.z,x.y+2,3).h,this.boss=this.spawnEnemy("boss",x,m),e.balloon){let y=i.spots.street.filter(_=>{let E=_.distanceTo(o);return E>12&&E<60}),v=y.length?y[0]:o.clone().add(new A(8,0,0));this.balloons.push(new Xl(this,v.x,v.z,t))}for(let y=0;y<e.hearts;y++){let v=d("street");if(!v)break;let _=cp();_.position.copy(v),this.scene.add(_),this.pickups.push({mesh:_,pos:v})}let g=2+Math.floor(t/8);for(let y=0;y<g;y++){let v=d(y%2?"roof":"arcade")||d("street");if(!v)break;let _=["eis","klebe","magnet"][n()*3|0],E=new ee,S=new Ut({color:Be[_].color,emissive:Be[_].color,emissiveIntensity:.4,roughness:.4});for(let M=0;M<6;M++){let b=new N(new un(.22,0),S);b.position.set((Math.random()-.5)*.6,.2+(M>3?.25:0),(Math.random()-.5)*.6),b.castShadow=!0,E.add(b)}E.position.copy(v),this.scene.add(E),this.pickups.push({mesh:E,pos:v,stone:_,amount:5})}this.stone="kiesel",this.wheelOpen=!1,this.state="playing",this.ui.hideAll(),this.ui.showHud(!0),this.ui.banner(`Level ${t} / ${1e4}`,e.name,`${e.intro}  Boss: ${e.bossName}`,6),this.menuBack=null}onNetOpen(){this.net.isHost&&(this.net.send({t:"start",w:this.worldKind,s:this.worldSeed}),this.startDuel(!0))}onNetClose(){this.duel&&(this.duel=null,this.ui.toast("\u{1F50C} Verbindung zum Bruder getrennt",3),this.toMenu())}onNet(t){if(t.t==="start"){(t.w!==this.worldKind||t.s!==this.worldSeed)&&this.buildWorld(t.w,t.s),this.startDuel(!1);return}if(!this.duel)return;let e=this.remote;if(t.t==="s")this.duel.target=t,this.duel.lastMsg=this.time,!e.model.visible&&t.a&&e.pos.set(t.p[0],t.p[1],t.p[2]);else if(t.t==="shot")for(let n of t.l)this.spawnRemoteShot(n);else t.t==="hit"?this.state==="playing"&&this.hurtPlayer(t.d,this.player.center()):t.t==="dead"?(this.duel.me++,this.audio.pop(0),this.ui.toast(`\u{1F389} Du hast deinen Bruder erwischt! ${this.duel.me} : ${this.duel.him}`,2.5)):t.t==="bye"&&(this.duel=null,this.net.close(),this.ui.toast("Dein Bruder hat das Duell verlassen",3),this.toMenu())}startDuel(t){this.clearLevel(),this.audio.init(),this.level={L:0,name:"LAN-Duell",bossName:""},this.scaling=Yl(1),this.duel={me:0,him:0,isHost:t,sendT:0,target:null,lastMsg:0,beamT:0},this.remote||(this.remote=new co(this.scene,this.world,this.audio,this.particles),this.remote.model.traverse(n=>{if(!n.isMesh||!n.material||!n.material.color)return;let i=n.material.color.getHexString();i==="1f5fbf"?(n.material=n.material.clone(),n.material.color.set("#c0392b")):i==="f0cf6a"&&(n.material=n.material.clone(),n.material.color.set("#4a2e1a"))})),this.remote.world=this.world,this.remote.model.visible=!1,this.remote.hearts=6;let e=this.duelSpawnPoint(t?-1:1);this.player.maxHearts=6+this.save.extraHearts,this.player.reset(e.pos,e.yaw+Math.PI),this.player.model.visible=!0,this.cam.yaw=e.yaw,this.cam.pitch=-.12,this.tension=0,this.curve=0,this.weapon="sword",this.sniperCd=0,this.swordCd=0,this.levelTime=0,this.levelStars=0,this.popped=0,this.damageTaken=!1,this.winT=0,this.loseT=0,this.projectiles.newPlayer=[],this.state="playing",this.ui.hideAll(),this.ui.showHud(!0),this.ui.banner("LAN-Duell","Du gegen deinen Bruder","Alle deine gekauften Waffen gehen. Wer erwischt wird, steigt nach 3 Sekunden wieder ein. Du bist blau, dein Bruder rot.",6),this.menuBack=null}duelSpawnPoint(t,e=null){let n=this.world,i=n.spots.street,r=null,o=-1/0;for(let c=0;c<(e?40:i.length);c++){let u=e?i[Math.random()*i.length|0]:i[c];if(!u)continue;let f=Math.hypot(u.x,u.z),h=e?Math.min(140,u.distanceTo(e))-f*.3:-Math.hypot(u.x-t*70,u.z-t*15);h>o&&(o=h,r=u)}let a=r?r.clone():new A(t*60,0,0);a.y=n.collision.groundAt(a.x,a.z,a.y+5,8).h;let l=Math.atan2(a.x,a.z);return{pos:a,yaw:l}}duelRespawn(){let t=this.duelSpawnPoint(0,this.remote?this.remote.pos:null);this.player.reset(t.pos,t.yaw+Math.PI),this.player.ride=null,this.cam.yaw=t.yaw,this.cam.pitch=-.12,this.loseT=0,this.ui.toast("Wieder im Spiel! \u2764\uFE0F",1.5)}duelTick(t){let e=this.duel,n=this.player,i=this.remote;e.sendT-=t,e.sendT<=0&&(e.sendT=.05,this.net.send({t:"s",p:[+n.pos.x.toFixed(2),+n.pos.y.toFixed(2),+n.pos.z.toFixed(2)],y:+n.yaw.toFixed(3),cy:+this.cam.yaw.toFixed(3),w:n.balloon?"cannon":this.weapon,a:n.alive,h:n.hearts,pr:!!n.prone,cr:!!n.crouch,sh:!!n.shield,ai:!!(this.input.state&&this.input.state.aim),f:n.fireT>0,v:[+n.vel.x.toFixed(1),+n.vel.z.toFixed(1)]}));let r=this.projectiles.newPlayer;r&&r.length&&(this.net.send({t:"shot",l:r.map(c=>({o:[c.start.x,c.start.y,c.start.z].map(u=>+u.toFixed(2)),v:[c.vel.x,c.vel.y,c.vel.z].map(u=>+u.toFixed(2)),g:c.grav,w:c.weapon||"stone",m:c.energyMat||null,r:!!c.rocket,gr:!!c.grenade,fu:c.fuse||0,fa:!!c.fart}))}),r.length=0);let o=e.target;if(!o)return;let a=1-Math.exp(-t*14);Math.hypot(o.p[0]-i.pos.x,o.p[2]-i.pos.z)>15&&i.pos.set(o.p[0],o.p[1],o.p[2]),i.pos.x+=(o.p[0]-i.pos.x)*a,i.pos.y+=(o.p[1]-i.pos.y)*a,i.pos.z+=(o.p[2]-i.pos.z)*a;let l=o.y-i.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),i.yaw+=l*a,i.vel.set(o.v[0],0,o.v[1]),i.weapon=o.w==="cannon"?"sword":o.w,i.prone=o.pr,i.crouch=o.cr,i.shield=o.sh,i.hearts=o.a?Math.max(1,o.h):0,i.fireT=o.f?.3:0,i.grounded=!0,i.model.visible=this.time-e.lastMsg<3,i.animT=(i.animT||0)+t*Math.min(12,Math.hypot(o.v[0],o.v[1])*1.4),i.animatePose(t,Math.hypot(o.v[0],o.v[1]),o.ai||o.sh,0,o.cy),o.a||(i.model.rotation.x=Math.PI/2,i.model.position.y+=.3)}spawnRemoteShot(t){let e=this.projectiles,n=e.spawn("remote",new A(...t.o),new A(...t.v),0,t.g);n.weapon=t.w,t.gr?e.setGrenade(n,t.fu||1.8):t.r?e.setRocket(n):t.fa?e.setFart(n):t.m&&e.setEnergy(n,t.m,0);let i=["ear","hsniper","hmini"];if(n.damage=i.includes(t.w)?99:t.w==="sniper"?2:t.r?3:1,!t.gr&&!t.r){let r=this.player.pos.distanceTo(n.pos);t.w==="stone"||t.w==="fart"?t.fa&&this.audio.fart(r):this.audio.shoot(Math.max(.05,.3-r/300))}}duelMelee(t,e){if(!this.duel||!this.remote||!this.remote.alive||!this.remote.model.visible)return!1;let n=this.player,i=this.remote;return Math.hypot(i.pos.x-n.pos.x,i.pos.z-n.pos.z)-.5>t||Math.abs(i.pos.y-n.pos.y)>2?!1:(n.yaw=Math.atan2(i.pos.x-n.pos.x,i.pos.z-n.pos.z),this.net.send({t:"hit",d:e}),this.particles.puff(i.center(),new A(0,2,0),.6,.5,"#ffc2d1"),this.input.rumble(.6,.6,120),!0)}duelBeam(t,e){let n=this.duel,i=this.remote;if(!i||!i.alive||!i.model.visible||this.time<n.beamT)return;let r=i.center(),o=r.clone().sub(t),a=o.dot(e);a<=0||a>250||o.lengthSq()-a*a>.8*.8||this.world.collision.segmentFree(t.x,t.y,t.z,r.x,r.y,r.z,30)<.97||(n.beamT=this.time+.5,this.net.send({t:"hit",d:99}))}spawnEnemy(t,e,n={}){let i=new Gl(this,t,e,n);return this.enemies.push(i),i}onEnemyDefeated(t){this.popped++;let e=this.level.L,n=t.lastWeapon==="spistol"?Sv:t.isBoss?500:t.cfg.stars+Math.floor(e/10);if(this.levelStars+=n,this.save.stars+=n,this.save.totalStars+=n,this.persist(),t.isBoss){this.ui.toast(`${this.level.bossName.split(" (")[0]} ist geplatzt! +${n} \u2B50`,3),this.particles.confetti(t.pos.clone().add(new A(0,3,0)),400,16),this.audio.win(),this.winT=3.2,this.input.rumble(1,1,500);for(let i of this.enemies)i!==t&&i.alive&&i.defeat()}else this.ui.toast(`PLOPP! +${n} \u2B50`,1.2)}finishLevel(t){this.ammoDirty&&(this.persist(),this.ammoDirty=!1);let e=this.level.L,n=[["Gegner & Boss",this.levelStars]],i=0,r=!1;if(t){let o=Sp;n.push(["Level geschafft",o]),i+=o,this.damageTaken||(n.push(["Ohne einen Treffer",5]),i+=5),this.save.unlocked=Math.max(this.save.unlocked,Math.min(1e4,e+1)),(this.save.best[e]===void 0||this.levelTime<this.save.best[e])&&(this.save.best[e]=this.levelTime,r=!0),this.save.stars+=i,this.save.totalStars+=i,this.persist()}this.state="result",this.audio.stretch(0),this.audio.blowerSound(!1),this.preview.setVisible(!1),this.ui.showHud(!1),this.input.releasePointerLock(),this.lastResult={won:t,L:e,time:this.levelTime,popped:this.popped,stars:this.levelStars+i,lines:n,newBest:r,bossName:this.level.bossName},this.ui.result(this.lastResult)}updatePlaying(t,e){let n=this.player;if(e.wheel&&n.alive&&this.weapon==="sling"){this.wheelOpen||(this.wheelOpen=!0,this.wheelSel=this.stone,this.wheelVec={x:0,y:0},this.audio.click()),this.wheelVec.x=this.wheelVec.x*.7+e.wheelX,this.wheelVec.y=this.wheelVec.y*.7+e.wheelY;let h=this.wheelVec.x,d=this.wheelVec.y;if(Math.hypot(h,d)>.5){let p=Math.atan2(h,-d),x=(Math.round(p/(Math.PI/2))%4+4)%4,m=Ni[x];m!==this.wheelSel&&(this.wheelSel=m,this.audio.click())}t*=.25,e={...e,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,fire:this.fireHeld,jump:!1}}else if(this.wheelOpen){this.wheelOpen=!1;let h=this.wheelSel;h==="kiesel"||this.save.stones[h]>0?(this.stone=h,this.ui.toast(`${Be[h].icon} ${Be[h].name}`,1)):this.ui.toast(`Keine ${Be[h].name}e \u2013 Shop oder Steinhaufen suchen`,1.6)}if(this.levelTime+=t,e.stoneCycle&&this.weapon==="sling"){let h=Ni.indexOf(this.stone);for(let d=0;d<Ni.length;d++){h=(h+1)%Ni.length;let p=Ni[h];if(p==="kiesel"||this.save.stones[p]>0){this.stone=p;break}}this.ui.toast(`${Be[this.stone].icon} ${Be[this.stone].name}`,1),this.audio.click()}if(e.pause){this.pause();return}if(e.toggleMusic&&(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.toast(`Musik ${this.save.music?"an":"aus"}`)),this.weapon==="revolver"&&e.weapon1&&(e.weapon1=!1,e.reload=!0),e.weaponSwitch||e.weapon1||e.weapon2||e.weapon3||e.weapon4||e.weapon5||e.weapon6||e.weapon7||e.weapon8||e.weapon9||e.weapon0||e.weaponHS||e.weaponRPG||e.weaponMini||e.weaponHMini||e.weaponBS||e.weaponRev||e.weaponNet||e.weaponNun||e.weaponStar){let h=["sword","sling"];this.save.sniper&&h.push("sniper"),this.save.ar&&h.push("ar"),this.save.blitz&&h.push("blitz"),this.save.pistols&&h.push("pistols"),this.save.scythe&&h.push("scythe"),this.save.ear&&h.push("ear"),this.save.giga&&h.push("giga"),this.save.fart&&h.push("fart"),this.save.hsniper&&h.push("hsniper"),this.save.rpg&&h.push("rpg"),this.save.minigun&&h.push("minigun"),this.save.hmini&&h.push("hmini"),this.save.bsniper&&h.push("bsniper"),this.save.revolver&&h.push("revolver"),this.save.netgun&&h.push("netgun"),this.save.nunchaku&&h.push("nunchaku"),this.save.spistol&&h.push("spistol");let d=this.weapon;e.weapon1?d="sword":e.weapon2?d="sling":e.weapon3?d="sniper":e.weapon4?d="ar":e.weapon5?d="blitz":e.weapon6?d="pistols":e.weapon7?d="scythe":e.weapon8?d="ear":e.weapon9?d="giga":e.weapon0?d="fart":e.weaponHS?d="hsniper":e.weaponRPG?d="rpg":e.weaponMini?d="minigun":e.weaponHMini?d="hmini":e.weaponBS?d="bsniper":e.weaponRev?d="revolver":e.weaponNet?d="netgun":e.weaponNun?d="nunchaku":e.weaponStar?d="spistol":d=h[(h.indexOf(this.weapon)+1)%h.length],h.includes(d)?d!==this.weapon&&(this.weapon=d,this.tension=0,this.ui.toast({sniper:"\u{1F3AF} Sniper-Schleuder",ar:"\u26A1 AR \u2013 Schnellfeuer",sword:"\u{1F5E1}\uFE0F Schwert",sling:"\u{1FA83} Steinschleuder",blitz:"\u{1F329}\uFE0F Blitzkanone",pistols:"\u{1F4A0} Energie-Pistolen",scythe:"\u{1F319} Boost-Sense",ear:"\u2734\uFE0F Energie-AR (Hypersniper)",giga:"\u{1F531} Giga-Pistole",fart:"\u{1F4A8} Furzkanone",hsniper:"\u{1F52D} Hyper-Sniper",rpg:"\u{1F9E8} Hyper-RPG",minigun:"\u{1F300} Minigun",hmini:"\u{1F4AB} Hyper-Minigun",bsniper:"\u{1F4A5} Raketen-Sniper",revolver:"\u{1F52B} Revolver",netgun:"\u{1F578}\uFE0F Netzkanone",nunchaku:"\u{1F962} Nunchaku \u2013 gedr\xFCckt halten wehrt Sch\xFCsse ab",spistol:"\u{1F31F} Sterne-Pistole \u2013 10 000 \u2B50 pro Kill"}[d],1),this.audio.click()):this.ui.toast({ar:"AR im Shop kaufen (1000 \u2B50)",sniper:"Sniper im Shop kaufen (1000 \u2B50)",blitz:"Blitzkanone im Shop kaufen (4000 \u2B50)",pistols:"Energie-Pistolen im Shop kaufen (7000 \u2B50)",scythe:"Boost-Sense im Shop kaufen (3000 \u2B50)",ear:"Energie-AR im Shop kaufen (10000 \u2B50)",giga:"Giga-Pistole im Shop kaufen (40000 \u2B50)",fart:"Furzkanone im Shop kaufen (500 \u2B50)",hsniper:"Hyper-Sniper im Shop kaufen (5000 \u2B50)",rpg:"Hyper-RPG im Shop kaufen (8000 \u2B50)",minigun:"Minigun im Shop kaufen (3000 \u2B50)",hmini:"Hyper-Minigun im Shop kaufen (40000 \u2B50)",bsniper:"Raketen-Sniper im Shop kaufen (20000 \u2B50)",revolver:"Revolver im Shop kaufen (2 \u2B50)",netgun:"Netzkanone im Shop kaufen (2500 \u2B50)",nunchaku:"Nunchaku im Shop kaufen (1500 \u2B50)",spistol:"Sterne-Pistole im Shop kaufen (1 \u2B50)"}[d],1.5)}let i=n.alive&&this.winT<=0,r=i&&e.aim&&this.weapon!=="scythe",o=r&&(this.weapon==="sniper"||this.weapon==="sling"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="bsniper"||this.weapon==="pistols");if(this.tension&&(this.tension=0,this.audio.stretch(0)),this.slingCd=(this.slingCd||0)-t,i&&!n.balloon&&(this.weapon==="sling"||this.weapon==="fart")&&e.fire&&this.slingCd<=0&&this.shootSling(o,this.weapon==="fart"),this.gigaBeam&&(this.gigaBeam.visible=!1),i&&!n.balloon&&this.weapon==="giga"&&e.fire&&this.fireGiga(t),e.prone&&i&&!n.balloon&&(n.prone?n.prone=!1:n.grounded&&!n.swimming&&(n.prone=!0,n.dashT=0,this.ui.toast("Hingelegt \u{1F6CC}",1))),this.cam.prone=n.prone,n.shield=i&&!!e.shield&&!n.balloon&&!n.ride&&!n.prone&&!n.swimming,this.grenadeCd=(this.grenadeCd||0)-t,i&&!n.balloon&&e.grenade&&this.grenadeCd<=0&&this.throwGrenade(),this.hyperCd=(this.hyperCd||0)-t,i&&!n.balloon&&(this.weapon==="hsniper"||this.weapon==="rpg"||this.weapon==="bsniper")&&e.fire&&this.hyperCd<=0&&this.shootHyper(this.weapon),this.sniperCd-=t,i&&!n.balloon&&this.weapon==="sniper"&&e.fire&&!this.fireHeld&&this.sniperCd<=0&&this.useAmmo()&&this.shootSniper(o),this.arCd=(this.arCd||0)-t,i&&!n.balloon&&this.weapon==="ar"&&e.fire&&this.arCd<=0&&(this.arCd=n_,this.useAmmo()&&this.shootAR()),this.cannonCd=(this.cannonCd||0)-t,i&&n.balloon&&(n.balloon.aimCannon(this.cam.forward),e.fire&&this.cannonCd<=0&&this.shootCannon()),this.energyCd=(this.energyCd||0)-t,i&&!n.balloon&&(this.weapon==="blitz"||this.weapon==="pistols")&&e.fire){let h=this.weapon==="blitz"?Hv:Uv,d=0;for(;this.energyCd<=0&&d<12;)this.shootEnergy(this.weapon),this.energyCd+=h,d++;this.energyCd<0&&(this.energyCd=0)}if(this.earCd=(this.earCd||0)-t,i&&!n.balloon&&this.weapon==="ear"&&e.fire){let h=0;for(;this.earCd<=0&&h<3;)this.shootEnergy("ear"),this.earCd+=Kv,h++;this.earCd<0&&(this.earCd=0)}if(this.miniCd=(this.miniCd||0)-t,i&&!n.balloon&&(this.weapon==="minigun"||this.weapon==="hmini")&&e.fire){n.miniSpin=40;let h=0;for(;this.miniCd<=0&&h<4;)this.shootMini(),this.miniCd+=bv,h++;this.miniCd<0&&(this.miniCd=0)}if(this.revCd=(this.revCd||0)-t,this.revReloadT>0&&(this.revReloadT-=t,n.revolver&&(n.revolver.userData.drum.rotation.y+=t*20),this.revReloadT<=0)){let h=Math.min(Bh-this.revMag,this.save.revAmmo);this.revMag+=h,this.save.revAmmo-=h,this.ammoDirty=!0,this.audio.click()}i&&!n.balloon&&this.weapon==="revolver"&&e.reload&&this.reloadRevolver(),i&&!n.balloon&&this.weapon==="revolver"&&e.fire&&!this.fireHeld&&this.revCd<=0&&!(this.revReloadT>0)&&(this.revMag>0?this.shootRevolver():this.reloadRevolver()),this.netCd=(this.netCd||0)-t,i&&!n.balloon&&this.weapon==="netgun"&&e.fire&&this.netCd<=0&&this.shootNet(),this.nunCd=(this.nunCd||0)-t,n.nunSpin=i&&!n.balloon&&!n.ride&&this.weapon==="nunchaku"&&!!e.fire,n.nunSpin&&this.nunCd<=0&&(this.nunCd=vv,this.swingSword(zh),this.swordCd=0),this.spCd=(this.spCd||0)-t,i&&!n.balloon&&this.weapon==="spistol"&&e.fire&&!this.fireHeld&&this.spCd<=0&&this.shootStarPistol(),this.swordCd=(this.swordCd||0)-t,i&&this.weapon==="sword"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(),i&&this.weapon==="scythe"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(Vh),this.dashCd=(this.dashCd||0)-t,i&&this.weapon==="scythe"&&e.aim&&!this.aimHeld&&this.dashCd<=0&&!n.balloon&&!n.swimming&&this.scytheDash(),n.dashT>0&&this.dashHits(),this.aimHeld=e.aim,this.fireHeld=e.fire;let a=null;if(i&&e.placeBlower&&!n.balloon&&!n.ride){this.blower||(this.blower=new Vl(this));let h=-Math.sin(this.cam.yaw),d=-Math.cos(this.cam.yaw);this.blower.place(n.pos.x+h*2.6,n.pos.y,n.pos.z+d*2.6,this.cam.yaw+Math.PI),this.audio.pickup(),this.ui.toast("\u{1F32C}\uFE0F Laubbl\xE4ser hingestellt \u2013 F / Y zum Draufsteigen",2)}if(i&&n.ride&&e.interact?(n.ride.occupied=!1,n.pos.copy(n.ride.pos).add(new A(Math.cos(this.cam.yaw)*1.6,1,-Math.sin(this.cam.yaw)*1.6)),n.vel.copy(n.ride.vel),n.vel.y=Math.max(0,n.vel.y),n.grounded=!1,n.ride=null,this.audio.blowerSound(!1),this.ui.toast("Abgestiegen",1),e.interact=!1):i&&!n.ride&&!n.balloon&&this.blower&&Math.hypot(this.blower.pos.x-n.pos.x,this.blower.pos.z-n.pos.z)<2.6&&Math.abs(this.blower.pos.y-n.pos.y)<2.5&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: Auf den Laubbl\xE4ser steigen`,e.interact&&(n.ride=this.blower,this.blower.occupied=!0,n.prone=!1,this.audio.pickup(),this.ui.toast("\u{1F32C}\uFE0F Laubbl\xE4ser-Ritt! Leertaste/A = hoch, C/B = runter, Strg/L3 = schneller, F/Y = absteigen",3.5),e.interact=!1)),n.ride&&(a=null),i&&n.balloon){if(a=null,e.interact){let h=n.balloon;h.occupied=!1,n.balloon=null;let d=new A(Math.cos(h.yaw),0,-Math.sin(h.yaw)).multiplyScalar(2.2);n.pos.copy(h.pos).add(d),n.pos.y+=1.2,n.vel.copy(h.vel),n.grounded=!1,this.audio.blowerSound(!1),this.ui.toast("Ausgestiegen",1)}}else if(i&&!n.ride){let h=this.balloons.find(d=>!d.occupied&&Math.hypot(d.pos.x-n.pos.x,d.pos.z-n.pos.z)<4.2&&Math.abs(d.pos.y-n.pos.y)<3);h&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: In den Heissluftballon steigen`,e.interact&&(h.occupied=!0,n.balloon=h,this.audio.pickup(),this.ui.toast("\u{1F388} Laubbl\xE4ser an! A = steigen, B = sinken, RT = Bordgesch\xFCtz",3)))}let l=n.balloon?o?"scope":"balloon":o?"scope":r||this.tension>0?"aim":"normal",c=n.balloon?e:null;for(let h of this.balloons)h.update(t,h===n.balloon?c:null,this.cam.yaw);n.balloon&&n.balloon.seat(n.pos),this.blower&&this.blower.update(t,n.ride?e:null,this.cam.yaw),n.ride&&n.ride.seat(n.pos),n.weapon=this.weapon,this.input.touch.setContext({weapon:n.balloon?"cannon":this.weapon,balloon:!!n.balloon}),n.update(t,i?e:{...e,moveX:0,moveY:0,jump:!1},this.cam.yaw,r&&!o||n.shield,this.tension),n.model.visible=l!=="scope",this.cam.update(t,n.pos,e,l,1);let u=i&&!o&&!["sword","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper","revolver","netgun","nunchaku","spistol"].includes(this.weapon)&&(r||this.tension>0);if(this.preview.setVisible(u),u){let{origin:h,vel:d,curve:p,grav:x}=this.launchParams(this.weapon==="sling"?this.tension:1);this.preview.update(h,d,p,this.world,m=>this.enemies.find(g=>g.testHit(m,.05)),this.time,x)}this.projectiles.update(t,h=>{if(h.owner==="player"){if(this.duel&&this.remote&&this.remote.alive&&h.pos.distanceToSquared(this.remote.center(this._rc||(this._rc=new A)))<.8)return this.particles.puff(h.pos,new A(0,1.5,0),.5,.4,"#ffc2d1"),h.rocket&&this.particles.puff(h.pos,new A(0,3,0),2.5,.8,"#ffb347"),!0;for(let p of this.enemies){let x=p.testHit(h.pos);if(x){let m=x.chamber;p.lastWeapon=h.weapon;let g=h.pos.distanceTo(h.start),y;if(h.weapon==="sniper")y=m.maxHp*uv[x.zone]+1e-4,x.zone==="head"?this.ui.toast("KOPFTREFFER! \u{1F3AF}",1.2):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1);else{if(h.weapon==="rpg"||h.weapon==="grenade"||h.weapon==="bsniper")return this.explodeRocket(h),!0;if(h.weapon==="hsniper"){let v=1;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Wv/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4,g>55&&this.ui.toast(`Hyper-Treffer! ${Math.round(g)} m`,1)}else if(h.weapon==="hmini"){let v=1;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Dp/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else{if(h.weapon==="netgun")return this.explodeRocket(h),!0;if(h.weapon==="revolver"||h.weapon==="spistol"||h.weapon==="nunref"){let v=1;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*xv/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="minigun"){let v=Rv;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Av/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="ear"){let v=1;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Dp/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="blitz"||h.weapon==="pistols"){let v=Cp.normal;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Cp.boss/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4,p.blindT=p.isBoss?Ov:Bv}else if(h.weapon==="cannon"){let v=1;if(p.isBoss){let _=p.chambers.length,E=p.chambers.indexOf(m),S=M=>Math.round(M*Dv/_);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="ar")y=m.maxHp/dv+1e-4;else{let v=this.save.stonePower>0?1:0,_=Rp.normal[v];if(p.isBoss){let E=p.chambers.length,S=p.chambers.indexOf(m),M=Rp.boss[v],b=D=>Math.round(D*M/E);_=Math.max(1,b(S+1)-b(S))}y=m.maxHp/_+1e-4,h.curve!==0&&Math.abs(h.curve)>.2?this.ui.toast("Kurvenschuss!",1):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1)}}}if(p.applyHit(m,y,h.vel),h.fart)for(let v=0;v<10;v++)this.particles.puff(h.pos,new A((Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3),.5,1,"#a7d86a");return p.alive&&h.stone==="eis"&&(p.frozenT=p.isBoss?Of:Bf,this.ui.toast("Eingefroren! \u{1F9CA}",1),this.particles.puff(h.pos,new A(0,1,0),.6,.6,"#d8f6ff")),p.alive&&h.stone==="klebe"&&(p.slowT=zf,this.ui.toast("Klebt! \u{1F36F}",1)),!0}}return!1}h.owner;let d=n.center(this._pc||(this._pc=new A));if(n.balloon&&(d.y=n.balloon.pos.y+1.4),n.alive&&n.nunSpin&&h.owner==="enemy"&&h.pos.distanceToSquared(d)<zh*zh)return this.nunReflect(h,d),!1;if(n.alive&&n.shield&&h.pos.distanceToSquared(d)<1.4){let p=-Math.sin(this.cam.yaw),x=-Math.cos(this.cam.yaw),m=h.pos.x-d.x,g=h.pos.z-d.z,y=Math.hypot(m,g)||1;if((m*p+g*x)/y>.17)return this.shieldBlock(h.pos),!0}return n.alive&&h.pos.distanceToSquared(d)<.7?(this.hurtPlayer(h.damage,h.pos),!0):!1});for(let h of this.enemies)h.update(t);this.enemies=this.enemies.filter(h=>!h.removed);for(let h of this.pickups)if(!h.taken){if(h.mesh.rotation.y+=t*2,h.mesh.position.y=h.pos.y+Math.sin(this.time*3+h.pos.x)*.15,h.stone){n.alive&&h.pos.distanceTo(n.pos)<1.8&&(h.taken=!0,this.scene.remove(h.mesh),this.save.stones[h.stone]+=h.amount,this.persist(),this.audio.pickup(),this.ui.toast(`+${h.amount} ${Be[h.stone].icon} ${Be[h.stone].name}e`,1.5));continue}n.alive&&h.pos.distanceTo(n.pos)<1.8&&n.hearts<n.maxHearts&&(h.taken=!0,this.scene.remove(h.mesh),n.heal(1),this.audio.pickup(),this.ui.toast("+1 \u2764\uFE0F",1))}if(this.winT>0&&(this.winT-=t,this.winT<=0)){this.finishLevel(!0);return}if(this.loseT>0&&(this.loseT-=t,this.loseT<=0))if(this.duel)this.duelRespawn();else{this.finishLevel(!1);return}this.duel&&this.duelTick(t);let f=this.boss&&this.boss.alive;this.ui.updateHud(t,{hearts:n.hearts,maxHearts:n.maxHearts,levelName:this.duel?`\u{1F50C} LAN-Duell \xB7 Du ${this.duel.me} : ${this.duel.him} Bruder`:`Level ${this.level.L}: ${this.level.name}`,stars:this.save.stars,enemiesLeft:this.enemies.filter(h=>h.alive&&!h.isBoss).length,time:this.levelTime,boss:f?{name:this.level.bossName,hearts:this.boss.hearts,max:this.boss.maxHearts}:null,tension:this.weapon==="sling"?Math.max(0,1-(this.slingCd||0)/kh):this.weapon==="sniper"?Math.max(0,1-this.sniperCd/Tp):0,curve:this.curve,ammo:n.balloon||["sling","sword","blitz","pistols","scythe","ear","giga","fart","hsniper","rpg","minigun","hmini","bsniper","revolver","netgun","nunchaku","spistol"].includes(this.weapon)?null:this.save.ammo,stone:this.stone,stoneCount:this.stone==="kiesel"?null:this.save.stones[this.stone],stones:this.save.stones,wheel:this.wheelOpen?this.wheelSel:null,weapon:n.balloon?"cannon":this.weapon,dmg:this.save.stonePower>0?2:1,rev:this.weapon==="revolver"?{mag:this.revMag||0,ammo:this.save.revAmmo,re:this.revReloadT>0}:null,bossMark:this.bossMarker(),scope:o,battery:n.balloon?n.balloon.battery:null,prompt:a,device:this.input.lastDevice})}bossMarker(){let t=this.boss;if(!t||!t.alive)return null;let e=t.pos.clone();e.y+=3.2*t.scale;let n=Math.round(e.distanceTo(this.player.pos));e.project(this.camera);let i=e.x,r=e.y,o=e.z>1;o&&(i=-i,r=-r);let a=!o&&Math.abs(i)<.92&&Math.abs(r)<.88,l=0;if(!a){let c=Math.max(Math.abs(i)/.92,Math.abs(r)/.85,1e-6);o&&c<1,i/=c,r/=c,l=Math.atan2(-r,i)}return{x:(i+1)/2,y:(1-r)/2,dist:n,inside:a,ang:l}}assistDir(t,e){return e.clone().normalize()}launchParams(t){let e=this.player,n=this.cam.forward.clone();if(this.weapon==="ar"){let r=e.balloon?e.balloon.pos.clone().add(new A(0,2,0)):this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(t_),curve:0,grav:e_}}if(this.weapon==="sniper"){let r=this.cam.cam.position.clone().addScaledVector(n,1);return{origin:r,vel:this.assistDir(r,n).multiplyScalar(cv),curve:0,grav:hv}}return{origin:this.cam.cam.position.clone().addScaledVector(n,1),vel:n.multiplyScalar(Ap),curve:0,grav:0}}shootSling(t,e=!1){let{origin:i,vel:r,grav:o}=this.launchParams(1);if(r.copy(this.assistDir(i,r.clone().normalize()).multiplyScalar(Ap)),e){r.normalize().multiplyScalar(Zv);let l=this.projectiles.spawn("player",i,r,0,0);l.damage=Uh(this.save),l.weapon="fart",this.projectiles.setFart(l),this.slingCd=kh,this.audio.fart(0),this.particles.puff(i,r.clone().multiplyScalar(.02),.5,.6,"#b5e07a"),this.input.rumble(.3,.3,120);return}let a=this.projectiles.spawn("player",i,r,0,o);a.damage=Uh(this.save),this.slingCd=kh,this.stone!=="kiesel"&&(this.save.stones[this.stone]>0&&(this.save.stones[this.stone]--,this.ammoDirty=!0,this.projectiles.setStone(a,this.stone)),this.save.stones[this.stone]<=0&&(this.ui.toast(`${Be[this.stone].name}e leer \u2013 zur\xFCck zum Kiesel`,1.4),this.stone="kiesel")),this.audio.shoot(1),this.input.rumble(.2,.5,90),this.cam.shake=.15}swingSword(t=Pv){let e=this.player;if(this.swordCd=Cv,e.swingT=ho,this.audio.shoot(.35),this.duelMelee(t,1))return;let n=null,i=1/0;for(let r of this.enemies){if(!r.alive||r.state==="flee")continue;let o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a)-.55*r.scale,c=e.pos.y+1-(r.pos.y+1.1*r.scale);l>t||Math.abs(c)>1.6*r.scale+.8||l<i&&(i=l,n=r)}n&&(e.yaw=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z),this.meleeHit(n),this.input.rumble(.6,.6,120),this.cam.shake=.25)}meleeHit(t){let e=this.player;t.lastWeapon=this.weapon;let n=new A(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize().multiplyScalar(8),i=t.chambers.find(o=>o.alive);if(!i)return;let r=t.type==="kleinwichtel"?Gh.small:Gh.normal;if(t.isBoss){let o=t.chambers.length,a=t.chambers.indexOf(i),l=c=>Math.round(c*Gh.boss/o);r=Math.max(1,l(a+1)-l(a))}t.applyHit(i,i.maxHp/r+1e-4,n)}scytheDash(){let t=this.player,e=this.cam.forward,n=Math.hypot(e.x,e.z)||1,i=Math.max(7,Math.min(24,7+e.y*30));t.dash(e.x/n*Np,i,e.z/n*Np,Qv),this.dashCd=jv,this.dashHit=new Set,t.swingT=ho,this.audio.zap("blitz"),this.particles.puff(t.pos.clone().add(new A(0,1,0)),new A(-e.x,.3,-e.z),.5,.4,"#b7a3ff"),this.input.rumble(.4,.7,120),this.cam.shake=Math.max(this.cam.shake,.15)}dashHits(){let t=this.player;this.duel&&!this.dashHit.has("remote")&&this.duelMelee(Vh+.5,2)&&this.dashHit.add("remote");for(let e of this.enemies){if(!e.alive||this.dashHit.has(e))continue;let n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)-.55*e.scale,i=t.pos.y+1-(e.pos.y+1.1*e.scale);n>Vh||Math.abs(i)>1.6*e.scale+1.2||(this.dashHit.add(e),this.meleeHit(e),this.audio.shoot(.35))}}shootCannon(){let t=this.player.balloon;this.cannonCd=Lv;let e=t.muzzleWorld(),i=this.cam.cam.position.clone().addScaledVector(this.cam.forward,90).sub(e).normalize(),r=null,o=Nv,a=new A;for(let c of this.enemies)if(c.alive)for(let u of c.chambers){if(!u.alive)continue;c.chamberWorld(u,a);let f=a.clone().sub(e),h=f.length();if(h>200)continue;let d=f.divideScalar(h).dot(i);d>o&&(o=d,r=a.clone())}r&&i.copy(r.sub(e).normalize());let l=this.projectiles.spawn("player",e,i.multiplyScalar(Iv),0,0);l.weapon="cannon",l.mesh.scale.setScalar(2.2),this.audio.shoot(1),this.audio.tone(70,.25,"sine",.35,35),this.particles.puff(e,i.clone().normalize().multiplyScalar(3),.5,.4,"#ffffff"),this.input.rumble(.5,.5,90),this.cam.shake=Math.max(this.cam.shake,.18)}shootEnergy(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n);if(t==="ear"){let a=this.projectiles.spawn("player",i,r.multiplyScalar(Jv),0,0);a.weapon="ear",this.projectiles.setEnergy(a,"hyper",0),e.fireT=.4,this.audio.zap("ear"),this.input.rumble(.15,.4,40),this.cam.shake=Math.max(this.cam.shake,.05);return}let o=this.projectiles.spawn("player",i,r.multiplyScalar(Fv[t]),0,0);o.weapon=t,this.pistolSide=!this.pistolSide,this.projectiles.setEnergy(o,t==="blitz"?"blitz":this.pistolSide?"pistolR":"pistolL",3),t==="pistols"&&(o.pierce=!0,o.bounces=0),e.fireT=.4,this.audio.zap(t),t==="blitz"?(this.input.rumble(.3,.6,70),this.cam.shake=Math.max(this.cam.shake,.1)):this.input.rumble(.05,.25,20)}reloadRevolver(){if(!(this.revReloadT>0||this.revMag>=Bh)){if(this.save.revAmmo<=0){(!this.noAmmoT||this.time>this.noAmmoT)&&(this.ui.toast("Keine Revolver-Munition! Shop: 1 000 000 Schuss = 5 \u2B50",1.8),this.audio.click(),this.noAmmoT=this.time+1.5);return}this.revReloadT=gv,this.ui.toast("\u{1F504} Nachladen \u2026",.9)}}shootRevolver(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.2),i=this.projectiles.spawn("player",n,e.clone().multiplyScalar(mv),0,0);i.weapon="revolver",this.projectiles.setEnergy(i,"mini",0),this.revMag--,this.revCd=pv,t.fireT=.4,t.revolver&&(t.revolver.userData.drum.rotation.y+=Math.PI/3),this.audio.sniperShot(),this.input.rumble(.5,.7,90),this.cam.shake=Math.max(this.cam.shake,.15),this.revMag===0&&this.reloadRevolver()}shootStarPistol(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.2),i=this.projectiles.spawn("player",n,e.clone().multiplyScalar(wv),0,0);i.weapon="spistol",this.projectiles.setEnergy(i,"mini",0),this.spCd=Ev,t.fireT=.4,this.audio.shoot(.6),this.input.rumble(.3,.4,60)}nunReflect(t,e){let n=null,i=8100;for(let o of this.enemies){if(!o.alive)continue;let a=o.pos.distanceToSquared(e);a<i&&(i=a,n=o)}let r=n?n.pos.clone().add(new A(0,1.1*n.scale,0)).sub(t.pos).normalize():t.vel.clone().negate().normalize();t.owner="player",t.weapon="nunref",t.vel.copy(r).multiplyScalar(_v),t.grav=0,t.curve=0,t.life=2,t.start.copy(t.pos),this.projectiles.setEnergy(t,"mini",0),this.audio.click(),this.particles.puff(t.pos,new A(0,1.5,0),.4,.35,"#ffe08a"),this.input.rumble(.3,.2,60),this.nunBlocks=(this.nunBlocks||0)+1}shootNet(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.5),i=this.projectiles.spawn("player",n,e.clone().multiplyScalar(yv),0,0);i.weapon="netgun",this.projectiles.setNet(i),this.netCd=Mv,t.fireT=.4,this.audio.jump(),this.input.rumble(.3,.3,80)}netCatch(t){let e=0;for(let n of this.enemies)!n.alive||Math.hypot(n.pos.x-t.x,n.pos.z-t.z)-.5*n.scale>Oh||Math.abs(n.pos.y+n.scale-t.y)>Oh+1||(n.netT=n.isBoss?4:10,e++);for(let n=0;n<12;n++)this.particles.puff(t,new A((Math.random()-.5)*6,1+Math.random()*2,(Math.random()-.5)*6),.25,.6,"#e8d49a");e&&this.ui.toast(`\u{1F578}\uFE0F ${e} im Netz gefangen!`,1.5)}shootMini(){let t=this.player,e=this.cam.forward,n=this.cam.cam.position.clone().addScaledVector(e,1.2),i=this.assistDir(n,e),r=this.projectiles.spawn("player",n,i.multiplyScalar(Tv),0,0);r.weapon=this.weapon==="hmini"?"hmini":"minigun",this.projectiles.setEnergy(r,r.weapon==="hmini"?"hyper":"mini",0),t.fireT=.4,this.miniSnd=(this.miniSnd||0)+1,this.miniSnd%2===0&&this.audio.shoot(.25),this.input.rumble(.25,.45,40),this.cam.shake=Math.max(this.cam.shake,.06)}throwGrenade(){let t=this.player;this.grenadeCd=zv;let e=this.cam.forward,n=t.pos.clone().add(new A(0,1.8,0)).addScaledVector(new A(e.x,0,e.z).normalize(),.6),i=new A(e.x,Math.max(e.y,-.2)+.35,e.z).normalize(),r=this.projectiles.spawn("player",n,i.multiplyScalar(24).add(new A(t.vel.x*.5,0,t.vel.z*.5)),0,22);r.weapon="grenade",this.projectiles.setGrenade(r,Gv),t.swingT=ho,this.audio.jump(),this.input.rumble(.2,.3,80)}shootHyper(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.assistDir(i,n,250);this.spawnHyper(t,i,r),this.hyperCd=t==="rpg"?Xv:t==="bsniper"?fv:Vv,e.fireT=.5,this.input.rumble(.5,.9,140),this.cam.shake=Math.max(this.cam.shake,t==="rpg"?.3:.2)}spawnHyper(t,e,n){if(t==="bsniper"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(Ip),0,0);i.weapon="bsniper",this.projectiles.setRocket(i),this.audio.sniperShot()}else if(t==="rpg"){let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(qv),0,0);i.weapon="rpg",this.projectiles.setRocket(i),this.audio.rocket()}else{let i=this.projectiles.spawn("player",e,n.clone().multiplyScalar(Ip),0,0);i.weapon="hsniper",i.sniper=!0,this.projectiles.setEnergy(i,"hyper",0),this.audio.sniperShot()}}explodeRocket(t){if(!t.exploded){if(t.exploded=!0,t.net){if(t.owner==="remote"){let e=this.player;e.alive&&e.center().distanceTo(t.pos)<Oh&&(e.netT=3,this.ui.toast("\u{1F578}\uFE0F Im Netz gefangen!",2))}else this.netCatch(t.pos);return}if(t.owner==="remote"){let e=t.weapon==="grenade"?Pp:Lp,n=this.player;this.particles.puff(t.pos,new A(0,3,0),2.5,.8,"#ffb347"),this.audio.boom(t.pos.distanceTo(n.pos)),n.alive&&n.center().distanceTo(t.pos)<e&&this.hurtPlayer(3,t.pos);return}t.weapon==="grenade"?this.explode(t.pos.clone(),Pp,kv):this.explode(t.pos.clone(),Lp,Yv)}}explode(t,e,n){for(let r of this.enemies){if(!r.alive)continue;let o=Math.hypot(r.pos.x-t.x,r.pos.z-t.z),a=Math.abs(r.pos.y+r.scale-t.y);if(o>e+.5*r.scale||a>e)continue;let l=new A(r.pos.x-t.x,0,r.pos.z-t.z).normalize().multiplyScalar(10);if(!r.isBoss){for(let u of r.chambers)u.alive&&r.alive&&r.applyHit(u,u.maxHp+1,l);continue}let c=r.chambers.reduce((u,f)=>u+f.maxHp,0)/n+1e-4;for(let u of r.chambers){if(!u.alive||c<=0)continue;let f=Math.min(c,u.hp+1e-4);c-=f,r.applyHit(u,f,l)}}for(let r=0;r<26;r++)this.particles.puff(t,new A((Math.random()-.5)*14,Math.random()*9,(Math.random()-.5)*14),.6+Math.random()*.7,.8,["#ffcf4a","#ff7bf2","#ff8c2b","#ffffff","#9a958c"][r%5]);this.particles.confetti(t,60,10,["#ffcf4a","#ff7bf2","#ffffff"]);let i=t.distanceTo(this.player.pos);this.audio.boom(i),this.cam.shake=Math.max(this.cam.shake,Math.max(.1,.6-i*.01)),this.input.rumble(.8,1,250)}gigaTarget(t,e,n=250){let i=null,r=1/0,o=new A,a=this.world.collision;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,o);let u=o.clone().sub(t),f=u.length(),h=u.dot(e);f>n||f>=r||h<=0||Math.sqrt(Math.max(0,f*f-h*h))>c.r*l.scale||a.segmentFree(t.x,t.y,t.z,o.x,o.y,o.z,30)<.97||(r=f,i={e:l,c,w:o.clone()})}return i}gigaHit(t,e,n){let{e:i,c:r}=t;if(!i.isBoss){i.applyHit(r,r.maxHp+1,n);return}if(i.gigaAcc=(i.gigaAcc||0)+e,i.gigaAcc<.1)return;let o=i.chambers.reduce((a,l)=>a+l.maxHp,0);i.applyHit(r,o/$v*i.gigaAcc+1e-4,n),i.gigaAcc=0}fireGiga(t){let e=this.player,n=this.cam.forward.clone(),i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.gigaTarget(i,n),o;if(this.duel&&this.duelBeam(i,n),r)this.gigaHit(r,t,n.clone().multiplyScalar(6)),o=r.w;else{let u=this.world.collision.segmentFree(i.x,i.y,i.z,i.x+n.x*250,i.y+n.y*250,i.z+n.z*250,60);o=i.clone().addScaledVector(n,250*u)}if(!this.gigaBeam){let u=new Bt(.05,.05,1,6,1,!0);u.translate(0,.5,0),u.rotateX(Math.PI/2),this.gigaBeam=new N(u,new ye({color:"#bff8ff",transparent:!0,opacity:.85})),this.gigaBeam.material.userData.noToon=!0,this.scene.add(this.gigaBeam)}e.giga.updateWorldMatrix(!0,!1);let a=new A(0,.02,.55).applyMatrix4(e.giga.matrixWorld),l=this.gigaBeam;l.visible=!0,l.position.copy(a),l.lookAt(o);let c=.6+Math.random()*.8;l.scale.set(c,c,a.distanceTo(o)),l.material.color.setHSL(this.time*2%1,1,.75),Math.random()<.4&&this.particles.puff(o,new A(0,.5,0),.2,.3,"#ffffff"),e.fireT=.4,this.audio.giga(),this.input.rumble(.1,.3,30)}shieldBlock(t){this.audio.click(),this.particles.puff(t,new A(0,1.5,0),.4,.35,"#cfe3ff"),this.input.rumble(.3,.2,60),this.shieldBlocks=(this.shieldBlocks||0)+1}hurtPlayer(t,e){let n=this.player;return!n.alive||!n.hit(t)?!1:(this.damageTaken=!0,this.audio.hurt(),this.ui.hurtFlash(),this.input.rumble(.8,.4,200),this.cam.shake=.6,this.particles.puff(e,new A(0,2,0),.6,.5,"#ffc2d1"),n.alive||(this.loseT=3,this.audio.lose(),this.preview.setVisible(!1),this.duel&&(this.duel.him++,this.net.send({t:"dead"}),this.ui.toast(`Erwischt! ${this.duel.me} : ${this.duel.him}`,2.5))),!0)}magnetTarget(t,e=kf,n=.35){let i=null,r=e*e,o=t.vel.clone().normalize(),a=new A;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,a);let u=a.distanceToSquared(t.pos);u<r&&a.clone().sub(t.pos).normalize().dot(o)>n&&(r=u,i=a.clone())}return i}useAmmo(){return this.save.ammo>0?(this.save.ammo--,this.ammoDirty=!0,!0):((!this.noAmmoT||this.time>this.noAmmoT)&&(this.ui.toast("Keine Munition! Shop: 1000 Schuss = 200 \u2B50",1.5),this.audio.click(),this.noAmmoT=this.time+1.5),!1)}shootAR(){let{origin:t,vel:e,grav:n}=this.launchParams(1),i=this.projectiles.spawn("player",t,e,0,n);i.weapon="ar",this.audio.shoot(.4),this.input.rumble(.15,.3,50),this.cam.shake=Math.max(this.cam.shake,.08)}shootSniper(t){let{origin:e,vel:n,grav:i}=this.launchParams(1),r=this.projectiles.spawn("player",e,n,0,i);r.weapon="sniper",r.sniper=!0,this.sniperCd=Tp,this.audio.shoot(1),this.audio.tone(90,.3,"sine",.4,40),this.input.rumble(.6,.6,140),this.cam.shake=t?.1:.3}updateAttract(t){let e=this.time*.05,n=new A(-20,0,0);this.camera.position.set(n.x+Math.cos(e)*150,70,n.z+Math.sin(e)*120),this.camera.lookAt(n.x,10,n.z),this.camera.fov!==60&&(this.camera.fov=60,this.camera.updateProjectionMatrix())}loop(){requestAnimationFrame(()=>this.loop());let t=Math.min(.05,this.clock.getDelta());this.time+=t,this.input.touch.setVisible(this.state==="playing");let e=this.input.update();if(this.state==="title"){let i=document.getElementById("padinfo");i&&(i.textContent=this.input.padConnected?`\u{1F3AE} Controller verbunden: ${this.input.padName.slice(0,40)}`:"Kein Controller erkannt \u2013 Xbox-Controller per USB/Bluetooth verbinden und eine Taste dr\xFCcken."),(e.confirm||this.input.padConnected&&e.anyKey)&&this.onTitleConfirm(),this.updateAttract(t)}else if(this.state==="playing")this.updatePlaying(t,e);else{this.state!=="paused"&&this.updateAttract(t);let i=this.ui.handleNav(e);!i&&e.buy&&this.ui.current==="shop"&&this.ui.nav&&(this.ui.nav.onSelect(this.ui.nav.i),i="select"),!i&&(e.back||e.shopExit&&this.ui.current==="shop")&&this.menuBack?this.menuBack():this.state==="paused"&&e.pause&&this.resume()}let n=this.state==="playing"||this.state==="paused"?this.player.pos:new A(-20,0,0);if(this.world.update(t,n,this.time),this.state!=="paused"){this.particles.update(t,(i,r,o)=>this.world.collision.groundAt(i,r,o,.2).h);for(let i of this.world.trampolines){let r=i.data.mesh,o=r.userData.wobble||0;o>0&&(r.userData.wobble=Math.max(0,o-t*2.5),r.scale.y=1-Math.sin(o*25)*o*3,r.position.y=.55-Math.sin(o*25)*o*.25)}}if(this.toonT=(this.toonT||0)-1,this.toonT<=0){this.toonT=20,Cf(this.scene),so(this.player.model),this.remote&&so(this.remote.model);for(let i of this.enemies)i.root&&so(i.root);for(let i of this.balloons)i.group&&so(i.group)}this.renderer.render(this.scene,this.camera)}};window.addEventListener("load",()=>{setTimeout(()=>{try{window.game=new Wh}catch(s){let t=document.getElementById("loading");throw t&&(t.textContent="Fehler beim Start: "+s.message),s}},30)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
