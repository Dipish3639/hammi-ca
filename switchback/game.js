var Qm=Object.defineProperty;var tg=(i,t)=>{for(var e in t)Qm(i,e,{get:t[e],enumerable:!0})};var d0=0,Fu=1,f0=2;var dr=1,p0=2,la=3,Xi=0,pn=1,Fe=2,fr=0,Bs=1,fi=2,Uu=3,Bu=4,gc=5;var pr=100,m0=101,g0=102,x0=103,v0=104,y0=200,xc=201,_0=202,M0=203,Ou=204,Mo=205,b0=206,S0=207,w0=208,E0=209,T0=210,A0=211,R0=212,C0=213,P0=214,Dl=0,Nl=1,Fl=2,$r=3,Ul=4,Bl=5,Ol=6,zl=7,zu=0,I0=1,L0=2,pi=0,ku=1,Hu=2,Gu=3,Vu=4,Wu=5,Xu=6,qu=7;var Yu=300,ps=301,Os=302,bo=303,So=304,Vn=1e3,zi=1001,kl=1002,Qe=1003,vc=1004;var Zu=1005;var on=1006,D0=1007;var Xn=1008;var Ln=1009,$u=1010,Ju=1011,ca=1012,yc=1013,ri=1014,mn=1015,We=1016,_c=1017,Mc=1018,mr=1020,Ku=35902,ju=35899,Qu=1021,td=1022,gn=1023,ki=1026,qi=1027,ha=1028,bc=1029,zs=1030,Sc=1031;var wc=1033,wo=33776,Eo=33777,To=33778,Ao=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,Ro=37490,Nc=37491,Fc=37808,Uc=37809,Bc=37810,Oc=37811,zc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,$c=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Co=36285,th=36286;var $a=2300,Hl=2301,Il=2302,bu=2303,Su=2400,wu=2401,Eu=2402;var N0=3200;var eh=0,F0=1,ms="",je="srgb",ir="srgb-linear",Ja="linear",ze="srgb";var Ll=7680;var U0=519,B0=512,O0=513,z0=514,ed=515,k0=516,H0=517,nd=518,id=519,G0=35044;var sd="300 es",ui=2e3,Jr=2001;function eg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ng.Float16Array=Float16Array);function ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function V0(){let i=Ka("canvas");return i.style.display="block",i}var Ef={},Kr=null;function rd(...i){let t="THREE."+i.shift();Kr?Kr("log",t,...i):console.log(t,...i)}function W0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=W0(i);let t="THREE."+i.shift();if(Kr)Kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=W0(i);let t="THREE."+i.shift();if(Kr)Kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,ee(...i))}function X0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var q0={[Dl]:Dl,[Fl]:Ol,[Ul]:Ul,[$r]:Bl,[Nl]:Nl,[Ol]:Fl,[zl]:zl,[Bl]:$r},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,Xa=Math.PI/180,sr=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function sg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rg(i,t,e){return i!==t?(e-i)/(t-i):0}function qa(i,t,e){return(1-e)*i+e*t}function ag(i,t,e,n){return qa(i,t,1-Math.exp(-e*n))}function og(i,t=1){return t-Math.abs(ad(i,t*2)-t)}function lg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ug(i,t){return i+Math.random()*(t-i)}function dg(i){return i*(.5-Math.random())}function fg(i){i!==void 0&&(Tf=i);let t=Tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pg(i){return i*Xa}function mg(i){return i*sr}function gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function od(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Y0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=od(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Z0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=od(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mn={DEG2RAD:Xa,RAD2DEG:sr,generateUUID:gr,clamp:ye,euclideanModulo:ad,mapLinear:sg,inverseLerp:rg,lerp:qa,damp:ag,pingpong:og,smoothstep:lg,smootherstep:cg,randInt:hg,randFloat:ug,randFloatSpread:dg,seededRandom:fg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:xg,floorPowerOfTwo:Po,setQuaternionFromProperEuler:vg,normalize:Z0,denormalize:Y0},fd=class fd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;var rt=fd,Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pd=class pd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;var L=pd,Jh=new L,Af=new Wn,md=class md{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],b=s[4],M=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*y+o*v+l*T,r[3]=a*g+o*b+l*w,r[6]=a*m+o*M+l*x,r[1]=c*y+h*v+d*T,r[4]=c*g+h*b+d*w,r[7]=c*m+h*M+d*x,r[2]=u*y+f*v+p*T,r[5]=u*g+f*b+p*w,r[8]=u*m+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};md.prototype.isMatrix3=!0;var le=md,Kh=new le,Rf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:Ja,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Ae=yg();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Ka("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Mg=0,Qh=new L,Bn=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=on,a=Xn,o=gn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=gr(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Yu;Bn.DEFAULT_ANISOTROPY=1;var gd=class gd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,T=(m+1)/2,w=(h+u)/4,x=(d+y)/4,S=(p+g)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gd.prototype.isVector4=!0;var Ie=gd,Vl=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ja=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mc=class mc{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Sg)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ts.crossVectors(n,Jn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ts.crossVectors(n,Jn)),Ts.normalize(),Qo.crossVectors(Jn,Ts),s[0]=Ts.x,s[4]=Qo.x,s[8]=Jn.x,s[1]=Ts.y,s[5]=Qo.y,s[9]=Jn.y,s[2]=Ts.z,s[6]=Qo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],b=n[7],M=n[11],T=n[15],w=s[0],x=s[4],S=s[8],I=s[12],_=s[1],R=s[5],P=s[9],C=s[13],N=s[2],O=s[6],U=s[10],z=s[14],Y=s[3],W=s[7],$=s[11],tt=s[15];return r[0]=a*w+o*_+l*N+c*Y,r[4]=a*x+o*R+l*O+c*W,r[8]=a*S+o*P+l*U+c*$,r[12]=a*I+o*C+l*z+c*tt,r[1]=h*w+d*_+u*N+f*Y,r[5]=h*x+d*R+u*O+f*W,r[9]=h*S+d*P+u*U+f*$,r[13]=h*I+d*C+u*z+f*tt,r[2]=p*w+y*_+g*N+m*Y,r[6]=p*x+y*R+g*O+m*W,r[10]=p*S+y*P+g*U+m*$,r[14]=p*I+y*C+g*z+m*tt,r[3]=v*w+b*_+M*N+T*Y,r[7]=v*x+b*R+M*O+T*W,r[11]=v*S+b*P+M*U+T*$,r[15]=v*I+b*C+M*z+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15],v=l*f-c*u,b=o*f-c*d,M=o*u-l*d,T=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return e*(y*v-g*b+m*M)-n*(p*v-g*T+m*w)+s*(p*b-y*T+m*x)-r*(p*M-y*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],v=e*o-n*a,b=e*l-s*a,M=e*c-r*a,T=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*y-d*p,I=h*g-u*p,_=h*m-f*p,R=d*g-u*y,P=d*m-f*y,C=u*m-f*g,N=v*C-b*P+M*R+T*_-w*I+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*C-l*P+c*R)*O,t[1]=(s*P-n*C-r*R)*O,t[2]=(y*x-g*w+m*T)*O,t[3]=(u*w-d*x-f*T)*O,t[4]=(l*_-a*C-c*I)*O,t[5]=(e*C-s*_+r*I)*O,t[6]=(g*M-p*x-m*b)*O,t[7]=(h*x-u*M+f*b)*O,t[8]=(a*P-o*_+c*S)*O,t[9]=(n*_-e*P-r*S)*O,t[10]=(p*w-y*M+m*v)*O,t[11]=(d*M-h*w-f*v)*O,t[12]=(o*I-a*R-l*S)*O,t[13]=(e*R-n*I+s*S)*O,t[14]=(y*b-p*T-g*v)*O,t[15]=(h*T-d*b+u*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,y=a*h,g=a*d,m=o*d,v=l*c,b=l*h,M=l*d,T=n.x,w=n.y,x=n.z;return s[0]=(1-(y+m))*T,s[1]=(f+M)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+b)*x,s[9]=(g-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,d=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ui)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Jr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ui)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Jr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mc.prototype.isMatrix4=!0;var pe=mc,Fr=new L,bi=new pe,bg=new L(0,0,0),Sg=new L(1,1,1),Ts=new L,Qo=new L,Jn=new L,Pf=new pe,If=new Wn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wg=0,Lf=new L,Ur=new Wn,is=new pe,tl=new L,Ba=new L,Eg=new L,Tg=new Wn,Df=new L(1,0,0),Nf=new L(0,1,0),Ff=new L(0,0,1),Uf={type:"added"},Ag={type:"removed"},Br={type:"childadded",child:null},tu={type:"childremoved",child:null},eu=!0,nu=!0,_n=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Qn,n=new Wn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new le}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=eu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ba,tl,this.up):is.lookAt(tl,Ba,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(is),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Br.child=t,this.dispatchEvent(Br),Br.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ag),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=t}};_n.DEFAULT_UP=new L(0,1,0);var ue=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function iu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=ad(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=iu(a,r,t+1/3),this.g=iu(a,r,t),this.b=iu(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=$0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Ae.workingToColorSpace(In.copy(this),t),Math.round(ye(In.r*255,0,255))*65536+Math.round(ye(In.g*255,0,255))*256+Math.round(ye(In.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=je){Ae.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Ks),Si.s===0&&(Si.h=Ks.h),Ks.s===0&&(Ks.h=Si.h);let n=qa(Si.h,Ks.h,e),s=qa(Si.s,Ks.s,e),r=qa(Si.l,Ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Et;Et.NAMES=$0;var cs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new L,ss=new L,su=new L,rs=new L,Or=new L,zr=new L,Bf=new L,ru=new L,au=new L,ou=new L,lu=new Ie,cu=new Ie,hu=new Ie,to=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ss.subVectors(n,e),su.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(ss),l=wi.dot(su),c=ss.dot(ss),h=ss.dot(su),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(t,e),cu.fromBufferAttribute(t,n),hu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ss.subVectors(t,e),wi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,n),zr.subVectors(r,n),ru.subVectors(t,n);let l=Or.dot(ru),c=zr.dot(ru);if(l<=0&&c<=0)return e.copy(n);au.subVectors(t,s);let h=Or.dot(au),d=zr.dot(au);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Or,a);ou.subVectors(t,r);let f=Or.dot(ou),p=zr.dot(ou);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(zr,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Bf.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Bf,o);let m=1/(g+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(Or,a).addScaledVector(zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Oa),nl.subVectors(this.max,Oa),kr.subVectors(t.a,Oa),Hr.subVectors(t.b,Oa),Gr.subVectors(t.c,Oa),!uu(Cg,kr,Hr,Gr,nl)))return!1;As.subVectors(Hr,kr),Rs.subVectors(Gr,Hr),js.subVectors(kr,Gr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-js.z,js.y,As.z,0,-As.x,Rs.z,0,-Rs.x,js.z,0,-js.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-js.y,js.x,0];return uu(e,kr,Hr,Gr,nl)?(il.crossVectors(As,Rs),e=[il.x,il.y,il.z],uu(e,kr,Hr,Gr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new L,new L,new L,new L,new L,new L,new L,new L],Ei=new L,el=new Gi,kr=new L,Hr=new L,Gr=new L,As=new L,Rs=new L,js=new L,Oa=new L,nl=new L,il=new L,Qs=new L,Cg=[1,0,0,0,1,0,0,0,1];function uu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new L,sl=new rt,Pg=0,_e=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=G0,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?od(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Y0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Z0(t,this.array)}};var rr=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ig=new Gi,za=new L,du=new L,di=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ig.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(za,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(du)),this.expandByPoint(za.copy(t.center).sub(du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lg=0,hi=new pe,fu=new _n,Vr=new L,Kn=new Gi,ka=new Gi,Bi=new L,rl=new L,al=new L,de=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eg(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return fu.lookAt(t),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,Kn.min),al.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(rl.addVectors(Kn.min,ka.min),al.addVectors(Kn.max,ka.max),Kn.expandByPoint(rl),Kn.expandByPoint(al)):(Kn.expandByPoint(ka.min),Kn.expandByPoint(ka.max))}Kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bi.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),Bi.add(Vr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,d=new L,u=new L,f=new rt,p=new rt,y=new rt,g=new L,m=new L;function v(I,_,R){c[I]=c[_]=c[R]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,_),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,_),y.fromBufferAttribute(r,R),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let P=1/(p.x*y.y-y.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(P),o[I].add(g),o[_].add(g),o[R].add(g),l[I].add(m),l[_].add(m),l[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,_=b.length;I<_;++I){let R=b[I],P=R.start,C=R.count;for(let N=P,O=Math.min(t.count,P+C);N<O;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new L,T=new L,w=new L,x=new L;function S(I){w.fromBufferAttribute(s,I),x.copy(w);let _=o[I];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,_);let P=T.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,_=n.count;I<_;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new _e(u,h,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pu=new L,Dg=new L,Ng=new le,jn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pu.subVectors(n,e).cross(Dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,Vi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Bs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Mo,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new L,mu=new L,ol=new L,ll=new L,ta=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),ll.copy(this.origin).sub(mu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mu).addScaledVector(ol,u),f}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,S,I,_,R,P,C,N,O,U,z,Y;if(M>=T&&M>=w?(I=l,P=d,O=p,Y=m,l>=0?(x=c,S=h,_=u,R=f,C=y,N=g,U=v,z=b):(x=h,S=c,_=f,R=u,C=g,N=y,U=b,z=v)):T>=w?(I=c,P=u,O=y,Y=v,c>=0?(x=h,S=l,_=f,R=d,C=g,N=p,U=b,z=m):(x=l,S=h,_=d,R=f,C=p,N=g,U=m,z=b)):(I=h,P=f,O=g,Y=b,h>=0?(x=l,S=c,_=d,R=u,C=p,N=y,U=m,z=v):(x=c,S=l,_=u,R=d,C=y,N=p,U=v,z=m)),I===0)return null;let W=x/I,$=S/I,tt=1/I,ft=_-W*P,Tt=R-$*P,q=C-W*O,lt=N-$*O,pt=U-W*Y,zt=z-$*Y,mt=pt*lt-zt*q,Mt=ft*zt-Tt*pt,ge=q*Tt-lt*ft;if(s){if(mt<0||Mt<0||ge<0)return null}else if((mt<0||Mt<0||ge<0)&&(mt>0||Mt>0||ge>0))return null;let gt=mt+Mt+ge;if(gt===0)return null;let Bt=tt*(mt*P+Mt*O+ge*Y);return(gt>0?Bt<0:Bt>0)?null:this.at(Bt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Of=new pe,tr=new ta,cl=new di,zf=new L,hl=new L,ul=new L,dl=new L,kf=new L,Hf=new L,Gf=new L,fl=new rt,pl=new rt,ml=new rt,gu=new Ie,gl=new Ie,Vf=new L,xl=new L,oe=class extends _n{constructor(t=new de,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){gl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(gu.fromBufferAttribute(a[c],e),o?gl.addScaledVector(gu,d):gl.addScaledVector(gu.sub(n),d))}n.add(gl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(cl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(cl,zf)===null||tr.origin.distanceToSquared(zf)>(t.far-t.near)**2))&&(Of.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let w=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=vl(this,m,t,n,c,h,d,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=vl(this,a,t,n,c,h,d,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let w=M,x=M+1,S=M+2;s=vl(this,m,t,n,c,h,d,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,b=g+1,M=g+2;s=vl(this,a,t,n,c,h,d,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ug(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;xl.copy(o),xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:i}}function vl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,hl),i.getVertexAttribute("position",l,ul),i.getVertexAttribute("position",c,dl);let h=Ug(i,t,e,n,hl,ul,dl,Vf);if(h){let d=new L;to.getBarycoord(Vf,hl,ul,dl,d),s&&(i.getVertexAttribute("uv",o,fl),i.getVertexAttribute("uv",l,pl),i.getVertexAttribute("uv",c,ml),h.uv=new rt().addScaledVector(fl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z)),r&&(i.getVertexAttribute("uv1",o,fl),i.getVertexAttribute("uv1",l,pl),i.getVertexAttribute("uv1",c,ml),h.uv1=new rt().addScaledVector(fl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z)),a&&(i.getVertexAttribute("normal",o,kf),i.getVertexAttribute("normal",l,Hf),i.getVertexAttribute("normal",c,Gf),h.normal=new L().addScaledVector(kf,d.x).addScaledVector(Hf,d.y).addScaledVector(Gf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};to.getNormal(hl,ul,dl,u.normal),h.face=u,h.barycoord=d}return h}var ti=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new pe,Wf=new pe,yl=[],Xf=new Gi,Bg=new pe,Ha=new oe,Ga=new di,hs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Xf.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Ga.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Wf.multiplyMatrices(n,Wr),Ha.matrixWorld=Wf,Ha.raycast(t,yl);for(let a=0,o=yl.length;a<o;a++){let l=yl[a];l.instanceId=r,l.object=this,e.push(l)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,ha,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new di,Og=new rt(.5,.5),_l=new L,Ps=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-p,T-v).normalize(),s[1].setComponents(c+a,f+h,m+p,T+v).normalize(),s[2].setComponents(c+o,f+d,m+y,T+b).normalize(),s[3].setComponents(c-o,f-d,m-y,T-b).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,m-g,T-M).normalize();else if(s[4].setComponents(c-l,f-u,m-g,T-M).normalize(),e===ui)s[5].setComponents(c+l,f+u,m+g,T+M).normalize();else if(e===Jr)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=Og.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new pe,Xl=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ql=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yl=new L,Zl=new L,Yf=new pe,Va=new ta,Ml=new di,xu=new L,Zf=new L,$l=class extends _n{constructor(t=new de,e=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yl.fromBufferAttribute(e,s-1),Zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Zl);t.setAttribute("lineDistance",new Gt(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;Yf.copy(s).invert(),Va.copy(t.ray).applyMatrix4(Yf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=h.getX(y),v=h.getX(y+1),b=bl(this,t,Va,l,m,v,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=bl(this,t,Va,l,y,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=bl(this,t,Va,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=bl(this,t,Va,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Yl.fromBufferAttribute(o,s),Zl.fromBufferAttribute(o,r),e.distanceSqToSegment(Yl,Zl,xu,Zf)>n)return;xu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xu);if(!(c<t.near||c>t.far))return{distance:c,point:Zf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $f=new L,Jf=new L,eo=class extends $l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)$f.fromBufferAttribute(e,s),Jf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$f.distanceTo(Jf);t.setAttribute("lineDistance",new Gt(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jl=class extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kf=new pe,Tu=new ta,Sl=new di,wl=new L,us=class extends _n{constructor(t=new de,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;Kf.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(Kf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,y=f;p<y;p++){let g=c.getX(p);wl.fromBufferAttribute(d,g),jf(wl,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,y=f;p<y;p++)wl.fromBufferAttribute(d,p),jf(wl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jf(i,t,e,n,s,r,a){let o=Tu.distanceSqToPoint(i);if(o<e){let l=new L;Tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var no=class extends Bn{constructor(t=[],e=ps,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ei=class extends Bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Bn{constructor(t,e,n=ri,s,r,a,o=Qe,l=Qe,c,h=ki,d=1){if(h!==ki&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends Ai{constructor(t,e=ri,n=ps,s,r,a=Qe,o=Qe,l,c=ki){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},so=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function p(y,g,m,v,b,M,T,w,x,S,I){let _=M/x,R=T/S,P=M/2,C=T/2,N=w/2,O=x+1,U=S+1,z=0,Y=0,W=new L;for(let $=0;$<U;$++){let tt=$*R-C;for(let ft=0;ft<O;ft++){let Tt=ft*_-P;W[y]=Tt*v,W[g]=tt*b,W[m]=N,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(ft/x),d.push(1-$/S),z+=1}}for(let $=0;$<S;$++)for(let tt=0;tt<x;tt++){let ft=u+tt+O*$,Tt=u+tt+O*($+1),q=u+(tt+1)+O*($+1),lt=u+(tt+1)+O*$;l.push(ft,Tt,lt),l.push(Tt,q,lt),Y+=6}o.addGroup(f,Y,I),f+=Y,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ds=class i extends de{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,y=s+1,g=new L,m=new L;for(let v=0;v<=p;v++){let b=0,M=0,T=0,w=0;if(v<=n){let I=v/n,_=I*Math.PI/2;M=-h-t*Math.cos(_),T=t*Math.sin(_),w=-t*Math.cos(_),b=I*d}else if(v<=n+r){let I=(v-n)/r;M=-h+I*e,T=t,w=0,b=d+I*u}else{let I=(v-n-r)/n,_=I*Math.PI/2;M=h+t*Math.sin(_),T=t*Math.cos(_),w=t*Math.sin(_),b=d+u+I*d}let x=Math.max(0,Math.min(1,b/f)),S=0;v===0?S=-.5/s:v===p&&(S=.5/s);for(let I=0;I<=s;I++){let _=I/s,R=_*Math.PI*2,P=Math.sin(R),C=Math.cos(R);m.x=-T*C,m.y=M,m.z=T*P,o.push(m.x,m.y,m.z),g.set(-T*C,w,T*P),g.normalize(),l.push(g.x,g.y,g.z),c.push(_+S,x)}if(v>0){let I=(v-1)*y;for(let _=0;_<s;_++){let R=I+_,P=I+_+1,C=v*y+_,N=v*y+_+1;a.push(R,P,C),a.push(P,N,C)}}}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ri=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,y=[],g=n/2,m=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function v(){let M=new L,T=new L,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],_=S/r,R=_*(e-t)+t;for(let P=0;P<=s;P++){let C=P/s,N=C*l+o,O=Math.sin(N),U=Math.cos(N);T.x=R*O,T.y=-_*n+g,T.z=R*U,d.push(T.x,T.y,T.z),M.set(O,x,U).normalize(),u.push(M.x,M.y,M.z),f.push(C,1-_),I.push(p++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let _=y[I][S],R=y[I+1][S],P=y[I+1][S+1],C=y[I][S+1];(t>0||I!==0)&&(h.push(_,R,C),w+=3),(e>0||I!==r-1)&&(h.push(R,P,C),w+=3)}c.addGroup(m,w,0),m+=w}function b(M){let T=p,w=new rt,x=new L,S=0,I=M===!0?t:e,_=M===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;let R=p;for(let P=0;P<=s;P++){let N=P/s*l+o,O=Math.cos(N),U=Math.sin(N);x.x=I*U,x.y=g*_,x.z=I*O,d.push(x.x,x.y,x.z),u.push(0,_,0),w.x=O*.5+.5,w.y=U*.5*_+.5,f.push(w.x,w.y),p++}for(let P=0;P<s;P++){let C=T+P,N=R+P;M===!0?h.push(N,N+1,C):h.push(N+1,N,C),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ro=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kl=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new L,M=new L,T=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],b),f(e[w+1],M),f(e[w+2],T),l(b,M,T,v)}function l(v,b,M,T){let w=T+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let I=v.clone().lerp(M,S/w),_=b.clone().lerp(M,S/w),R=w-S;for(let P=0;P<=R;P++)P===0&&S===w?x[S][P]=I:x[S][P]=I.clone().lerp(_,P/R)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let _=Math.floor(I/2);I%2===0?(u(x[S][_+1]),u(x[S+1][_]),u(x[S][_])):(u(x[S][_+1]),u(x[S+1][_+1]),u(x[S+1][_]))}}function c(v){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new L;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(M,1-T)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],T=a[v+4],w=Math.max(b,M,T),x=Math.min(b,M,T);w>.9&&x<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let v=new L,b=new L,M=new L,T=new L,w=new rt,x=new rt,S=new rt;for(let I=0,_=0;I<r.length;I+=9,_+=6){v.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),w.set(a[_+0],a[_+1]),x.set(a[_+2],a[_+3]),S.set(a[_+4],a[_+5]),T.copy(v).add(b).add(M).divideScalar(3);let R=g(T);y(w,_+0,v,R),y(x,_+2,b,R),y(S,_+4,M,R)}}function y(v,b,M,T){T<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ea=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends ea{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qf=new L,t0=new L,vu=new ld,yu=new ld,_u=new ld,na=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(t0.subVectors(s[0],s[1]).add(s[0]),c=t0);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),vu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,y,g),yu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,y,g),_u.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),_u.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(vu.calc(l),yu.calc(l),_u.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function e0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zg(i,t){let e=1-i;return e*e*t}function kg(i,t){return 2*(1-i)*i*t}function Hg(i,t){return i*i*t}function Ya(i,t,e,n){return zg(i,t)+kg(i,e)+Hg(i,n)}function Gg(i,t){let e=1-i;return e*e*e*t}function Vg(i,t){let e=1-i;return 3*e*e*i*t}function Wg(i,t){return 3*(1-i)*i*i*t}function Xg(i,t){return i*i*i*t}function Za(i,t,e,n,s){return Gg(i,t)+Vg(i,e)+Wg(i,n)+Xg(i,s)}var ao=class extends ni{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(t,s.x,r.x,a.x,o.x),Za(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends ni{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(t,s.x,r.x,a.x,o.x),Za(t,s.y,r.y,a.y,o.y),Za(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends ni{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends ni{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends ni{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y),Ya(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(e0(o,l.x,c.x,h.x,d.x),e0(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:na,CubicBezierCurve:ao,CubicBezierCurve3:Ql,EllipseCurve:ea,LineCurve:oo,LineCurve3:ia,QuadraticBezierCurve:lo,QuadraticBezierCurve3:co,SplineCurve:ho}),ec=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},or=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new lo(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ao(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ea(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends or{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}};function qg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=J0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Kg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return uo(r,a,e,o,l,c,0),a}function J0(i,t,e,n,s){let r;if(s===lx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=n0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=n0(a/n|0,i[a],i[a+1],r);return r&&sa(r,r.next)&&(po(r),r=r.next),r}function lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sa(e,e.next)||sn(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&nx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zg(i,n,s,r):Yg(i)){t.push(l.i,i.i,c.i),po(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$g(lr(i),t),uo(i,t,e,n,s,r,2)):a===2&&Jg(i,t,e,n,s,r):uo(lr(i),t,e,n,s,r,1);break}}}function Yg(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Wa(s,o,r,l,a,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),m=Au(f,p,t,e,n),v=Au(y,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Wa(o,h,l,d,c,u,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Wa(o,h,l,d,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Wa(o,h,l,d,c,u,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Wa(o,h,l,d,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $g(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sa(n,s)&&j0(n,e,e.next,s)&&fo(n,s)&&fo(s,n)&&(t.push(n.i,e.i,s.i),po(e),po(e.next),e=i=s),e=e.next}while(e!==i);return lr(e)}function Jg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=Q0(a,o);a=lr(a,a.next),l=lr(l,l.next),uo(a,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=J0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sx(c))}s.sort(jg);for(let r=0;r<s.length;r++)e=Qg(s[r],e);return e}function jg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qg(i,t){let e=tx(i,t);if(!e)return t;let n=Q0(e,i);return lr(n,n.next),lr(e,e.next)}function tx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(sa(i,e))return e;do{if(sa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&K0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);fo(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&ex(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function ex(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function nx(i,t,e,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Au(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function K0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&K0(i,t,e,n,s,r,a,o)}function rx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ax(i,t)&&(fo(i,t)&&fo(t,i)&&ox(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||sa(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sa(i,t){return i.x===t.x&&i.y===t.y}function j0(i,t,e,n){let s=Tl(sn(i,t,e)),r=Tl(sn(i,t,n)),a=Tl(sn(e,n,i)),o=Tl(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&El(i,e,t)||r===0&&El(i,n,t)||a===0&&El(e,i,n)||o===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function ax(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fo(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Q0(i,t){let e=Ru(i.i,i.x,i.y),n=Ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function n0(i,t,e,n){let s=Ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cu=class{static triangulate(t,e,n=2){return qg(t,e,n)}},nr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];i0(t),s0(n,t);let a=t.length;e.forEach(i0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,s0(n,e[l]);let o=Cu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function i0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function s0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends de{constructor(t=new Wi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cx,b,M=!1,T,w,x,S;if(m){b=m.getSpacedPoints(h),M=!0,u=!1;let et=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,et),w=new L,x=new L,S=new L}u||(g=0,f=0,p=0,y=0);let I=o.extractPoints(c),_=I.shape,R=I.holes;!nr.isClockWise(_)&&(_=_.reverse());for(let et=0,vt=R.length;et<vt;et++){let xt=R[et];nr.isClockWise(xt)&&(R[et]=xt.reverse())}function C(et){let xt=10000000000000001e-36,Ot=et[0];for(let yt=1;yt<=et.length;yt++){let ae=yt%et.length,kt=et[ae],fe=kt.x-Ot.x,ve=kt.y-Ot.y,Ce=fe*fe+ve*ve,G=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ot.x),Math.abs(Ot.y)),Xe=xt*G*G;if(Ce<=Xe){et.splice(ae,1),yt--;continue}Ot=kt}}C(_),R.forEach(C);let N=R.length,O=_;for(let et=0;et<N;et++){let vt=R[et];_=_.concat(vt)}function U(et,vt,xt){return vt||re("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(vt,xt)}let z=_.length;function Y(et,vt,xt){let Ot,yt,ae,kt=et.x-vt.x,fe=et.y-vt.y,ve=xt.x-et.x,Ce=xt.y-et.y,G=kt*kt+fe*fe,Xe=kt*Ce-fe*ve;if(Math.abs(Xe)>Number.EPSILON){let me=Math.sqrt(G),Be=Math.sqrt(ve*ve+Ce*Ce),wt=vt.x-fe/me,qe=vt.y+kt/me,jt=xt.x-Ce/Be,se=xt.y+ve/Be,D=((jt-wt)*Ce-(se-qe)*ve)/(kt*Ce-fe*ve);Ot=wt+kt*D-et.x,yt=qe+fe*D-et.y;let A=Ot*Ot+yt*yt;if(A<=2)return new rt(Ot,yt);ae=Math.sqrt(A/2)}else{let me=!1;kt>Number.EPSILON?ve>Number.EPSILON&&(me=!0):kt<-Number.EPSILON?ve<-Number.EPSILON&&(me=!0):Math.sign(fe)===Math.sign(Ce)&&(me=!0),me?(Ot=-fe,yt=kt,ae=Math.sqrt(G)):(Ot=kt,yt=fe,ae=Math.sqrt(G/2))}return new rt(Ot/ae,yt/ae)}let W=[];for(let et=0,vt=O.length,xt=vt-1,Ot=et+1;et<vt;et++,xt++,Ot++)xt===vt&&(xt=0),Ot===vt&&(Ot=0),W[et]=Y(O[et],O[xt],O[Ot]);let $=[],tt,ft=W.concat();for(let et=0,vt=N;et<vt;et++){let xt=R[et];tt=[];for(let Ot=0,yt=xt.length,ae=yt-1,kt=Ot+1;Ot<yt;Ot++,ae++,kt++)ae===yt&&(ae=0),kt===yt&&(kt=0),tt[Ot]=Y(xt[Ot],xt[ae],xt[kt]);$.push(tt),ft=ft.concat(tt)}let Tt;if(g===0)Tt=nr.triangulateShape(O,R);else{let et=[],vt=[];for(let xt=0;xt<g;xt++){let Ot=xt/g,yt=f*Math.cos(Ot*Math.PI/2),ae=p*Math.sin(Ot*Math.PI/2)+y;for(let kt=0,fe=O.length;kt<fe;kt++){let ve=U(O[kt],W[kt],ae);Mt(ve.x,ve.y,-yt),Ot===0&&et.push(ve)}for(let kt=0,fe=N;kt<fe;kt++){let ve=R[kt];tt=$[kt];let Ce=[];for(let G=0,Xe=ve.length;G<Xe;G++){let me=U(ve[G],tt[G],ae);Mt(me.x,me.y,-yt),Ot===0&&Ce.push(me)}Ot===0&&vt.push(Ce)}}Tt=nr.triangulateShape(et,vt)}let q=Tt.length,lt=p+y;for(let et=0;et<z;et++){let vt=u?U(_[et],ft[et],lt):_[et];M?(x.copy(T.normals[0]).multiplyScalar(vt.x),w.copy(T.binormals[0]).multiplyScalar(vt.y),S.copy(b[0]).add(x).add(w),Mt(S.x,S.y,S.z)):Mt(vt.x,vt.y,0)}for(let et=1;et<=h;et++)for(let vt=0;vt<z;vt++){let xt=u?U(_[vt],ft[vt],lt):_[vt];M?(x.copy(T.normals[et]).multiplyScalar(xt.x),w.copy(T.binormals[et]).multiplyScalar(xt.y),S.copy(b[et]).add(x).add(w),Mt(S.x,S.y,S.z)):Mt(xt.x,xt.y,d/h*et)}for(let et=g-1;et>=0;et--){let vt=et/g,xt=f*Math.cos(vt*Math.PI/2),Ot=p*Math.sin(vt*Math.PI/2)+y;for(let yt=0,ae=O.length;yt<ae;yt++){let kt=U(O[yt],W[yt],Ot);Mt(kt.x,kt.y,d+xt)}for(let yt=0,ae=R.length;yt<ae;yt++){let kt=R[yt];tt=$[yt];for(let fe=0,ve=kt.length;fe<ve;fe++){let Ce=U(kt[fe],tt[fe],Ot);M?Mt(Ce.x,Ce.y+b[h-1].y,b[h-1].x+xt):Mt(Ce.x,Ce.y,d+xt)}}}pt(),zt();function pt(){let et=s.length/3;if(u){let vt=0,xt=z*vt;for(let Ot=0;Ot<q;Ot++){let yt=Tt[Ot];ge(yt[2]+xt,yt[1]+xt,yt[0]+xt)}vt=h+g*2,xt=z*vt;for(let Ot=0;Ot<q;Ot++){let yt=Tt[Ot];ge(yt[0]+xt,yt[1]+xt,yt[2]+xt)}}else{for(let vt=0;vt<q;vt++){let xt=Tt[vt];ge(xt[2],xt[1],xt[0])}for(let vt=0;vt<q;vt++){let xt=Tt[vt];ge(xt[0]+z*h,xt[1]+z*h,xt[2]+z*h)}}n.addGroup(et,s.length/3-et,0)}function zt(){let et=s.length/3,vt=0;mt(O,vt),vt+=O.length;for(let xt=0,Ot=R.length;xt<Ot;xt++){let yt=R[xt];mt(yt,vt),vt+=yt.length}n.addGroup(et,s.length/3-et,1)}function mt(et,vt){let xt=et.length;for(;--xt>=0;){let Ot=xt,yt=xt-1;yt<0&&(yt=et.length-1);for(let ae=0,kt=h+g*2;ae<kt;ae++){let fe=z*ae,ve=z*(ae+1),Ce=vt+Ot+fe,G=vt+yt+fe,Xe=vt+yt+ve,me=vt+Ot+ve;gt(Ce,G,Xe,me)}}}function Mt(et,vt,xt){l.push(et),l.push(vt),l.push(xt)}function ge(et,vt,xt){Bt(et),Bt(vt),Bt(xt);let Ot=s.length/3,yt=v.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);qt(yt[0]),qt(yt[1]),qt(yt[2])}function gt(et,vt,xt,Ot){Bt(et),Bt(vt),Bt(Ot),Bt(vt),Bt(xt),Bt(Ot);let yt=s.length/3,ae=v.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);qt(ae[0]),qt(ae[1]),qt(ae[3]),qt(ae[1]),qt(ae[2]),qt(ae[3])}function Bt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function qt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,t.options)}},cx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-p),new rt(y,1-m)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-p),new rt(g,1-m)]}};function hx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mo=class i extends Kl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ls=class i extends de{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new rt,f=new L,p=new L,y=new L,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*s,M=Math.sin(b),T=Math.cos(b);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*T,a.push(d.x,d.y,d.z),u.x=v/e,u.y=w/(t.length-1),o.push(u.x,u.y);let x=l[3*w+0]*M,S=l[3*w+1],I=l[3*w+0]*T;c.push(x,S,I)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let M=b+v*t.length,T=M,w=M+t.length,x=M+t.length+1,S=M+1;r.push(T,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("uv",new Gt(o,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var en=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let b=0;b<c;b++){let M=b*d-r;p.push(M,-v,0),y.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),w=v+1+c*m;f.push(b,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ii=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,M=a+b*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let I=S/e,_=s+I*r;d.x=-w*Math.cos(_),d.y=T,d.z=w*Math.sin(_),p.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(I+x,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=h[m][v+1],M=h[m][v],T=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(b,M,w),(m!==n-1||l<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,p=new L;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(m,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cr=class i extends de{constructor(t=new co(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new rt,h=new L,d=[],u=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function y(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),m()}function g(b){h=t.getPointAt(b/e,h);let M=a.normals[b],T=a.binormals[b];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+S*T.x,l.y=I*M.y+S*T.y,l.z=I*M.z+S*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let T=(s+1)*(b-1)+(M-1),w=(s+1)*b+(M-1),x=(s+1)*b+M,S=(s+1)*(b-1)+M;p.push(T,w,S),p.push(w,x,S)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(r0(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(r0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function r0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ux(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Yi={clone:xr,merge:Dn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fs=class extends Jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ra=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=t,o=2*e-n;break;case Eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=t,l=2*n-e;break;case Eu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,M=f*g-f*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+b*a[l+T]+M*a[d+T];return r}},rc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ac=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oc=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*u+p*2,v=d[m],b=d[m+1],M=t*u+p*2,T=h[M],w=h[M+1],x=mx(n,e,v,T,s);r[p]=tp(x,y,b,w,g)}return r}};function tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function px(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=tp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=px(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Al(t.settings)&&(n.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Al(this.settings)&&(a0(this.settings.inTangents,t),a0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Al(this.settings)&&(o0(this.settings.inTangents,t),o0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ig(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function a0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function o0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Hl;var Ns=class extends si{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=$a;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var cc=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";var hc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends si{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=$a;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xo=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mu=new pe,l0=new L,c0=new L,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;l0.setFromMatrixPosition(t.matrixWorld),e.position.copy(l0),c0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new L,Cl=new Wn,Oi=new L,vo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rl,Cl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new L,h0=new rt,u0=new rt,dn=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,h0,u0),e.subVectors(u0,h0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pu=class extends aa{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},oa=class extends hr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Iu=class extends aa{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ci=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lu=class extends aa{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _o=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qr=-90,Yr=1,Us=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new dn(qr,Yr,t,e);r.layers=this.layers,this.add(r);let a=new dn(qr,Yr,t,e);a.layers=this.layers,this.add(a);let o=new dn(qr,Yr,t,e);o.layers=this.layers,this.add(o);let l=new dn(qr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new dn(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hd="\\[\\]\\.:\\/",gx=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",xx="[^"+hd.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",ud),yx=/(WCOD+)?/.source.replace("WCOD",xx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),bx=new RegExp("^"+vx+yx+_x+Mx+"$"),Sx=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],Du=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(e.objectIndex)||Pl.includes(s)||Pl.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Du;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);var xd=class xd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xd.prototype.isMatrix2=!0;var Nu=xd;function dd(i,t,e,n){let s=wx(n);switch(e){case Qu:return i*t;case ha:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case td:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Ro:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wx(i){switch(i){case Ln:case $u:return{byteLength:1,components:1};case ca:case Ju:case We:return{byteLength:2,components:1};case _c:case Mc:return{byteLength:2,components:4};case ri:case yc:case mn:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ix(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ev=`#define PI 3.141592653589793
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
} // validated`,nv=`vec3 transformedNormal = objectNormal;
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
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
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
}`,yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sv=`#ifdef USE_ANISOTROPY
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
#endif`,wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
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
#endif`,Cv=`uniform sampler2D dfgLUT;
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
}`,Pv=`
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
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
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,ty=`#define PHONG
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
}`,ey=`#define STANDARD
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
}`,ny=`#define STANDARD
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
}`,iy=`#define TOON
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
}`,sy=`#define TOON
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
}`,ry=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ly=`uniform vec3 color;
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
}`,cy=`uniform float rotation;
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
}`,hy=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:Nx,alphamap_pars_fragment:Fx,alphatest_fragment:Ux,alphatest_pars_fragment:Bx,aomap_fragment:Ox,aomap_pars_fragment:zx,batching_pars_vertex:kx,batching_vertex:Hx,begin_vertex:Gx,beginnormal_vertex:Vx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Jx,color_fragment:Kx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:tv,common:ev,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:sv,emissivemap_fragment:rv,emissivemap_pars_fragment:av,colorspace_fragment:ov,colorspace_pars_fragment:lv,envmap_fragment:cv,envmap_common_pars_fragment:hv,envmap_pars_fragment:uv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:Sv,envmap_vertex:fv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:xv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:yv,lights_lambert_fragment:_v,lights_lambert_pars_fragment:Mv,lights_pars_begin:bv,lights_toon_fragment:wv,lights_toon_pars_fragment:Ev,lights_phong_fragment:Tv,lights_phong_pars_fragment:Av,lights_physical_fragment:Rv,lights_physical_pars_fragment:Cv,lights_fragment_begin:Pv,lights_fragment_maps:Iv,lights_fragment_end:Lv,lightprobes_pars_fragment:Dv,logdepthbuf_fragment:Nv,logdepthbuf_pars_fragment:Fv,logdepthbuf_pars_vertex:Uv,logdepthbuf_vertex:Bv,map_fragment:Ov,map_pars_fragment:zv,map_particle_fragment:kv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Gv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:qv,morphtarget_pars_vertex:Yv,morphtarget_vertex:Zv,normal_fragment_begin:$v,normal_fragment_maps:Jv,normal_pars_fragment:Kv,normal_pars_vertex:jv,normal_vertex:Qv,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:a1,premultiplied_alpha_fragment:o1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:x1,skinning_pars_vertex:v1,skinning_vertex:y1,skinnormal_vertex:_1,specularmap_fragment:M1,specularmap_pars_fragment:b1,tonemapping_fragment:S1,tonemapping_pars_fragment:w1,transmission_fragment:E1,transmission_pars_fragment:T1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:U1,depth_vert:B1,depth_frag:O1,distance_vert:z1,distance_frag:k1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:W1,meshbasic_vert:X1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:Z1,meshmatcap_vert:$1,meshmatcap_frag:J1,meshnormal_vert:K1,meshnormal_frag:j1,meshphong_vert:Q1,meshphong_frag:ty,meshphysical_vert:ey,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:ly,sprite_vert:cy,sprite_frag:hy},vr=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:fr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=on),new Us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new oe(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ps||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(i,t,e){return new vr(i,{minFilter:Xn,generateMipmaps:t,type:We,colorSpace:ir,depthBuffer:e})}function fa(i,t,e){return new Le({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:pn,blending:fr,depthTest:!1,depthWrite:!1})}function np(i){return fa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(i){return fa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uy=256,sp=256,dy=512,_d=class{constructor(t){this._cubeMapGenerator=new sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),uy),o=Math.min(2*a,sp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rh(a,!1,!1),n.texture.minFilter=on);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Po(s),sp),dy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fy(){return fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Dn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Dn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Et(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Dn([Ut.points,Ut.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Dn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Dn([Ut.common,Ut.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Dn([Ut.sprite,Ut.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Dn([Ut.common,Ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Dn([Ut.lights,Ut.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var nh={r:0,b:0,g:0},py=new pe,wp=new le;wp.set(-1,0,0,0,1,0,0,0,1);function my(i,t,e,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ps||x===Os||x===bo||x===So)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=t.get(w)}return w}function g(T){let w=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new _d(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(T){let w=!1,x=y(T);x===null?b(a,o):x&&x.isColor&&(b(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new oe(new Ne(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:xr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=Ae.getTransfer(x.colorSpace)!==ze,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new oe(new en(2,2),new Le({name:"BackgroundMaterial",uniforms:xr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==ze,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,w){T.getRGB(nh,cd(i)),e.buffers.color.setClear(nh.r,nh.g,nh.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:v,dispose:M}}function gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,P,C,N,O){let U=!1,z=d(R,N,C,P);r!==z&&(r=z,c(r.object)),U=f(R,N,C,O),U&&p(R,N,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(R,P,C,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,P,C,N){let O=N.wireframe===!0,U=n[P.id];U===void 0&&(U={},n[P.id]=U);let z=R.isInstancedMesh===!0?R.id:0,Y=U[z];Y===void 0&&(Y={},U[z]=Y);let W=Y[C.id];W===void 0&&(W={},Y[C.id]=W);let $=W[O];return $===void 0&&($=u(l()),W[O]=$),$}function u(R){let P=[],C=[],N=[];for(let O=0;O<e;O++)P[O]=0,C[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,P,C,N){let O=r.attributes,U=P.attributes,z=0,Y=C.getAttributes();for(let W in Y)if(Y[W].location>=0){let tt=O[W],ft=U[W];if(ft===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),tt===void 0||tt.attribute!==ft||ft&&tt.data!==ft.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(R,P,C,N){let O={},U=P.attributes,z=0,Y=C.getAttributes();for(let W in Y)if(Y[W].location>=0){let tt=U[W];tt===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));let ft={};ft.attribute=tt,tt&&tt.data&&(ft.data=tt.data),O[W]=ft,z++}r.attributes=O,r.attributesNum=z,r.index=N}function y(){let R=r.newAttributes;for(let P=0,C=R.length;P<C;P++)R[P]=0}function g(R){m(R,0)}function m(R,P){let C=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;C[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),O[R]!==P&&(i.vertexAttribDivisor(R,P),O[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let C=0,N=P.length;C<N;C++)P[C]!==R[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function b(R,P,C,N,O,U,z){z===!0?i.vertexAttribIPointer(R,P,C,O,U):i.vertexAttribPointer(R,P,C,N,O,U)}function M(R,P,C,N){y();let O=N.attributes,U=C.getAttributes(),z=P.defaultAttributeValues;for(let Y in U){let W=U[Y];if(W.location>=0){let $=O[Y];if($===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let tt=$.normalized,ft=$.itemSize,Tt=t.get($);if(Tt===void 0)continue;let q=Tt.buffer,lt=Tt.type,pt=Tt.bytesPerElement,zt=lt===i.INT||lt===i.UNSIGNED_INT||$.gpuType===yc;if($.isInterleavedBufferAttribute){let mt=$.data,Mt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ge=$.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt,mt.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let gt=0;gt<W.locationSize;gt++)b(W.location+gt,ft/W.locationSize,lt,tt,Mt*pt,(ge+ft/W.locationSize*gt)*pt,zt)}else{if($.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt,$.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let mt=0;mt<W.locationSize;mt++)b(W.location+mt,ft/W.locationSize,lt,tt,ft*pt,ft/W.locationSize*mt*pt,zt)}}else if(z!==void 0){let tt=z[Y];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}v()}function T(){I();for(let R in n){let P=n[R];for(let C in P){let N=P[C];for(let O in N){let U=N[O];for(let z in U)h(U[z].object),delete U[z];delete N[O]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let C in P){let N=P[C];for(let O in N){let U=N[O];for(let z in U)h(U[z].object),delete U[z];delete N[O]}}delete n[R.id]}function x(R){for(let P in n){let C=n[P];for(let N in C){let O=C[N];if(O[R.id]===void 0)continue;let U=O[R.id];for(let z in U)h(U[z].object),delete U[z];delete O[R.id]}}}function S(R){for(let P in n){let C=n[P],N=R.isInstancedMesh===!0?R.id:0,O=C[N];if(O!==void 0){for(let U in O){let z=O[U];for(let Y in z)h(z[Y].object),delete z[Y];delete O[U]}delete C[N],Object.keys(C).length===0&&delete n[P]}}}function I(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function xy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:w}}function yy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,b=v*4,M=m.clippingState||null;l.value=M,M=h(p,u,b,f);for(let T=0;T!==b;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=f;b!==y;++b,M+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var rp=256,_y=3,My=20,Ep=256,Tp=16,by=3,Sy=new L,wy=new Et,da=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(wy));let g=new Us(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,Po(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Os?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rh(t,!1,!1),n=Math.log2(t)-_y;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ey(),this._integrationMaterial=Ty());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-by)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ay());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ey(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function Ty(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function Ay(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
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
	`)}function Ry(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===bo||f===So)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new vr(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===bo||f===So,y=f===ps||f===Os;if(p||y){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new da(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new da(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===bo?u.mapping=ps:f===So&&(u.mapping=Os),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function Py(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,b=g.count>=65535?ar:rr,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,I=0;S<v;S+=3){let _=x[S+0],R=x[S+1],P=x[S+2];T[I++]=_,T[I++]=R,T[I++]=R,T[I++]=P,T[I++]=P,T[I++]=_}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){let I=x+0,_=x+1,R=x+2;T[S++]=I,T[S++]=_,T[S++]=_,T[S++]=R,T[S++]=R,T[S++]=I}}M.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Iy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ly(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dy(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*d),x=new ja(w,M,T,d);x.type=mn,x.needsUpdate=!0;let S=b*4;for(let _=0;_<d;_++){let R=g[_],P=m[_],C=v[_],N=M*T*4*_;for(let O=0;O<R.count;O++){let U=O*S;f===!0&&(s.fromBufferAttribute(R,O),w[N+U+0]=s.x,w[N+U+1]=s.y,w[N+U+2]=s.z,w[N+U+3]=0),p===!0&&(s.fromBufferAttribute(P,O),w[N+U+4]=s.x,w[N+U+5]=s.y,w[N+U+6]=s.z,w[N+U+7]=0),y===!0&&(s.fromBufferAttribute(C,O),w[N+U+8]=s.x,w[N+U+9]=s.y,w[N+U+10]=s.z,w[N+U+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new rt(M,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ny(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fy={[ku]:"LINEAR_TONE_MAPPING",[Hu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Vu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function Uy(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new de;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let d=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,d),f=new Ci(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,v=null,b=[],M=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(w,x)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new ke(x,S,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new ke(x,S,{type:We,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(_=>_.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ai(x,S),r===!0&&(c.format=qi,c.type=mr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let _=0;_<b.length;_++){let R=b[_];R.setSize&&R.setSize(x,S),I&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===pi&&b.length===0)return!1;if(v=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let I=a,_=o;for(let R=0;R<b.length;R++){let P=b[R];P.enabled!==!1&&(P.render(w,_,I,S),P.needsSwap!==!1&&(I=_,_=_===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,d.defines={},Ae.getTransfer(p)===ze&&(d.defines.SRGB_TRANSFER="");let R=Fy[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ap=new Bn,Rp=new Ai(1,1),Cp=new io(1),Pp=new ja,Ip=new Wl,Lp=new no,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function pa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oh(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),vn(e,n)}}function Gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),vn(e,n)}}function Vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),vn(e,n)}}function Wy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function lh(i){return i.version===0&&(i.compareFunction=id,i.needsUpdate=!0),i}function jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lh(Rp):r=Ap,e.setTexture2D(t||r,s)}function Qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lh(Cp):r=Lp,e.setTextureCube(t||r,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pp,s)}function n_(i){switch(i){case 5126:return By;case 35664:return Oy;case 35665:return zy;case 35666:return ky;case 35674:return Hy;case 35675:return Gy;case 35676:return Vy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return $y;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=pa(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){let e=pa(t,this.size,3);i.uniform3fv(this.addr,e)}function a_(i,t){let e=pa(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=pa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){let e=pa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=pa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){let n=this.cache,s=t.length,r=oh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lh(Rp):a=Ap;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=oh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ip,r[a])}function __(i,t,e){let n=this.cache,s=t.length,r=oh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lh(Cp):a=Lp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M_(i,t,e){let n=this.cache,s=t.length,r=oh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pp,r[a])}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}var Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function S_(i,t,e){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),a=vd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){up(e,c===void 0?new Md(o,i,t):new bd(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Sd(o),up(e,d)),e=d}}}var ua=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w_=37297,E_=0;function T_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fp=new le;function A_(i){Ae._getMatrix(fp,Ae.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Ja:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T_(i.getShaderSource(t),o)}else return r}function R_(i,t){let e=A_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[ku]:"Linear",[Hu]:"Reinhard",[Gu]:"Cineon",[Vu]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function P_(i,t){let e=C_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new L;function I_(){Ae.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function D_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lo(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(i){return i.replace(F_,U_)}function U_(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wd(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(B_,O_)}function O_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var z_={[dr]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function k_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[Os]:"ENVMAP_MODE_REFRACTION"};function G_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[zu]:"ENVMAP_BLENDING_MULTIPLY",[I0]:"ENVMAP_BLENDING_MIX",[L0]:"ENVMAP_BLENDING_ADD"};function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),d=W_(e),u=L_(e),f=D_(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lo).join(`
`),g.length>0&&(g+=`
`)):(y=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),g=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ne.tonemapping_pars_fragment:"",e.toneMapping!==pi?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),a=wd(a),a=mp(a,e),a=gp(a,e),o=wd(o),o=mp(o,e),o=gp(o,e),a=xp(a),o=xp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+a,b=m+g+o,M=dp(s,s.VERTEX_SHADER,v),T=dp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(_){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",N=R.trim(),O=P.trim(),U=C.trim(),z=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let W=pp(s,M,"vertex"),$=pp(s,T,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+N+`
`+W+`
`+$)}else N!==""?ee("WebGLProgram: Program Info Log:",N):(O===""||U==="")&&(Y=!1);Y&&(_.diagnostics={runnable:z,programLog:N,vertexShader:{log:O,prefix:y},fragmentShader:{log:U,prefix:g}})}s.deleteShader(M),s.deleteShader(T),x=new ua(s,p),S=N_(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,w_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var q_=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Td(t),e.set(t,n)),n}},Td=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(i){return i===zs||i===Ro||i===Co}function Z_(i,t,e,n,s,r){let a=new Qa,o=new Ed,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,_,R,P){let C=_.fog,N=R.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||O,U),Y=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=$!==void 0?$.length:0,ft=0;N.morphAttributes.position!==void 0&&(ft=1),N.morphAttributes.normal!==void 0&&(ft=2),N.morphAttributes.color!==void 0&&(ft=3);let Tt,q,lt,pt;if(Y){let Nt=$i[Y];Tt=Nt.vertexShader,q=Nt.fragmentShader}else{Tt=x.vertexShader,q=x.fragmentShader;let Nt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,Nt,he),lt=Nt.id,pt=he.id}let zt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Mt=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,gt=!!x.map,Bt=!!x.matcap,qt=!!z,et=qt&&z.isPMREMTexture===!0,vt=!!x.aoMap,xt=!!x.lightMap,Ot=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,ae=!!x.displacementMap,kt=!!x.emissiveMap,fe=!!x.metalnessMap,ve=!!x.roughnessMap,Ce=x.anisotropy>0,G=x.clearcoat>0,Xe=x.diffuseRoughness>0,me=x.dispersion>0,Be=x.retroreflectivity>0,wt=x.iridescence>0,qe=x.sheen>0,jt=x.transmission>0,se=Ce&&!!x.anisotropyMap,D=G&&!!x.clearcoatMap,A=G&&!!x.clearcoatNormalMap,Z=G&&!!x.clearcoatRoughnessMap,dt=Xe&&!!x.diffuseRoughnessMap,st=wt&&!!x.iridescenceMap,At=wt&&!!x.iridescenceThicknessMap,Ct=qe&&!!x.sheenColorMap,nt=qe&&!!x.sheenRoughnessMap,it=!!x.specularMap,St=!!x.specularColorMap,Ft=!!x.specularIntensityMap,B=jt&&!!x.transmissionMap,Q=jt&&!!x.thicknessMap,ct=!!x.gradientMap,_t=!!x.alphaMap,It=x.alphaTest>0,Dt=!!x.alphaHash,Qt=!!x.extensions,ut=pi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ce=et?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:q,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&R.instanceColor!==null,instancingMorph:Mt&&R.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:Bt,envMap:qt,envMapMode:qt&&z.mapping,envMapPMREM:et,envMapMaxLod:et?ce.length-1:null,envMapSize:et?ce[0].width:null,aoMap:vt,lightMap:xt,bumpMap:Ot,normalMap:yt,displacementMap:ae,emissiveMap:kt,normalMapObjectSpace:yt&&x.normalMapType===F0,normalMapTangentSpace:yt&&x.normalMapType===eh,packedNormalMap:yt&&x.normalMapType===eh&&Y_(x.normalMap.format),metalnessMap:fe,roughnessMap:ve,anisotropy:Ce,anisotropyMap:se,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Xe,diffuseRoughnessMap:dt,dispersion:me,retroreflection:Be,iridescence:wt,iridescenceMap:st,iridescenceThicknessMap:At,sheen:qe,sheenColorMap:Ct,sheenRoughnessMap:nt,specularMap:it,specularColorMap:St,specularIntensityMap:Ft,transmission:jt,transmissionMap:B,thicknessMap:Q,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:It,alphaHash:Dt,combine:x.combine,mapUv:gt&&f(x.map.channel),aoMapUv:vt&&f(x.aoMap.channel),lightMapUv:xt&&f(x.lightMap.channel),bumpMapUv:Ot&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:ae&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:ve&&f(x.roughnessMap.channel),anisotropyMapUv:se&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:it&&f(x.specularMap.channel),specularColorMapUv:St&&f(x.specularColorMap.channel),specularIntensityMapUv:Ft&&f(x.specularIntensityMap.channel),transmissionMapUv:B&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(yt||Ce),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(gt||_t),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ft,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===ze,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===ze,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],I;if(S){let _=$i[S];I=Yi.clone(_.uniforms)}else I=x.uniforms;return I}function b(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new X_(i,S,x,s),c.push(I),h.set(S,I)),I}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function $_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _p(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,g,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,f,p,y,g,m,v){v.reversedDepth===!0&&(g=-g);let b=o(u,f,p,y,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,f,p,y,g,m){let v=o(u,f,p,y,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||J_),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function K_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _p,i.set(n,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Et};break;case"SpotLight":e={position:new L,direction:new L,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tM=0;function eM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nM(i){let t=new j_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new pe,a=new pe;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,g=0,m=0,v=0,b=0,M=0,T=0,w=0,x=0,S=0,I=0;c.sort(eM);for(let R=0,P=c.length;R<P;R++){let C=c[R],N=C.color,O=C.intensity,U=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===zs?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*O,d+=N.g*O,u+=N.b*O;else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=z;let tt=W.getViewportCount();for(let ft=0;ft<tt;ft++)n.sunShadowMatrix[y+ft]=W.getMatrix(ft),n.sunShadowCascade[y+ft]=W._cascadeData[ft];y+=tt,p++}n.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=Y,g++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(N).multiplyScalar(O),Y.distance=U,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[v]=Y;let W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(N).multiplyScalar(O),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=Y,b++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=Y,m++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(O),Y.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[M]=Y,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let _=n.hash;(_.sunLength!==f||_.directionalLength!==g||_.pointLength!==m||_.spotLength!==v||_.rectAreaLength!==b||_.hemiLength!==M||_.numSunShadows!==p||_.numDirectionalShadows!==T||_.numPointShadows!==w||_.numSpotShadows!==x||_.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,_.sunLength=f,_.directionalLength=g,_.pointLength=m,_.spotLength=v,_.rectAreaLength=b,_.hemiLength=M,_.numSunShadows=p,_.numDirectionalShadows=T,_.numPointShadows=w,_.numSpotShadows=x,_.numSpotMaps=S,n.version=tM++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Mp(i){let t=new nM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mp(i),t.set(s,[o])):r>=a.length?(o=new Mp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`,aM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],oM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],bp=new pe,Io=new L,yd=new L;function lM(i,t,e){let n=new Ps,s=new rt,r=new rt,a=new Ie,o=new ra,l=new ic,c={},h=e.maxTextureSize,d={[Xi]:pn,[pn]:Xi,[Fe]:Fe},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new de;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let m=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===p0&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let I=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(fr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=w.length;N<O;N++){let U=w[N],z=U.shadow;if(z===void 0){ee("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===la){if(U.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ke(s.x,s.y,{format:zs,type:We,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new Ai(s.x,s.y,mn),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe}else U.isPointLight?(z.map=new vr(s.x),z.map.depthTexture=new io(s.x,ri)):(z.map=new ke(s.x,s.y),z.map.depthTexture=new Ai(s.x,s.y,ri)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=ki,this.type===dr?(z.map.depthTexture.compareFunction=W?nd:ed,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,S);let tt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ft=0;ft<$;ft++){let Tt=z.getCamera(ft);if(U.isPointLight){let q=z.camera,lt=z.matrix,pt=U.distance||q.far;pt!==q.far&&(q.far=pt,q.updateProjectionMatrix()),Io.setFromMatrixPosition(U.matrixWorld),q.position.copy(Io),yd.copy(q.position),yd.add(aM[ft]),q.up.copy(oM[ft]),q.lookAt(yd),q.updateMatrixWorld(),lt.makeTranslation(-Io.x,-Io.y,-Io.z),bp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(bp,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(ft);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=z.getFrustum(ft),M(x,S,Tt,U,tt,this.type)}z.isPointLightShadow!==!0&&this.type===la&&v(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,_,R)};function v(w,x){let S=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ke(s.x,s.y,{format:zs,type:We}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function b(w,x,S,I){let _=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=_.uuid,C=x.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let O=N[C];O===void 0&&(O=_.clone(),N[C]=O,x.addEventListener("dispose",T)),_=O}if(_.visible=x.visible,_.wireframe=x.wireframe,I===la?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:d[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=S}return _}function M(w,x,S,I,_,R){if(w.visible===!1)return;if(w.layers.test(_)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===la)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=t.update(w),O=w.material;if(Array.isArray(O)){let U=N.groups;for(let z=0,Y=U.length;z<Y;z++){let W=U[z],$=O[W.materialIndex];if($&&$.visible){let tt=b(w,$,I,R);w.onBeforeShadow(i,w,x,S,N,tt,W),i.renderBufferDirect(S,null,N,tt,w,W),w.onAfterShadow(i,w,x,S,N,tt,W)}}}else if(O.visible){let U=b(w,O,I,R);w.onBeforeShadow(i,w,x,S,N,U,null),i.renderBufferDirect(S,null,N,U,w,null),w.onAfterShadow(i,w,x,S,N,U,null)}}let C=w.children;for(let N=0,O=C.length;N<O;N++)M(C[N],x,S,I,_,R)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],_=w.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}function cM(i,t){function e(){let B=!1,Q=new Ie,ct=null,_t=new Ie(0,0,0,0);return{setMask:function(It){ct!==It&&!B&&(i.colorMask(It,It,It,It),ct=It)},setLocked:function(It){B=It},setClear:function(It,Dt,Qt,ut,ce){ce===!0&&(It*=ut,Dt*=ut,Qt*=ut),Q.set(It,Dt,Qt,ut),_t.equals(Q)===!1&&(i.clearColor(It,Dt,Qt,ut),_t.copy(Q))},reset:function(){B=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let B=!1,Q=!1,ct=null,_t=null,It=null;return{setReversed:function(Dt){if(Q!==Dt){let Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Q=Dt;let ut=It;It=null,this.setClear(ut)}},getReversed:function(){return Q},setTest:function(Dt){Dt?mt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Dt){ct!==Dt&&!B&&(i.depthMask(Dt),ct=Dt)},setFunc:function(Dt){if(Q&&(Dt=q0[Dt]),_t!==Dt){switch(Dt){case Dl:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Dt}},setLocked:function(Dt){B=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,Q&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){B=!1,ct=null,_t=null,It=null,Q=!1}}}function s(){let B=!1,Q=null,ct=null,_t=null,It=null,Dt=null,Qt=null,ut=null,ce=null;return{setTest:function(Xt){B||(Xt?mt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Xt){Q!==Xt&&!B&&(i.stencilMask(Xt),Q=Xt)},setFunc:function(Xt,Nt,he){(ct!==Xt||_t!==Nt||It!==he)&&(i.stencilFunc(Xt,Nt,he),ct=Xt,_t=Nt,It=he)},setOp:function(Xt,Nt,he){(Dt!==Xt||Qt!==Nt||ut!==he)&&(i.stencilOp(Xt,Nt,he),Dt=Xt,Qt=Nt,ut=he)},setLocked:function(Xt){B=Xt},setClear:function(Xt){ce!==Xt&&(i.clearStencil(Xt),ce=Xt)},reset:function(){B=!1,Q=null,ct=null,_t=null,It=null,Dt=null,Qt=null,ut=null,ce=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,b=null,M=null,T=null,w=null,x=null,S=new Et(0,0,0),I=0,_=!1,R=null,P=null,C=null,N=null,O=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Y>=2);let $=null,tt={},ft=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),q=new Ie().fromArray(ft),lt=new Ie().fromArray(Tt);function pt(B,Q,ct,_t){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(B,Dt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<ct;Qt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Q+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let zt={};zt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc($r),yt(!1),ae(Fu),mt(i.CULL_FACE),xt(fr);function mt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Mt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ge(B,Q){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[B]===Q?!1:(i.bindFramebuffer(B,Q),u[B]=Q,!0)}function gt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function Bt(B,Q){let ct=p,_t=!1;if(B){ct=f.get(Q),ct===void 0&&(ct=[],f.set(Q,ct));let It=B.textures;if(ct.length!==It.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Qt=It.length;Dt<Qt;Dt++)ct[Dt]=i.COLOR_ATTACHMENT0+Dt;ct.length=It.length,_t=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ct)}function qt(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let et={[pr]:i.FUNC_ADD,[m0]:i.FUNC_SUBTRACT,[g0]:i.FUNC_REVERSE_SUBTRACT};et[x0]=i.MIN,et[v0]=i.MAX;let vt={[y0]:i.ZERO,[xc]:i.ONE,[_0]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[T0]:i.SRC_ALPHA_SATURATE,[w0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[M0]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[E0]:i.ONE_MINUS_DST_COLOR,[S0]:i.ONE_MINUS_DST_ALPHA,[A0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[C0]:i.CONSTANT_ALPHA,[P0]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(B,Q,ct,_t,It,Dt,Qt,ut,ce,Xt){if(B===fr){g===!0&&(Mt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),B!==gc){if(B!==m||Xt!==_){if((v!==pr||T!==pr)&&(i.blendEquation(i.FUNC_ADD),v=pr,T=pr),Xt)switch(B){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",B);break}else switch(B){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",B);break}b=null,M=null,w=null,x=null,S.set(0,0,0),I=0,m=B,_=Xt}return}It=It||Q,Dt=Dt||ct,Qt=Qt||_t,(Q!==v||It!==T)&&(i.blendEquationSeparate(et[Q],et[It]),v=Q,T=It),(ct!==b||_t!==M||Dt!==w||Qt!==x)&&(i.blendFuncSeparate(vt[ct],vt[_t],vt[Dt],vt[Qt]),b=ct,M=_t,w=Dt,x=Qt),(ut.equals(S)===!1||ce!==I)&&(i.blendColor(ut.r,ut.g,ut.b,ce),S.copy(ut),I=ce),m=B,_=!1}function Ot(B,Q){B.side===Fe?Mt(i.CULL_FACE):mt(i.CULL_FACE);let ct=B.side===pn;Q&&(ct=!ct),yt(ct),B.blending===Bs&&B.transparent===!1?xt(fr):xt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let _t=B.stencilWrite;o.setTest(_t),_t&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(B){R!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),R=B)}function ae(B){B!==d0?(mt(i.CULL_FACE),B!==P&&(B===Fu?i.cullFace(i.BACK):B===f0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),P=B}function kt(B){B!==C&&(z&&i.lineWidth(B),C=B)}function fe(B,Q,ct){B?(mt(i.POLYGON_OFFSET_FILL),(N!==Q||O!==ct)&&(N=Q,O=ct,a.getReversed()&&(Q=-Q,ct=-ct),i.polygonOffset(Q,ct))):Mt(i.POLYGON_OFFSET_FILL)}function ve(B){B?mt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Ce(B){B===void 0&&(B=i.TEXTURE0+U-1),$!==B&&(i.activeTexture(B),$=B)}function G(B,Q,ct){ct===void 0&&($===null?ct=i.TEXTURE0+U-1:ct=$);let _t=tt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},tt[ct]=_t),(_t.type!==B||_t.texture!==Q)&&($!==ct&&(i.activeTexture(ct),$=ct),i.bindTexture(B,Q||zt[B]),_t.type=B,_t.texture=Q)}function Xe(){let B=tt[$];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function wt(){try{i.texSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function qe(){try{i.texSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){re("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){re("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function dt(){try{i.texImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function st(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function At(B,Q){d[B]!==Q&&(i.pixelStorei(B,Q),d[B]=Q)}function Ct(B){q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function nt(B){lt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),lt.copy(B))}function it(B,Q){let ct=c.get(Q);ct===void 0&&(ct=new WeakMap,c.set(Q,ct));let _t=ct.get(B);_t===void 0&&(_t=i.getUniformBlockIndex(Q,B.name),i.uniformBlockBinding(Q,_t,_t),ct.set(B,_t))}function St(B,Q,ct){let It=c.get(Q).get(B);l[It]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,ct),l[It]=ct)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,tt={},u={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,b=null,M=null,T=null,w=null,x=null,S=new Et(0,0,0),I=0,_=!1,R=null,P=null,C=null,N=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Mt,bindFramebuffer:ge,getBoundFramebuffer:gt,drawBuffers:Bt,useProgram:qt,setBlending:xt,setMaterial:Ot,setFlipSided:yt,setCullFace:ae,setLineWidth:kt,setPolygonOffset:fe,setScissorTest:ve,activeTexture:Ce,bindTexture:G,unbindTexture:Xe,compressedTexImage2D:me,compressedTexImage3D:Be,texImage2D:Z,texImage3D:dt,pixelStorei:At,getParameter:st,updateUBOMapping:it,uniformBlockBinding:St,texStorage2D:D,texStorage3D:A,texSubImage2D:wt,texSubImage3D:qe,compressedTexSubImage2D:jt,compressedTexSubImage3D:se,scissor:Ct,viewport:nt,reset:Ft}}function hM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return g?new OffscreenCanvas(D,A):Ka("canvas")}function v(D,A,Z){let dt=1,st=se(D);if((st.width>Z||st.height>Z)&&(dt=Z/Math.max(st.width,st.height)),dt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let At=Math.floor(dt*st.width),Ct=Math.floor(dt*st.height);u===void 0&&(u=m(At,Ct));let nt=A?m(At,Ct):u;return nt.width=At,nt.height=Ct,nt.getContext("2d").drawImage(D,0,0,At,Ct),ee("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+At+"x"+Ct+")."),nt}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function b(D){return D.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,A,Z,dt,st,At=!1){if(D!==null){if(i[D]!==void 0)return i[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ct;dt&&(Ct=t.get("EXT_texture_norm16"),Ct||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8),Z===i.UNSIGNED_SHORT&&Ct&&(nt=Ct.R16_EXT),Z===i.SHORT&&Ct&&(nt=Ct.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8),Z===i.UNSIGNED_SHORT&&Ct&&(nt=Ct.RG16_EXT),Z===i.SHORT&&Ct&&(nt=Ct.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ct&&(nt=Ct.RGB16_EXT),Z===i.SHORT&&Ct&&(nt=Ct.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let it=At?Ja:Ae.getTransfer(st);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=it===ze?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ct&&(nt=Ct.RGBA16_EXT),Z===i.SHORT&&Ct&&(nt=Ct.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(D,A){let Z;return D?A===null||A===ri||A===mr?Z=i.DEPTH24_STENCIL8:A===mn?Z=i.DEPTH32F_STENCIL8:A===ca&&(Z=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ri||A===mr?Z=i.DEPTH_COMPONENT24:A===mn?Z=i.DEPTH_COMPONENT32F:A===ca&&(Z=i.DEPTH_COMPONENT16),Z}function S(D,A){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qe&&D.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function I(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),y.register(D,A,A)}function _(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),y.unregister(A))}function R(D){C(D.target)}function P(D){N(D.target)}function C(D){D.removeEventListener("dispose",R),_(D),U(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function N(D){D.removeEventListener("dispose",P),_(D),Y(D)}function O(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):C(A))}p.clear(),d.clear()}function U(D){let A=n.get(D);if(A.__webglInit===void 0)return;let Z=D.source,dt=f.get(Z);if(dt){let st=dt[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(D),Object.keys(dt).length===0&&f.delete(Z)}n.remove(D)}function z(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let Z=D.source,dt=f.get(Z);delete dt[A.__cacheKey],a.memory.textures--}function Y(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&C(Z),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let At=0;At<A.__webglFramebuffer[st].length;At++)i.deleteFramebuffer(A.__webglFramebuffer[st][At]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let dt=D.textures;for(let st=0,At=dt.length;st<At;st++){let Ct=n.get(dt[st]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(dt[st])}n.remove(D)}let W=0;function $(){W=0}function tt(){return W}function ft(D){W=D}function Tt(){let D=W;return D>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function q(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function lt(D,A){let Z=n.get(D);if(D.isVideoTexture&&qe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let dt=D.image;if(dt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Z,D,A);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function pt(D,A){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){xt(Z,D,A);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function zt(D,A){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){xt(Z,D,A);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function mt(D,A){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){Ot(Z,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let Mt={[Vn]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},ge={[Qe]:i.NEAREST,[vc]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[D0]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},gt={[B0]:i.NEVER,[id]:i.ALWAYS,[O0]:i.LESS,[ed]:i.LEQUAL,[z0]:i.EQUAL,[nd]:i.GEQUAL,[k0]:i.GREATER,[H0]:i.NOTEQUAL};function Bt(D,A){let Z=A.magFilter,dt=A.minFilter;if(A.type===mn&&A.format!==ki&&A.format!==qi&&t.has("OES_texture_float_linear")===!1&&((Z!==Qe||dt!==Qe&&dt!==vc)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Qe,dt=dt!==Qe&&dt!==on&&A.mipmaps.length>0?vc:Qe),i.texParameteri(D,i.TEXTURE_WRAP_S,Mt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Mt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Mt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ge[Z]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ge[dt]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qe||A.minFilter!==Zu&&A.minFilter!==Xn||A.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qt(D,A){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",R),I(A));let dt=A.source,st=f.get(dt);st===void 0&&(st={},f.set(dt,st));let At=q(A);if(At!==D.__cacheKey){st[At]===void 0&&(st[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),st[At].usedTimes++;let Ct=st[D.__cacheKey];Ct!==void 0&&(st[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&z(A)),D.__cacheKey=At,D.__webglTexture=st[At].texture}return Z}function et(D,A,Z){return Math.floor(Math.floor(D/Z)/A)}function vt(D,A,Z,dt){let At=D.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,dt,A.data);else{At.sort((Ft,B)=>Ft.start-B.start);let Ct=0;for(let Ft=1;Ft<At.length;Ft++){let B=At[Ct],Q=At[Ft],ct=B.start+B.count,_t=et(Q.start,A.width,4),It=et(B.start,A.width,4);Q.start<=ct+1&&_t===It&&et(Q.start+Q.count-1,A.width,4)===_t?B.count=Math.max(B.count,Q.start+Q.count-B.start):(++Ct,At[Ct]=Q)}At.length=Ct+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ft=0,B=At.length;Ft<B;Ft++){let Q=At[Ft],ct=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),It=ct%A.width,Dt=Math.floor(ct/A.width),Qt=_t,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,Qt,ut,Z,dt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function xt(D,A,Z){let dt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=i.TEXTURE_3D);let st=qt(D,A),At=A.source;e.bindTexture(dt,D.__webglTexture,i.TEXTURE0+Z);let Ct=n.get(At);if(At.version!==Ct.__version||st===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ut=Ae.getPrimaries(Ae.workingColorSpace),ce=A.colorSpace===ms?null:Ae.getPrimaries(A.colorSpace),Xt=A.colorSpace===ms||ut===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let it=v(A.image,!1,s.maxTextureSize);it=jt(A,it);let St=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),B=w(A.internalFormat,St,Ft,A.normalized,A.colorSpace,A.isVideoTexture);Bt(dt,A);let Q,ct=A.mipmaps,_t=A.isVideoTexture!==!0,It=Ct.__version===void 0||st===!0,Dt=At.dataReady,Qt=S(A,it);if(A.isDepthTexture)B=x(A.format===qi,A.type),It&&(_t?e.texStorage2D(i.TEXTURE_2D,1,B,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,St,Ft,null));else if(A.isDataTexture)if(ct.length>0){_t&&It&&e.texStorage2D(i.TEXTURE_2D,Qt,B,ct[0].width,ct[0].height);for(let ut=0,ce=ct.length;ut<ce;ut++)Q=ct[ut],_t?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,St,Ft,Q.data):e.texImage2D(i.TEXTURE_2D,ut,B,Q.width,Q.height,0,St,Ft,Q.data);A.generateMipmaps=!1}else _t?(It&&e.texStorage2D(i.TEXTURE_2D,Qt,B,it.width,it.height),Dt&&vt(A,it,St,Ft)):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,St,Ft,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,B,ct[0].width,ct[0].height,it.depth);for(let ut=0,ce=ct.length;ut<ce;ut++)if(Q=ct[ut],A.format!==gn)if(St!==null)if(_t){if(Dt)if(A.layerUpdates.size>0){let Xt=dd(Q.width,Q.height,A.format,A.type);for(let Nt of A.layerUpdates){let he=Q.data.subarray(Nt*Xt/Q.data.BYTES_PER_ELEMENT,(Nt+1)*Xt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Nt,Q.width,Q.height,1,St,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,St,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,Q.width,Q.height,it.depth,0,Q.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,St,Ft,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,Q.width,Q.height,it.depth,0,St,Ft,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_t&&It&&e.texStorage2D(i.TEXTURE_2D,Qt,B,ct[0].width,ct[0].height);for(let ut=0,ce=ct.length;ut<ce;ut++)Q=ct[ut],A.format!==gn?St!==null?_t?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,St,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,Q.width,Q.height,0,Q.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,St,Ft,Q.data):e.texImage2D(i.TEXTURE_2D,ut,B,Q.width,Q.height,0,St,Ft,Q.data)}else if(A.isDataArrayTexture)if(_t){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,B,it.width,it.height,it.depth),Dt)if(A.layerUpdates.size>0){let ut=dd(it.width,it.height,A.format,A.type);for(let ce of A.layerUpdates){let Xt=it.data.subarray(ce*ut/it.data.BYTES_PER_ELEMENT,(ce+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,it.width,it.height,1,St,Ft,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,St,Ft,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,it.width,it.height,it.depth,0,St,Ft,it.data);else if(A.isData3DTexture)_t?(It&&e.texStorage3D(i.TEXTURE_3D,Qt,B,it.width,it.height,it.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,St,Ft,it.data)):e.texImage3D(i.TEXTURE_3D,0,B,it.width,it.height,it.depth,0,St,Ft,it.data);else if(A.isFramebufferTexture){if(It)if(_t)e.texStorage2D(i.TEXTURE_2D,Qt,B,it.width,it.height);else{let ut=it.width,ce=it.height;for(let Xt=0;Xt<Qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,B,ut,ce,0,St,Ft,null),ut>>=1,ce>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),d.add(A),ut.onpaint=he=>{let Ye=he.changedElements;for(let An of d)Ye.includes(An.image)&&(An.needsUpdate=!0)},ut.requestPaint();return}let ce;try{ce=ut.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;ut.requestPaint();return}let Xt=Math.ceil(ce.width),Nt=Math.ceil(ce.height);if(Xt===0||Nt===0)return;(It||D.__width!==Xt||D.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Xt,D.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Xt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(_t&&It){let ut=se(ct[0]);e.texStorage2D(i.TEXTURE_2D,Qt,B,ut.width,ut.height)}for(let ut=0,ce=ct.length;ut<ce;ut++)Q=ct[ut],_t?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St,Ft,Q):e.texImage2D(i.TEXTURE_2D,ut,B,St,Ft,Q);A.generateMipmaps=!1}else if(_t){if(It){let ut=se(it);e.texStorage2D(i.TEXTURE_2D,Qt,B,ut.width,ut.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ft,it)}else e.texImage2D(i.TEXTURE_2D,0,B,St,Ft,it);b(A)&&A.mipmapsAutoUpdate===!0&&M(dt),Ct.__version=At.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ot(D,A,Z){if(A.image.length!==6)return;let dt=qt(D,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let At=n.get(st);if(st.version!==At.__version||dt===!0){e.activeTexture(i.TEXTURE0+Z);let Ct=Ae.getPrimaries(Ae.workingColorSpace),nt=A.colorSpace===ms?null:Ae.getPrimaries(A.colorSpace),it=A.colorSpace===ms||Ct===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,Ft=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Nt=0;Nt<6;Nt++)!St&&!Ft?B[Nt]=v(A.image[Nt],!0,s.maxCubemapSize):B[Nt]=Ft?A.image[Nt].image:A.image[Nt],B[Nt]=jt(A,B[Nt]);let Q=B[0],ct=r.convert(A.format,A.colorSpace),_t=r.convert(A.type),It=w(A.internalFormat,ct,_t,A.normalized,A.colorSpace),Dt=A.isVideoTexture!==!0,Qt=At.__version===void 0||dt===!0,ut=st.dataReady,ce=S(A,Q);Bt(i.TEXTURE_CUBE_MAP,A);let Xt;if(A.isDepthTexture){if(It=x(A.format===qi,A.type),Qt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,Q.width,Q.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,Q.width,Q.height,0,ct,_t,null)}else if(St){Dt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,It,Q.width,Q.height);for(let Nt=0;Nt<6;Nt++){Xt=B[Nt].mipmaps;for(let he=0;he<Xt.length;he++){let Ye=Xt[he];A.format!==gn?ct!==null?Dt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he,0,0,Ye.width,Ye.height,ct,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he,It,Ye.width,Ye.height,0,Ye.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he,0,0,Ye.width,Ye.height,ct,_t,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he,It,Ye.width,Ye.height,0,ct,_t,Ye.data)}}}else{if(Xt=A.mipmaps,Dt&&Qt){Xt.length>0&&ce++;let Nt=se(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ft){Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,B[Nt].width,B[Nt].height,ct,_t,B[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,B[Nt].width,B[Nt].height,0,ct,_t,B[Nt].data);for(let he=0;he<Xt.length;he++){let An=Xt[he].image[Nt].image;Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he+1,0,0,An.width,An.height,ct,_t,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he+1,It,An.width,An.height,0,ct,_t,An.data)}}else{Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ct,_t,B[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,ct,_t,B[Nt]);for(let he=0;he<Xt.length;he++){let Ye=Xt[he];Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he+1,0,0,ct,_t,Ye.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,he+1,It,ct,_t,Ye.image[Nt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),At.__version=st.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function yt(D,A,Z,dt,st,At){let Ct=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),it=w(Z.internalFormat,Ct,nt,Z.normalized,Z.colorSpace),St=n.get(A),Ft=n.get(Z);if(Ft.__renderTarget=A,!St.__hasExternalTextures){let B=Math.max(1,A.width>>At),Q=Math.max(1,A.height>>At);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,At,it,B,Q,A.depth,0,Ct,nt,null):e.texImage2D(st,At,it,B,Q,0,Ct,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,st,Ft.__webglTexture,0,Be(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,st,Ft.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(D,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let dt=A.depthTexture,st=dt&&dt.isDepthTexture?dt.type:null,At=x(A.stencilBuffer,st),Ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(A),At,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(A),At,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,At,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,D)}else{let dt=A.textures;for(let st=0;st<dt.length;st++){let At=dt[st],Ct=r.convert(At.format,At.colorSpace),nt=r.convert(At.type),it=w(At.internalFormat,Ct,nt,At.normalized,At.colorSpace);wt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(A),it,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(A),it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(D,A,Z){let dt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let At=dt?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||At.width!==A.width||At.height!==A.height)&&(At.width=A.width,At.height=A.height,A.depthTexture.needsUpdate=!0),dt?mt(A.depthTexture,0):lt(A.depthTexture,0);let Ct=st.__webglTexture,nt=Be(A),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,St=A.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ki)wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,it,Ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,it,Ct,0);else if(A.depthTexture.format===qi)wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,it,Ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,it,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(D){let A=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let dt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",st)};dt.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=dt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let dt=0;dt<6;dt++)kt(A.__webglFramebuffer[dt],D,dt);else D.texture.mipmaps.length>0?kt(A.__webglFramebuffer[0],D,0):kt(A.__webglFramebuffer,D,0);else if(Z){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=i.createRenderbuffer(),ae(A.__webglDepthbuffer[dt],D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,At)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ae(A.__webglDepthbuffer,D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(D,A,Z){let dt=n.get(D);A!==void 0&&yt(dt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&fe(D)}function Ce(D){let A=D.texture,Z=n.get(D),dt=n.get(A);D.addEventListener("dispose",P),I(D);let st=D.textures,At=D.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=A.version,a.memory.textures++),At){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let it=0;it<A.mipmaps.length;it++)Z.__webglFramebuffer[nt][it]=i.createFramebuffer()}else Z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let nt=0,it=st.length;nt<it;nt++){let St=n.get(st[nt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&wt(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];Z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let St=r.convert(it.format,it.colorSpace),Ft=r.convert(it.type),B=w(it.internalFormat,St,Ft,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),Q=Be(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)yt(Z.__webglFramebuffer[nt][it],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else yt(Z.__webglFramebuffer[nt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let nt=0,it=st.length;nt<it;nt++){let St=st[nt],Ft=n.get(St),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ft.__webglTexture),Bt(B,St),yt(Z.__webglFramebuffer,D,St,i.COLOR_ATTACHMENT0+nt,B,0),b(St)&&M(B)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),Bt(nt,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)yt(Z.__webglFramebuffer[it],D,A,i.COLOR_ATTACHMENT0,nt,it);else yt(Z.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,nt,0);b(A)?M(nt):A.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&fe(D)}function G(D){let A=D.textures;for(let Z=0,dt=A.length;Z<dt;Z++){let st=A[Z];if(b(st)&&st.mipmapsAutoUpdate===!0){let At=T(D),Ct=n.get(st).__webglTexture;e.bindTexture(At,Ct),M(At),e.unbindTexture()}}}let Xe=[];function me(D){if(D.samples>0){if(wt(D)===!1){let A=D.textures,Z=D.width,dt=D.height,st=i.COLOR_BUFFER_BIT,At=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(D),nt=A.length>1;if(nt)for(let St=0;St<A.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<A.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let Ft=n.get(A[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,st,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Xe.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<A.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let Ft=n.get(A[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Be(D){return Math.min(s.maxSamples,D.samples)}function wt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function jt(D,A){let Z=D.colorSpace,dt=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ir&&Z!==ms&&(Ae.getTransfer(Z)===ze?(dt!==gn||st!==Ln)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Z)),A}function se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=$,this.getTextureUnits=tt,this.setTextureUnits=ft,this.setTexture2D=lt,this.setTexture2DArray=pt,this.setTexture3D=zt,this.setTextureCube=mt,this.rebindTextures=ve,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=wt,this.dispose=O}function uM(i,t){function e(n,s=ms){let r,a=Ae.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Ju)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===td)return i.RGB;if(n===gn)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===ha)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===wo||n===Eo||n===To||n===Ao)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Ro||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Uc||n===Bc||n===Oc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Co||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dM=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:dM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Ad,m={},v=e.getContextAttributes(),b=null,M=null,T=[],w=[],x=new rt,S=null,I=null,_=new dn;_.viewport=new Ie;let R=new dn;R.viewport=new Ie;let P=[_,R],C=new pc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let lt=T[q];return lt===void 0&&(lt=new Qr,T[q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(q){let lt=T[q];return lt===void 0&&(lt=new Qr,T[q]=lt),lt.getGripSpace()},this.getHand=function(q){let lt=T[q];return lt===void 0&&(lt=new Qr,T[q]=lt),lt.getHandSpace()};function U(q){let lt=w.indexOf(q.inputSource);if(lt===-1)return;let pt=T[lt];pt!==void 0&&(pt.update(q.inputSource,q.frame,c||a),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<T.length;q++){let lt=w[q];lt!==null&&(w[q]=null,T[q].disconnect(lt))}N=null,O=null,g.reset();for(let q in m)delete m[q];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,zt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?qi:ki,zt=v.stencil?mr:ri);let Mt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ke(u.textureWidth,u.textureHeight,{format:gn,type:Ln,depthTexture:new Ai(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ke(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(q){for(let lt=0;lt<q.removed.length;lt++){let pt=q.removed[lt],zt=w.indexOf(pt);zt>=0&&(w[zt]=null,T[zt].disconnect(pt))}for(let lt=0;lt<q.added.length;lt++){let pt=q.added[lt],zt=w.indexOf(pt);if(zt===-1){for(let Mt=0;Mt<T.length;Mt++)if(Mt>=w.length){w.push(pt),zt=Mt;break}else if(w[Mt]===null){w[Mt]=pt,zt=Mt;break}if(zt===-1)break}let mt=T[zt];mt&&mt.connect(pt)}}function W(q,lt){lt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(lt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let lt=q.near,pt=q.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),C.near=R.near=_.near=lt,C.far=R.far=_.far=pt,(N!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,O=C.far),C.layers.mask=q.layers.mask|6,_.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let zt=q.parent,mt=C.cameras;W(C,zt);for(let Mt=0;Mt<mt.length;Mt++)W(mt[Mt],zt);C.projectionMatrix.copy(_.projectionMatrix),C.projectionMatrixInverse.copy(_.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),$(q,C,zt)};function $(q,lt,pt){pt===null?q.matrix.copy(lt.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(lt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(lt.projectionMatrix),q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let tt=null;function ft(q,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let zt=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,zt=!0);for(let gt=0;gt<pt.length;gt++){let Bt=pt[gt],qt=null;if(f!==null)qt=f.getViewport(Bt);else{let vt=d.getViewSubImage(u,Bt);qt=vt.viewport,gt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let et=P[gt];et===void 0&&(et=new dn,et.layers.enable(gt),et.viewport=new Ie,P[gt]=et),et.matrix.fromArray(Bt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Bt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(qt.x,qt.y,qt.width,qt.height),gt===0&&(C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),zt===!0&&C.cameras.push(et)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let gt=d.getDepthInformation(pt[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let gt=0;gt<pt.length;gt++){let Bt=pt[gt].camera;if(Bt){let qt=m[Bt];qt||(qt=new so,m[Bt]=qt);let et=d.getCameraImage(Bt);qt.sourceTexture=et}}}}for(let pt=0;pt<T.length;pt++){let zt=w[pt],mt=T[pt];zt!==null&&mt!==void 0&&mt.update(zt,lt,c||a)}tt&&tt(q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Tt=new Sp;Tt.setAnimationLoop(ft),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}},pM=new pe,Dp=new le;Dp.set(-1,0,0,0,1,0,0,0,1);function mM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,M=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gM(i,t,e,n){let s={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,b){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(v,T);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let b=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=M.length;w<x;w++){let S=M[w];if(Array.isArray(S))for(let I=0,_=S.length;I<_;I++)h(S[I],w,I,T);else h(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,M,T){if(u(v,b,M,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let _=x[I],R=y(_,!0);d(_,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function u(v,b,M,T){let w=v.value,x=b+"_"+M;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let S=T[x],I=!1;for(let _=0;_<w.length;_++)f(w[_],S,_)===!0&&(I=!0);return I}return f(w,T,x)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,T=16;for(let x=0,S=b.length;x<S;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let _=0,R=I.length;_<R;_++){let P=I[_],C=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(b[x])||Array.isArray(P.value),O=M;for(let z=0,Y=C.length;z<Y;z++){let W=C[z],$=y(W,N),tt=M%T,ft=tt%$.boundary,Tt=tt+ft;M+=ft,Tt!==0&&T-Tt<$.storage&&(M+=T-Tt),z===0&&(O=M),M+=$.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((M-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function y(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var xM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function vM(){return Zi===null&&(Zi=new ti(xM,16,16,zs,We),Zi.name="DFG_LUT",Zi.minFilter=on,Zi.magFilter=on,Zi.wrapS=zi,Zi.wrapT=zi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var ah=class{constructor(t={}){let{canvas:e=V0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([wc,Sc,bc]),m=new Set([Ln,ri,ca,mr,_c,Mc]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1,P=null,C=null,N=null,O=null;this._outputColorSpace=je;let U=0,z=0,Y=null,W=-1,$=null,tt=new Ie,ft=new Ie,Tt=null,q=new Et(0),lt=0,pt=e.width,zt=e.height,mt=1,Mt=null,ge=null,gt=new Ie(0,0,pt,zt),Bt=new Ie(0,0,pt,zt),qt=!1,et=new Ps,vt=new Xl,xt=!1,Ot=!1,yt=new pe,ae=new L,kt=new Ie,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ce(){return Y===null?mt:1}let G=n;function Xe(E,H){return e.getContext(E,H)}let me,Be,wt,qe,jt,se,D,A,Z,dt,st,At,Ct,nt,it,St,Ft,B,Q,ct,_t,It,Dt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),G===null){let H="webgl2";if(G=Xe(H,E),G===null)throw Xe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),re("WebGLRenderer: "+E.message),E}function Qt(){me=new Cy(G),me.init(),_t=new uM(G,me),Be=new vy(G,me,t,_t),wt=new cM(G,me),Be.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),C=G.createFramebuffer(),N=G.createFramebuffer(),O=G.createFramebuffer(),qe=new Ly(G),jt=new $_,se=new hM(G,me,wt,jt,Be,_t,qe),D=new Ry(_),A=new Ix(G),It=new gy(G,A),Z=new Py(G,A,qe,It),dt=new Ny(G,Z,A,It,qe),B=new Dy(G,Be,se),it=new yy(jt),st=new Z_(_,D,me,Be,It,it),At=new mM(_,jt),Ct=new K_,nt=new iM(me),Ft=new my(_,D,wt,dt,p,l),St=new lM(_,dt,Be),Dt=new gM(G,qe,Be,wt),Q=new xy(G,me,qe),ct=new Iy(G,me,qe),qe.programs=st.programs,_.capabilities=Be,_.extensions=me,_.properties=jt,_.renderLists=Ct,_.shadowMap=St,_.state=wt,_.info=qe}y!==Ln&&(I=new Uy(y,e.width,e.height,o,s,r));let ut=new Rd(_,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E===void 0||E===mt||(mt=E,this.setSize(pt,zt,!1))},this.getSize=function(E){return E.set(pt,zt)},this.setSize=function(E,H,J=!0){if(ut.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=E,zt=H,e.width=Math.floor(E*mt),e.height=Math.floor(H*mt),J===!0&&(e.style.width=E+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(pt*mt,zt*mt).floor()},this.setDrawingBufferSize=function(E,H,J){pt=E,zt=H,mt=J,e.width=Math.floor(E*J),e.height=Math.floor(H*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(y===Ln){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,H,J,X){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,H,J,X),wt.viewport(tt.copy(gt).multiplyScalar(Ce()).round())},this.getScissor=function(E){return E.copy(Bt)},this.setScissor=function(E,H,J,X){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,H,J,X),wt.scissor(ft.copy(Bt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){wt.setScissorTest(qt=E)},this.setOpaqueSort=function(E){Mt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,J=!0){let X=0;if(E){let V=!1;if(Y!==null){let ot=Y.texture.format;V=g.has(ot)}if(V){let ot=Y.texture.type,bt=m.has(ot),ht=Ft.getClearColor(),Pt=Ft.getClearAlpha(),$t=ht.r,te=ht.g,Te=ht.b;bt?(v[0]=$t,v[1]=te,v[2]=Te,v[3]=Pt,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=$t,b[1]=te,b[2]=Te,b[3]=Pt,G.clearBufferiv(G.COLOR,0,b))}else X|=G.COLOR_BUFFER_BIT}H&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),I!==null&&I.dispose(),Ft.dispose(),Ct.dispose(),nt.dispose(),se.dispose(),jt.dispose(),D.dispose(),dt.dispose(),Z.dispose(),It.dispose(),Dt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fa),ut.removeEventListener("sessionend",Ko),Fi.stop()};function ce(E){E.preventDefault(),rd("WebGLRenderer: Context Lost."),R=!0}function Xt(){rd("WebGLRenderer: Context Restored."),R=!1;let E=qe.autoReset,H=St.enabled,J=St.autoUpdate,X=St.needsUpdate,V=St.type;Qt(),qe.autoReset=E,St.enabled=H,St.autoUpdate=J,St.needsUpdate=X,St.type=V}function Nt(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let H=E.target;H.removeEventListener("dispose",he),Ye(H)}function Ye(E){An(E),jt.remove(E)}function An(E){let H=jt.get(E).programs;H!==void 0&&(H.forEach(function(J){st.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,J,X,V,ot){H===null&&(H=fe);let bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=Ht(E,H,J,X,V);wt.setMaterial(X,bt);let Pt=J.index,$t=1;if(X.wireframe===!0){if(Pt=Z.getWireframeAttribute(J),Pt===void 0)return;$t=2}let te=J.drawRange,Te=J.attributes.position,Yt=te.start*$t,Se=(te.start+te.count)*$t;ot!==null&&(Yt=Math.max(Yt,ot.start*$t),Se=Math.min(Se,(ot.start+ot.count)*$t)),Pt!==null?(Yt=Math.max(Yt,0),Se=Math.min(Se,Pt.count)):Te!=null&&(Yt=Math.max(Yt,0),Se=Math.min(Se,Te.count));let rn=Se-Yt;if(rn<0||rn===1/0)return;It.setup(V,X,ht,J,Pt);let Ze,Ve=Q;if(Pt!==null&&(Ze=A.get(Pt),Ve=ct,Ve.setIndex(Ze)),V.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*Ce()),Ve.setMode(G.LINES)):Ve.setMode(G.TRIANGLES);else if(V.isLine){let Rn=X.linewidth;Rn===void 0&&(Rn=1),wt.setLineWidth(Rn*Ce()),V.isLineSegments?Ve.setMode(G.LINES):V.isLineLoop?Ve.setMode(G.LINE_LOOP):Ve.setMode(G.LINE_STRIP)}else V.isPoints?Ve.setMode(G.POINTS):V.isSprite&&Ve.setMode(G.TRIANGLES);if(V.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Rn=V._multiDrawStarts,Wt=V._multiDrawCounts,Un=V._multiDrawCount,Oe=Pt?A.get(Pt).bytesPerElement:1,$s=jt.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)$s.setValue(G,"_gl_DrawID",Cn),Ve.render(Rn[Cn]/Oe,Wt[Cn])}else if(V.isInstancedMesh)Ve.renderInstances(Yt,rn,V.count);else if(J.isInstancedBufferGeometry){let Rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Wt=Math.min(J.instanceCount,Rn);Ve.renderInstances(Yt,rn,Wt)}else Ve.render(Yt,rn)};function $o(E,H,J,X){P!==null&&E.isNodeMaterial&&P.setObject(X,E),xt===!0&&it.setState(E,J,!1),E.transparent===!0&&E.side===Fe&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,k(E,H,X),E.side=Xi,E.needsUpdate=!0,k(E,H,X),E.side=Fe):k(E,H,X)}this.compile=function(E,H,J=null){J===null&&(J=E),P!==null&&P.renderStart(E,H,J),w=nt.get(J),w.init(H),S.push(w),J.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==J&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Ot=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Ot),xt===!0&&it.setGlobalState(this.clippingPlanes,H),P!==null&&St.render(w.state.shadowsArray,J,H);let X=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ot=V.material;if(ot)if(Array.isArray(ot))for(let bt=0;bt<ot.length;bt++){let ht=ot[bt];$o(ht,J,H,V),X.add(ht)}else $o(ot,J,H,V),X.add(ot)}),w=S.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(E,H,J=null){let X=this.compile(E,H,J);return new Promise(V=>{function ot(){if(X.forEach(function(bt){let Pt=jt.get(bt).currentProgram;(Pt===void 0||Pt.isReady())&&X.delete(bt)}),X.size===0){V(E);return}setTimeout(ot,10)}me.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ir=null;function Jo(E){Ir&&Ir(E)}function Fa(){Fi.stop()}function Ko(){Fi.start()}let Fi=new Sp;Fi.setAnimationLoop(Jo),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){Ir=E,ut.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},ut.addEventListener("sessionstart",Fa),ut.addEventListener("sessionend",Ko),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(E,H);let J=ut.enabled===!0&&ut.isPresenting===!0,X=I!==null&&(Y===null||J)&&I.begin(_,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,H,Y),w=nt.get(E,S.length),w.init(H),w.state.textureUnits=se.getTextureUnits(),S.push(w),yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?vt.setFromArrayCamera(H):et.setFromProjectionMatrix(yt,ui,H.reversedDepth),Ot=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Ot),T=Ct.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&Lr(bt,H,-1/0,_.sortObjects)}Lr(E,H,0,_.sortObjects),T.finish(),P!==null&&P.updateLights(w.state.lightsArray),_.sortObjects===!0&&T.sort(Mt,ge),ve=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ve&&Ft.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let V=w.state.shadowsArray;if(St.render(V,E,H),xt===!0&&it.endShadows(),(X&&I.hasRenderPass())===!1){let bt=T.opaque,ht=T.transmissive;if(w.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(ht.length>0)for(let $t=0,te=Pt.length;$t<te;$t++){let Te=Pt[$t];Dr(bt,ht,E,Te)}ve&&Ft.render(E);for(let $t=0,te=Pt.length;$t<te;$t++){let Te=Pt[$t];Ss(T,E,Te,Te.viewport)}}else ht.length>0&&Dr(bt,ht,E,H),ve&&Ft.render(E),Ss(T,E,H)}Y!==null&&z===0&&(se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y)),X&&I.end(_),E.isScene===!0&&E.onAfterRender(_,E,H),It.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],se.setTextureUnits(w.state.textureUnits),xt===!0&&it.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,P!==null&&P.renderEnd()};function Lr(E,H,J,X){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let bt=H.isArrayCamera?vt:et;if(!E.frustumCulled||E.intersectsFrustum(bt)){X&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);let ht=dt.update(E),Pt=E.material;Pt.visible&&T.push(E,ht,Pt,J,kt.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let bt=H.isArrayCamera?vt:et;if(!E.frustumCulled||E.intersectsFrustum(bt)){let ht=dt.update(E),Pt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),kt.copy(ht.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){let $t=ht.groups;for(let te=0,Te=$t.length;te<Te;te++){let Yt=$t[te],Se=Pt[Yt.materialIndex];Se&&Se.visible&&T.push(E,ht,Se,J,kt.z,Yt,H)}}else Pt.visible&&T.push(E,ht,Pt,J,kt.z,null,H)}}}let ot=E.children;for(let bt=0,ht=ot.length;bt<ht;bt++)Lr(ot[bt],H,J,X)}function Ss(E,H,J,X){let{opaque:V,transmissive:ot,transparent:bt}=E;w.setupLightsView(J),xt===!0&&it.setGlobalState(_.clippingPlanes,J),X&&wt.viewport(tt.copy(X)),V.length>0&&ws(V,H,J),ot.length>0&&ws(ot,H,J),bt.length>0&&ws(bt,H,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Dr(E,H,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Yt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new ke(1,1,{generateMipmaps:!0,type:Yt?We:Ln,minFilter:Xn,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let ot=w.state.transmissionRenderTarget[X.id],bt=X.viewport||tt;ot.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);let ht=_.getRenderTarget(),Pt=_.getActiveCubeFace(),$t=_.getActiveMipmapLevel();_.setRenderTarget(ot),_.getClearColor(q),lt=_.getClearAlpha(),lt<1&&_.setClearColor(16777215,.5),_.clear(),ve&&Ft.render(J);let te=_.toneMapping;_.toneMapping=pi;let Te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),xt===!0&&it.setGlobalState(_.clippingPlanes,X),ws(E,J,X),se.updateMultisampleRenderTarget(ot),se.updateRenderTargetMipmap(ot),me.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Se=0,rn=H.length;Se<rn;Se++){let Ze=H[Se],{object:Ve,geometry:Rn,material:Wt,group:Un}=Ze;if(Wt.side===Fe&&Ve.layers.test(X.layers)){let Oe=Wt.side;Wt.side=pn,Wt.needsUpdate=!0,Ua(Ve,J,X,Rn,Wt,Un),Wt.side=Oe,Wt.needsUpdate=!0,Yt=!0}}Yt===!0&&(se.updateMultisampleRenderTarget(ot),se.updateRenderTargetMipmap(ot))}_.setRenderTarget(ht,Pt,$t),_.setClearColor(q,lt),Te!==void 0&&(X.viewport=Te),_.toneMapping=te}function ws(E,H,J){let X=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ot=E.length;V<ot;V++){let bt=E[V],{object:ht,geometry:Pt,group:$t}=bt,te=bt.material;te.allowOverride===!0&&X!==null&&(te=X),ht.layers.test(J.layers)&&Ua(ht,H,J,Pt,te,$t)}}function Ua(E,H,J,X,V,ot){P!==null&&V.isNodeMaterial&&P.setObject(E,V),E.onBeforeRender(_,H,J,X,V,ot),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,H,J,X,E,ot),V.transparent===!0&&V.side===Fe&&V.forceSinglePass===!1?(V.side=pn,V.needsUpdate=!0,_.renderBufferDirect(J,H,X,V,E,ot),V.side=Xi,V.needsUpdate=!0,_.renderBufferDirect(J,H,X,V,E,ot),V.side=Fe):_.renderBufferDirect(J,H,X,V,E,ot),E.onAfterRender(_,H,J,X,V,ot)}function F(E){let H=0;for(let J of E)J.texture!==null&&H++;return H}function k(E,H,J){H.isScene!==!0&&(H=fe);let X=jt.get(E),V=w.state.lights,ot=w.state.shadowsArray,bt=V.state.version,ht=st.getParameters(E,V.state,ot,H,J,w.state.lightProbeGridArray),Pt=st.getProgramCacheKey(ht),$t=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=D.get(E.envMap||X.environment,te),X.envMapRotation=X.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",he),$t=new Map,X.programs=$t,X.programVariants=new Map);let Te=$t.get(Pt);if(Te!==void 0){if(X.currentProgram===Te&&X.lightsStateVersion===bt)return ie(E,ht),Te}else ht.uniforms=st.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,J,ht),E.onBeforeCompile(ht,_),Te=st.acquireProgram(ht,Pt),$t.set(Pt,Te),X.uniforms=ht.uniforms;let Yt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Yt.clippingPlanes=it.uniform),ie(E,ht),X.needsLights=Kt(E),X.lightsStateVersion=bt,X.needsLights&&(Yt.ambientLightColor.value=V.state.ambient,Yt.sunLights.value=V.state.sun,Yt.sunLightShadows.value=V.state.sunShadow,Yt.directionalLights.value=V.state.directional,Yt.directionalLightShadows.value=V.state.directionalShadow,Yt.spotLights.value=V.state.spot,Yt.spotLightShadows.value=V.state.spotShadow,Yt.rectAreaLights.value=V.state.rectArea,Yt.ltc_1.value=V.state.rectAreaLTC1,Yt.ltc_2.value=V.state.rectAreaLTC2,Yt.pointLights.value=V.state.point,Yt.pointLightShadows.value=V.state.pointShadow,Yt.hemisphereLights.value=V.state.hemi,Yt.sunShadowMatrix.value=V.state.sunShadowMatrix,Yt.sunShadowCascade.value=V.state.sunShadowCascade,Yt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Yt.spotLightMatrix.value=V.state.spotLightMatrix,Yt.spotLightMap.value=V.state.spotLightMap,Yt.pointShadowMatrix.value=V.state.pointShadowMatrix),X.numLightProbeGrids=F(w.state.lightProbeGridArray),X.currentProgram=Te,X.uniformsList=null,Te}function at(E,H,J,X,V){let ot=jt.get(E),bt=ot.currentProgram.id+","+X+","+V,ht=ot.programVariants.get(bt);return ht===void 0?(ht=k(E,H,J),ot.programVariants.set(bt,ht)):(ot.currentProgram=ht,ot.uniformsList=null,ot.outputColorSpace=X,ot.toneMapping=V),ht}function Lt(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=ua.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function ie(E,H){let J=jt.get(E);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Ht(E,H,J,X,V){H.isScene!==!0&&(H=fe),se.resetTextureUnits();let ot=H.fog,bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,ht=Y===null?_.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ae.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=D.get(X.envMap||bt,Pt),te=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Te=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Yt=!!J.morphAttributes.position,Se=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color,Ze=pi;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let Ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rn=Ve!==void 0?Ve.length:0,Wt=jt.get(X),Un=w.state.lights;if(xt===!0&&(Ot===!0||E!==$)){let Je=E===$&&X.id===W;it.setState(X,E,Je)}let Oe=!1,$s=!1;X.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Un.state.version||V.isBatchedMesh&&Wt.batching===!1||!V.isBatchedMesh&&Wt.batching===!0||V.isBatchedMesh&&Wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Wt.instancing===!1||!V.isInstancedMesh&&Wt.instancing===!0||V.isSkinnedMesh&&Wt.skinning===!1||!V.isSkinnedMesh&&Wt.skinning===!0||V.isInstancedMesh&&Wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Wt.instancingMorph===!1&&V.morphTexture!==null||Wt.envMap!==$t||X.fog===!0&&Wt.fog!==ot||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==it.numPlanes||Wt.numIntersection!==it.numIntersection)||Wt.vertexAlphas!==te||Wt.vertexTangents!==Te||Wt.morphTargets!==Yt||Wt.morphNormals!==Se||Wt.morphColors!==rn||Wt.morphTargetsCount!==Rn||Wt.numLightProbeGrids!==F(w.state.lightProbeGridArray)?Oe=!0:(Wt.outputColorSpace!==ht||Wt.toneMapping!==Ze)&&($s=!0):(Oe=!0,Wt.__version=X.version);let Cn=Wt.currentProgram;(Oe===!0||$s===!0)&&(Cn=$s===!0?at(X,H,V,ht,Ze):k(X,H,V),P&&X.isNodeMaterial&&P.onUpdateProgram(X,Cn,Wt));let jo=!1,Es=!1,Js=!1,De=Cn.getUniforms(),yn=Wt.uniforms;if(wt.useProgram(Cn.program)&&(jo=!0,Es=!0,Js=!0),X.id!==W&&(W=X.id,Es=!0),jo||$!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),De.setValue(G,"projectionMatrix",E.projectionMatrix),De.setValue(G,"viewMatrix",E.matrixWorldInverse);let un=De.map.cameraPosition;un!==void 0&&un.setValue(G,ae.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&De.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Es=!0,Js=!0)}if(Wt.needsLights&&(Un.state.sunShadowMap.length>0&&De.setValue(G,"sunShadowMap",Un.state.sunShadowMap,se),Un.state.directionalShadowMap.length>0&&De.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,se),Un.state.spotShadowMap.length>0&&De.setValue(G,"spotShadowMap",Un.state.spotShadowMap,se),Un.state.pointShadowMap.length>0&&De.setValue(G,"pointShadowMap",Un.state.pointShadowMap,se)),V.isSkinnedMesh){De.setOptional(G,V,"bindMatrix"),De.setOptional(G,V,"bindMatrixInverse");let Je=V.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),De.setValue(G,"boneTexture",Je.boneTexture,se))}V.isBatchedMesh&&(De.setOptional(G,V,"batchingTexture"),De.setValue(G,"batchingTexture",V._matricesTexture,se),De.setOptional(G,V,"batchingIdTexture"),De.setValue(G,"batchingIdTexture",V._indirectTexture,se),De.setOptional(G,V,"batchingColorTexture"),V._colorsTexture!==null&&De.setValue(G,"batchingColorTexture",V._colorsTexture,se));let Mi=J.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&B.update(V,J,Cn),(Es||Wt.receiveShadow!==V.receiveShadow)&&(Wt.receiveShadow=V.receiveShadow,De.setValue(G,"receiveShadow",V.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=vM()),Es){if(De.setValue(G,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&we(yn,Js),ot&&X.fog===!0&&At.refreshFogUniforms(yn,ot),At.refreshMaterialUniforms(yn,X,mt,zt,w.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Je=M,un=0;for(let Ui of w.state.lightProbeGridArray)Ui.texture!==null&&(Je.textures[un]=Ui.texture,Je.min[un]=Ui.boundingBox.min,Je.max[un]=Ui.boundingBox.max,Je.resolution[un]=Ui.resolution,Je.intensity[un]=Ui.intensity,un++);for(let Ui in Je)Je[Ui].length=un;yn.probesSH.value=Je.textures,yn.probesMin.value=Je.min,yn.probesMax.value=Je.max,yn.probesResolution.value=Je.resolution,yn.probesIntensity.value=Je.intensity}ua.upload(G,Lt(Wt),yn,se)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ua.upload(G,Lt(Wt),yn,se),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(G,"center",V.center),De.setValue(G,"modelViewMatrix",V.modelViewMatrix),De.setValue(G,"normalMatrix",V.normalMatrix),De.setValue(G,"modelMatrix",V.matrixWorld),X.uniformsGroups!==void 0){let Je=X.uniformsGroups;for(let un=0,Ui=Je.length;un<Ui;un++){let wf=Je[un];Dt.update(wf,Cn),Dt.bind(wf,Cn)}}return Cn}function we(E,H){E.ambientLightColor.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Kt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,H,J){let X=jt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),jt.get(E.texture).__webglTexture=H,jt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let J=jt.get(E);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,J=0){Y=E,U=H,z=J;let X=null,V=!1,ot=!1;if(E){let ht=jt.get(E);if(ht.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(E.viewport),ft.copy(E.scissor),Tt=E.scissorTest,wt.viewport(tt),wt.scissor(ft),wt.setScissorTest(Tt),W=-1;return}else if(ht.__webglFramebuffer===void 0)se.setupRenderTarget(E);else if(ht.__hasExternalTextures)se.rebindTextures(E,jt.get(E.texture).__webglTexture,jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(ht.__boundDepthTexture!==te){if(te!==null&&jt.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ot=!0);let $t=jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[H])?X=$t[H][J]:X=$t[H],V=!0):E.samples>0&&se.useMultisampledRTT(E)===!1?X=jt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[J]:X=$t,tt.copy(E.viewport),ft.copy(E.scissor),Tt=E.scissorTest}else tt.copy(gt).multiplyScalar(mt).round(),ft.copy(Bt).multiplyScalar(mt).round(),Tt=qt;if(J!==0&&(X=C),wt.bindFramebuffer(G.FRAMEBUFFER,X)&&wt.drawBuffers(E,X),wt.viewport(tt),wt.scissor(ft),wt.setScissorTest(Tt),V){let ht=jt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ht.__webglTexture,J)}else if(ot){let ht=H;for(let Pt=0;Pt<E.textures.length;Pt++){let $t=jt.get(E.textures[Pt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Pt,$t.__webglTexture,J,ht)}}else if(E!==null&&J!==0){let ht=jt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ht.__webglTexture,J)}W=-1};function Me(E){let H=jt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Be.textureFormatReadable(E.format),H.__typeReadable=Be.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,J,X,V,ot,bt,ht=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let $t=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Pt);try{let te=E.textures[ht],Te=te.format,Yt=te.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ht);let Se=Me(te);if(Se.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-X&&J>=0&&J<=E.height-V&&G.readPixels(H,J,X,V,_t.convert(Te),_t.convert(Yt),ot)}finally{wt.bindFramebuffer(G.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(E,H,J,X,V,ot,bt,ht=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(H>=0&&H<=E.width-X&&J>=0&&J<=E.height-V){let $t=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Pt);let te=E.textures[ht],Te=te.format,Yt=te.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ht);let Se=Me(te);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,rn),G.bufferData(G.PIXEL_PACK_BUFFER,ot.byteLength,G.STREAM_READ),G.readPixels(H,J,X,V,_t.convert(Te),_t.convert(Yt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(G.READ_FRAMEBUFFER,$t);let Ze=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await X0(G,Ze,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,rn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(rn),G.deleteSync(Ze),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,J=0){let X=Math.pow(2,-J),V=Math.floor(E.image.width*X),ot=Math.floor(E.image.height*X),bt=H!==null?H.x:0,ht=H!==null?H.y:0;se.setTexture2D(E,0),wt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,bt,ht,V,ot),wt.unbindTexture()},this.copyTextureToTexture=function(E,H,J=null,X=null,V=0,ot=0){let bt,ht,Pt,$t,te,Te,Yt,Se,rn,Ze=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(J!==null)bt=J.max.x-J.min.x,ht=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,$t=J.min.x,te=J.min.y,Te=J.isBox3?J.min.z:0;else{let De=Math.pow(2,-V);bt=Math.floor(E.width*De),ht=Math.floor(E.height*De),E.isDataArrayTexture?Pt=Ze.depth:E.isData3DTexture?Pt=Math.floor(Ze.depth*De):Pt=1,$t=0,te=0,Te=0}X!==null?(Yt=X.x,Se=X.y,rn=X.z):(Yt=0,Se=0,rn=0);let Ve=_t.convert(H.format),Rn=_t.convert(H.type),Wt;H.isData3DTexture?(se.setTexture3D(H,0),Wt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(se.setTexture2DArray(H,0),Wt=G.TEXTURE_2D_ARRAY):(se.setTexture2D(H,0),Wt=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Un=wt.getParameter(G.UNPACK_ROW_LENGTH),Oe=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),$s=wt.getParameter(G.UNPACK_SKIP_PIXELS),Cn=wt.getParameter(G.UNPACK_SKIP_ROWS),jo=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Ze.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ze.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,$t),wt.pixelStorei(G.UNPACK_SKIP_ROWS,te),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,Te);let Es=E.isDataArrayTexture||E.isData3DTexture,Js=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let De=jt.get(E),yn=jt.get(H),Mi=jt.get(De.__renderTarget),Je=jt.get(yn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Mi.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let un=0;un<Pt;un++)Es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(E).__webglTexture,V,Te+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(H).__webglTexture,ot,rn+un)),G.blitFramebuffer($t,te,$t+bt,te+ht,Yt,Se,Yt+bt,Se+ht,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||jt.has(E)){let De=jt.get(E),yn=jt.get(H);wt.bindFramebuffer(G.READ_FRAMEBUFFER,N),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Mi=0;Mi<Pt;Mi++)Es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.__webglTexture,V,Te+Mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,De.__webglTexture,V),Js?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yn.__webglTexture,ot,rn+Mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yn.__webglTexture,ot),V!==0?G.blitFramebuffer($t,te,$t+bt,te+ht,Yt,Se,Yt+bt,Se+ht,G.COLOR_BUFFER_BIT,G.NEAREST):Js?G.copyTexSubImage3D(Wt,ot,Yt,Se,rn+Mi,$t,te,bt,ht):G.copyTexSubImage2D(Wt,ot,Yt,Se,$t,te,bt,ht);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Js?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Wt,ot,Yt,Se,rn,bt,ht,Pt,Ve,Rn,Ze.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,ot,Yt,Se,rn,Ze.width,Ze.height,Pt,Ve,Ze.data):G.texSubImage3D(Wt,ot,Yt,Se,rn,bt,ht,Pt,Ve,Rn,Ze):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ot,Yt,Se,bt,ht,Ve,Rn,Ze.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ot,Yt,Se,Ze.width,Ze.height,Ve,Ze.data):G.texSubImage2D(G.TEXTURE_2D,ot,Yt,Se,bt,ht,Ve,Rn,Ze);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Un),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,$s),wt.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,jo),ot===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),wt.unbindTexture()},this.initRenderTarget=function(E){jt.get(E).__webglFramebuffer===void 0&&se.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?se.setTextureCube(E,0):E.isData3DTexture?se.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?se.setTexture2DArray(E,0):se.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){U=0,z=0,Y=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var ch=class extends oe{constructor(t,e={}){super(t),this.isWater=!0;let n=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new L(.70707,.70707,0),d=new Et(e.sunColor!==void 0?e.sunColor:16777215),u=new Et(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new L(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,y=e.side!==void 0?e.side:Xi,g=e.fog!==void 0?e.fog:!1,m=new jn,v=new L,b=new L,M=new L,T=new pe,w=new L(0,0,-1),x=new Ie,S=new L,I=new L,_=new Ie,R=new pe,P=new dn,C=new ke(s,r,{type:We}),N={name:"MirrorShader",uniforms:Yi.merge([Ut.fog,Ut.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new pe},sunColor:{value:new Et(8355711)},sunDirection:{value:new L(.70707,.70707,0)},eye:{value:new L},waterColor:{value:new Et(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = uv * ( 1.0 / 103.0 ) + time * vec2( 1.0 / 17.0, 1.0 / 29.0 );
					vec2 uv1 = uv * ( 1.0 / 107.0 ) - time * vec2( - 1.0 / 19.0, 1.0 / 31.0 );
					vec2 uv2 = uv * vec2( 1.0 / 8907.0, 1.0 / 9803.0 ) + time * vec2( 1.0 / 101.0, 1.0 / 97.0 );
					vec2 uv3 = uv * vec2( 1.0 / 1091.0, 1.0 / 1027.0 ) - time * vec2( 1.0 / 109.0, - 1.0 / 113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = reflect( - sunDirection, surfaceNormal );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye - worldPosition.xyz;
					float invDistance = inversesqrt( dot( worldToEye, worldToEye ) );
					vec3 eyeDirection = worldToEye * invDistance;
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					vec2 viewRight = vec2( viewMatrix[ 0 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
					vec2 normalTilt = vec2(
						surfaceNormal.x * viewRight.x + surfaceNormal.z * viewRight.y,
						surfaceNormal.z * viewRight.x - surfaceNormal.x * viewRight.y
					);
					vec2 distortion = - normalTilt * ( 0.001 + invDistance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float oneMinusTheta = 1.0 - theta;
					float oneMinusTheta2 = oneMinusTheta * oneMinusTheta;
					float reflectance = 0.02 + 0.98 * ( oneMinusTheta2 * oneMinusTheta2 * oneMinusTheta );
					vec3 scatter = theta * waterColor;
					float shadowMask = getShadowMask();
					vec3 albedo = mix( ( diffuseLight * 0.3 + scatter ) * shadowMask, reflectionSample + specularLight * shadowMask, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},O=new Le({name:N.name,uniforms:Yi.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,transparent:o<1,lights:!0,side:y,fog:g});O.uniforms.mirrorSampler.value=C.texture,O.uniforms.textureMatrix.value=R,O.uniforms.alpha.value=o,O.uniforms.time.value=l,O.uniforms.normalSampler.value=c,O.uniforms.sunColor.value=d,O.uniforms.waterColor.value=u,O.uniforms.sunDirection.value=h,O.uniforms.distortionScale.value=p,O.uniforms.eye.value=f,n.material=O,n.onBeforeRender=function(U,z,Y){if(b.setFromMatrixPosition(n.matrixWorld),M.setFromMatrixPosition(Y.matrixWorld),T.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(T),S.subVectors(b,M),S.dot(v)>0)return;S.reflect(v).negate(),S.add(b),T.extractRotation(Y.matrixWorld),w.set(0,0,-1),w.applyMatrix4(T),w.add(M),I.subVectors(b,w),I.reflect(v).negate(),I.add(b),P.position.copy(S),P.up.set(0,1,0),P.up.applyMatrix4(T),P.up.reflect(v),P.lookAt(I),P.far=Y.far,P.updateMatrixWorld(),P.projectionMatrix.copy(Y.projectionMatrix),R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(P.projectionMatrix),R.multiply(P.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(v,b),m.applyMatrix4(P.matrixWorldInverse),x.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let W=P.projectionMatrix;_.x=(Math.sign(x.x)+W.elements[8])/W.elements[0],_.y=(Math.sign(x.y)+W.elements[9])/W.elements[5],_.z=-1,_.w=(1+W.elements[10])/W.elements[14],x.multiplyScalar(2/x.dot(_)),W.elements[2]=x.x,W.elements[6]=x.y,W.elements[10]=x.z+1-a,W.elements[14]=x.w,f.setFromMatrixPosition(Y.matrixWorld);let $=U.getRenderTarget(),tt=U.xr.enabled,ft=U.shadowMap.autoUpdate;n.visible=!1,U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(C),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(z,P),n.visible=!0,U.xr.enabled=tt,U.shadowMap.autoUpdate=ft,U.setRenderTarget($);let Tt=Y.viewport;Tt!==void 0&&U.state.viewport(Tt)},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()}}};var br={};tg(br,{R:()=>En,ROAD_W:()=>an,Rp:()=>_r,SEG:()=>yr,autumn:()=>gs,clamp:()=>Np,drive:()=>Gs,groveNoise:()=>Fo,hash:()=>$e,height:()=>Nn,info:()=>Nd,lake:()=>Op,lakesNear:()=>xs,lerp:()=>Hs,mount:()=>Ki,place:()=>zp,placesNear:()=>zn,regionName:()=>Mr,roadGrade:()=>Dd,roadH:()=>Ji,smooth:()=>xe,snowLine:()=>Fd,treeDensity:()=>va,treeLine:()=>Vs});var yM=.5*(Math.sqrt(3)-1),Do=(3-Math.sqrt(3))/6,ma=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]),ai=new Uint8Array(512),hh=new Uint8Array(512);function _M(i){let t=i*2654435761>>>0,e=()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}for(let s=0;s<512;s++)ai[s]=n[s&255],hh[s]=ai[s]&7}_M(7);function Pe(i,t){let e=(i+t)*yM,n=Math.floor(i+e),s=Math.floor(t+e),r=(n+s)*Do,a=i-n+r,o=t-s+r,l=a>o?1:0,c=1-l,h=a-l+Do,d=o-c+Do,u=a-1+2*Do,f=o-1+2*Do,p=n&255,y=s&255,g=0,m,v;return m=.5-a*a-o*o,m>0&&(v=hh[p+ai[y]]*2,m*=m,g+=m*m*(ma[v]*a+ma[v+1]*o)),m=.5-h*h-d*d,m>0&&(v=hh[p+l+ai[y+c]]*2,m*=m,g+=m*m*(ma[v]*h+ma[v+1]*d)),m=.5-u*u-f*f,m>0&&(v=hh[p+1+ai[y+1]]*2,m*=m,g+=m*m*(ma[v]*u+ma[v+1]*f)),70*g}function uh(i,t,e=5,n=2.03,s=.5){let r=1,a=1,o=0,l=0;for(let c=0;c<e;c++)o+=r*Pe(i*a+c*17.3,t*a-c*9.1),l+=r,r*=s,a*=n;return o/l}function Cd(i,t,e=6){let n=.5,s=1,r=0,a=1,o=0;for(let l=0;l<e;l++){let c=Pe(i*s+l*31.7,t*s+l*7.7),h=1.09-Math.sqrt(c*c+.0081);h*=h,h*=a,a=Math.min(1,h*2),r+=h*n,o+=n,n*=.5,s*=2.1}return r/o}var ks=(i,t=0)=>Pe(i,t*13.37+.5),xe=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Hs=(i,t,e)=>i+(t-i)*e,Np=(i,t,e)=>Math.min(e,Math.max(t,i));function $e(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function wn(i){let t=i*2654435761+1>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var ga=[0,0,0],No=new Float32Array(256);{let i=99991;for(let t=0;t<256;t++)i=Math.imul(i^i>>>13,1274126177)>>>0,No[t]=(i&65535)/65535,i+=7919*(t+1)}function MM(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=e&255,o=n&255,l=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=30*s*s*(s*(s-2)+1),d=30*r*r*(r*(r-2)+1),u=a+1&255,f=o+1&255,p=No[ai[a+ai[o]]],y=No[ai[u+ai[o]]],g=No[ai[a+ai[f]]],m=No[ai[u+ai[f]]],v=y-p,b=g-p,M=p-y-g+m;ga[0]=p+v*l+b*c+M*l*c,ga[1]=h*(v+M*c),ga[2]=d*(b+M*l)}function Fp(i,t,e=8){let n=0,s=1,r=0,a=0,o=0;for(let l=0;l<e;l++){MM(i,t),r+=ga[1]*.62,a+=ga[2]*.62,n+=s*ga[0]/(1+r*r+a*a),o+=s,s*=.5;let c=(i*.8-t*.6)*2.02;t=(i*.6+t*.8)*2.02,i=c}return n/o*1.38}var an=7.4,yr=650,Ki=i=>xe(-.45,.55,ks(i/7e3,1)),gs=i=>xe(.1,.6,ks(i/3100+40,9)),bM=i=>.18+.82*xe(.15,.8,Ki(i));function En(i){return 190*ks(i/2300,2)+bM(i)*(34*Math.sin(i/150)+15*Math.sin(i/73+2)+4*ks(i/140,3))}var _r=i=>En(i+.5)-En(i-.5);function Ji(i){let t=Ki(i);return 30+45*ks(i/3200,3)+t*(110+35*ks(i/1600,4))+3*ks(i/300,5)}var Dd=i=>Ji(i+1)-Ji(i-1),Ld=900,Pd=new Map,Up=["Raven","Silver","Loon","Mirror","Cedar","Kestrel","Glass","Moose","Hollow","Fern","Granite","Otter","Echo","Quiet","Bluebell","Larch","Amber","Heron","Willow","Frost"];function Op(i){if(Pd.has(i))return Pd.get(i);let t=wn(i*7919+13),e=null;if(t()<.62&&i!==0){let n=i*Ld+150+t()*600,s=55+t()*110,r=t()<.5?-1:1,a=s+55+t()*80;for(let l=0;l<8;l++){let c=En(n)+r*a,h=1e9;for(let d=-s-80;d<=s+80;d+=10)h=Math.min(h,Math.hypot(En(n+d)-c,d));if(h>s+50)break;a+=25}let o=1e9;for(let l=-s-170;l<=s+170;l+=10)o=Math.min(o,Ji(n+l));e={k:i,zc:n,xc:En(n)+r*a,rad:s,side:r,level:o-1.6-t()*2,name:Up[(i*7+3&2147483647)%Up.length]+" Lake",id:"L"+i}}return Pd.set(i,e),e}function xs(i,t){let e=[];for(let n=Math.floor((i-t)/Ld)-1;n<=Math.floor((i+t)/Ld)+1;n++){let s=Op(n);s&&Math.abs(s.zc-i)<t+s.rad&&e.push(s)}return e}var Id=new Map,xa=["Cedar","Juniper","Larch","Aspen","Granite","Silver","Raven","Elk","Wolf","Bear","Owl","Fern","Moss","Cinder","Frost","Amber","Echo","Lone","Bighorn","Marmot","Thistle","Copper","Wren","Spruce"],Bp=["Bend","Ridge","Point","Overlook","Meadow","Basin","Narrows","Gap","Flats","Bluff","Knoll","Hollow"];function zp(i){if(Id.has(i))return Id.get(i);let t=wn(i*104729+7),e=null,n=(i%4+4)%4,s=i*yr+325,r,a=t()<.5?-1:1;if(n===0)r="outpost",a=1;else if(n===2)r="camp",s+=(t()-.5)*200;else{r="view",s+=(t()-.5)*220;let f=xs(s,300).find(p=>Math.abs(p.zc-s)<300);f&&(s=f.zc,a=f.side)}i===0&&(s=260);let o=_r(s),l=Math.hypot(o,1),c=1/l,h=-o/l,d=an/2+(r==="outpost"?15:10),u=r==="outpost"?xa[(i*5+11&2147483647)%xa.length]+" Outpost":xa[(i*13+5&2147483647)%xa.length]+" "+(r==="camp"?"Camp":Bp[(i*3+1&2147483647)%Bp.length]);return e={k:i,id:"P"+i,type:r,side:a,z:s+h*a*d,x:En(s)+c*a*d,rz:s,y:Ji(s),name:u,yaw:Math.atan2(o,1),nx:c*a,nz:h*a,ob:Math.atan2(c*a,h*a),outpostIndex:r==="outpost"?i/4:null},Id.set(i,e),e}function zn(i,t){let e=[];for(let n=Math.floor((i-t)/yr)-1;n<=Math.floor((i+t)/yr)+1;n++){let s=zp(n);Math.abs(s.rz-i)<t&&e.push(s)}return e}var Nd={d:0,side:0,zr:0,base:0,lake:null,m:0,slopeHint:0};function Nn(i,t,e=Nd){let n=t;for(let v=0;v<2;v++){let b=_r(n),M=i-En(n);n=n+(M*b+(t-n))/(1+b*b)}let s=i-En(n),r=Math.hypot(s,t-n),a=Ji(n),o=Ki(t),l=i+130*Pe(i/900+5,t/900),c=t+130*Pe(i/900,t/900-9),h=uh(i/420,t/420,3)*30+uh(i/95,t/95,4)*6,d=xe(25,750,r)*(30+130*o),u=Cd(l/1250+3,c/1250,e.far?3:5),f=Fp(l/760,c/760,e.far?5:8)*.62+u*.55,p=Cd(l/2600,c/2600,3),y=f*(.35+.95*p)*(90+640*o)*xe(45,900,r),g=a+h*xe(14,170,r)+d+y,m=Hs(a-.3,g,xe(an/2+2,an/2+36,r));e.lake=null;for(let v of xs(t,260)){let b=Math.hypot(i-v.xc,t-v.zc)+16*Pe(i/55,t/55);if(b<v.rad+130){let M=b<v.rad?v.level+.4-9*(1-(b/v.rad)**2):v.level+.4+(b-v.rad)*.05;m=Hs(M,m,xe(v.rad-2,v.rad+130,b)),b>=v.rad&&(m=Math.max(m,v.level+.25)),r<45&&(m=Hs(a-.3,m,xe(an/2+2,an/2+34,r))),b<v.rad+30&&(e.lake=v)}}for(let v of zn(t,60)){let b=Math.hypot(i-v.x,t-v.z);b<34&&(m=Hs(m,v.y-.2,1-xe(16,34,b)))}return r<24&&(m=Hs(a-.3,m,xe(an/2+1.7,an/2+15,r))),e.d=r,e.side=Math.sign(s),e.zr=n,e.base=a,e.m=o,m}function Gs(i,t,e=Nd){let n=Nn(i,t,e);return e.d<an/2+1.6?Hs(e.base+.06,Math.max(n,e.base-.22),xe(an/2,an/2+1.6,e.d)):n}function va(i,t){return xe(-.32,.02,uh(i/300,t/300,3)+.1)*(.35+.65*xe(-.55,.1,Pe(i/48,t/48)))}var Fo=(i,t)=>Pe(i/170+31,t/170-12)*.75+Pe(i/38,t/38+4)*.25,Fd=(i,t)=>430+60*Pe(i/260,t/260)+25*Pe(i/60,t/60),Vs=(i,t)=>345+40*Pe(i/190,t/190)+14*Pe(i/45,t/45);function Mr(i){let t=Ki(i),e=gs(i),n=Math.floor(i/3e3),s=xa[(n*17+3&2147483647)%xa.length];return t>.7?s+" High Pass":t>.35?s+" Foothills":s+(e>.5?" Aspen Valley":" Pine Flats")}function Ii(i,t,e){let n=wn(e),s=new Float32Array(t*t);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i*t,c=a/i*t,h=Math.floor(l),d=Math.floor(c),u=l-h,f=c-d;u=u*u*(3-2*u),f=f*f*(3-2*f);let p=s[d%t*t+h%t],y=s[d%t*t+(h+1)%t],g=s[(d+1)%t*t+h%t],m=s[(d+1)%t*t+(h+1)%t];r[a*i+o]=p+(y-p)*u+(g+(m-g)*u-(p+(y-p)*u))*f}return r}function Pi(i,t,e,n,s=.5){let r=new Float32Array(i*i),a=1,o=0;for(let l=0;l<e;l++){let c=Ii(i,t<<l,n+l*101);for(let h=0;h<r.length;h++)r[h]+=c[h]*a;o+=a,a*=s}for(let l=0;l<r.length;l++)r[l]/=o;return r}function Ud(i,t,e){let n=wn(e),s=[];for(let d=0;d<t;d++)s.push([n()*i,n()*i]);let r=new Float32Array(i*i),a=new Float32Array(i*i),o=Math.max(1,Math.floor(Math.sqrt(t/2))),l=i/o,c=Array.from({length:o*o},()=>[]);for(let d of s)c[Math.min(o-1,d[1]/l|0)*o+Math.min(o-1,d[0]/l|0)].push(d);let h=o<5?null:2;for(let d=0;d<i;d++)for(let u=0;u<i;u++){let f=1e9,p=1e9,y=u/l|0,g=d/l|0,m=v=>{let b=Math.abs(u-v[0]),M=Math.abs(d-v[1]);b=Math.min(b,i-b),M=Math.min(M,i-M);let T=b*b+M*M;T<f?(p=f,f=T):T<p&&(p=T)};if(h===null)for(let v of s)m(v);else for(let v=-h;v<=h;v++)for(let b=-h;b<=h;b++)for(let M of c[(g+v+o)%o*o+(y+b+o)%o])m(M);r[d*i+u]=Math.sqrt(f),a[d*i+u]=Math.sqrt(p)}return{f1:r,f2:a}}function ji(i,t,e){let n=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=i[s*t+(r-1+t)%t],o=i[s*t+(r+1)%t],l=i[(s-1+t)%t*t+r],c=i[(s+1)%t*t+r],h=(a-o)*e,d=(l-c)*e,u=1,f=Math.hypot(h,d,u);h/=f,d/=f,u/=f;let p=(s*t+r)*4;n[p]=(h*.5+.5)*255,n[p+1]=(d*.5+.5)*255,n[p+2]=(u*.5+.5)*255,n[p+3]=255}return n}function tn(i,t,e,n=8){let s=new ti(i,t,t,gn);return s.wrapS=s.wrapT=Vn,s.generateMipmaps=!0,s.minFilter=Xn,s.magFilter=on,s.anisotropy=n,e&&(s.colorSpace=je),s.needsUpdate=!0,s}var vs=(i,t)=>{let e=new Uint8Array(t*t*4);for(let n=0;n<t*t;n++){let s=Math.max(0,Math.min(255,i[n]*255));e[n*4]=e[n*4+1]=e[n*4+2]=s,e[n*4+3]=255}return e};function kp(i=512){let t=Pi(i,4,5,11),e=Ii(i,128,12),n=Ii(i,256,13),s=Ud(i,14,14),r=Pi(i,3,3,15),a=new Float32Array(i*i),o=new Uint8Array(i*i*4),l=new Float32Array(i*i),c=new Float32Array(i*i);for(let h=0;h<i*i;h++){let d=Math.max(0,1-(s.f2[h]-s.f1[h])/1.1)*(t[h]>.62?1:0),u=n[h]>.78?(n[h]-.78)*1.6:0,f=Math.max(0,Math.min(1,(r[h]-.56)/.14));a[h]=e[h]*.5+n[h]*.5+u-d*1.5;let p=.13+t[h]*.06+n[h]*.05+u*.25-d*.07-f*.04;o[h*4]=p*255,o[h*4+1]=p*252,o[h*4+2]=p*246,o[h*4+3]=255,l[h]=.8+e[h]*.15-f*.05-u*.1,c[h]=1-d*.7-(1-n[h])*.15}return{map:tn(o,i,!0),normalMap:tn(ji(a,i,2.2),i),roughnessMap:tn(vs(l,i),i),aoMap:tn(vs(c,i),i)}}function Hp(i=512){let t=Pi(i,16,5,21),e=Ii(i,192,22),n=Ud(i,120,23),s=new Float32Array(i*i),r=new Float32Array(i*i),a=new Float32Array(i*i);for(let o=0;o<i*i;o++){let l=Math.max(0,1-n.f1[o]/5);s[o]=t[o]*.7+e[o]*.3+l*.4,r[o]=.93+e[o]*.07-l*.06,a[o]=.75+s[o]*.25}return{normalMap:tn(ji(s,i,2),i),roughnessMap:tn(vs(r,i),i),aoMap:tn(vs(a,i),i)}}function SM(i,t){let e=wn(t),n=new Float32Array(i*i);for(let s=0;s<i*i/34;s++){let r=(2+Math.pow(e(),3)*9)*i/512,a=e()*i,o=e()*i,l=e()*3.14,c=.6+e()*.4,h=.35+e()*.65,d=Math.cos(l),u=Math.sin(l),f=Math.ceil(r);for(let p=-f;p<=f;p++)for(let y=-f;y<=f;y++){let g=(y*d+p*u)/r,m=(-y*u+p*d)/(r*c),v=g*g*g*g+m*m*m*m+g*g*m*m;if(v>1)continue;let b=(((o|0)+p)%i+i)%i*i+(((a|0)+y)%i+i)%i;n[b]=h*(.55+.45*Math.sqrt(1-v))}}return n}function Gp(i=512){let t=h=>{let d=Float32Array.from(h).sort(),u=d[d.length*.02|0],f=d[d.length*.98|0];return h.map(p=>Math.max(0,Math.min(1,(p-u)/(f-u))))},e=Pi(i,64,3,201,.75),n=Pi(i,8,6,202,.55),s=Pi(i,3,4,204),r=SM(i,203),a=t(e),o=t(n),l=t(s),c=new Uint8Array(i*i*4);for(let h=0;h<i*i;h++)c[h*4]=a[h]*255,c[h*4+1]=o[h]*255,c[h*4+2]=r[h]*255,c[h*4+3]=l[h]*255;return tn(c,i)}function Vp(i=256){let t=Pi(i,5,7,31,.6),e=Ud(i,26,32),n=Ii(i,96,33),s=new Float32Array(i*i),r=new Uint8Array(i*i*4),a=new Float32Array(i*i),o=new Float32Array(i*i);for(let l=0;l<i*i;l++){let c=Math.max(0,1-(e.f2[l]-e.f1[l])/2.5)*(t[l]>.5?1:.25);s[l]=t[l]*1.3+n[l]*.25-c*.12;let h=.26+t[l]*.24-c*.03,d=n[l]>.78?.08:0;r[l*4]=(h+d*.6)*255,r[l*4+1]=(h*.97+d)*255,r[l*4+2]=h*.92*255,r[l*4+3]=255,a[l]=.75+n[l]*.2,o[l]=1-c*.3}return{map:tn(r,i,!0),normalMap:tn(ji(s,i,4),i),roughnessMap:tn(vs(a,i),i),aoMap:tn(vs(o,i),i)}}function Wp(i=256){let t=new Float32Array(i*i),e=Pi(i,8,4,41),n=Ii(i,32,42),s=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=r*i+a,l=n[(r>>3)%i*i+a];t[o]=Math.pow(Math.abs(Math.sin(a/i*Math.PI*14+l*6)),.5)*.7+e[o]*.4;let c=.28+t[o]*.2;s[o*4]=c*255,s[o*4+1]=c*210,s[o*4+2]=c*170,s[o*4+3]=255}return{map:tn(s,i,!0),normalMap:tn(ji(t,i,5),i)}}function dh(i=256){let t=Ii(i,64,51),e=Ii(i,24,52),n=new Float32Array(i*i);for(let s=0;s<i*i;s++)n[s]=t[s]*.7+e[s]*.3;return tn(ji(n,i,.6),i)}function Xp(i=256){let t=new Float32Array(i*i),e=Ii(i,64,61),n=new Float32Array(i*i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=s*i+r,o=r%32/32,l=s/i,c=Math.floor(r/32)%2*.5,h=(l*4+c)%1,d=o<.18||h<.12||Math.abs(l-.5)<.04?0:1;t[a]=d*.8+e[a]*.2,n[a]=.55+d*.45}return{normalMap:tn(ji(t,i,6),i),aoMap:tn(vs(n,i),i)}}function qp(i=256){let t=new Uint8Array(i*i*4),e=new Float32Array(i*i),n=new Float32Array(i*i),s=Ii(i,128,71);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=r*i+a,l=a%32,c=r%32,h=l<2||c<2,d=l%8===4,u=h?.75:d?.55:.05+s[o]*.05;t[o*4]=u*180,t[o*4+1]=u*200,t[o*4+2]=(h?.75:u+.12)*255,t[o*4+3]=255,e[o]=h?0:1,n[o]=h?.6:.15+s[o]*.1}return{map:tn(t,i,!0),normalMap:tn(ji(e,i,1.5),i),roughnessMap:tn(vs(n,i),i)}}function Yp(i=256){let t=Pi(i,8,5,81,.55);return tn(ji(t,i,9),i)}function fh(i=128){let t=new Float32Array(i*i);for(let e=0;e<i;e++)for(let n=0;n<i;n++)t[e*i+n]=Math.sin(n*1.6)*Math.sin(e*1.6)*.5+.5;return tn(ji(t,i,1.2),i)}function Zp(i=64,t=2){let e=new Uint8Array(i*i*4);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=Math.hypot(r-i/2+.5,s-i/2+.5)/(i/2),o=Math.max(0,1-a),l=(s*i+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=Math.pow(o,t)*255}let n=new ti(e,i,i,gn);return n.needsUpdate=!0,n.generateMipmaps=!0,n.minFilter=Xn,n}function $p(i=128){let t=new Uint8Array(i*i*4);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/i-.5)*2,a=(n/i-.5)*2,o=Math.pow(Math.pow(Math.abs(r),4)+Math.pow(Math.abs(a),4),.25),l=Math.max(0,1-o),c=(n*i+s)*4;t[c]=t[c+1]=t[c+2]=0,t[c+3]=Math.min(255,Math.pow(l,.8)*330)}let e=new ti(t,i,i,gn);return e.needsUpdate=!0,e}function Jp(i=512){let t=Pi(i,4,4,301),e=Ii(i,64,302),n=Pi(i,3,3,303),s=new Float32Array(i*i),r=new Uint8Array(i*i*4),a=new Float32Array(i*i);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=o*i+l,h=t[o*2%i*i+(l>>1)%i]*60,d=.5+.5*Math.sin(o*10/i*Math.PI*2+h*.35+5*n[o*i+(l>>2)%i]),u=e[o*8%i*i+(l>>2)%i],f=e[o*4%i*i+(l>>3)%i],p=.7+d*.16+(f-.5)*.22-Math.max(0,u-.72)*.75;s[c]=p,a[c]=.62-d*.1+(u-.5)*.12,r[c*4]=Math.min(255,p*255),r[c*4+1]=Math.min(255,Math.pow(p,1.22)*250),r[c*4+2]=Math.min(255,Math.pow(p,1.6)*240),r[c*4+3]=255}return{map:tn(r,i,!0),normalMap:tn(ji(s,i,1.4),i),roughnessMap:tn(vs(a,i),i)}}function Uo(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ei(s);return n&&(r.colorSpace=je),r.wrapS=r.wrapT=Vn,r.anisotropy=8,r}function Kp(){return Uo(512,1024,(i,t,e)=>{i.fillStyle="#b7a78a",i.fillRect(0,0,t,e);let n=["#7c2f1c","#22252a","#c2612e","#51604c","#8a6a3c"],s=26,r=0;for(;s<e-30;){let a=r%4,o=n[r%5],l=[70,16,96,26][a];if(i.fillStyle=o,a===0)for(let c=-20;c<t;c+=64)i.beginPath(),i.moveTo(c,s+35),i.lineTo(c+32,s),i.lineTo(c+64,s+35),i.lineTo(c+32,s+70),i.fill(),i.save(),i.fillStyle="#d8c9ab",i.beginPath(),i.moveTo(c+18,s+35),i.lineTo(c+32,s+20),i.lineTo(c+46,s+35),i.lineTo(c+32,s+50),i.fill(),i.restore();else if(a===2){i.fillRect(0,s,t,l),i.fillStyle="#d8c9ab";for(let c=8;c<t;c+=48)i.fillRect(c+12,s+14,8,68),i.fillRect(c,s+30,32,8),i.fillRect(c,s+58,32,8)}else i.fillRect(0,s,t,l);s+=l+14,r++}for(let a=0;a<26e3;a++)i.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,245,225"},${Math.random()*.13})`,i.fillRect(Math.random()*t,Math.random()*e,5,1.5)})}function Od(i,t,e,n,s){let r=new Uint8Array(t*e*4);for(let f=0;f<e;f++)r.set(i.subarray((e-1-f)*t*4,(e-f)*t*4),f*t*4);for(let f=0;f<r.length;f+=4)r[f+3]<12&&(r[f]=s[0],r[f+1]=s[1],r[f+2]=s[2]);let a=(f,p)=>{let y=0;for(let g=3;g<f.length;g+=4)f[g]*p>n*255&&y++;return y/(f.length/4)},o=a(r,1),l=[{data:r,width:t,height:e}],c=r,h=t,d=e;for(;h>1||d>1;){let f=Math.max(1,h>>1),p=Math.max(1,d>>1),y=new Uint8Array(f*p*4);for(let b=0;b<p;b++)for(let M=0;M<f;M++){let T=0,w=0,x=0,S=0,I=0;for(let R=0;R<2;R++)for(let P=0;P<2;P++){let C=(Math.min(d-1,b*2+R)*h+Math.min(h-1,M*2+P))*4,N=c[C+3]+1;T+=c[C]*N,w+=c[C+1]*N,x+=c[C+2]*N,S+=c[C+3],I+=N}let _=(b*f+M)*4;y[_]=T/I,y[_+1]=w/I,y[_+2]=x/I,y[_+3]=S/4}let g=new Uint8Array(y),m=.2,v=6;for(let b=0;b<12;b++){let M=(m+v)/2;a(y,M)<o?m=M:v=M}for(let b=3;b<g.length;b+=4)g[b]=Math.min(255,y[b]*v);l.push({data:g,width:f,height:p}),c=y,h=f,d=p}let u=new ti(r,t,e,gn);return u.mipmaps=l,u.generateMipmaps=!1,u.minFilter=Xn,u.magFilter=on,u.colorSpace=je,u.anisotropy=4,u.needsUpdate=!0,u}function zd(i,t){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.lineCap="round",n}var ph=i=>`rgb(${i[0]|0},${i[1]|0},${i[2]|0})`,jp=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function wM(i=512){let t=zd(i,i),e=wn(17),n=i/2,s=[34,54,26],r=[60,88,38],a=[104,128,52],o=[84,64,46],l=(h,d,u,f,p,y)=>{let g=Math.hypot(u-h,f-d),m=(u-h)/g,v=(f-d)/g,b=g/1.7;for(let M=0;M<b;M++){let T=M/b,w=h+m*g*T,x=d+v*g*T;for(let S of[-1,1]){let I=Math.atan2(v,m)+S*(.75+e()*.35),_=p*(.7+e()*.45)*(1-T*.35);t.strokeStyle=ph(jp(jp(s,r,e()),a,Math.max(0,y+T*.55-.35+e()*.15))),t.lineWidth=1.5+e()*.7,t.beginPath(),t.moveTo(w,x),t.lineTo(w+Math.cos(I)*_,x+Math.sin(I)*_),t.stroke()}}},c=[];for(let h=i-26,d=1;h>46;h-=11+e()*5,d=-d){let u=1-h/i,f=Math.sin(Math.min(1,u*1.7+.18)*Math.PI*.5)*Math.pow(1-u,.72),p=i*.52*f*(.78+e()*.3),y=-Math.PI/2+d*(1.05-u*.35+(e()-.5)*.16);c.push([n,h,n+Math.cos(y)*p,h+Math.sin(y)*p+p*.1,u])}for(let[h,d,u,f,p]of c){t.strokeStyle=ph(o),t.lineWidth=2.2,t.beginPath(),t.moveTo(h,d),t.lineTo(u,f),t.stroke();let y=Math.hypot(u-h,f-d);if(y>60)for(let g=.35;g<.9;g+=.2)for(let m of[-1,1]){let v=Math.atan2(f-d,u-h)+m*.7,b=y*.22*(1.15-g),M=h+(u-h)*g,T=d+(f-d)*g;l(M,T,M+Math.cos(v)*b,T+Math.sin(v)*b,11,.45+p*.2)}l(h,d,u,f,13,.15+p*.2)}return t.strokeStyle=ph(o),t.lineWidth=5,t.beginPath(),t.moveTo(n,i),t.lineTo(n,60),t.stroke(),l(n,i*.8,n,26,13,.2),Od(t.getImageData(0,0,i,i).data,i,i,.4,[58,76,40])}function Qp(i=512,t=23,e=330,n=17){let s=zd(i,i),r=wn(t),a=i/2;s.strokeStyle="rgb(92,80,62)";let o=[];for(let l=0;l<15;l++){let c=r()*6.283,h=i*(.2+r()*.24);s.lineWidth=2.4,s.beginPath(),s.moveTo(a,a);let d=a+Math.cos(c)*h,u=a+Math.sin(c)*h;s.quadraticCurveTo(a+Math.cos(c+.4)*h*.5,a+Math.sin(c+.4)*h*.5,d,u),s.stroke(),o.push([d,u],[a+Math.cos(c)*h*.55,a+Math.sin(c)*h*.55])}for(let l=0;l<e;l++){let c=o[r()*o.length|0],h=Math.pow(r(),.7)*i*.16,d=r()*6.283,u=c[0]+Math.cos(d)*h,f=c[1]+Math.sin(d)*h;if(Math.hypot(u-a,f-a)>i*.47)continue;let p=n*(.6+r()*.6),y=.5+.5*(l/e)*(.7+r()*.5);s.save(),s.translate(u,f),s.rotate(r()*6.283),s.scale(1,.55+r()*.45),s.fillStyle=ph([205*y,205*y,200*y]),s.beginPath(),s.moveTo(p*.75,0),s.quadraticCurveTo(p*.35,p*.75,-p*.5,p*.25),s.quadraticCurveTo(-p*.6,0,-p*.5,-p*.25),s.quadraticCurveTo(p*.35,-p*.75,p*.75,0),s.fill(),s.strokeStyle=`rgba(255,255,240,${.25*y})`,s.lineWidth=1,s.beginPath(),s.moveTo(-p*.5,0),s.lineTo(p*.7,0),s.stroke(),s.restore()}return Od(s.getImageData(0,0,i,i).data,i,i,.4,[150,150,145])}var ya=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),this.c.push(r[0],r[1],r[2]),this.p.length/3-1}geo(){let t=new de;return t.setAttribute("position",new Gt(this.p,3)),t.setAttribute("normal",new Gt(this.n,3)),t.setAttribute("uv",new Gt(this.u,2)),t.setAttribute("color",new Gt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},ln=(i,t,e)=>new L(i,t,e);function tm(i,t,e,n,s,r,a=1){let o=new ya,l=6;for(let c=0;c<=l;c++){let h=c/l,d=h*i,u=t+(e-t)*Math.pow(h,.8)+(c===0?t*.45:0),f=Math.sin(h*2.4)*s;for(let p=0;p<=n;p++){let y=p/n*6.2832,g=ln(Math.cos(y),.05,Math.sin(y));o.v(ln(f+g.x*u,d-.25,g.z*u),g,p/n*1,d*.22*a,r(h))}}for(let c=0;c<l;c++)for(let h=0;h<n;h++){let d=c*(n+1)+h;o.i.push(d,d+n+1,d+1,d+1,d+n+1,d+n+2)}return o.geo()}function kd(i,t){let e=wn(i*97+5),n=new ya,s=12.5,r=.82+e()*.4,a=t?.85:.4,o=t?5:7,l=1.1+e()*1.2,c=0;for(let d=l;d<s-.35;d+=a*(1-d/s*.45)){let u=(d-l)/(s-l),f=(2.55*Math.pow(1-u,.78)*r+.28)*(t?1.12:1);c+=1.1+e();let p=u>.85?4:o;for(let y=0;y<p;y++){if(e()<.07&&u<.8)continue;let g=c+y/p*6.2832+(e()-.5)*.5,m=f*(.72+e()*.42),v=Math.min(m*(t?1:.82),1.9)*.5+.1,b=ln(Math.cos(g),0,Math.sin(g)),M=ln(-b.z,0,b.x),T=-.3+u*.95+(e()-.5)*.18,w=d+(e()-.5)*a*.6,x=t?1:2,S=[],I=.85+e()*.3;for(let _=0;_<=x;_++){let R=_/x,P=m*R,C=w+Math.sin(T)*P-.16*m*R*R+(R>.6?.05*m:0);for(let N of[-1,0,1]){let O=b.clone().multiplyScalar(P*Math.cos(T)).addScaledVector(M,N*v);O.y=C-Math.abs(N)*v*.38;let U=ln(O.x*.55/Math.max(f,.6),.62+u*.2,O.z*.55/Math.max(f,.6)).addScaledVector(M,N*.28).normalize(),z=Math.min(1,R*.8+Math.abs(N)*.25),Y=(.34+.66*z)*(.68+.32*u)*I;S.push(n.v(O,U,.5+N*.5,R,[Y,Y,Y*.98]))}}for(let _=0;_<x;_++)for(let R=0;R<2;R++){let P=_*3+R;n.i.push(S[P],S[P+1],S[P+3],S[P+1],S[P+4],S[P+3])}}}for(let d=0;d<3;d++){let u=d*1.047,f=ln(Math.cos(u),0,Math.sin(u)),p=ln(0,1,0),y=[1,1,1],g=.24,m=n.v(ln(-f.x*g,s-1,-f.z*g),p,.2,.3,y),v=n.v(ln(f.x*g,s-1,f.z*g),p,.8,.3,y),b=n.v(ln(-f.x*g,s+.45,-f.z*g),p,.2,1,y),M=n.v(ln(f.x*g,s+.45,f.z*g),p,.8,1,y);n.i.push(m,v,b,v,M,b)}let h=tm(s-.4,.23,.03,t?5:9,.05,d=>{let u=.75-d*.35;return[u*.62,u*.66,u*.7]});return{fol:n.geo(),trunk:h,H:s+.5,R:3.1}}function em(i,t){let e=wn(i*131+9),n=new ya,s=10.5,r=3.4,a=t?34:110,o=[];for(let c=0;c<7;c++){let h=c/6,d=e()*6.28;o.push([Math.cos(d)*.75*(1-h*.5),r+.9+h*5.4,Math.sin(d)*.75*(1-h*.5),1.55-Math.abs(h-.35)*.95])}for(let c=0;c<a;c++){let h=o[c%7],d=ln(e()-.5,e()-.42,e()-.5).normalize(),u=h[3]*(.55+.45*Math.sqrt(e())),f=ln(h[0]+d.x*u,h[1]+d.y*u*.95,h[2]+d.z*u),p=(t?1.25:.72)*(.75+e()*.5),y=ln(e()-.5,(e()-.5)*.7,e()-.5).normalize(),g=ln(e()-.5,e()+.3,e()-.5).cross(y).normalize(),m=ln(f.x,(f.y-6.3)*.55,f.z).normalize(),v=ln(m.x*.8,m.y*.7+.42,m.z*.8).normalize(),b=(.42+.58*Math.min(1,u/h[3]))*(.72+.28*(f.y-r)/6)*(.85+e()*.3),M=[b,b,b],T=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([w,x])=>n.v(f.clone().addScaledVector(y,w*p).addScaledVector(g,x*p),v,w*.5+.5,x*.5+.5,M));n.i.push(T[0],T[1],T[2],T[1],T[3],T[2])}let l=tm(s-1.2,.15,.03,t?5:8,.16,c=>[1,1,1],1.4);return{fol:n.geo(),trunk:l,H:s,R:2.7}}function nm(i){let t=wn(i*53+3),e=new ya;for(let n=0;n<22;n++){let s=t()*6.28,r=Math.sqrt(t())*.65,a=ln(Math.cos(s)*r,.18+t()*.6*(1-r*.7),Math.sin(s)*r),o=.3+t()*.16,l=ln(Math.cos(s*3.1),(t()-.5)*.5,Math.sin(s*3.1)).normalize(),c=ln((t()-.5)*.8,1,(t()-.5)*.8).cross(l).cross(l).negate().normalize(),h=ln(a.x,.7,a.z).normalize(),d=(.4+.6*Math.min(1,a.y/.7))*(.85+t()*.3),u=[d,d,d],f=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([p,y])=>e.v(a.clone().addScaledVector(l,p*o).addScaledVector(c,y*o),h,p*.5+.5,y*.5+.5,u));e.i.push(f[0],f[1],f[2],f[1],f[3],f[2])}return e.geo()}function EM(i=256){let t=zd(i,i),e=wn(77);t.fillStyle="rgb(196,192,176)",t.fillRect(0,0,i,i);for(let s=0;s<2600;s++){let r=170+e()*50;t.fillStyle=`rgba(${r},${r-4},${r-20},.35)`,t.fillRect(e()*i,e()*i,10+e()*30,1+e()*2)}for(let s=0;s<46;s++){t.fillStyle=`rgba(38,34,30,${.5+e()*.45})`;let r=e()*i,a=e()*i;t.beginPath(),t.ellipse(r,a,5+e()*22,1+e()*2.6,(e()-.5)*.2,0,7),t.fill()}let n=new ei(t.canvas);return n.wrapS=n.wrapT=Vn,n.colorSpace=je,n.anisotropy=4,n}var im=i=>({frond:wM(i),leaf:Qp(i),shrub:Qp(i>>1,41,260,11),aspenBark:EM()});function sm(i,t,e,n){let o=new cs,l=e.R,c=e.H;for(let[m,v,b]of t)o.add(new oe(m,new fn({map:v,vertexColors:!0,alphaTest:.35,side:Fe})));let h=new Ci(-l,l,c,-.3,.1,40);h.position.set(0,0,20);let d=new ke(256*2,512*2,{type:mn}),u=new Et;i.getClearColor(u);let f=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(d),i.clear(),i.render(o,h);let p=new Float32Array(256*2*512*2*4);i.readRenderTargetPixels(d,0,0,256*2,512*2,p),i.setRenderTarget(null),i.setClearColor(u,f),d.dispose();let y=new Uint8Array(256*512*4),g=m=>Math.min(255,255*(m<.0031308?m*12.92:1.055*Math.pow(m,1/2.4)-.055));for(let m=0;m<512;m++)for(let v=0;v<256;v++){let b=0,M=0,T=0,w=0;for(let S=0;S<2;S++)for(let I=0;I<2;I++){let _=((m*2+S)*256*2+v*2+I)*4;p[_+3]>.01&&(b+=p[_],M+=p[_+1],T+=p[_+2],w++)}let x=((511-m)*256+v)*4;w&&(y[x]=g(b/w),y[x+1]=g(M/w),y[x+2]=g(T/w),y[x+3]=w/4*255)}return Od(y,256,512,.4,n)}var Hd=`
vec3 grassAlbedo( float n1, float n2, float dry, float forest ) {
  vec3 g = mix( vec3( 0.036, 0.066, 0.010 ), vec3( 0.088, 0.120, 0.022 ), clamp( n1 * 0.9 + n2 * 0.5 - 0.2, 0.0, 1.0 ) );
  g = mix( g, vec3( 0.185, 0.140, 0.062 ), clamp( dry * ( 0.45 + n2 * 1.1 ), 0.0, 0.92 ) );
  return mix( g, vec3( 0.045, 0.058, 0.018 ), forest * 0.6 );
}`;function Gd(i,t,e,n,s,r,a,o){let l=Vs(i,t),c=Fd(i,t),h=va(i,t),d=an/2,u=1-xe(l-60,l+5,e),f=h*u*xe(d+3,d+12,n.d),p=Math.min(1,Math.max(0,.04+.5*Pe(i/170,t/170)+.22*Pe(i/31,t/31)+gs(t)*.3+xe(l-90,l+30,e)*.35)),y=n.d<d+5?1-xe(d+1.3,d+3.6+Pe(i/5,t/5)*.9,n.d):0,g=0;for(let m of zn(t,40)){let v=Math.hypot(m.x-i,m.z-t);v<22&&(y=Math.max(y,1-xe(11,19+Pe(i/7,t/7)*3,v)))}n.lake&&(g=1-xe(.25,1.5,e-n.lake.level)),r[o*4]=f,r[o*4+1]=p,r[o*4+2]=y,r[o*4+3]=g,a[o*4]=(e-c)/100,a[o*4+2]=(e-l)/100,a[o*4+3]=f*(1-xe(.75,1,s))}var Yn=256,mh=class{constructor(t,e,n){this.data=new Float32Array(Yn*Yn*4),this.tex=new ti(this.data,Yn,Yn,gn,mn),this.tex.wrapS=this.tex.wrapT=Vn,this.tex.minFilter=this.tex.magFilter=Qe,this.tex.needsUpdate=!0,this.cx=null,this.cz=null,this.I={},this.meshes=[];let s=[[36,e.grass*.36,.36,.01,6],[96,e.grass*.34,.46,.018,7],[214,e.grass*.3,.6,.04,8]];s.push([70,e.grass*.06,.34,.006,0]),s.forEach(([r,a,o,l,c],h)=>{let d=new _o,u=[],f=[],p=[],y=[],g=[.17,.34,.62,0][h],m=h===3;if(m)for(let x=0;x<4;x++){let S=x*1.7+.4,I=.05+x*.05,_=Math.cos(S)*I,R=Math.sin(S)*I,P=o*(.7+$e(x,77)*.6),C=u.length/3;u.push(_-.004,0,R,_+.004,0,R,_,P,R),f.push(0,1,0,0,1,0,0,1,0),p.push(.5,0,.5,0,.5,.6),y.push(C,C+1,C+2);let N=u.length/3,O=Math.cos(S*3)*.4,U=Math.sin(S*3)*.4;u.push(_,P+.004,R),f.push(O,1,U),p.push(3,1);for(let z=0;z<7;z++){let Y=z/7*6.283,W=.021;u.push(_+Math.cos(Y)*W,P+(Math.cos(Y)*O+Math.sin(Y)*U)*-W+.006,R+Math.sin(Y)*W),f.push(O,1,U),p.push(2,1),y.push(N,N+1+z,N+1+(z+1)%7)}}for(let x=0;x<c;x++){let S=$e(x,h*7+1)*6.283,I=Math.sqrt($e(x,h*7+2))*g,_=Math.cos(S)*I,R=Math.sin(S)*I,P=$e(x,h*7+3)*6.283,C=o*(.55+$e(x,h*7+4)*.75),N=C*(.2+$e(x,h*7+5)*.65),O=l*(.8+$e(x,9)*.5),U=u.length/3,z=Math.cos(P),Y=Math.sin(P);for(let[$,tt]of h===0?[[0,1],[.4,.85],[.75,.5],[1,0]]:[[0,1],[.55,.75],[1,0]]){let ft=C*($-.12*$*$),Tt=N*$*$;for(let q of tt?[-1,1]:[0])u.push(_+z*O*tt*q-Y*Tt,ft,R+Y*O*tt*q+z*Tt),f.push(-Y*.35+z*q*.25,1,z*.35+Y*q*.25),p.push($e(x,6),$)}let W=h===0?3:2;for(let $=0;$<W;$++){let tt=U+$*2;$<W-1?y.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2):y.push(tt,tt+1,tt+2)}}d.setAttribute("position",new Gt(u,3)),d.setAttribute("normal",new Gt(f,3)),d.setAttribute("uv",new Gt(p,2)),d.setIndex(y);let v=Math.round(a),b=new Float32Array(v*4);for(let x=0;x<v;x++)b[x*4]=$e(x,h+40),b[x*4+1]=$e(x,h+50),b[x*4+2]=$e(x,h+60),b[x*4+3]=$e(x,h+70);d.setAttribute("aO",new Ti(b,4)),d.instanceCount=v;let M=h===0||m?0:s[h-1][0]*.5,T=new Jt({roughness:.75,side:Fe,envMapIntensity:1});T.name="grass"+h,T.defines={USE_UV:""},T.onBeforeCompile=x=>{x.uniforms.tH={value:this.tex},x.uniforms.tG={value:n},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
          attribute vec4 aO; uniform sampler2D tH; uniform sampler2D tG; uniform float uTime; uniform float uWind; varying vec4 vGr; ${Hd}
          vec4 hAt( ivec2 c ) { return texelFetch( tH, ( c % ${Yn} + ${Yn} ) % ${Yn}, 0 ); }`).replace("#include <begin_vertex>",`
          float BOX = ${r.toFixed(1)};
          vec2 gp = cameraPosition.xz + mod( aO.xy * BOX - cameraPosition.xz, BOX ) - BOX * 0.5;
          ivec2 ic = ivec2( floor( gp ) ); vec2 fr = gp - floor( gp );
          vec4 h00 = hAt( ic ), h10 = hAt( ic + ivec2( 1, 0 ) ), h01 = hAt( ic + ivec2( 0, 1 ) ), h11 = hAt( ic + ivec2( 1, 1 ) );
          vec4 hm = mix( mix( h00, h10, fr.x ), mix( h01, h11, fr.x ), fr.y );
          vec2 grad = vec2( h10.r - h00.r + h11.r - h01.r, h01.r - h00.r + h11.r - h10.r ) * 0.5;
          float gd = length( gp - cameraPosition.xz );
          vec4 nB = textureLod( tG, gp * 0.047 + 0.3, 0.0 ), nA = textureLod( tG, gp * 0.31, 0.0 );
          float dens = hm.g * ( 1.0 - smoothstep( 0.45, 0.7, length( grad ) ) );
          float keep = smoothstep( 0.0, 0.25, dens * ( 0.55 + 0.9 * nB.g ) - aO.z * 0.8 );
          ${m?"keep *= smoothstep( 0.50, 0.62, nB.a * 0.7 + nB.g * 0.5 - hm.a * 0.4 );":""}
          keep *= 1.0 - smoothstep( BOX * 0.38, BOX * 0.5, gd );
          ${M?`keep *= smoothstep( ${(M*.72).toFixed(1)}, ${M.toFixed(1)}, gd );`:""}
          float sz = keep * ( 0.55 + 0.75 * aO.w ) * ( 0.6 + 0.75 * nB.a ) * mix( 0.65, 1.0, dens );
          float ca = cos( aO.z * 40.0 ), sa = sin( aO.z * 40.0 );
          vec3 lp = vec3( position.x * ca - position.z * sa, position.y, position.x * sa + position.z * ca ) * vec3( mix( 1.0, sz, 0.5 ) * step( 0.02, keep ), sz, mix( 1.0, sz, 0.5 ) * step( 0.02, keep ) );
          float gust = sin( uTime * 1.6 + gp.x * 0.21 + gp.y * 0.13 ) * 0.6 + sin( uTime * 3.7 + gp.x * 0.7 - gp.y * 0.5 ) * 0.3 + 0.35;
          lp.xz += vec2( 0.8, 0.5 ) * gust * uWind * uv.y * uv.y * 0.11 * sz;
          vec3 transformed = vec3( gp.x + lp.x, hm.r + dot( grad, lp.xz ) - 0.03 + lp.y, gp.y + lp.z );
          vGr.rgb = grassAlbedo( nB.g, nA.r, hm.b, hm.a ) * ( 0.8 + 0.45 * uv.x ) * mix( vec3( 0.42, 0.40, 0.36 ), vec3( 1.32, 1.28, 1.12 ), uv.y ); vGr.a = uv.y;
          ${m?"keep = 1.0; if ( uv.x > 1.5 ) { vec3 fc = aO.w < 0.4 ? vec3( 0.75, 0.74, 0.68 ) : aO.w < 0.7 ? vec3( 0.80, 0.55, 0.03 ) : vec3( 0.30, 0.13, 0.55 ); vGr.rgb = uv.x > 2.5 ? mix( vec3( 0.55, 0.32, 0.02 ), fc, 0.2 ) : fc; }":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal = normalize( vec3( objectNormal.x, 1.1, objectNormal.z ) );`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vGr;`).replace("#include <color_fragment>","diffuseColor.rgb = vGr.rgb;").replace("#include <normal_fragment_begin>",ne.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Bo(T,14213216,.55,0);let w=new oe(d,T);w.frustumCulled=!1,w.receiveShadow=!0,t.add(w),this.meshes.push(w)})}sample(t,e){let n=(t%Yn+Yn)%Yn,s=(e%Yn+Yn)%Yn,r=(s*Yn+n)*4,a=this.I,o=Nn(t,e,a),l=an/2,c=Vs(t,e),h=va(t,e)*(1-xe(c-60,c+5,o)),d=xe(l+1.7,l+4.2+Pe(t/5,e/5)*.9,a.d)*(1-h*.55)*(1-xe(c-20,c+60,o));a.lake&&(d*=xe(.35,1.3,o-a.lake.level));for(let f of zn(e,40))d*=xe(12,19,Math.hypot(f.x-t,f.z-e));let u=Math.min(1,Math.max(0,.04+.5*Pe(t/170,e/170)+.22*Pe(t/31,e/31)+gs(e)*.3+xe(c-90,c+30,o)*.35));this.data[r]=o,this.data[r+1]=d,this.data[r+2]=u,this.data[r+3]=h}update(t){let n=Math.floor(t.x/4)*4,s=Math.floor(t.z/4)*4;if(n===this.cx&&s===this.cz)return;let r=112,a=n-r,o=n+r,l=s-r,c=s+r,h=this.cx===null||Math.abs(n-this.cx)>=r||Math.abs(s-this.cz)>=r;for(let d=l;d<c;d++)for(let u=a;u<o;u++){if(!h&&u>=this.cx-r&&u<this.cx+r&&d>=this.cz-r&&d<this.cz+r){u=this.cx+r-1;continue}this.sample(u,d)}this.cx=n,this.cz=s,this.tex.needsUpdate=!0}},gh=class{constructor(t,e,n){this.scene=t,this.mat=e,this.inner=n,this.mesh=null,this.gen=null,this.at=null}*build(t,e){let r=this.inner,a=401*84,o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*4),h=new Float32Array(a*4),d=new Float32Array(a),u={};for(let m=0;m<84;m++){let v=r*Math.pow(9200/r,m/83);for(let b=0;b<=400;b++){let M=m*401+b,T=b/400*6.283185,w=t+Math.cos(T)*v,x=e+Math.sin(T)*v;o[M*3]=w-t,o[M*3+2]=x-e,u.far=v>2200;let S=b===400?d[M-400]:Nn(w,x,u);d[M]=S,o[M*3+1]=S-(m<6?(6-m)*4:0)-Math.max(0,v-6500)*.02,u.lake=null,Gd(w,x,S,u,0,c,h,M),h[M*4+1]=1}yield}let f=[];for(let m=0;m<83;m++)for(let v=0;v<400;v++){let b=m*401+v,M=b+400+1;f.push(b,b+1,M,b+1,M+1,M)}let p=new de;p.setAttribute("position",new _e(o,3)),p.setAttribute("aA",new _e(c,4)),p.setAttribute("aG",new _e(h,4)),p.setIndex(f),yield,p.computeVertexNormals(),yield;let y=p.attributes.normal;for(let m=0;m<a;m++)h[m*4+3]*=1-xe(.4,.62,1-y.getY(m));for(let m=0;m<84;m++){let v=m*401,b=v+400;y.setXYZ(b,y.getX(v),y.getY(v),y.getZ(v))}let g=new oe(p,this.mat);g.position.set(t,0,e),g.frustumCulled=!1,g.receiveShadow=!1,this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose()),this.mesh=g,this.scene.add(g)}update(t,e){!this.gen&&(!this.at||Math.hypot(t.x-this.at.x,t.z-this.at.z)>150)&&(this.at={x:Math.round(t.x/50)*50,z:Math.round(t.z/50)*50},this.gen=this.build(this.at.x,this.at.z));let n=performance.now();for(;this.gen&&performance.now()-n<e;)this.gen.next().done&&(this.gen=null);return this.gen||!this.mesh?1:0}};var Ge={uTime:{value:0},uWind:{value:1},uSunDir:{value:new L(0,1,0)},uSunCol:{value:new Et(1,1,1)},uSSS:{value:1},uWet:{value:0},uMapN:{value:1},uMapR:{value:1},uMapA:{value:1},uTreeFar:{value:800},uForest:{value:new Ie(0,0,100,800)}},xh={normal:[],rough:[],ao:[]};function Sr(i){return i.normalMap&&xh.normal.push([i,i.normalMap]),i.roughnessMap&&xh.rough.push([i,i.roughnessMap]),i.aoMap&&xh.ao.push([i,i.aoMap]),i}function vh(i,t){Ge[{normal:"uMapN",rough:"uMapR",ao:"uMapA"}[i]].value=t?1:0;for(let[e,n]of xh[i])e[i==="normal"?"normalMap":i==="rough"?"roughnessMap":"aoMap"]=t?n:null,e.needsUpdate=!0}var TM=ne.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \]([^;]*);/,(i,t)=>`{ float _sh = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]${t}; directLight.color *= _sh; if ( UNROLLED_LOOP_INDEX == 0 ) sssShadow = _sh; }`);function Bo(i,t,e=1,n=0){let s=i.onBeforeCompile;return i.onBeforeCompile=r=>{Object.assign(r.uniforms,Ge),r.uniforms.uSSSCol={value:new Et(t)},r.uniforms.uSSSk={value:e},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSSSCol; uniform float uSSS; uniform float uSSSk;`).replace("#include <lights_fragment_begin>",`float sssShadow = 1.0;
`+TM).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectSpecular *= 0.25; reflectedLight.directSpecular *= 0.22;
      {
        vec3 Lv = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz );
        vec3 V = normalize( vViewPosition );
        float back = pow( saturate( dot( -V, Lv ) ), 4.0 );
        float thin = saturate( dot( -normal, Lv ) * 0.6 + 0.4 );
        float lit = smoothstep( -0.04, 0.04, uSunDir.y );
        reflectedLight.directDiffuse += uSSSCol * uSunCol * diffuseColor.rgb * ( back * 0.55 + thin * 0.22 ) * mix( 0.12, 1.0, sssShadow ) * uSSS * uSSSk * lit;
      }`),n&&(r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          #ifdef USE_INSTANCING
            vec3 ip = instanceMatrix[3].xyz;
          #else
            vec3 ip = vec3( 0.0 );
          #endif
          float sway = sin( uTime * 1.3 + ip.x * 0.07 + ip.z * 0.05 ) + 0.45 * sin( uTime * 2.9 + ip.z * 0.13 + position.y );
          float f = max( position.y, 0.0 ) * ${n.toFixed(4)} * uWind;
          transformed.x += sway * f; transformed.z += sway * f * 0.6;
        }`)),s&&s(r)},i.customProgramCacheKey=()=>"sss"+n+e+i.name,i}function am(i){let t=i.aniso,e=kp(i.tex),n=Hp(i.tex),s=Vp(256),r=Wp(256);for(let _ of[e,n,s,r])for(let R in _)_[R].anisotropy=t;let a=new Jt({color:16777215,roughness:1});a.name="terrain";let o=Gp(i.tex);o.anisotropy=t,a.onBeforeCompile=_=>{Object.assign(_.uniforms,Ge,{tG:{value:o},tGN:{value:n.normalMap},tRN:{value:s.normalMap},tR:{value:s.map}}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aA; attribute vec4 aG; varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vA = aA; vG = aG; vWP = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vWN = normal;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;
      uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tRN; uniform sampler2D tR; uniform float uMapN; uniform float uMapR; uniform float uMapA; uniform float uWet; uniform float uTreeFar;
      ${Hd}
      float gRock, gSnow, gGravel, gRough, gAO, gCan; vec3 gWN;
      vec3 tri( sampler2D t, vec3 p, vec3 b ) { return texture2D( t, p.zy ).rgb * b.x + texture2D( t, p.xz ).rgb * b.y + texture2D( t, p.xy ).rgb * b.z; }
      vec3 triN( vec3 p, vec3 b, float k ) { vec2 x = texture2D( tRN, p.zy ).xy * 2.0 - 1.0, y = texture2D( tRN, p.xz ).xy * 2.0 - 1.0, z = texture2D( tRN, p.xy ).xy * 2.0 - 1.0; return ( vec3( 0.0, x.y, x.x ) * b.x + vec3( y.x, 0.0, y.y ) * b.y + vec3( z.x, z.y, 0.0 ) * b.z ) * k; }`).replace("#include <color_fragment>",`
      {
        vec3 wn = normalize( vWN ), wp = vWP; float dist = length( wp - cameraPosition ), slope = 1.0 - wn.y;
        vec3 bw = pow( abs( wn ), vec3( 4.0 ) ); bw /= bw.x + bw.y + bw.z;
        vec4 nA = texture2D( tG, wp.xz * 0.31 ), nB = texture2D( tG, wp.xz * 0.047 + 0.3 ), nC = texture2D( tG, wp.xz * 0.0071 ), nD = texture2D( tG, wp.xz * 1.3 );
        // grass, forest floor, alpine turf
        vec3 al = grassAlbedo( nB.g, nA.r, vA.y, vA.x ) * ( 0.62 + 0.5 * nD.r + 0.25 * nA.g );
        vec3 flo = mix( vec3( 0.066, 0.045, 0.026 ), vec3( 0.040, 0.052, 0.018 ), smoothstep( 0.42, 0.62, nB.a + ( nA.g - 0.5 ) * 0.5 ) ) * ( 0.55 + 0.9 * nD.r );
        al = mix( al, flo, smoothstep( 0.35, 0.75, vA.x + ( nB.g - 0.5 ) * 0.7 ) * 0.85 );
        // bare soil and stones breaking through
        vec3 soil = mix( vec3( 0.090, 0.067, 0.045 ), vec3( 0.135, 0.115, 0.090 ), nD.b );
        al = mix( al, soil, smoothstep( 0.62, 0.72, nB.g * 0.6 + nA.g * 0.5 + slope * 0.6 ) * 0.75 );
        // gravel shoulders and yards, sandy shores
        vec3 grav = mix( vec3( 0.085, 0.078, 0.068 ), vec3( 0.235, 0.220, 0.200 ), smoothstep( 0.2, 0.95, nD.b * 0.75 + nA.b * 0.35 ) ) * ( 0.75 + 0.5 * nA.r );
        gGravel = smoothstep( 0.35, 0.65, vA.z + ( nA.g - 0.5 ) * 0.6 );
        al = mix( al, grav, gGravel );
        al = mix( al, mix( vec3( 0.050, 0.042, 0.032 ), grav, smoothstep( 0.6, 0.2, vA.w ) ), smoothstep( 0.2, 0.6, vA.w + ( nA.g - 0.5 ) * 0.4 ) );
        // rock: tilted strata, streaks, lichen
        float wob = nB.g * 7.0 + nC.g * 26.0, lay = wp.y * 0.9 + wp.x * 0.16 + wp.z * 0.05 + wob;
        float st = texture2D( tG, vec2( lay * 0.021, 0.37 ) ).g * 0.65 + texture2D( tG, vec2( lay * 0.13, 0.71 ) ).r * 0.35;
        vec3 r1 = tri( tR, wp * 0.21, bw ), r2 = tri( tR, wp * 0.034, bw ), r3 = tri( tR, wp * 0.0058, bw );
        float rl = r1.g * 3.2 * 0.40 + r2.g * 3.2 * 0.35 + r3.g * 3.2 * 0.35;
        vec3 rk = mix( vec3( 0.105, 0.098, 0.094 ), vec3( 0.265, 0.238, 0.208 ), clamp( st * 1.3 - 0.12, 0.0, 1.0 ) ) * ( 0.38 + 1.05 * rl );
        rk = mix( rk, rk * vec3( 0.80, 0.85, 0.62 ), smoothstep( 0.55, 0.8, nA.g ) * 0.7 );
        float rs = slope + ( nB.g - 0.5 ) * 0.22 + ( nA.g - 0.5 ) * 0.10 + ( nC.g - 0.5 ) * 0.12 + clamp( vG.z, -0.2, 0.5 ) * 0.25;
        gRock = smoothstep( 0.27, 0.36, rs ) * ( 1.0 - gGravel );
        // scree below the cliffs above the tree line
        float scr = smoothstep( 0.0, 0.5, vG.z + ( nB.g - 0.5 ) * 0.8 ) * smoothstep( 0.10, 0.2, rs );
        al = mix( al, grav * vec3( 0.95, 0.93, 0.92 ), scr * 0.8 );
        al = mix( al, rk, gRock );
        // unresolved forest: darken and colour far slopes like tree canopy
        gCan = vG.w * smoothstep( uTreeFar * 0.72, uTreeFar * 0.98, dist );
        float cn = texture2D( tG, wp.xz * 0.021 ).b * 0.7 + texture2D( tG, wp.xz * 0.055 ).b * 0.5;
        gCan *= smoothstep( 0.05, 0.4, vG.w + cn * 0.35 - 0.12 );
        al = mix( al, vec3( 0.026, 0.036, 0.016 ) * ( 0.45 + 1.1 * cn ), clamp( gCan * 1.15, 0.0, 1.0 ) );
        // snow settles on flatter ledges
        gSnow = smoothstep( 0.0, 0.4, vG.x + ( nB.g - 0.5 ) * 0.9 + ( nC.g - 0.5 ) * 0.9 ) * ( 1.0 - smoothstep( 0.25, 0.40, slope + ( nB.g - 0.5 ) * 0.20 + ( nA.g - 0.5 ) * 0.12 + ( st - 0.5 ) * 0.14 ) );
        al = mix( al, vec3( 0.56, 0.60, 0.66 ), gSnow );
        float hgt = nD.r * 0.5 + nA.g * 0.5;
        gAO = mix( 1.0, ( 0.62 + 0.5 * hgt ), uMapA * ( 1.0 - gSnow ) ) * mix( 1.0, vG.y, uMapA );
        gRough = mix( 0.95, mix( mix( 0.97, 0.86, nD.b ), 0.78 + 0.2 * r1.g, gRock ), uMapR ); gRough = mix( gRough, 0.6, gSnow * 0.7 );
        al *= 1.0 - uWet * 0.38 * ( 1.0 - gSnow ); gRough = mix( gRough, gRough * 0.55, uWet );
        diffuseColor.rgb = al;
        // normals, in world space
        vec2 g1 = texture2D( tGN, wp.xz * 0.36 ).xy * 2.0 - 1.0, g2 = texture2D( tGN, wp.xz * 0.053 ).xy * 2.0 - 1.0, g3 = texture2D( tGN, wp.xz * 0.009 ).xy * 2.0 - 1.0;
        vec3 gn = vec3( g1.x + g2.x * 0.7 + g3.x * 0.5, 0.0, g1.y + g2.y * 0.7 + g3.y * 0.5 ) * 0.55;
        vec3 rn = triN( wp * 0.21, bw, 0.55 ) + triN( wp * 0.034, bw, 0.75 ) + triN( wp * 0.0058, bw, 0.7 );
        vec3 cnm = vec3( texture2D( tGN, wp.xz * 0.027 ).xy * 2.0 - 1.0, 0.0 ).xzy * 1.5;
        vec3 pn = mix( mix( gn, rn, max( gRock, scr * 0.6 ) ), gn * 0.35 + rn * 0.45, gSnow ); pn = mix( pn, cnm, gCan * ( 1.0 - gSnow ) );
        gWN = normalize( wn + pn * uMapN );
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gAO; reflectedLight.directDiffuse *= mix( 1.0, gAO, 0.35 ); reflectedLight.indirectSpecular *= 0.35 * gAO; reflectedLight.directSpecular *= 0.6;")};let l=Sr(new Jt({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,aoMap:e.aoMap,roughness:1,normalScale:new rt(.2,.2)}));l.onBeforeCompile=_=>{_.uniforms.uWet=Ge.uWet,_.uniforms.tG={value:o},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad; varying vec2 vRoad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRoad; uniform float uWet; uniform sampler2D tG; float paint = 0.0; float gravel = 0.0; float track = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        float a = vRoad.x, along = vRoad.y, m = a * 7.4;
        vec4 n0 = texture2D( tG, vec2( m, along ) * 0.9 ), n1 = texture2D( tG, vec2( m, along ) * 0.13 ), n2 = texture2D( tG, vec2( m * 0.045, along * 0.018 ) ), n3 = texture2D( tG, vec2( m, along ) * 0.42 );
        float aw = fwidth( a ) * 1.2;
        float edge = smoothstep( 0.040 - aw, 0.040, a ) * ( 1.0 - smoothstep( 0.0555, 0.0555 + aw, a ) ) + smoothstep( 0.9445 - aw, 0.9445, a ) * ( 1.0 - smoothstep( 0.960, 0.960 + aw, a ) );
        float dash = smoothstep( 0.0, 0.004, fract( along / 12.0 ) ) * ( 1.0 - smoothstep( 0.33, 0.334, fract( along / 12.0 ) ) );
        float mid = ( smoothstep( 0.4915 - aw, 0.4915, a ) - smoothstep( 0.5085, 0.5085 + aw, a ) ) * dash;
        // worn paint, crumbled edge, polished wheel tracks, oil down the middle of each lane
        float wear = smoothstep( 0.30, 0.52, n0.r * 0.45 + n1.g * 0.45 + n2.g * 0.25 );
        float crumble = ( n1.g - 0.5 ) * 0.034 + ( n0.g - 0.5 ) * 0.020;
        gravel = 1.0 - smoothstep( 0.012 + crumble, 0.016 + crumble, a ) * ( 1.0 - smoothstep( 0.984 + crumble, 0.988 + crumble, a ) );
        float out1 = max( -a, a - 1.0 ); if ( out1 > 0.205 - ( n1.g - 0.35 ) * 0.22 - n0.b * 0.03 ) discard;
        float ln = abs( a - 0.5 ) * 2.0; track = exp( -pow( ( ln - 0.23 ) / 0.085, 2.0 ) ) + exp( -pow( ( ln - 0.71 ) / 0.085, 2.0 ) );
        float oil = exp( -pow( ( ln - 0.47 ) / 0.09, 2.0 ) );
        vec3 tar = mix( vec3( 0.088, 0.086, 0.083 ), vec3( 0.128, 0.125, 0.119 ), n2.g * 0.6 + n1.g * 0.5 ) * ( 0.62 + diffuseColor.g * 13.0 );
        tar *= 1.0 - 0.16 * track * ( 0.6 + 0.6 * n2.a ) - 0.13 * oil * n2.b;
        tar = mix( tar, tar * 0.80, smoothstep( 0.62, 0.72, n2.a + ( n1.g - 0.5 ) * 0.06 ) * 0.6 );
        paint = clamp( ( edge + mid ) * mix( 0.35, 0.92, wear ), 0.0, 1.0 ) * ( 1.0 - gravel );
        vec3 pc = mid > 0.01 ? vec3( 0.50, 0.33, 0.055 ) : vec3( 0.50, 0.49, 0.46 );
        diffuseColor.rgb = mix( tar, pc * ( 0.8 + 0.3 * n0.r ), paint );
        vec3 gv = mix( vec3( 0.085, 0.078, 0.068 ), vec3( 0.235, 0.220, 0.200 ), smoothstep( 0.2, 0.95, n0.b * 0.75 + n3.b * 0.35 ) ) * ( 0.7 + 0.5 * n3.r );
        diffuseColor.rgb = mix( diffuseColor.rgb, gv, gravel );
        diffuseColor.rgb = mix( diffuseColor.rgb, gv * 0.9, smoothstep( 0.62, 0.8, n0.b ) * smoothstep( 0.09, 0.0, min( a, 1.0 - a ) ) * 0.7 );
        diffuseColor.rgb *= 1.0 - uWet * 0.4 * ( 1.0 - paint );
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix( roughnessFactor, 0.55, paint ); roughnessFactor = mix( roughnessFactor - 0.1 * track, 0.96, gravel );
        roughnessFactor = mix( roughnessFactor, 0.12 + roughnessFactor * 0.15, uWet );`)};let c=im(i.name==="low"?256:512),h=ne.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"),d=(_,R,P,C,N,O="")=>{let U=new Jt({map:_,vertexColors:!0,alphaTest:.4,side:Fe,roughness:.72});return U.name=R,U.alphaToCoverage=i.msaa>0,U.onBeforeCompile=z=>{z.fragmentShader=z.fragmentShader.replace("#include <normal_fragment_begin>",h)},Bo(U,P,C,N)},u=d(c.frond,"needle",12111968,.55,.004),f=d(c.leaf,"leaf",16769136,1.2,.012),p=d(c.shrub,"shrub",13164640,.9,.03),y=new Jt({map:c.aspenBark,roughness:.85,vertexColors:!0}),g=(_,R)=>{let P=new Jt({map:_,alphaTest:.4,side:Fe,roughness:.9});return P.name="bb"+(R?1:0),P.alphaToCoverage=i.msaa>0,P.onBeforeCompile=C=>{Object.assign(C.uniforms,Ge);let N="vec3 bip = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz; float bfd = distance( bip.xz, uForest.xy ), bon = step( uForest.z, bfd ) * step( bfd, uForest.w ); vec2 bdd = normalize( cameraPosition.xz - bip.xz + 1e-3 ); vec3 brt = vec3( bdd.y, 0.0, -bdd.x ) * ( fract( bip.x * 3.7 ) > 0.5 ? 1.0 : -1.0 );";C.vertexShader=C.vertexShader.replace("#include <beginnormal_vertex>",N+" vec3 objectNormal = normalize( brt * ( uv.x - 0.5 ) * 2.6 + vec3( bdd.x, 0.0, bdd.y ) * 0.55 + vec3( 0.0, 0.35 + uv.y * 0.6, 0.0 ) );").replace("#include <begin_vertex>","vec3 transformed = ( brt * position.x + vec3( 0.0, position.y, 0.0 ) ) * bon;").replace("#include <common>",`#include <common>
uniform vec4 uForest;`),C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",h).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.3; reflectedLight.directDiffuse *= 0.8;`)},P},m=Sr(new Jt({map:r.map,normalMap:r.normalMap,roughness:.95,vertexColors:!0})),v=new Jt({color:16777215,roughness:.9,vertexColors:!0});v.name="rock",v.onBeforeCompile=_=>{Object.assign(_.uniforms,Ge,{tG:{value:o},tRN:{value:s.normalMap},tR:{value:s.map}}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      mat4 rm = modelMatrix;
      #ifdef USE_INSTANCING
        rm = modelMatrix * instanceMatrix;
      #endif
      vWP = ( rm * vec4( position, 1.0 ) ).xyz; vWN = mat3( rm ) * normal;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform sampler2D tG; uniform sampler2D tRN; uniform sampler2D tR; uniform float uMapN; uniform float uWet; vec3 gWN;`).replace("#include <color_fragment>",`{
        vec3 wn = normalize( vWN ), p = vWP * 0.55, b = pow( abs( wn ), vec3( 4.0 ) ); b /= b.x + b.y + b.z;
        vec3 c = texture2D( tR, p.zy ).rgb * b.x + texture2D( tR, p.xz ).rgb * b.y + texture2D( tR, p.xy ).rgb * b.z;
        vec3 c2 = texture2D( tR, p.zy * 0.23 ).rgb * b.x + texture2D( tR, p.xz * 0.23 ).rgb * b.y + texture2D( tR, p.xy * 0.23 ).rgb * b.z;
        vec3 al = mix( vec3( 0.13, 0.122, 0.115 ), vec3( 0.24, 0.22, 0.195 ), c2.g * 2.4 ) * ( 0.35 + 3.4 * c.g );
        float ms = texture2D( tG, vWP.xz * 0.8 ).g + texture2D( tG, vWP.xz * 0.11 ).g * 0.6;
        al = mix( al, vec3( 0.038, 0.050, 0.014 ) * ( 0.5 + c.g * 3.0 ), smoothstep( 0.62, 0.95, wn.y * 0.55 + ms * 0.5 ) * 0.85 );
        diffuseColor.rgb = al * vColor.r * ( 1.0 - 0.35 * uWet );
        vec2 x = texture2D( tRN, p.zy ).xy * 2.0 - 1.0, y = texture2D( tRN, p.xz ).xy * 2.0 - 1.0, z = texture2D( tRN, p.xy ).xy * 2.0 - 1.0;
        gWN = normalize( wn + ( vec3( 0.0, x.y, x.x ) * b.x + vec3( y.x, 0.0, y.y ) * b.y + vec3( z.x, z.y, 0.0 ) * b.z ) * 0.6 * uMapN );
      }`).replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vColor.r; reflectedLight.indirectSpecular *= 0.4 * vColor.r;")};let b=new Jt({color:662046,roughness:.04,metalness:0,envMapIntensity:1.2}),M=new Jt({color:7031347,roughness:.85,map:r.map,normalMap:r.normalMap}),T=new Jt({color:9080208,roughness:.35,metalness:.9}),w=new Jt({color:2369322,roughness:.5,metalness:.6}),x=new Jt({color:15328991,roughness:.6}),S=new Jt({color:16734751,roughness:.5}),I=new Jt({color:1118481,emissive:16767392,emissiveIntensity:3});return{terrain:a,road:l,needle:u,leafCard:f,shrub:p,aspenBark:y,billboard:g,ft:c,packed:o,uTreeFar:Ge.uTreeFar,bark:m,rock:v,lakeFar:b,wood:M,metal:T,darkMetal:w,whitePaint:x,orange:S,glow:I,tex:{asphalt:e,ground:n,rock:s,bark:r}}}function yh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new de;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=om(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let p=om(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function om(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?mn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new _e(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);o.setComponent(u+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var hm=new Float64Array(1),lm=new Int32Array(hm.buffer);function _h(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),d=0;for(let w of n){let x=w.itemSize;for(let S=0;S<r;S++)for(let I=0;I<x;I++){let _=Math.trunc(w.getComponent(S,I)*l+c)+0;h[S*s+d+I]=_===_?_:.5}d+=x}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(a),v=0;for(let w=0;w<a;w++){let x=e?e.getX(w):w,S=y[x];if(S===4294967295){let I=x*s,_=-2128831035;for(let P=0;P<s;P++)hm[0]=h[I+P],_^=lm[0]^lm[1],_=Math.imul(_,2654435761),_^=_>>>16;_=Math.imul(_,2246822507),_^=_>>>13,_=Math.imul(_,3266489909),_^=_>>>16;let R=_&f;for(;;){let P=p[R];if(P===4294967295){g[v]=x,S=v++,p[R]=x;break}let C=P*s,N=!0;for(let O=0;O<s;O++)if(h[C+O]!==h[I+O]){N=!1;break}if(N){S=y[P];break}R=R+1&f}y[x]=S}m[w]=S}let b=g.subarray(0,v),M=new Map,T=i.clone();for(let w in i.attributes)T.setAttribute(w,cm(i.attributes[w],b,M));for(let w in i.morphAttributes)T.morphAttributes[w]=i.morphAttributes[w].map(x=>cm(x,b,M));return T.setIndex(v>65535?new ar(m.buffer,1):new rr(m,1)),T}function cm(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function AM(i,t){let e=i.attributes.position,n=new Float32Array(e.count*3),s=new Et;for(let r=0;r<e.count;r++)t(e.getX(r),e.getY(r),e.getZ(r),s),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b;return i.setAttribute("color",new _e(n,3)),i}function Oo(i){let t=wn(Math.round(i*100)+3),e=[];for(let a=0;a<13;a++){let o=new L(t()*2-1,t()*1.6-.6,t()*2-1).normalize();e.push([o,.62+t()*.3])}let n=new mo(1,5);n.deleteAttribute("uv"),n.deleteAttribute("normal"),n=_h(n,1e-4);let s=n.attributes.position,r=new L;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=0;for(let[c,h]of e){let d=r.dot(c);d>.05&&(o+=Math.pow(d/h,14))}o=Math.pow(o+1,-1/14),o*=1+Pe(r.x*2.4+i,r.z*2.4+r.y*2)*.05+Pe(r.x*7-i,r.y*7+r.z*5)*.018;let l=r.y*o*.78;l<-.3&&(l=-.3+(l+.3)*.2),s.setXYZ(a,r.x*o*1.1,l,r.z*o)}return n.computeVertexNormals(),n.setAttribute("uv",new Gt(new Float32Array(s.count*2),2)),AM(n,(a,o,l,c)=>{let h=.35+.65*Math.min(1,Math.max(0,(o+.22)/.55));c.setRGB(h,h,h)}),n}function bn(i,t,e,n,s,r,a,o=0){let l=new oe(new Ne(i,t,e),n);return l.position.set(s,r,a),l.rotation.y=o,l.castShadow=l.receiveShadow=!0,l}function _a(i,t,e,n,s,r,a=10){let o=new oe(new He(i,i,t,a),e);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Wd(i,t,e,n=3.2){let s=document.createElement("canvas");s.width=512,s.height=160;let r=s.getContext("2d");r.fillStyle="#1b1c1d",r.fillRect(0,0,512,160),r.fillStyle="#ff5a1f",r.fillRect(0,0,14,160),r.fillStyle="#ecebe6",r.font="300 58px Inter, Helvetica, Arial, sans-serif",r.fillText(i,36,78),r.fillStyle="#9a9a96",r.font='500 28px "IBM Plex Mono", monospace',r.fillText(t,38,128);let a=new ei(s);a.colorSpace=je,a.anisotropy=8;let o=new ue,l=new oe(new en(n,n*160/512),new Jt({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:.012}));return l.position.set(0,1.9,.06),o.add(l),o.add(bn(n+.1,n*160/512+.1,.1,e.darkMetal,0,1.9,0)),o.add(_a(.05,1.9,e.darkMetal,-n/2+.2,.95,-.02,6),_a(.05,1.9,e.darkMetal,n/2-.2,.95,-.02,6)),o}function um(i,t){let e=new ue;e.add(bn(9,.35,6,t.whitePaint,0,4.4,0)),e.add(bn(9.05,.12,6.05,t.orange,0,4.18,0));for(let c of[-3.6,3.6])for(let h of[-2.2,2.2])e.add(_a(.14,4.2,t.metal,c,2.1,h,8));let n=new oe(new en(7,.25),t.glow);n.rotation.x=Math.PI/2,n.position.set(0,4.2,0),e.add(n);for(let c of[-1.6,1.6])e.add(bn(.7,1.6,.5,t.whitePaint,c,.8,0)),e.add(bn(.72,.3,.52,t.orange,c,1.45,0));e.add(bn(9,.15,6,t.darkMetal,0,.07,0));let s=new Jt({color:5595242,roughness:.7,metalness:.2});e.add(bn(8,4,7,s,0,2,-9));let r=bn(8.6,.25,8.2,t.darkMetal,0,4.4,-9);r.rotation.x=.12,e.add(r),e.add(bn(4.2,3.2,.1,new Jt({color:2829616,roughness:.5,metalness:.5}),0,1.6,-5.45));let a=new oe(new en(1.4,.9),t.glow);a.position.set(3,2.4,-5.44),e.add(a);let o=Wd(i.name.toUpperCase(),"FUEL \xB7 GARAGE \xB7 JOBS",t,4);o.position.set(-6,0,3),o.rotation.y=-.4,e.add(o);let l=new ur(16765600,0,26,1.6);return l.position.set(0,3.8,0),e.add(l),e.userData.night=[l],e.userData.lamps=[n,a],e}var Vd=null;function Xd(i){let t=new ue,e=wn(12);Vd||(Vd=[Oo(3),Oo(11),Oo(19)]);for(let n=0;n<10;n++){let s=n/10*6.283+e()*.15,r=new oe(Vd[n%3],i.rock);r.scale.setScalar(.2+e()*.07),r.rotation.y=e()*6,r.position.set(Math.cos(s)*.72,.05,Math.sin(s)*.72),r.castShadow=r.receiveShadow=!0,t.add(r)}for(let n=0;n<4;n++){let s=new oe(new He(.045,.055,.75,7),i.wood);s.rotation.set(1.05,n*1.57+.3,0,"YXZ"),s.position.set(Math.sin(n*1.57+.3)*.16,.18,Math.cos(n*1.57+.3)*.16),s.castShadow=!0,t.add(s)}return t}function dm(i,t){let e=new ue,n=Xd(t);n.position.set(0,.2,-3),e.add(n),e.userData.ring=n,e.add(bn(2,.08,.8,t.wood,4,.8,-3),bn(2,.06,.3,t.wood,4,.48,-3.6),bn(2,.06,.3,t.wood,4,.48,-2.4));for(let r of[3.2,4.8])e.add(bn(.08,.8,1.4,t.wood,r,.4,-3));let s=Wd(i.name.toUpperCase(),"CAMPSITE \xB7 E TO CAMP",t,3.2);s.position.set(-2,0,3.5),s.rotation.y=-.3,e.add(s);for(let r=0;r<6;r++){let a=_a(.12,1.2,t.wood,-3+r%3*.26,.12+Math.floor(r/3)*.23,-4,7);a.rotation.x=Math.PI/2,e.add(a)}return e}function fm(i,t){let e=new ue,n=Wd(i.name.toUpperCase(),"SCENIC VIEW \xB7 E PHOTO",t,3.2);n.position.set(0,0,3.5),e.add(n),e.add(bn(1.8,.07,.45,t.wood,0,.5,-4),bn(1.8,.4,.06,t.wood,0,.8,-3.78));for(let a of[-.8,.8])e.add(bn(.07,.5,.45,t.darkMetal,a,.25,-4));for(let a=-6;a<=6;a+=2)e.add(_a(.05,1,t.darkMetal,a,.5,-7.5,6));let s=bn(12.2,.07,.07,t.darkMetal,0,1,-7.5);e.add(s),e.add(_a(.06,1.1,t.darkMetal,2.5,.55,-6.5,6));let r=bn(.3,.25,.5,t.orange,2.5,1.2,-6.5);return e.add(r),e}var kn=200,Mh=class{constructor(t,e,n,s,r){this.scene=t,this.Q=r,this.cells=new Map,this.last=new L(1e9,0,0),this.dirty=!0,this.shadows=!0;let a=[kd,kd,em];this.kinds=a.map((o,l)=>{let c=o(l+1,0),h=o(l+1,1),d=l===2,u=d?n.leafCard:n.needle,f=d?n.aspenBark:n.bark,p=sm(e,[[c.fol,d?s.leaf:s.frond],[c.trunk,f.map]],c,d?[130,130,120]:[40,52,30]),y=(w,x,S,I)=>{let _=new hs(w,x,S);return _.count=0,_.frustumCulled=!1,_.castShadow=I,_.receiveShadow=!0,_.instanceColor=new Ti(new Float32Array(S*3),3),t.add(_),_},g=(w,x,S,I)=>{let _=new hs(x,S,1);return _.instanceMatrix=w.instanceMatrix,_.count=0,_.frustumCulled=!1,_.castShadow=I,_.receiveShadow=!0,t.add(_),_},m=r.treeHi,v=r.treeLo,b=y(c.fol,u,m,!0),M=y(h.fol,u,v,!0),T=new en(c.R*2,c.H+.3);return T.translate(0,(c.H-.3)/2,0),{sets:[b,M],extra:[g(b,c.trunk,f,!0),g(M,h.trunk,f,!0)],bbG:T,bbM:n.billboard(p,d)}})}buildCell(t,e){let n=t*kn,s=e*kn,r=this.Q.treeStep,a=t*73856093^e*19349663,o=[],l={},c=0;for(let u=s;u<s+kn;u+=r)for(let f=n;f<n+kn;f+=r){c++;let p=$e(a+c,1),y=$e(a+c,2),g=$e(a+c,3),m=f+p*r,v=u+y*r,b=va(m,v);if(g>b)continue;let M=Nn(m,v,l);if(l.d<an/2+5.5+p*4||l.lake&&M<l.lake.level+1.3)continue;let T=Vs(m,v),w=1-xe(T-60,T+5,M);if(g>b*w)continue;let x=Nn(m+2.5,v,{})-M,S=Nn(m,v+2.5,{})-M;if(Math.hypot(x,S)/2.5>.95-g*.35||zn(v,50).some(tt=>Math.hypot(tt.x-m,tt.z-v)<23))continue;let _=$e(a+c,4),R=$e(a+c,5),P=_<.24?.35+R*.3:1,C=xe(.15,.55,Fo(m,v)),N=R<C*(.85-Ki(v)*.45)*(.4+.6*w),O=(.72+_*.62)*P*(.55+.45*w),U=O*(.88+y*.3),z=gs(v),Y=Math.min(1,Math.max(0,z*1.25+(p-.5)*.55)),W,$=.8+R*.42;if(N){let tt=[.23,.34,.075],ft=[.86,.5,.075],Tt=[.72,.24,.045],q=Math.max(0,Y-.82)*2.5;W=tt.map((lt,pt)=>{let zt=lt+(ft[pt]-lt)*Y;return(zt+(Tt[pt]-zt)*q)*$})}else W=[$*(.95+p*.18),$,$*(.82+y*.3)];o.push({x:m,y:M-.12,z:v,s:O,sy:U,a:p*6.283,k:N?2:y<.5?0:1,c:W,r:.32*O})}o.bb=[];let h=n+kn/2,d=s+kn/2;for(let u=0;u<3;u++){let f=o.filter(M=>M.k===u);if(!f.length)continue;let p=this.kinds[u],y=new hs(p.bbG,p.bbM,f.length),g=y.instanceMatrix.array,m=new Float32Array(f.length*3),v=1e9,b=-1e9;f.forEach((M,T)=>{let w=T*16;g[w]=g[w+10]=M.s,g[w+5]=M.sy,g[w+12]=M.x-h,g[w+13]=M.y,g[w+14]=M.z-d,g[w+15]=1,m.set(M.c,T*3),v=Math.min(v,M.y),b=Math.max(b,M.y+16)}),y.instanceColor=new Ti(m,3),y.position.set(h,0,d),y.boundingSphere=new di(new L(0,(v+b)/2,0),Math.hypot(kn*.72,(b-v)/2+3)),this.scene.add(y),o.bb.push(y)}return o}update(t,e){let n=this.Q,s=Math.ceil(n.treeFar/kn),r=Math.floor(t.x/kn),a=Math.floor(t.z/kn),o=performance.now();if(this.lcx!==r||this.lcz!==a||!this.jobs){this.lcx=r,this.lcz=a,this.jobs=[];for(let c=-s;c<=s;c++)for(let h=-s;h<=s;h++){let d=r+h+","+(a+c);this.cells.has(d)||this.jobs.push([h*h+c*c,d,r+h,a+c])}this.jobs.sort((c,h)=>h[0]-c[0]);for(let c of this.cells.keys()){let[h,d]=c.split(",").map(Number);if(Math.abs(h-r)>s+1||Math.abs(d-a)>s+1){for(let u of this.cells.get(c).bb)this.scene.remove(u),u.dispose();this.cells.delete(c)}}}for(;this.jobs.length&&performance.now()-o<e;){let c=this.jobs.pop();this.cells.set(c[1],this.buildCell(c[2],c[3])),this.dirty=!0}let l=performance.now();return(t.distanceTo(this.last)>7||this.dirty&&l-(this.lastT||0)>400)&&(this.lastT=l,this.last.copy(t),this.dirty=!1,this.sort(t)),this.jobs.length}sort(t){let e=this.Q,n=this.kinds.map(()=>[0,0]),s=e.lod0**2,r=e.lod1**2;Ge.uForest.value.set(t.x,t.z,e.lod1,e.treeFar);let a=[...this.cells.entries()].map(([o,l])=>{let[c,h]=o.split(",").map(Number);return[Math.hypot((c+.5)*kn-t.x,(h+.5)*kn-t.z),l]}).filter(o=>o[0]<e.lod1+kn*.72).sort((o,l)=>o[0]-l[0]);for(let[,o]of a)for(let l of o){let c=l.x-t.x,h=l.z-t.z,d=c*c+h*h;if(d>=r)continue;let u=d<s?0:1,f=this.kinds[l.k],p=n[l.k];for(;u<1&&p[u]>=f.sets[u].instanceMatrix.count;)u++;let y=f.sets[u],g=p[u];if(g>=y.instanceMatrix.count)continue;p[u]++;let m=y.instanceMatrix.array,v=g*16,b=Math.cos(l.a)*l.s,M=Math.sin(l.a)*l.s;m[v]=b,m[v+1]=0,m[v+2]=-M,m[v+8]=M,m[v+9]=0,m[v+10]=b,m[v+3]=0,m[v+4]=0,m[v+5]=l.sy,m[v+6]=0,m[v+7]=0,m[v+11]=0,m[v+12]=l.x,m[v+13]=l.y,m[v+14]=l.z,m[v+15]=1;let T=y.instanceColor.array;T[g*3]=l.c[0],T[g*3+1]=l.c[1],T[g*3+2]=l.c[2]}this.kinds.forEach((o,l)=>o.sets.forEach((c,h)=>{c.count=n[l][h],o.extra[h]&&(o.extra[h].count=n[l][h]);for(let d of[c.instanceMatrix,c.instanceColor])d.clearUpdateRanges(),d.addUpdateRange(0,n[l][h]*d.itemSize),d.needsUpdate=!0;c.visible=n[l][h]>0,o.extra[h]&&(o.extra[h].visible=c.visible)})),this.total=n}near(t,e,n){let s=Math.floor(t/kn),r=Math.floor(e/kn);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.cells.get(s+o+","+(r+a));if(l)for(let c of l){let h=c.x-t,d=c.z-e;h*h+d*d<36&&n(c.x,c.z,c.r)}}}};var Zn=200,bh=class{constructor(t,e,n,s){this.scene=t,this.mats=e,this.Q=n,this.chunks=new Map,this.roads=new Map,this.details=new Map,this.placeObjs=new Map,this.lakeObjs=new Map,this.queue=[],this.center=new L,this.geo={rocks:[0,1,2,3].map(r=>Oo(r*7.1+1)),bush:[1,2].map(nm)},this.forest=new Mh(t,s,e,e.ft,n),this.grass=new mh(t,n,e.packed),this.horizon=new gh(t,e.terrain,(n.ring+.05)*Zn),e.uTreeFar.value=n.treeFar,this.group=new ue,t.add(this.group),this.tmpI={}}lodFor(t){return t<=1?this.Q.seg:t<=3?50:34}buildTerrain(...t){let e=this.genTerrain(...t),n;do n=e.next();while(!n.done);return n.value}*genTerrain(t,e,n){let s=Zn/n,r=n+1,a=t*Zn,o=e*Zn,l=n+5,c=new Float32Array(l*l),h={},d=new Float32Array(l*l),u=new Array(l*l);for(let _=0;_<l;_++){_&7||(yield);for(let R=0;R<l;R++){let P=a+(R-2)*s,C=o+(_-2)*s,N=_*l+R;c[N]=Nn(P,C,h),d[N]=h.d,u[N]=h.lake}}let f=4*r,p=r*r+f,y=new Float32Array(p*3),g=new Float32Array(p*3),m=new Float32Array(p*4),v=new Float32Array(p*4),b=new L,M={d:0,lake:null};for(let _=0;_<r;_++){_&7||(yield);for(let R=0;R<r;R++){let P=(_+2)*l+(R+2),C=_*r+R,N=a+R*s,O=o+_*s,U=c[P],z=d[P];b.set(c[P-1]-c[P+1],2*s,c[P-l]-c[P+l]).normalize();let Y=1-b.y;M.d=z,M.lake=u[P],Gd(N,O,U,M,Y,m,v,C);let W=(c[P-2]+c[P+2]+c[P-2*l]+c[P+2*l])*.25;v[C*4+1]=Math.max(.45,Math.min(1.1,1+(U-W)*.12/s))*(1-m[C*4]*.4),y[C*3]=R*s,y[C*3+1]=U,y[C*3+2]=_*s,g[C*3]=b.x,g[C*3+1]=b.y,g[C*3+2]=b.z}}yield;let T=[];for(let _=0;_<n;_++)for(let R=0;R<n;R++){let P=_*r+R,C=P+1,N=P+r,O=N+1;T.push(P,N,C,C,N,O)}let w=[[...Array(r).keys()].map(_=>_),[...Array(r).keys()].map(_=>(r-1)*r+_),[...Array(r).keys()].map(_=>_*r),[...Array(r).keys()].map(_=>_*r+r-1)],x=r*r;w.forEach((_,R)=>{let P=x;for(let C of _)y.set([y[C*3],y[C*3+1]-6,y[C*3+2]],x*3),g.set(g.subarray(C*3,C*3+3),x*3),m.set(m.subarray(C*4,C*4+4),x*4),v.set(v.subarray(C*4,C*4+4),x*4),x++;for(let C=0;C<_.length-1;C++){let N=_[C],O=_[C+1],U=P+C,z=P+C+1;T.push(N,O,U,O,z,U,N,U,O,O,U,z)}});let S=new de;S.setAttribute("position",new _e(y,3)),S.setAttribute("normal",new _e(g,3)),S.setAttribute("aA",new _e(m,4)),S.setAttribute("aG",new _e(v,4)),S.setIndex(T),S.computeBoundingSphere();let I=new oe(S,this.mats.terrain);return I.position.set(a,0,o),I.receiveShadow=!0,I.castShadow=n>=60||n===this.Q.seg,I}buildRoad(t,e){let n=t*Zn,s=Math.round(Zn/e)+1,r=an,a=[-r/2-1.6,-r/2,r/2,r/2+1.6],o=[-.21,0,1,1.21],l=[-.22,.06,.06,-.22],c=[],h=[],d=[],u=[],f=[],p=En(n);for(let m=0;m<s;m++){let v=n+m*e,b=En(v),M=Ji(v),T=_r(v),w=Math.hypot(T,1),x=1/w,S=-T/w,I=Dd(v)/2;for(let _=0;_<4;_++){c.push(b+x*a[_]-p,M+l[_],v+S*a[_]-n);let R=new L(0,1,-I).normalize();u.push(R.x,R.y,R.z),h.push(a[_]/3.5,v/3.5),d.push(o[_],v)}}for(let m=0;m<s-1;m++)for(let v=0;v<3;v++){let b=m*4+v,M=b+1,T=b+4,w=T+1;f.push(b,T,M,M,T,w)}let y=new de;y.setAttribute("position",new Gt(c,3)),y.setAttribute("normal",new Gt(u,3)),y.setAttribute("uv",new Gt(h,2)),y.setAttribute("aRoad",new Gt(d,2)),y.setIndex(f),y.computeBoundingSphere();let g=new oe(y,this.mats.road);return g.position.set(p,0,n),g.receiveShadow=!0,g.renderOrder=1,g.material.polygonOffset=!0,g.material.polygonOffsetFactor=-2,g.material.polygonOffsetUnits=-2,g}buildDetail(t,e){let n=t*Zn,s=e*Zn,r={},a=t*73856093^e*19349663^20979,o=[[],[],[],[]],l=[[],[]],c=[[],[]],h=[],d=5.5,u=new pe,f=new Wn,p=new Qn,y=new L,g=new L,m=0;for(let T=s;T<s+Zn;T+=d)for(let w=n;w<n+Zn;w+=d){m++;let x=$e(a+m,3);if(x<.62)continue;let S=$e(a+m,1),I=$e(a+m,2),_=$e(a+m,4),R=w+S*d,P=T+I*d,C=Nn(R,P,r);if(r.d<an/2+4.2||r.lake&&C<r.lake.level-.5||zn(P,50).some(U=>Math.hypot(U.x-R,U.z-P)<21))continue;let N=Vs(R,P),O=Fo(R*2.3+90,P*2.3);if(x>.955-xe(N-60,N+60,C)*.12-(O>.45?.05:0)){let U=.16+Math.pow(_,4)*2.1;p.set((S-.5)*.5,I*6.28,(_-.5)*.5),f.setFromEuler(p),y.set(U*(.8+S*.6),U*(.75+I*.4),U*(.8+I*.5)),g.set(R-n,C-.08*U,P-s),o[m&3].push(u.compose(g,f,y).clone()),U>.8&&h.push(R,P,U*.85)}else if(C<N&&!(r.lake&&C<r.lake.level+.7)&&O>.05-(x-.62)){let U=.55+_*1;p.set(0,S*6.28,0),f.setFromEuler(p),y.set(U*1.1,U*(.7+I*.5),U*1.1),g.set(R-n,C-.06,P-s),l[m&1].push(u.compose(g,f,y).clone());let z=.75+I*.5,Y=Math.min(1,gs(P)*_*1.6);c[m&1].push([(.13+.42*Y)*z,(.185+.02*Y)*z,.05*z])}}let v=new ue,b=new Et;v.position.set(n,0,s);let M=(T,w,x,S)=>{if(!x.length)return;let I=new hs(T,w,x.length);x.forEach((_,R)=>{I.setMatrixAt(R,_),S&&I.setColorAt(R,b.setRGB(...S[R]))}),I.castShadow=I.receiveShadow=!0,I.computeBoundingSphere(),v.add(I)};return o.forEach((T,w)=>M(this.geo.rocks[w],this.mats.rock,T)),l.forEach((T,w)=>M(this.geo.bush[w],this.mats.shrub,T,c[w])),v.userData.obst=new Float32Array(h),v}update(t,e=6){let n=Math.floor(t.x/Zn),s=Math.floor(t.z/Zn),r=this.Q.ring,a=this.Q.detailRing,o=new Map;for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++){let p=Math.max(Math.abs(f),Math.abs(u));p>r||o.set(n+f+","+(s+u),{cx:n+f,cz:s+u,seg:this.lodFor(p),ring:p})}let l=performance.now(),c=[];for(let[u,f]of o){let p=this.chunks.get(u);(!p||p.seg!==f.seg)&&c.push(["t",u,f])}for(let u=-r;u<=r;u++){let f=s+u,p=Math.abs(u)<=1?1.25:Math.abs(u)<=3?4:10,y=this.roads.get(f);(!y||y.step!==p)&&c.push(["r",f,p])}for(let u=-a;u<=a;u++)for(let f=-a;f<=a;f++){let p=n+f+","+(s+u);this.details.has(p)||c.push(["d",p,{cx:n+f,cz:s+u,ring:Math.max(Math.abs(f),Math.abs(u))}])}c.sort((u,f)=>(u[0]==="r"?Math.abs(u[1]-s)-1.5:u[2].ring)-(f[0]==="r"?Math.abs(f[1]-s)-1.5:f[2].ring));for(let u of c){if(performance.now()-l>e)break;if(u[0]==="t"){let f=u[1]+":"+u[2].seg;(!this.cur||this.cur.id!==f)&&(this.cur={id:f,g:this.genTerrain(u[2].cx,u[2].cz,u[2].seg)});let p;do p=this.cur.g.next();while(!p.done&&performance.now()-l<e);if(!p.done)break;this.cur=null;let y=this.chunks.get(u[1]),g=p.value;this.group.add(g),y&&(this.group.remove(y.mesh),y.mesh.geometry.dispose()),this.chunks.set(u[1],{mesh:g,seg:u[2].seg})}else if(u[0]==="r"){let f=this.roads.get(u[1]),p=this.buildRoad(u[1],u[2]);this.group.add(p),f&&(this.group.remove(f.mesh),f.mesh.geometry.dispose()),this.roads.set(u[1],{mesh:p,step:u[2]})}else{let f=this.buildDetail(u[2].cx,u[2].cz);this.group.add(f),this.details.set(u[1],f)}}for(let[u,f]of this.chunks)o.has(u)||(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.chunks.delete(u));for(let[u,f]of this.roads)Math.abs(u-s)>r&&(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.roads.delete(u));for(let[u,f]of this.details){let[p,y]=u.split(",").map(Number);Math.max(Math.abs(p-n),Math.abs(y-s))>a+1&&(this.group.remove(f),f.traverse(g=>g.isInstancedMesh&&g.dispose()),this.details.delete(u))}let h=Math.max(0,e-(performance.now()-l)),d=this.forest.update(t,Math.max(1.5,h))+this.horizon.update(t,c.length?1:Math.max(1.5,h*.5));this.grass.update(t);for(let u of zn(t.z,1400))if(!this.placeObjs.has(u.id)){let f=u.type==="outpost"?um(u,this.mats):u.type==="camp"?dm(u,this.mats):fm(u,this.mats);f.position.set(u.x,u.y-.2,u.z),f.rotation.y=Math.atan2(-u.nx,-u.nz),f.userData.place=u,this.scene.add(f),this.placeObjs.set(u.id,f)}for(let[u,f]of this.placeObjs)Math.abs(f.userData.place.rz-t.z)>1700&&(this.scene.remove(f),this.placeObjs.delete(u));for(let u of xs(t.z,1500))if(!this.lakeObjs.has(u.id)){let f=new oe(new Ri(u.rad+80,64).rotateX(-Math.PI/2),this.mats.lakeFar);f.position.set(u.xc,u.level,u.zc),f.userData.lake=u,this.scene.add(f),this.lakeObjs.set(u.id,f)}for(let[u,f]of this.lakeObjs)Math.abs(f.userData.lake.zc-t.z)>1700&&(this.scene.remove(f),f.geometry.dispose(),this.lakeObjs.delete(u));return c.length+d}obstaclesNear(t,e,n){this.forest.near(t,e,n);let s=Math.floor(t/Zn),r=Math.floor(e/Zn);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.details.get(s+o+","+(r+a));if(!l)continue;let c=l.userData.obst;for(let h=0;h<c.length;h+=3){let d=c[h]-t,u=c[h+1]-e;d*d+u*u<36&&n(c[h],c[h+1],c[h+2])}}}nightLights(t){for(let e of this.placeObjs.values())e.userData.night&&e.userData.night.forEach(n=>n.intensity=t?18:0)}};var zo=new L;function mi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(t),zo[n]=0,zo.normalize();let c=.5*a/(a+o),h=1-zo.angleTo(i)/l;return Math.sign(zo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ma=class i extends Ne{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new L,g=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),f[v+0]=mi(y,c,"z","y",r,n),f[v+1]=1-mi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-mi(y,c,"z","y",r,n),f[v+1]=1-mi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-mi(y,c,"x","z",r,t),f[v+1]=mi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-mi(y,c,"x","z",r,t),f[v+1]=1-mi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-mi(y,c,"x","y",r,t),f[v+1]=1-mi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=mi(y,c,"x","y",r,t),f[v+1]=1-mi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var wh=[[1.7,.44],[-1.75,.44]],Zd=.545,ys=[[-2.8,2.585],[-2.55,2.655],[-1.4,2.7],[.3,2.69],[.86,2.63],[1.1,2.5],[1.78,1.565],[1.93,1.475],[2.4,1.395],[2.72,1.31],[2.93,1.17]];function CM(i){for(let t=1;t<ys.length;t++)if(i<=ys[t][0]){let e=ys[t-1],n=ys[t],s=ys[Math.max(0,t-2)],r=ys[Math.min(ys.length-1,t+1)],a=Math.max(0,(i-e[0])/(n[0]-e[0])),o=n[0]-e[0],l=(n[1]-s[1])/Math.max(.01,n[0]-s[0])*o*.6,c=(r[1]-e[1])/Math.max(.01,r[0]-e[0])*o*.6,h=a*a,d=h*a;return(2*d-3*h+1)*e[1]+(d-2*h+a)*l+(-2*d+3*h)*n[1]+(d-h)*c}return ys[ys.length-1][1]}var Li=(i,t,e,n,s,r,a)=>{let o=Math.abs(i-(e+s)/2)-(s-e)/2+a,l=Math.abs(t-(n+r)/2)-(r-n)/2+a;return Math.hypot(Math.max(o,0),Math.max(l,0))+Math.min(Math.max(o,l),0)-a},_s=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function pm(){let t=new Ne(2,2,2,22,60,190);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=_h(t,1e-5),n=e.attributes.position,s=.44,r=[.985,1.1,2.83],a=.155,o=c=>Math.sign(c)*(1-Math.pow(1-Math.abs(c),1.35));for(let c=0;c<n.count;c++){let h=[o(n.getX(c))*r[0],n.getY(c)*r[1],n.getZ(c)*r[2]],d=h.map((x,S)=>Math.max(-(r[S]-a),Math.min(r[S]-a,x))),u=h.map((x,S)=>x-d[S]),f=Math.hypot(...u)||1,[p,y,g]=d.map((x,S)=>x+u[S]/f*a);g+=.07;let m=(y/r[1]+1)/2,v=CM(g),b=s+m*(v-s),M=Math.sign(p),T=_s(.8,.97,Math.abs(p));p*=1-.105*Math.pow(Math.max(0,(b-1.34)/1.35),1.45),p*=1-.03*Math.pow(Math.max(0,(.95-b)/.5),2),p*=1-.105*Math.pow(xe(1.95,3,g),1.5);let w=Math.min(...wh.map(x=>Math.hypot(g-x[0],b-x[1])));p-=M*T*.013*_s(.015,-.03,Li(g,b,-2.45,.76,1.04,1.2,.08))*_s(.74,.86,w),p+=M*T*.034*_s(.8,.585,w)*_s(.4,.7,b),g>2.4&&(g+=.085*(1-(p/.99)**2)*xe(2.4,2.9,g)-.06*xe(.95,1.35,b)*xe(2.5,2.9,g)),g<-2.4&&(g-=.03*(1-(p/.99)**2)-.05*xe(1.4,2.6,b)),g>1.85&&m>.6?n.setXYZ(c,p,b+.022*_s(.62,.5,Math.abs(p))*_s(1.88,2.1,g)*_s(2.95,2.6,g)*_s(.85,1,m),g):n.setXYZ(c,p,b,g)}e.computeVertexNormals();let l=new Float32Array(n.count*2);for(let c=0;c<n.count;c++)l[c*2]=(n.getZ(c)+n.getX(c))*.8,l[c*2+1]=n.getY(c)*.8;return e.setAttribute("uv",new _e(l,2)),e.setAttribute("op",n.clone()),e.setAttribute("on",e.attributes.normal.clone()),e}function wr(i,t){let e=i.attributes.op,n=i.index.array,s=[];for(let a=0;a<n.length;a+=3){let[o,l,c]=[n[a],n[a+1],n[a+2]];t((e.getX(o)+e.getX(l)+e.getX(c))/3,(e.getY(o)+e.getY(l)+e.getY(c))/3,(e.getZ(o)+e.getZ(l)+e.getZ(c))/3)&&s.push(o,l,c)}let r=new de;for(let a in i.attributes)r.setAttribute(a,i.attributes[a]);return r.setIndex(s),r}function ba(i,t){let e=new de;for(let r in i.attributes)e.setAttribute(r,i.attributes[r]);let n=i.attributes.position.clone(),s=i.attributes.normal;for(let r=0;r<n.count;r++)n.setXYZ(r,n.getX(r)-s.getX(r)*t,n.getY(r)-s.getY(r)*t,n.getZ(r)-s.getZ(r)*t);return e.setAttribute("position",n),e.setIndex(i.index),e}var PM=(i,t,e)=>(i-e)*.836+(t-1.5)*.549,gi={cab:(i,t)=>Math.max(Li(i,t,.54,1.5,1.8,2.35,.09),PM(i,t,1.705)),mid:(i,t)=>Li(i,t,-.78,1.52,.34,2.33,.1),rear:(i,t)=>Li(i,t,-2.36,1.52,-1.02,2.33,.1),door:(i,t)=>Li(i,t,-.9,.56,.42,2.44,.09),screen:(i,t)=>Li(i,t,-.84,1.62,.84,2.45,.1),back:(i,t)=>Li(i,t,.1,1.52,.77,2.28,.08),lamp:(i,t)=>Math.max(Li(i,t,.49,.905,.835,1.125,.055),0),grille:(i,t)=>Li(i,t,-.445,.905,.445,1.125,.05),intake:(i,t)=>Li(i,t,-.5,.52,.5,.68,.04)};gi.lamp=(i,t)=>Li(i,t,.49,.905,.835,1.125,.055);var mm=`
float sdR( vec2 p, vec2 a, vec2 b, float r ) { vec2 c = ( a + b ) * 0.5, h = ( b - a ) * 0.5 - r; vec2 q = abs( p - c ) - h; return length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - r; }
float lnz( float d, float w ) { float a = fwidth( d ) * 0.8; return 1.0 - smoothstep( w - a, w + a, abs( d ) ); }
float fil( float d ) { float a = fwidth( d ) * 0.7 + 1e-5; return 1.0 - smoothstep( -a, a, d ); }
float rSide, rFront, rRear, rArch, rGlass, rLamp, rGrl, rDoor, rTint, rTail;
void regions( vec3 p, vec3 n ) {
  float sx = abs( p.x ); vec2 s = p.zy;
  rSide = step( 0.62, abs( n.x ) ); rFront = step( 0.30, n.z ) * ( 1.0 - rSide ); rRear = step( 0.5, -n.z ) * ( 1.0 - rSide );
  rArch = min( length( s - vec2( 1.70, 0.44 ) ), length( s - vec2( -1.75, 0.44 ) ) ) + step( sx, 0.6 ) * 9.0;
  rGlass = 9.0; rLamp = 9.0; rGrl = 9.0; rDoor = 9.0; rTint = 0.0; rTail = 9.0;
  if ( rSide > 0.5 ) {
    float cab = max( sdR( s, vec2( 0.54, 1.50 ), vec2( 1.80, 2.35 ), 0.09 ), ( s.x - 1.705 ) * 0.836 + ( s.y - 1.50 ) * 0.549 );
    rGlass = min( cab, min( sdR( s, vec2( -0.78, 1.52 ), vec2( 0.34, 2.33 ), 0.10 ), sdR( s, vec2( -2.36, 1.52 ), vec2( -1.02, 2.33 ), 0.10 ) ) );
    rTint = step( s.x, 0.42 );
    if ( p.x < 0.0 ) rDoor = sdR( s, vec2( -0.90, 0.56 ), vec2( 0.42, 2.44 ), 0.09 );
  }
  if ( rFront > 0.5 && p.z < 2.0 && p.z > 0.5 ) rGlass = sdR( p.xy, vec2( -0.84, 1.62 ), vec2( 0.84, 2.45 ), 0.10 );
  if ( p.z > 2.55 ) { rLamp = sdR( vec2( sx, p.y ), vec2( 0.49, 0.905 ), vec2( 0.835, 1.125 ), 0.055 ); rGrl = min( sdR( p.xy, vec2( -0.445, 0.905 ), vec2( 0.445, 1.125 ), 0.05 ), sdR( p.xy, vec2( -0.50, 0.52 ), vec2( 0.50, 0.68 ), 0.04 ) ); }
  if ( rRear > 0.5 ) { rGlass = sdR( vec2( sx, p.y ), vec2( 0.10, 1.52 ), vec2( 0.77, 2.28 ), 0.08 ); rTint = 1.0; }
  if ( p.z < -2.55 ) rTail = sdR( vec2( sx, p.y ), vec2( 0.845, 0.86 ), vec2( 0.96, 1.46 ), 0.03 );
}`,qd=new L,Yd=new L,Sh=class{constructor(t){let e=this.S=90,n=this.y0=.4,s=this.k=e/2.4,r=this.P=t.attributes.position.array,a=this.ix=t.index.array;this.N=t.attributes.normal.array,this.b=Array.from({length:e},()=>[]);for(let o=0;o<a.length;o+=3){let l=r[a[o]*3+1],c=r[a[o+1]*3+1],h=r[a[o+2]*3+1],d=Math.max(0,(Math.min(l,c,h)-n)*s|0),u=Math.min(e-1,(Math.max(l,c,h)-n)*s|0);for(let f=d;f<=u;f++)this.b[f].push(o)}}side(t,e){return this.hit(qd.set(3,e,t),Yd.set(-1,0,0))}front(t,e){return this.hit(qd.set(t,e,5),Yd.set(0,0,-1))}back(t,e){return this.hit(qd.set(t,e,-5),Yd.set(0,0,1))}hit(t,e){let{P:n,N:s,ix:r}=this,a=this.b[Math.max(0,Math.min(this.S-1,(t.y-this.y0)*this.k|0))],o=1e9,l=-1,c=0,h=0;for(let g of a){let m=r[g]*3,v=r[g+1]*3,b=r[g+2]*3,M=n[m],T=n[m+1],w=n[m+2],x=n[v]-M,S=n[v+1]-T,I=n[v+2]-w,_=n[b]-M,R=n[b+1]-T,P=n[b+2]-w,C=-e.z*R,N=e.z*_-e.x*P,O=e.x*R,U=x*C+S*N+I*O;if(Math.abs(U)<1e-12)continue;let z=t.x-M,Y=t.y-T,W=t.z-w,$=(z*C+Y*N+W*O)/U;if($<-1e-6||$>1.000001)continue;let tt=Y*I-W*S,ft=W*x-z*I,Tt=z*S-Y*x,q=(e.x*tt+e.z*Tt)/U;if(q<-1e-6||$+q>1.000001)continue;let lt=(_*tt+R*ft+P*Tt)/U;lt>0&&lt<o&&(o=lt,l=g,c=$,h=q)}if(l<0)return null;let d=r[l]*3,u=r[l+1]*3,f=r[l+2]*3,p=1-c-h,y=new L(s[d]*p+s[u]*c+s[f]*h,s[d+1]*p+s[u+1]*c+s[f+1]*h,s[d+2]*p+s[u+2]*c+s[f+2]*h).normalize();return y.dot(e)>0&&y.negate(),{p:new L(t.x+e.x*o,t.y,t.z+e.z*o),n:y}}};function Eh(i,t,e,n=96,s=0){let r=[];for(let c=0;c<360;c++){let h=c/360*Math.PI*2,d=Math.cos(h),u=Math.sin(h),f=0,p=2.5;for(let y=0;y<26;y++){let g=(f+p)/2;i(t+d*g,e+u*g)<s?f=g:p=g}r.push([t+d*f,e+u*f])}let a=[0];for(let c=1;c<=360;c++)a.push(a[c-1]+Math.hypot(r[c%360][0]-r[c-1][0],r[c%360][1]-r[c-1][1]));let o=[],l=0;for(let c=0;c<n;c++){let h=c/n*a[360];for(;a[l+1]<h;)l++;let d=(h-a[l])/Math.max(1e-9,a[l+1]-a[l]),u=r[l],f=r[(l+1)%360];o.push([u[0]+(f[0]-u[0])*d,u[1]+(f[1]-u[1])*d])}return o}function $n(i,t,e=!0){let n=i.length,s=t.length,r=[],a=[],o=new L,l=new L,c=new L;for(let d=0;d<n;d++){let u=i[e?(d+n-1)%n:Math.max(0,d-1)].p,f=i[e?(d+1)%n:Math.min(n-1,d+1)].p,p=i[d];o.subVectors(f,u).normalize(),l.crossVectors(o,p.n).normalize();for(let[y,g]of t)c.copy(p.p).addScaledVector(l,y).addScaledVector(p.n,g),r.push(c.x,c.y,c.z)}for(let d=0;d<(e?n:n-1);d++)for(let u=0;u<s;u++){let f=d*s+u,p=d*s+(u+1)%s,y=(d+1)%n*s+u,g=(d+1)%n*s+(u+1)%s;a.push(f,p,y,y,p,g)}let h=new de;return h.setAttribute("position",new Gt(r,3)),h.setIndex(a),h.computeVertexNormals(),h}function Er(i){let t=i.clone(),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++)e.setX(s,-e.getX(s)),n&&n.setX(s,-n.getX(s));if(t.index){let s=t.index.array;for(let r=0;r<s.length;r+=3){let a=s[r];s[r]=s[r+1],s[r+1]=a}}else for(let s in t.attributes){let r=t.attributes[s],a=r.itemSize,o=r.array;for(let l=0;l<r.count;l+=3)for(let c=0;c<a;c++){let h=o[l*a+c];o[l*a+c]=o[(l+1)*a+c],o[(l+1)*a+c]=h}}return t}var Tr={uVanInv:{value:new pe},uLamp:{value:0},uDoorO:{value:0},uWoodC:{value:1},uDash:{value:0}},IM=`
uniform float uLamp; uniform float uDoorO; uniform float uDash; varying vec3 vCP; uniform mat4 uVanInv;
float win( vec3 p, vec3 n, vec3 c, vec3 w, float a ) { vec3 L = c - p; float d2 = dot( L, L ), d = sqrt( d2 ); L /= d; return a * max( dot( n, L ) * 0.85 + 0.15, 0.0 ) * max( -dot( w, L ) * 0.9 + 0.1, 0.0 ) / ( 3.1416 * d2 + a ); }
float daylight( vec3 p, vec3 n ) {
  float e = win( p, n, vec3( 0.0, 2.02, 1.46 ), vec3( 0.0, -0.55, -0.83 ), 1.5 );
  e += win( p, n, vec3( 0.93, 1.92, 1.1 ), vec3( -1.0, 0.0, 0.0 ), 0.75 ) + win( p, n, vec3( -0.93, 1.92, 1.1 ), vec3( 1.0, 0.0, 0.0 ), 0.75 );
  e += win( p, n, vec3( 0.93, 1.92, -0.22 ), vec3( -1.0, 0.0, 0.0 ), 0.85 ) + win( p, n, vec3( -0.93, mix( 1.92, 1.5, uDoorO ), -0.23 ), vec3( 1.0, 0.0, 0.0 ), mix( 0.85, 2.4, uDoorO ) );
  e += win( p, n, vec3( 0.92, 1.92, -1.69 ), vec3( -1.0, 0.0, 0.0 ), 0.95 ) + win( p, n, vec3( -0.92, 1.92, -1.69 ), vec3( 1.0, 0.0, 0.0 ), 0.95 * ( 1.0 - uDoorO * 0.6 ) );
  e += win( p, n, vec3( 0.0, 1.9, -2.8 ), vec3( 0.0, 0.0, 1.0 ), 1.0 );
  return min( e * 1.35 + 0.07, 1.0 );
}
float lampAt( vec3 p, vec3 n ) { float e = 0.0; for ( int i = 0; i < 4; i ++ ) { vec3 L = vec3( 0.0, 2.55, 0.25 - float( i ) * 0.85 ) - p; float d2 = dot( L, L ); e += ( max( dot( n, L ) / sqrt( d2 ), 0.0 ) * 0.8 + 0.16 ) / ( d2 + 0.25 ); } return e * 0.25; }`;function jd(i,t){let e=t||(()=>{});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,Tr),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCP; uniform mat4 uVanInv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCP = ( uVanInv * modelMatrix * vec4( position, 1.0 ) ).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+IM).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      {
        vec3 cn = normalize( mat3( uVanInv ) * inverseTransformDirection( normal, viewMatrix ) );
        float e = daylight( vCP, cn ), l = lampAt( vCP, cn ) * uLamp;
        vec3 idc = max( diffuseColor.rgb, vec3( 0.004 ) ), ir = reflectedLight.indirectDiffuse / idc; reflectedLight.indirectDiffuse = diffuseColor.rgb * mix( vec3( dot( ir, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.06, 1.0, 0.90 ), ir, 0.35 ) * e; reflectedLight.indirectSpecular = mix( vec3( dot( reflectedLight.indirectSpecular, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.04, 1.0, 0.93 ), reflectedLight.indirectSpecular, 0.25 ) * e * 0.8;
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.0, 0.72, 0.42 ) * l;
        reflectedLight.indirectSpecular += vec3( 1.0, 0.72, 0.42 ) * l * 0.03 * ( 1.0 - roughnessFactor );
      }`),e(n)},i.customProgramCacheKey=()=>"cabin"+(t?t.toString().length:0),i}var Sa=L,LM=new pe,Nw=new Wn,gm=new Qn,Fw=new Sa(1,1,1),Kd=class{constructor(t){this.m=t,this.g={},this.n=0}add(t,e,n=0,s=0,r=0,a={}){var p;let o=e.index?e.toNonIndexed():e.clone();o.clearGroups(),a.rot&&(gm.set(...a.rot),o.applyMatrix4(LM.makeRotationFromEuler(gm))),o.translate(n,s,r);let l=o.attributes.position.count,c=o.attributes.position,h=o.attributes.normal,d=++this.n*.618%1;if(!a.uv){let y=new Float32Array(l*2),g=a.grain||"z",m=a.scale||1;for(let v=0;v<l;v++){let b=[c.getX(v),c.getY(v),c.getZ(v)],M=[Math.abs(h.getX(v)),Math.abs(h.getY(v)),Math.abs(h.getZ(v))],T=M[0]>M[1]&&M[0]>M[2]?0:M[1]>M[2]?1:2,w=[0,1,2].filter(_=>_!==T),x="xyz".indexOf(g),S=w.includes(x)?x:w[0],I=w.find(_=>_!==S);y[v*2]=b[S]*m+d*7.3,y[v*2+1]=b[I]*m+d*3.1}o.setAttribute("uv",new _e(y,2))}let u=new Et(a.c??16777215);a.vary&&u.multiplyScalar(1+(d-.5)*a.vary);let f=new Float32Array(l*3);for(let y=0;y<l;y++)f[y*3]=u.r,f[y*3+1]=u.g,f[y*3+2]=u.b;o.setAttribute("color",new _e(f,3));for(let y of Object.keys(o.attributes))["position","normal","uv","color"].includes(y)||o.deleteAttribute(y);return((p=this.g)[t]||(p[t]=[])).push(o),this}box(t,e,n,s,r,a,o,l={}){let c=Math.min(l.r??.008,Math.min(e,n,s)*.49);return this.add(t,new Ma(e,n,s,l.s??1,c),r,a,o,l)}cyl(t,e,n,s,r,a,o,l={}){return this.add(t,new He(e,n,s,l.seg??20),r,a,o,l)}lathe(t,e,n,s,r,a={}){return this.add(t,new Ls(e.map(o=>new rt(o[0],o[1])),a.seg??28),n,s,r,a)}tube(t,e,n,s={}){return this.add(t,new cr(new na(e.map(r=>new Sa(...r))),s.n??24,n,s.seg??8),0,0,0,s)}pad(t,e,n,s,r,a,o,l={}){let c=l.n??12,h=new Ne(2,2,2,c,6,c),d=h.attributes.position,u=l.e??5,f=l.puff??.25,p=(this.n+1)*3.7;for(let g=0;g<d.count;g++){let m=[d.getX(g),d.getY(g),d.getZ(g)],v=Math.pow(Math.pow(Math.abs(m[0]),u)+Math.pow(Math.abs(m[1]),u)+Math.pow(Math.abs(m[2]),u),1/u);m=m.map(T=>T/v);let b=1+f*(1-m[0]*m[0])*(1-m[2]*m[2]),M=(l.wr??0)*(Pe(m[0]*3+p,m[2]*3+m[1])+.5*Pe(m[0]*8+p,m[2]*7));d.setXYZ(g,m[0]*e/2,m[1]*n/2*b+M,m[2]*s/2)}h.deleteAttribute("uv");let y=DM(h);return this.add(t,y,r,a,o,l)}build(t=!0){let e=new ue;for(let n in this.g){let s=new oe(yh(this.g[n]),this.m[n]);s.castShadow=t&&!["glow","screen","gauge"].includes(n),s.receiveShadow=!0,e.add(s)}return e}};function DM(i){let t=i.attributes.position,e=new Map,n=new Int32Array(t.count),s=[];for(let h=0;h<t.count;h++){let d=Math.round(t.getX(h)*1e4)+","+Math.round(t.getY(h)*1e4)+","+Math.round(t.getZ(h)*1e4);e.has(d)||(e.set(d,s.length),s.push(new Sa)),n[h]=e.get(d)}let r=i.index.array,a=new Sa,o=new Sa,l=new Sa;for(let h=0;h<r.length;h+=3){a.fromBufferAttribute(t,r[h]),o.fromBufferAttribute(t,r[h+1]).sub(a),l.fromBufferAttribute(t,r[h+2]).sub(a),o.cross(l);for(let d=0;d<3;d++)s[n[r[h+d]]].add(o)}let c=new Float32Array(t.count*3);s.forEach(h=>h.normalize());for(let h=0;h<t.count;h++)s[n[h]].toArray(c,h*3);return i.setAttribute("normal",new _e(c,3)),i}function $d(i,t,e,n,s){let r=new en(i,t,e,n).rotateX(-Math.PI/2),a=r.attributes.position;for(let o=0;o<a.count;o++){let[l,c,h]=s(a.getX(o),a.getZ(o));a.setXYZ(o,l,c,h)}return r.computeVertexNormals(),r}function xm(i,t,e,n,s=0){let r=new en(1,1,e*14,14),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o)+.5,c=a.getY(o)+.5,h=s?1-s*Math.exp(-(((c-.42)/.2)**2)):1;a.setXYZ(o,Math.sin(l*e*6.283+Math.sin(c*3)*.4)*n*(.5+.5*(1-c))*h,(c-1)*t,l*h*i)}return r.computeVertexNormals(),r}function NM(){let i=new Jt({color:16777215,roughness:.03,metalness:1});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`vec3 mr = inverseTransformDirection( reflect( -normalize( vViewPosition ), normal ), viewMatrix ); float az = atan( mr.x, mr.z ), tl = 0.12 + 0.05 * sin( az * 7.0 ) + 0.035 * abs( sin( az * 41.0 ) ) + 0.02 * sin( az * 97.0 );
    vec3 amb = ambientLightColor + irradiance * 0.25; float f = smoothstep( tl + 0.01, tl - 0.01, mr.y ), g = smoothstep( -0.005, -0.03, mr.y );
    outgoingLight = mix( outgoingLight, mix( vec3( 0.035, 0.05, 0.026 ), vec3( 0.16, 0.155, 0.145 ), g ) * amb, f );
    #include <opaque_fragment>`)},i}function Sm(){let i=Jp(),t=dh(),e=fh(),n=Kp();e.repeat.set(9,9);let s=o=>jd(Sr(new Jt({vertexColors:!0,...o}))),r=o=>new rt(o,o),a={wood:s({map:i.map,normalMap:i.normalMap,roughnessMap:i.roughnessMap,roughness:1,normalScale:r(.5)}),lac:s({roughness:.42,normalMap:t,normalScale:r(.05)}),cloth:s({roughness:.96,normalMap:e,normalScale:r(.1),side:Fe}),plastic:s({roughness:.66,normalMap:t,normalScale:r(.14)}),rubber:s({roughness:.9}),metal:s({roughness:.3,metalness:1}),leaf:s({roughness:.6,side:Fe}),gloss:s({roughness:.08}),rug:s({map:n,roughness:1,normalMap:e,normalScale:r(.25)}),glow:new fn({color:16777215}),gauge:new Jt({roughness:.4}),screen:new Jt({color:328965,roughness:.15}),mirror:NM()};return a.woodTex=i,a}var Jd=14266492,Qi=13611655,vm=9067062,ts=1513498;var Th=13159118,ym=12760991,_m=6958874,Mm=7307112,bm=15328472,Vt=.7;function wm(i){let t=()=>new Kd(i),e={},n=t();{let _=new Wi;_.moveTo(1.8,1.555),_.lineTo(1.4,1.535),_.quadraticCurveTo(1.265,1.525,1.255,1.455),_.lineTo(1.27,1.36),_.lineTo(1.8,1.36),_.closePath();let R=new Wi;R.moveTo(1.8,1.365),R.lineTo(1.285,1.365),R.quadraticCurveTo(1.25,1.355,1.26,1.3),R.lineTo(1.34,1.1),R.quadraticCurveTo(1.37,1.04,1.44,1.03),R.lineTo(1.8,1),R.closePath();let P=(C,N)=>new Is(C,{depth:N,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8}).translate(0,0,-N/2).rotateY(-Math.PI/2);n.add("plastic",P(_,1.8),0,0,0,{c:2105892,scale:3}),n.add("plastic",P(R,1.78),0,0,0,{c:4868678,scale:3}),n.box("wood",.62,.052,.02,-.53,1.425,1.262,{c:Jd,grain:"x",r:.006,rot:[-.12,0,0]}),n.box("plastic",.52,.2,.03,-.53,1.21,1.29,{c:4408128,r:.014,rot:[.36,0,0],scale:3}),n.box("rubber",.1,.018,.02,-.53,1.285,1.258,{c:ts}),n.pad("plastic",.44,.12,.26,.42,1.565,1.43,{c:1776670,e:6,puff:.15,rot:[.06,0,0]}),n.box("plastic",.42,.21,.05,.42,1.515,1.282,{c:1184532,r:.02,s:2,rot:[.42,0,0]}),n.box("plastic",.27,.42,.08,.02,1.32,1.27,{c:1645084,r:.02,s:2,rot:[.08,0,0]});for(let C of[-.055,.095]){n.box("plastic",.115,.062,.02,C,1.475,1.222,{c:723724,r:.008});for(let N=0;N<4;N++)n.box("plastic",.105,.004,.022,C,1.453+N*.0145,1.216,{c:3816253,r:.001,rot:[.4,0,0]})}for(let C of[-.8,.79]){n.add("plastic",new On(.042,.007,8,24),C,1.45,1.245,{c:5000527});for(let N=-2;N<3;N++)n.box("plastic",.07,.004,.02,C,1.45+N*.014,1.248,{c:3421498,r:.001})}for(let C of[-.065,.02,.105])n.add("metal",new He(.019,.022,.026,24).rotateX(Math.PI/2),C,1.2,1.218,{c:10132381}),n.box("lac",.003,.014,.003,C,1.21,1.204,{c:16734751,r:.001});n.box("plastic",.3,.3,.42,0,Vt+.15,1.24,{c:2763565,r:.05,s:3}),n.add("rubber",new ro(.06,.11,20,3),.03,Vt+.35,1.14,{c:ts}),n.cyl("metal",.007,.008,.22,.03,Vt+.46,1.12,{c:Th,rot:[-.15,0,0]}),n.add("gloss",new ii(.027,20,14),.03,Vt+.58,1.1,{c:1710619}),n.box("plastic",.03,.035,.26,-.11,Vt+.36,1.02,{c:ts,r:.012,s:2,rot:[.25,0,0]});for(let C of[-.44,.44])n.box("rubber",.52,.012,.6,C,Vt+.012,.98,{c:1315860,r:.005});for(let[C,N]of[[.62,.05],[.46,.05],[.32,.11]])n.box("rubber",.07,N,.014,C,Vt+.17,1.42,{c:1776411,r:.006,rot:[.5,0,0]});for(let C of[-1,1])n.box("plastic",.34,.36,.85,C*.8,Vt+.16,1.62,{c:2763565,r:.05,s:2});n.box("rubber",1.8,.75,.04,0,Vt+.38,1.8,{c:1710618}),n.box("rubber",1.86,.03,1.6,0,Vt-.015,1.06,{c:2500138})}let s=(_,R)=>{n.box("plastic",.4,.26,.42,_,Vt+.13,R,{c:1842463,r:.02,s:2}),n.pad("cloth",.36,.15,.5,_,Vt+.36,R+.02,{c:10721928,e:6,puff:.22,wr:.003});for(let O of[-1,1])n.pad("cloth",.115,.185,.51,_+O*.215,Vt+.365,R+.02,{c:2960427,e:4,puff:.3});let N=(O,U,z,Y,W,$,tt,ft=6)=>{let q=Math.cos(-.2),lt=Math.sin(-.2);n.pad("cloth",O,z,U,_+Y,Vt+.4+W*q+$*lt*-1,R-.25+W*lt+$*q,{c:tt,e:ft,puff:.25,wr:.002,rot:[Math.PI/2+-.2,0,0]})};N(.33,.62,.13,0,.33,0,10721928);for(let O of[-1,1])N(.105,.6,.19,O*.205,.33,.01,2960427,4);N(.3,.09,.15,0,.665,0,2960427),N(.27,.17,.1,0,.8,.015,10721928,4);for(let O of[-1,1])n.cyl("metal",.006,.006,.12,_+O*.06,Vt+1.09,R-.385,{c:Th,rot:[-.2,0,0]});n.pad("plastic",.045,.05,.3,_+(_>0?-1:1)*.285,Vt+.6,R-.04,{c:2763307,e:5}),n.box("rubber",.045,.002,.5,_+(_>0?1:-1)*.1,Vt+.8,R-.21,{c:1118481,rot:[-1.35,0,.35],r:.001}),n.box("plastic",.03,.09,.05,_+(_>0?-1:1)*.25,Vt+.42,R-.12,{c:ts,r:.01}),n.box("lac",.022,.012,.03,_+(_>0?-1:1)*.25,Vt+.468,R-.12,{c:11743258,r:.004})};s(.43,.56),s(-.43,.56);for(let _ of[-1,1])n.pad("plastic",.09,.07,.5,_*.885,1.33,.9,{c:2763565,e:5}),n.pad("cloth",.05,.24,.72,_*.925,1.18,.95,{c:9406326,e:8,puff:0}),n.box("plastic",.07,.16,.6,_*.9,.88,.95,{c:2303014,r:.03,s:2}),n.box("metal",.012,.022,.11,_*.895,1.43,1.05,{c:Th,r:.006}),n.pad("cloth",.46,.03,.16,_*.4,2.475,.99,{c:12170148,e:5,puff:0,rot:[.5,0,0]}),n.tube("plastic",[[_*.8,2.3,1.1],[_*.77,2.25,1.14],[_*.78,2.08,1.26],[_*.82,2.02,1.32]],.011,{c:2763565});n.pad("plastic",.27,.075,.035,0,2.3,1.18,{c:ts,e:6,puff:0}),n.add("mirror",new en(.235,.055).rotateY(Math.PI),0,2.3,1.16),n.cyl("plastic",.008,.008,.12,0,2.36,1.215,{c:ts,rot:[.5,0,0]});{let _=$d(.34,.22,24,4,(R,P)=>[R,Math.abs((R+.17)/.0567%2-1)*.012+.004,P]);n.add("cloth",_,-.5,1.575,1.55,{c:13620920,rot:[.11,.25,0]}),n.box("lac",.1,.001,.004,-.47,1.593,1.53,{c:_m,rot:[.1,.8,0]}),n.lathe("lac",[[0,0],[.03,0],[.038,.055],[.033,.055],[.03,.045],[0,.045]],-.14,1.575,1.56,{c:13068860}),n.add("leaf",new ds(.021,.055,6,14),-.14,1.66,1.56,{c:5077573});for(let R of[-1,1])n.add("leaf",new ds(.011,.025,5,10),-.14+R*.028,1.665,1.56,{c:5077573,rot:[0,0,-R*.3]});n.lathe("lac",[[0,0],[.029,0],[.039,.1],[.04,.105],[.036,.107],[.03,.09],[0,.09]],.09,Vt+.31,1.3,{c:15196886}),n.box("gloss",.076,.15,.009,.215,1.6,1.24,{c:657931,r:.004,rot:[-.2,.25,0]})}e.cab=n.build();let r=t();for(let _=0;_<11;_++)for(let R=0;R<3;R++){let P=-.85+_*.17,C=_%3*.41,N=Math.max(-2.7,-2.7+R*1.22-C),O=Math.min(.32,-2.7+(R+1)*1.22-C+(R===2?2:0));O-N>.05&&r.box("wood",.168,.02,O-N-.003,P,Vt,(N+O)/2,{c:12159580,vary:.35,r:.002,grain:"z"})}r.box("metal",1.84,.012,.05,0,Vt+.012,.33,{c:9079693,r:.004}),r.box("metal",.05,.012,1.3,-.925,Vt+.012,-.24,{c:9079693,r:.004});let a=(_,R,P,C=.88,N=2.4,O=.862)=>{let U=xm(P,C,4,.013,.12);r.add("cloth",U,_*O,N,R,{c:ym,scale:1})};for(let _ of[-1,1])a(_,-2.42,.22),a(_,-1.2,.24),r.cyl("metal",.007,.007,1.6,_*.855,2.405,-1.7,{c:ts,rot:[Math.PI/2,0,0],seg:8});a(1,-.86,.2),a(1,.24,.2),r.cyl("metal",.007,.007,1.36,.855,2.405,-.22,{c:ts,rot:[Math.PI/2,0,0],seg:8});for(let _ of[-1,1])r.add("cloth",xm(.17,.84,4,.018,.1).rotateY(Math.PI/2),_*.78-.085,2.36,-2.675,{c:ym});r.cyl("metal",.007,.007,1.7,0,2.365,-2.675,{c:ts,rot:[0,0,Math.PI/2],seg:8}),r.box("plastic",.44,.035,.44,0,2.615,-.55,{c:15000024,r:.012});for(let _=0;_<5;_++)r.box("plastic",.34-_*.05,.008,.34-_*.05,0,2.596-_%2*.003,-.55,{c:_%2?14210508:5592666,r:.003});for(let[_,R]of[[-.45,.1],[.45,.1],[-.45,-1.1],[.45,-1.1],[-.4,-2.2],[.4,-2.2]])r.add("metal",new On(.036,.006,8,24).rotateX(Math.PI/2),_,2.603,R,{c:2763306}),r.cyl("glow",.032,.032,.006,_,2.606,R);e.base=r.build();let o=t();o.box("wood",1.82,.03,1.38,0,1.08,-1.97,{c:Qi,grain:"x",r:.004});for(let _ of[-.86,0,.86])o.box("wood",.045,.38,.07,_,.88,-1.32,{c:Qi,grain:"y"});o.box("wood",1.82,.09,.028,0,1.03,-1.3,{c:Qi,grain:"x"}),o.pad("cloth",1.78,.1,1.28,0,1.15,-1.99,{c:599e4,e:14,puff:.02,n:20}),o.pad("cloth",1.32,.11,.72,-.18,1.235,-1.86,{c:8206876,e:6,puff:.25,wr:.022,n:34}),o.pad("cloth",.44,.13,.52,.62,1.255,-1.9,{c:14077886,e:3.2,puff:.35,wr:.012,n:16});let l=(_,R,P,C,N=0)=>{o.box("plastic",.4,.03,.3,_,R+.015,P,{c:C,rot:[0,N,0]});for(let[O,U,z,Y]of[[0,.145,.4,.014],[0,-.145,.4,.014],[.193,0,.014,.3],[-.193,0,.014,.3]])for(let W of[.07,.14,.21,.255])o.box("plastic",z,W>.25?.03:.045,Y,_+O,R+W,P+U,{c:C,r:.004})};l(-.42,Vt+.01,-1.5,4152691),l(.42,Vt+.01,-1.5,9190178),o.pad("cloth",.34,.16,.24,-.42,Vt+.19,-1.5,{c:7172949,wr:.012,e:3}),o.pad("cloth",.32,.12,.22,.42,Vt+.2,-1.5,{c:12102544,wr:.012,e:3}),o.box("lac",.42,.34,.62,.66,Vt+.18,-.72,{c:14277334,r:.03,s:3}),o.box("lac",.44,.07,.64,.66,Vt+.385,-.72,{c:3959942,r:.025,s:3}),o.box("metal",.02,.05,.05,.435,Vt+.34,-.72,{c:Th});for(let _=0;_<5;_++)o.box("wood",.42,.09,.016,.68,Vt+.06+_*.105,-.24,{c:13081190,vary:.3,grain:"x"}),o.box("wood",.42,.09,.016,.68,Vt+.06+_*.105,.2,{c:13081190,vary:.3,grain:"x"}),o.box("wood",.016,.09,.44,.475,Vt+.06+_*.105,-.02,{c:13081190,vary:.3,grain:"z"});o.box("wood",.46,.022,.5,.68,Vt+.545,-.02,{c:Qi,grain:"z"}),o.box("lac",.3,.07,.36,.68,Vt+.6,-.02,{c:4481084,r:.012});for(let _ of[-.12,.09])o.add("metal",new On(.05,.005,6,24).rotateX(Math.PI/2),.68,Vt+.645,_-.005,{c:2894892}),o.box("metal",.16,.006,.006,.68,Vt+.65,_,{c:2894892}),o.box("metal",.006,.006,.16,.68,Vt+.65,_,{c:2894892});o.lathe("metal",[[0,0],[.075,0],[.08,.01],[.08,.1],[.076,.1],[.074,.012],[0,.012]],.68,Vt+.654,.09,{c:11119534}),o.cyl("metal",.006,.006,.16,.55,Vt+.735,.09,{c:2236962,rot:[0,0,Math.PI/2]}),o.box("plastic",.17,.4,.3,.8,Vt+.21,-1.12,{c:12175826,r:.03,s:3}),o.cyl("plastic",.025,.025,.04,.8,Vt+.43,-1.04,{c:2314362});let c=(_,R,P,C)=>{_.lathe("lac",[[0,0],[.05,0],[.055,.02],[.035,.035],[0,.035]],R,P,C,{c:3360570}),_.cyl("glow",.028,.028,.075,R,P+.075,C),_.lathe("lac",[[.036,.115],[.05,.12],[.03,.15],[0,.155]],R,P,C,{c:3360570});for(let N=0;N<4;N++)_.cyl("metal",.0025,.0025,.09,R+Math.cos(N*1.571)*.04,P+.075,C+Math.sin(N*1.571)*.04,{c:8947848,seg:6});_.add("metal",new On(.045,.0025,6,24,Math.PI),R,P+.14,C,{c:10066329})};c(o,.76,1.17,-1.42),e.bare=o.build();let h=t();{let O=.43000000000000005,U=1.49;h.box("wood",.5,.03,1.4,.68,Vt+.09,(-1.2+.2)/2,{c:Qi}),h.box("rubber",.5-.07,.08,1.4,.68+.03,Vt+.05,(-1.2+.2)/2,{c:1381653}),h.box("wood",.5,U-Vt-.1,.018,.68,(U+Vt+.1)/2,.2-.009,{c:Qi,grain:"y"}),h.box("wood",.5,U-Vt-.1,.018,.68,(U+Vt+.1)/2,-1.2+.009,{c:Qi,grain:"y"}),h.box("wood",.02,U-Vt-.12,1.4-.03,O+.03,(U+Vt+.08)/2,(-1.2+.2)/2,{c:7164470});let z=(gt,Bt,qt,et,vt=Mm)=>{h.box("lac",.02,et-.006,Bt-.006,O+.008,qt+et/2,gt,{c:vt,r:.003});for(let[xt,Ot,yt,ae]of[[0,et/2-.03,Bt-.006,.054],[0,-et/2+.03,Bt-.006,.054],[Bt/2-.03,0,.054,et-.006],[-Bt/2+.03,0,.054,et-.006]])h.box("lac",.012,ae,yt,O-.006,qt+et/2+Ot,gt+xt,{c:vt,r:.002})},Y=(gt,Bt)=>{h.add("metal",new He(.006,.006,.02,10).rotateZ(Math.PI/2),O-.018,Bt,gt,{c:11570510}),h.add("metal",new ii(.013,14,10),O-.03,Bt,gt,{c:11570510})};z(-.03,.44,Vt+.1,.66),Y(-.2,Vt+.66);for(let[gt,Bt]of[[Vt+.1,.27],[Vt+.37,.21],[Vt+.58,.18]])z(-.96,.46,gt,Bt),Y(-.96,gt+Bt/2);h.box("gloss",.03,.64,.45,O+.004,Vt+.43,-.49,{c:1118740,r:.008}),h.box("metal",.02,.02,.36,O-.022,Vt+.7,-.49,{c:9408916,r:.008});for(let gt=0;gt<5;gt++)h.box("rubber",.004,.004,.36,O-.012,Vt+.135+gt*.012,-.49,{c:0,r:.001});let W=(gt,Bt,qt,et)=>h.box("wood",gt,.035,Bt,qt,U+.005,et,{c:13212258,grain:"z",r:.005}),$=.52,tt=.84,ft=-.24,Tt=.1,q=O-.02,lt=.945;W(lt-q,ft- -1.2+.01,(q+lt)/2,(-1.2+ft)/2-.005),W(lt-q,.2-Tt+.01,(q+lt)/2,(.2+Tt)/2+.005),W($-q,Tt-ft,(q+$)/2,(ft+Tt)/2),W(lt-tt,Tt-ft,(lt+tt)/2,(ft+Tt)/2);let pt=[($+tt)/2,(ft+Tt)/2],zt=tt-$,mt=Tt-ft;h.box("metal",zt,.008,mt,pt[0],U-.15,pt[1],{c:12566980});for(let gt of[-1,1])h.box("metal",.008,.18,mt,pt[0]+gt*zt/2,U-.062,pt[1],{c:12566980}),h.box("metal",zt,.18,.008,pt[0],U-.062,pt[1]+gt*mt/2,{c:12566980}),h.box("metal",.016,.005,mt+.03,pt[0]+gt*(zt/2+.004),U+.025,pt[1],{c:13619668}),h.box("metal",zt+.03,.005,.016,pt[0],U+.025,pt[1]+gt*(mt/2+.004),{c:13619668});h.cyl("metal",.022,.022,.004,pt[0],U-.144,pt[1],{c:5593180}),h.cyl("metal",.022,.024,.03,.885,U+.035,pt[1],{c:1908256}),h.tube("metal",[[.885,U+.03,pt[1]],[.885,U+.22,pt[1]],[.86,U+.29,pt[1]],[.8,U+.31,pt[1]],[.75,U+.28,pt[1]],[.742,U+.23,pt[1]]],.0095,{c:1908256,n:40}),h.cyl("metal",.004,.005,.06,.875,U+.06,pt[1]-.045,{c:1908256,rot:[-.9,0,0]}),h.box("gloss",.34,.012,.46,.67,U+.03,-.66,{c:723724,r:.005});for(let gt of[-.78,-.54]){h.cyl("metal",.03,.036,.014,.68,U+.043,gt,{c:3816253});for(let Bt=0;Bt<4;Bt++){let qt=Bt*Math.PI/2+.785;h.box("metal",.075,.008,.008,.68+Math.cos(qt)*.06,U+.06,gt-Math.sin(qt)*.06,{c:1842205,rot:[0,qt,0]})}h.add("metal",new On(.095,.004,6,32).rotateX(Math.PI/2),.68,U+.056,gt,{c:1842205}),h.add("metal",new He(.014,.016,.018,18),.53,U+.044,gt,{c:11580085})}let Mt=U+.066;h.lathe("lac",[[0,0],[.078,0],[.09,.012],[.09,.05],[.072,.1],[.045,.125],[.04,.13],[.02,.138],[0,.14]],.68,Mt,-.78,{c:10239772}),h.add("metal",new ii(.011,12,8),.68,Mt+.15,-.78,{c:2763306}),h.tube("lac",[[.62,Mt+.05,-.78],[.575,Mt+.075,-.78],[.56,Mt+.115,-.78]],.011,{c:10239772,n:12}),h.tube("wood",[[.615,Mt+.09,-.78],[.62,Mt+.19,-.78],[.68,Mt+.215,-.78],[.74,Mt+.19,-.78],[.745,Mt+.09,-.78]],.007,{c:vm}),h.box("wood",.024,.24,.32,.905,U+.145,-1.02,{c:vm,r:.01,rot:[0,0,.12],grain:"z"}),h.box("wood",.24,.02,.17,.6,U+.033,-1.07,{c:14728588,r:.008,grain:"x"}),h.pad("cloth",.19,.075,.095,.6,U+.078,-1.07,{c:11565118,e:2.6,puff:.3,wr:.004});let ge=(gt,Bt,qt,et=0)=>{h.lathe("lac",[[0,0],[.035,0],[.04,.006],[.041,.085],[.037,.086],[.035,.01],[0,.01]],gt,U+.024,Bt,{c:qt}),h.add("lac",new On(.024,.0055,8,18,Math.PI).rotateZ(-Math.PI/2).rotateY(et),gt+Math.cos(et)*.04,U+.068,Bt-Math.sin(et)*.04,{c:qt})};ge(.82,-.3,bm,2.4),ge(.46,-.33,4020326,1.2),h.cyl("gloss",.026,.028,.13,.86,U+.09,-.42,{c:4872732}),h.cyl("gloss",.01,.016,.05,.86,U+.175,-.42,{c:4872732}),h.cyl("lac",.03,.03,.09,.9,U+.07,-.51,{c:14210248}),h.cyl("wood",.031,.031,.018,.9,U+.124,-.51,{c:Jd}),h.add("cloth",$d(.24,.34,14,14,(gt,Bt)=>[Math.sin(gt*34)*.006-.01,-Bt,gt]),O-.035,Vt+.52,-.5,{c:13616818});for(let[gt,Bt,qt]of[[-2.55,-1.4,1],[-1.38,.2,1],[-2.55,-1,-1]]){let et=Bt-gt>1.3?3:2,vt=Bt-gt;h.box("wood",.26,.018,vt,qt*.735,2.385,(gt+Bt)/2,{c:Qi});for(let xt=0;xt<et;xt++){let Ot=vt/et,yt=gt+Ot*(xt+.5);h.box("lac",.018,.17,Ot-.006,qt*.605,2.478,yt,{c:Mm,r:.003,rot:[0,0,qt*0]}),h.box("metal",.012,.012,.1,qt*.588,2.42,yt,{c:11570510,r:.004})}}for(let[gt,Bt]of[[-.59,1.5],[-1.97,1.05]])h.box("glow",.012,.005,Bt,.66,2.373,gt)}((_,R,P,C,N=1,O=16,U=0)=>{_.lathe("lac",[[0,0],[.045*N,0],[.062*N,.1*N],[.055*N,.1*N],[.05*N,.085*N],[0,.085*N]],R,P,C,{c:bm});for(let z=0;z<O;z++){let Y=z*2.4,W=(.1+z%5*.022)*N,$=U?.6+z%4*.5:.1+z%4*.12,tt=new en(.05*N,W,4,6),ft=tt.attributes.position;for(let Tt=0;Tt<ft.count;Tt++){let q=ft.getY(Tt)/W+.5,lt=ft.getX(Tt);ft.setXYZ(Tt,lt*Math.sin(Math.PI*Math.min(1,q*.9+.08)),q*W*(1-$*q),q*W*(.55+$*.5)+Math.abs(lt)*.3)}tt.computeVertexNormals(),_.add("leaf",tt,R+Math.sin(Y)*.015,P+.085*N+z%3*.02,C+Math.cos(Y)*.015,{rot:[0,Y,0],c:[5209919,4156728,6984784][z%3]})}})(h,.875,1.515,.13,.85);{let P=1.4300000000000002,C=1.2;h.box("wood",1.84,.03,P,0,C-.015,(-1.27+-2.7)/2,{c:Qi,grain:"x"}),h.box("wood",1.84,C-Vt-.02,.02,0,(C+Vt)/2,-1.27-.02,{c:7164470});for(let O of[-.455,.455])for(let[U,z]of[[Vt+.03,.22],[Vt+.255,.22]])h.box("wood",.89,z-.006,.02,O,U+z/2,-1.27,{c:Qi,grain:"x",r:.004,vary:.12}),h.box("rubber",.16,.022,.006,O,U+z-.035,-1.27+.009,{c:1182984,r:.01,s:2});h.pad("cloth",1.8,.17,P-.05,0,C+.085,(-1.27+-2.7)/2,{c:13223096,e:14,puff:.02,n:20});let N=(O,U,z,Y,W,$,tt,ft)=>$d(O,U,64,70,(Tt,q)=>{let lt=Tt,pt=Tt+ft,zt=q+U/2,mt=Y+zt,Mt=Math.max(0,mt-W),ge=$*(Pe(pt*2.2+tt,mt*2.6)+.55*Pe(pt*5.5,mt*4.2+tt)+.25*Pe(pt*13+tt,mt*9)),gt=Math.min(1,(O/2-Math.abs(lt))/.06,zt/.05),Bt=Math.sqrt(Math.max(0,gt))*.035;if(Mt<=0)return[lt,z+Bt+ge,mt];let qt=.05,et=Math.min(Mt/qt,Math.PI/2),vt=Math.max(0,Mt-qt*Math.PI/2);return[lt*(1+vt*.02),z+Bt-qt+qt*Math.cos(et)-vt,W+qt*Math.sin(et)+Bt*.6+(ge*1.2+Math.sin(pt*26+tt)*.008)*Math.min(1,vt*5+.3)]});h.add("cloth",N(1.46,1.5,C+.182,-2.7+.02,-1.27+.012,.011,3,-.16),-.16,0,0,{c:12564390}),h.add("cloth",N(.6,1.52,C+.196,-2.7+.02,-1.27+.026,.011,3,-.5),-.5,0,0,{c:_m});for(let O of[-2.36,-1.72])h.pad("cloth",.4,.16,.6,.67,C+.26,O,{c:12893873,e:3,puff:.45,wr:.012,n:18,rot:[0,0,.28]});h.pad("cloth",.36,.14,.36,.48,C+.29,-2.1,{c:6254424,e:3.2,puff:.5,wr:.008,rot:[0,.2,.6]}),h.pad("cloth",.34,.13,.34,.5,C+.28,-1.62,{c:12618302,e:3.2,puff:.5,wr:.008,rot:[0,-.3,.55]}),h.box("lac",.13,.022,.19,-.74,C+.245,-2.35,{c:3099228,rot:[0,.4,0]}),h.box("lac",.125,.02,.18,-.735,C+.266,-2.35,{c:12166010,rot:[0,.2,0]})}c(h,-.8,1.4,-2.55);{let _=new en(.62,1.55,24,40).rotateX(-Math.PI/2),R=_.attributes.position;for(let P=0;P<R.count;P++)R.setY(P,.006+.004*Math.max(0,Pe(R.getX(P)*4,R.getZ(P)*3)));_.computeVertexNormals(),h.add("rug",_,-.13,Vt+.01,-.44,{uv:!0,c:16777215})}{for(let _ of[-1,1]){let R=[];for(let P=0;P<=28;P++){let C=P/28;R.push([_*.575,2.4-Math.abs(Math.sin(C*Math.PI*4))*.045,.15-C*2.7])}h.tube("rubber",R,.0022,{c:2236962,n:110,seg:4});for(let P=1;P<28;P+=1){let C=R[P];h.add("glow",new ii(.0075,8,6),C[0],C[1]-.008,C[2])}}h.lathe("cloth",[[.175,.004],[.17,0],[.085,.004],[.08,.02],[.072,.09],[.05,.11],[0,.112]],-.6,1.425,-2.38,{c:11111004,rot:[.05,0,-.06]})}e.full=h.build();let u=t(),f=.19;u.add("plastic",new On(f,.0145,14,64),0,0,0,{c:1447447,scale:6}),u.pad("plastic",.13,.05,.115,0,-.005,.02,{c:1842463,e:4,puff:.3,rot:[Math.PI/2,0,0]});for(let _ of[Math.PI+.12,-.12,-Math.PI/2])u.box("metal",f-.05,.026,.008,Math.cos(_)*(f+.035)/2,Math.sin(_)*(f+.035)/2,.008,{c:5987680,r:.004,rot:[0,0,_]});u.add("lac",new He(.014,.014,.004,24).rotateX(Math.PI/2),0,0,-.014,{c:16734751});let p=new ue,y=u.build();p.add(y),p.position.set(.42,1.43,1.05),p.rotation.x=.46,e.spin=y;let g=t();g.cyl("plastic",.035,.05,.26,0,0,.14,{c:1776670,rot:[Math.PI/2,0,0]});for(let _ of[-1,1])g.box("plastic",.13,.014,.014,_*.1,0,.065,{c:ts,r:.006,rot:[0,-_*.1,_*.15]});p.add(g.build()),e.wheel=p;let m=Uo(512,256,(_,R,P)=>{_.fillStyle="#0b0c0d",_.fillRect(0,0,R,P);let C=(N,O,U,z,Y,W,$)=>{_.strokeStyle="#d9d7cf",_.fillStyle="#d9d7cf",_.textAlign="center",_.textBaseline="middle",_.font=`500 ${U*.19|0}px "IBM Plex Mono", monospace`;for(let tt=0;tt<=z*2;tt++){let ft=Math.PI*(.75+1.5*tt/(z*2)),Tt=Math.cos(ft),q=Math.sin(ft),lt=tt%2===0;_.strokeStyle=$&&tt/2>=$?"#ff5a1f":"#d9d7cf",_.lineWidth=lt?3:1.5,_.beginPath(),_.moveTo(N+Tt*U*.94,O+q*U*.94),_.lineTo(N+Tt*U*(lt?.8:.86),O+q*U*(lt?.8:.86)),_.stroke(),lt&&_.fillText(String(tt/2*W),N+Tt*U*.63,O+q*U*.63)}_.font=`400 ${U*.13|0}px "IBM Plex Mono", monospace`,_.fillStyle="#8f8d86",_.fillText(Y,N,O+U*.42)};C(142,128,112,8,"km/h",20),C(370,128,112,6,"x1000 rpm",1,5)});i.gauge.map=m,i.gauge.emissiveMap=m,i.gauge.emissive.set(16777215),i.gauge.emissiveIntensity=.15;let v=new ue,b=new oe(new en(.35,.155).rotateY(Math.PI),i.gauge);v.add(b),v.position.set(.42,1.527,1.257),v.rotation.x=.42,e.gauges=v;let M=_=>{let R=new oe(new Ne(.052,.0032,.002).translate(.021,0,0),new fn({color:16734751})),P=new ue;return P.add(R),P.position.set(_,0,-.004),P.rotation.y=Math.PI,v.add(P),R};e.nSpeed=M(.0778),e.nRev=M(-.0778);let T=document.createElement("canvas");T.width=256,T.height=112,e.radio={c:T,t:new ei(T),s:""},e.radio.t.colorSpace=je,i.screen.emissiveMap=e.radio.t,i.screen.emissive.set(16777215),i.screen.emissiveIntensity=1;let w=new oe(new en(.21,.092).rotateY(Math.PI),i.screen);w.position.set(.02,1.335,1.2275),w.rotation.x=.08,e.screen=w;let x=new ue,S=t();S.cyl("rubber",.001,.001,.09,0,-.045,0,{c:2236962,seg:4});let I=new Wi;I.moveTo(0,.035);for(let[_,R]of[[.016,.012],[.009,.012],[.024,-.012],[.012,-.012],[.03,-.036],[.005,-.036],[.005,-.048],[-.005,-.048],[-.005,-.036],[-.03,-.036],[-.012,-.012],[-.024,-.012],[-.009,.012],[-.016,.012]])I.lineTo(_,R);return S.add("wood",new Is(I,{depth:.004,bevelEnabled:!1}),0,-.125,0,{c:Jd}),x.add(S.build(!1)),x.position.set(0,2.265,1.18),e.tag=x,e}var ko={sage:{name:"Sage & cream",up:15262675,lo:8228722,stripe:16734751,cost:0},rust:{name:"Rust & bone",up:15459542,lo:10635814,stripe:2763306,cost:120},sky:{name:"Sky & white",up:15921644,lo:7314360,stripe:16734751,cost:120},mustard:{name:"Mustard",up:14197306,lo:14197306,stripe:1907997,cost:150},forest:{name:"Forest green",up:3099190,lo:3099190,stripe:15262675,cost:150},graph:{name:"Graphite & orange",up:3816511,lo:2303014,stripe:16734751,cost:220},te:{name:"Studio grey",up:13224390,lo:9277068,stripe:16734751,cost:220}},tf=[{id:"rack",name:"Roof rack",cost:180,desc:"Steel rack on the roof. Needed for panels, the roof box and the light bar."},{id:"awning",name:"Side awning",cost:220,desc:"Roll-out shade. Camping rests you fully and the camp gets string lights."},{id:"tank",name:"Long range tank",cost:300,desc:"Fuel tank goes from 70 L to 110 L, plus two jerry cans on the back."},{id:"tires",name:"All-terrain tyres",cost:340,desc:"Bigger knobbly tyres. Much faster and steadier off the road."},{id:"lights",name:"Roof light bar",cost:260,desc:"A wide bright bar for night driving.",needs:"rack"},{id:"camera",name:"Better camera",cost:320,desc:"Lookout photos sell for 60% more."},{id:"solar",name:"Solar panels",cost:420,desc:"Two panels on the rack. With the water tank you can wild camp anywhere.",needs:"rack"},{id:"water",name:"Water tank + pump",cost:260,desc:"Fresh water on board. With solar you can wild camp anywhere."},{id:"box",name:"Roof box",cost:160,desc:"More storage: delivery jobs pay 25% more.",needs:"rack"},{id:"lift",name:"Lift kit",cost:480,desc:"Raises the van. Off-road speed goes up again.",needs:"tires"},{id:"bull",name:"Bull bar",cost:200,desc:"Steel front bar. Bumps into trees and rocks barely slow you down."},{id:"engine",name:"Engine rebuild",cost:650,desc:"Top speed 105 \u2192 135 km/h and quicker pulls up hills."},{id:"bed",name:"Bed + kitchen",cost:520,desc:"Timber ceiling, cupboards, sink, stove, fridge and a proper bed. Dinner in the van saves +$25 each night."}],Qd=i=>new Et(i);function Ah(i,t){let e=$n(i,t,!0),n=t.length,s=i.length,r=[];for(let a=0;a<s;a++)for(let o=0;o<n-1;o++){let l=a*n+o,c=l+1,h=(a+1)%s*n+o,d=h+1;r.push(l,c,h,h,c,d)}return e.setIndex(r),e.computeVertexNormals(),e}function Zt(i,t,e=!0){let n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}var Hn=(i,t,e,n=.03,s=3)=>new Ma(i,t,e,s,n),Rh=class{constructor(t,e){this.scene=t,this.mats=e,this.root=new ue,t.add(this.root),this.body=new ue,this.root.add(this.body),this.ups={},this.paint="sage",this.x=0,this.z=0,this.yaw=0,this.v=0,this.steer=0,this.y=0,this.vy=0,this.pitch=0,this.roll=0,this.lean=0,this.dive=0,this.wheelRot=0,this.onRoad=!0,this.inWater=!1,this.bump=0,this.headlights=!1,this.braking=!1,this.camped=!1,this.build()}get stats(){let t=this.ups;return{vmax:(t.engine?135:105)/3.6,accel:t.engine?4.4:3.3,off:t.lift?.86:t.tires?.7:.42,tank:t.tank?110:70,rad:t.tires?.47:.42,lift:t.lift?.14:0}}build(){let t=this.body,e=pm(),n=new Sh(e);this.packed=this.mats.packed;let s=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 op; attribute vec3 on; varying vec3 vLP; varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = op; vLN = on;`)},r=`varying vec3 vLP; varying vec3 vLN; uniform float uPart; ${mm}`,a=`regions( vLP, normalize( vLN ) ); if ( rArch < ${Zd} || rGlass < 0.0 || rLamp < 0.0 || rGrl < 0.0 || ( uPart > 0.5 ? rDoor > 0.0 : rDoor < 0.0 ) ) discard;`,o=(F,k,at)=>(F.onBeforeCompile=Lt=>{Lt.uniforms.uPart={value:k},s(Lt),Lt.fragmentShader=Lt.fragmentShader.replace("#include <common>",`#include <common>
`+r).replace("#include <clipping_planes_fragment>",a)},F.customProgramCacheKey=()=>at,F),l=[0,1].map(F=>o(new ra({side:Fe}),F,"vanDepth")),c=[0,1].map(F=>{let k=o(new fn({color:16777215,side:Fe}),F,"vanMask");return k.allowOverride=!1,k});this.paintU={uUp:{value:Qd(15262675)},uLo:{value:Qd(8228722)},uStripe:{value:Qd(16734751)},uTailI:{value:0},uTurn:{value:0}};let h=dh(),d=Xp(),u=qp(),f=fh(),p=F=>{let k=new fs({color:16777215,roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.035,clearcoatNormalMap:h,clearcoatNormalScale:new rt(.018,.018)});return k.onBeforeCompile=at=>{Object.assign(at.uniforms,this.paintU,{tG:{value:this.packed},uWet:Ge.uWet,uPart:{value:F}}),s(at),at.fragmentShader=at.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 uUp; uniform vec3 uLo; uniform vec3 uStripe; uniform sampler2D tG; uniform float uWet; uniform float uTailI; float bRub = 0.0, bGap = 0.0, bDirt = 0.0, bLens = 0.0; vec3 bGlow = vec3( 0.0 ); ${r}`).replace("#include <color_fragment>",`#include <color_fragment>
          {
            vec3 p = vLP, n = normalize( vLN ); float sx = abs( p.x ); vec2 s = p.zy; ${a}
            float gap = 0.0;
            if ( rSide > 0.5 ) {
              float door = max( sdR( s, vec2( 0.46, 0.56 ), vec2( 1.90, 2.44 ), 0.09 ), ( s.x - 1.83 ) * 0.836 + ( s.y - 1.50 ) * 0.549 );
              gap = lnz( max( door, 0.60 - rArch ), 0.0045 );
              gap = max( gap, lnz( sdR( s, vec2( -2.52, 1.24 ), vec2( -2.30, 1.44 ), 0.03 ), 0.003 ) * step( 0.0, p.x ) );
              gap = max( gap, fil( abs( rDoor ) - 0.004 ) );
              bRub = fil( abs( s.x - 1.36 ) - 0.012 ) * step( abs( s.y - 1.92 ), 0.5 ) * 0.0;
            }
            if ( p.z > 1.86 && p.y > 1.1 ) { float sl = p.z + max( 0.0, 1.36 - p.y ); gap = max( gap, lnz( sdR( vec2( p.x, sl ), vec2( -0.80, 1.915 ), vec2( 0.80, 3.09 ), 0.09 ), 0.0045 ) ); }
            if ( rRear > 0.5 ) gap = max( lnz( p.x, 0.0055 ), lnz( sdR( p.xy, vec2( -0.835, 0.72 ), vec2( 0.835, 2.46 ), 0.10 ), 0.0045 ) );
            bRub = max( bRub, fil( rGlass - 0.012 ) ); bRub = max( bRub, fil( p.y - 0.60 ) );
            bRub = max( bRub, fil( abs( p.z - 1.815 ) - 0.075 ) * step( 1.40, p.y ) * fil( sx - 0.80 ) * step( rSide, 0.5 ) );   // cowl under the windscreen
            float st = fil( abs( p.y - 1.315 ) - 0.030 ), st2 = fil( abs( p.y - 1.252 ) - 0.008 );
            vec3 c = mix( uLo, uUp, fil( 1.315 - p.y ) ); c = mix( c, uStripe, max( st, st2 ) );
            vec2 du = vec2( p.z + p.x, p.y );
            float g1 = texture2D( tG, du * 0.21 ).g, g2 = texture2D( tG, du * 1.3 ).r;
            bDirt = smoothstep( 1.02, 0.50, p.y + ( g1 - 0.5 ) * 0.35 ) * 0.50 + smoothstep( 0.78, 0.56, rArch ) * rSide * 0.22 + rRear * 0.10 * g1;
            bDirt = clamp( bDirt * ( 0.55 + g2 * 0.6 ), 0.0, 0.7 ) * ( 1.0 - uWet * 0.6 );
            c = mix( c, vec3( 0.010 ), gap * 0.95 ); bGap = gap;
            c = mix( c, vec3( 0.015 ), bRub );
            c = mix( c, vec3( 0.125, 0.100, 0.074 ), bDirt );
            if ( rTail < 0.02 ) { // tail lamps: red, amber, clear, red behind one ribbed lens
              bLens = fil( rTail ); bRub = max( bRub * ( 1.0 - bLens ), fil( rTail - 0.012 ) - bLens );
              float y = p.y; vec3 L = y > 1.24 ? vec3( 0.42, 0.012, 0.008 ) : y > 1.10 ? vec3( 0.52, 0.15, 0.008 ) : y > 1.0 ? vec3( 0.50, 0.49, 0.47 ) : vec3( 0.40, 0.010, 0.008 );
              float rib = 0.6 + 0.4 * abs( sin( y * 260.0 ) ), div = min( min( abs( y - 1.24 ), abs( y - 1.10 ) ), abs( y - 1.0 ) );
              c = mix( c, mix( vec3( 0.012 ), L * rib, smoothstep( 0.003, 0.006, div ) ), bLens ); c = mix( c, vec3( 0.012 ), fil( rTail - 0.012 ) - bLens );
              bGlow = vec3( 1.0, 0.04, 0.015 ) * bLens * uTailI * ( step( 1.24, y ) + step( y, 1.0 ) ) * rib;
              bDirt *= 1.0 - bLens * 0.7;
            }
            diffuseColor.rgb = c;
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix( mix( mix( roughness, 0.75, max( bRub, bGap ) ), 0.92, bDirt ), 0.12, bLens );").replace("#include <metalnessmap_fragment>","float metalnessFactor = 0.0;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          if ( vLP.y > 2.55 && vLP.z < 0.55 ) { // pressed ribs along the roof
            float rx = vLP.x * 5.6, f = smoothstep( 0.55, 0.35, vLP.z ) * smoothstep( -2.55, -2.35, vLP.z ) * smoothstep( 0.72, 0.66, abs( vLP.x ) );
            float q = fract( rx ) - 0.5; normal = normalize( normal + normalize( vNormal ) * 0.0 + ( viewMatrix * vec4( normalize( cross( vec3( 0.0, 1.0, 0.0 ), uFwd ) ), 0.0 ) ).xyz * f * 0.45 * ( smoothstep( 0.18, 0.24, abs( q ) ) - smoothstep( 0.30, 0.36, abs( q ) ) ) * sign( q ) );
          }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += bGlow;`).replace("#include <lights_physical_fragment>",ne.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = clearcoat * ( 1.0 - max( bRub, bGap ) ) * ( 1.0 - bDirt * 0.9 );")),at.uniforms.uFwd=this.fwdU,at.fragmentShader=at.fragmentShader.replace("uniform vec3 uUp;","uniform vec3 uUp; uniform vec3 uFwd;")},k.customProgramCacheKey=()=>"vanPaint",k};this.fwdU={value:new L(0,0,1)};let y=[p(0),p(1)];this.paintMat=y[0];let g=F=>(k,at,Lt)=>k<-.5&&Lt>-.9-F&&Lt<.42+F&&at>.5,m=this.door=new ue;t.add(m),this.skins=[];let v=(F,k,at,Lt,ie)=>{let Ht=new oe(k,at);return Ht.castShadow=ie,Ht.receiveShadow=!0,ie&&(Ht.customDepthMaterial=l[Lt]),F.add(Ht),this.skins.push([Ht,at,c[Lt]]),Ht},b=wr(e,(F,k)=>k>.445);v(t,b,y[0],0,!0);let M=wr(e,g(.08));v(m,M,y[1],1,!0),this.cm=Sm();let T=F=>jd(new Jt({color:16777215,roughness:.85,side:pn}),k=>{k.uniforms.uPart={value:F},k.uniforms.tW={value:this.cm.woodTex.map},k.uniforms.uWoodC=Tr.uWoodC,s(k),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tW; uniform float uWoodC; ${r}`).replace("#include <color_fragment>",`#include <color_fragment>
        { ${a} vec3 p = vLP; float up = smoothstep( 0.5, 0.75, vLN.y );
          vec3 c = vec3( 0.66, 0.63, 0.57 ); // cream panels
          if ( p.z > 0.44 ) c = up > 0.5 ? vec3( 0.55, 0.53, 0.48 ) : p.y < 1.45 ? vec3( 0.045, 0.047, 0.05 ) : vec3( 0.20, 0.20, 0.195 );
          else if ( up > 0.5 && p.y > 2.3 ) { // slatted timber ceiling
            float k = p.x / 0.092, id = floor( k ), f = abs( fract( k ) - 0.5 ) * 2.0; vec3 w = texture2D( tW, vec2( p.z * 0.45 + id * 0.37, p.x * 0.9 + id * 0.21 ) ).rgb * vec3( 0.80, 0.53, 0.31 ) * ( 0.85 + 0.3 * fract( id * 0.618 ) );
            c = mix( c, mix( w, vec3( 0.03, 0.018, 0.01 ), smoothstep( 0.93, 0.965, f ) ), uWoodC );
          } else if ( p.y < 1.47 ) { float k = p.y / 0.13, id = floor( k ), f = abs( fract( k ) - 0.5 ) * 2.0; vec3 w = texture2D( tW, vec2( ( p.z + p.x ) * 0.45 + id * 0.37, p.y * 0.8 + id * 0.21 ) ).rgb * vec3( 0.86, 0.66, 0.44 ); c = mix( vec3( 0.50, 0.47, 0.42 ), mix( w, vec3( 0.05, 0.03, 0.02 ), smoothstep( 0.95, 0.975, f ) ), uWoodC ); }
          c = mix( c, vec3( 0.02 ), fil( rGlass - 0.03 ) ); c = mix( c, vec3( 0.02 ), fil( abs( rDoor ) - 0.02 ) );
          diffuseColor.rgb = c; }`)}),w=[T(0),T(1)];w.forEach(F=>F.customProgramCacheKey=()=>"vanLining");let x=ba(wr(e,(F,k,at)=>at<1.98&&k>.6),.045);v(t,x,w[0],0,!1),v(m,ba(M,.045),w[1],1,!1);let S=F=>{let k=new fs({color:0,roughness:.02,metalness:0,transparent:!0,depthWrite:!1,side:Fe,forceSinglePass:!0,blending:gc,blendSrc:xc,blendDst:Mo,envMapIntensity:1});return k.onBeforeCompile=at=>{at.uniforms.uPart={value:F},s(at),at.fragmentShader=at.fragmentShader.replace("#include <common>",`#include <common>
`+r).replace("#include <clipping_planes_fragment>","regions( vLP, normalize( vLN ) ); if ( min( rGlass, rLamp ) > 0.006 || ( uPart > 0.5 ? rDoor > 0.0 : rDoor < 0.0 ) ) discard;").replace("#include <opaque_fragment>",`float back = gl_FrontFacing ? 0.0 : 1.0; float fr = 0.04 + 0.96 * pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 5.0 );
          float tint = rLamp < 0.02 ? 0.02 : mix( 0.10, 0.36, rTint ); outgoingLight *= mix( 1.0, 0.22, back );
          gl_FragColor = vec4( outgoingLight, clamp( mix( tint, 1.0, fr * mix( 1.0, 0.3, back ) ), 0.0, 1.0 ) );`)},k.customProgramCacheKey=()=>"vanGlass",k},I=ba(wr(e,(F,k,at)=>k>1.38&&k<2.55&&at<1.95||at>2.55&&k>.82&&k<1.22&&Math.abs(F)>.42),.01);this.glass=[[t,I,0],[m,ba(wr(e,(F,k,at)=>g(.05)(F,k,at)&&k>1.4),.01),1]].map(([F,k,at])=>{let Lt=new oe(k,S(at));return Lt.renderOrder=3,F.add(Lt),Lt});let _=new Jt({color:1776670,roughness:.72,normalMap:h,normalScale:new rt(.3,.3)}),R=new Jt({color:855310,roughness:.6,side:Fe}),P=new Jt({color:1513498,roughness:.78,side:Fe}),C=new Jt({color:328966,roughness:.9,side:Fe}),N=new Jt({color:14342874,roughness:.12,metalness:1,side:Fe}),O=new Jt({color:10461861,roughness:.35,metalness:1}),U=new fn({color:131586,side:Fe}),z=new Jt({color:11028490,roughness:.2});this.headMat=new Jt({color:13948632,emissive:16773848,emissiveIntensity:0,roughness:.12,metalness:1,side:Fe}),this.drlMat=new Jt({color:14672870,emissive:16054271,emissiveIntensity:.6,roughness:.3});let Y=[[-.02,-.006],[-.019,.005],[-.006,.009],[.012,.007],[.019,.001],[.019,-.006]],W=(F,k,at,Lt,ie)=>Eh(F,k,at,Lt,ie).map(Ht=>n.side(Ht[0],Ht[1])).filter(Boolean),$=(F,k,at,Lt,ie)=>Eh(F,k,at,Lt,ie).map(Ht=>n.front(Ht[0],Ht[1])).filter(Boolean),tt=(F,k,at,Lt)=>Eh(F,k,at,Lt).map(ie=>n.back(ie[0],ie[1])).filter(Boolean),ft=[[0,.002],[0,-.046]],Tt=F=>Ah(F,ft),q=[],lt=[],pt=[],zt=[],mt=(F,k)=>{F.push(k,Er(k))};for(let[F,k,at,Lt]of[[gi.cab,1,1.9,0],[gi.rear,-1.7,1.9,0],[gi.mid,-.2,1.9,1]]){let ie=W(F,k,at,90),Ht=$n(ie,Y),we=Tt(ie);Lt?(q.push(Ht),pt.push(we),lt.push(Er(Ht)),zt.push(Er(we))):(mt(q,Ht),mt(pt,we))}{let F=$(gi.screen,0,2,120);q.push($n(F,Y)),pt.push(Tt(F));let k=tt(gi.back,.45,1.9,80);mt(q,$n(k,Y)),mt(pt,Tt(k))}{let F=W(gi.door,-.24,1.5,120,.004);pt.push(Er(Ah(F,[[0,0],[0,-.04]])));let k=W(gi.door,-.24,1.5,120,-.004);zt.push(Er(Ah(k,[[0,0],[0,-.04]])))}let Mt=F=>yh(F.map(k=>{let at=k.index?k.toNonIndexed():k.clone();for(let Lt of Object.keys(at.attributes))["position","normal"].includes(Lt)||at.deleteAttribute(Lt);return at}));t.add(Zt(Mt(q),R,!1)),t.add(Zt(Mt(pt),C,!1)),m.add(Zt(Mt(lt),R,!1)),m.add(Zt(Mt(zt),C,!1));let ge=[],gt=[];for(let[F,k]of wh){let at=[];for(let Lt=0;Lt<=44;Lt++){let ie=(.02+.96*Lt/44)*Math.PI,Ht=n.side(F+Math.cos(ie)*.566,k+Math.sin(ie)*.566);Ht&&at.push(Ht)}mt(ge,$n(at,[[-.03,-.03],[-.03,.01],[-.016,.017],[.016,.014],[.03,.003],[.03,-.03]],!1))}let Bt=(F,k,at,Lt,ie=70)=>{let Ht=[];for(let we=0;we<=ie;we++){let Kt=at+(Lt-at)*we/ie,Me=n.hit(new L(Math.sin(Kt)*3,k,F+Math.cos(Kt)*3),new L(-Math.sin(Kt),0,-Math.cos(Kt)));Me&&wh.every(E=>Math.hypot(Me.p.z-E[0],Me.p.y-E[1])>.592)&&Ht.push(Me)}for(let we=0;we<6;we++)for(let Kt=1;Kt<Ht.length-1;Kt++)Ht[Kt].p.lerp(Ht[Kt-1].p.clone().add(Ht[Kt+1].p).multiplyScalar(.5),.5),Ht[Kt].n.lerp(Ht[Kt-1].n.clone().add(Ht[Kt+1].n),.25).normalize();return Ht},qt=o(new Jt({color:1908256,roughness:.7,normalMap:h,normalScale:new rt(.1,.1)}),0,"vanBump");{let F=qt.onBeforeCompile;qt.onBeforeCompile=k=>{F(k),k.fragmentShader=k.fragmentShader.replace("rArch < "+Zd,"rArch < 0.60 || vLP.y > ( vLP.z > 0.0 ? 0.795 : 0.70 )")}}let et=ba(wr(e,(F,k,at)=>at>2.2&&k<.84||at<-2.25&&k<.74),-.045);{let F=Zt(et,qt);t.add(F)}ge.push($n(Bt(2,.795,-1.62,1.62),[[-.012,.047],[0,.043],[.01,.03],[.012,-.01],[-.012,-.01]],!1),$n(Bt(-2.05,.7,Math.PI-1.62,Math.PI+1.62),[[-.012,.047],[0,.043],[.01,.03],[.012,-.01],[-.012,-.01]],!1));for(let F of[$n(Bt(2,.795,-1.62,1.62),[[.014,.046],[0,.05],[-.014,.046],[-.014,-.01],[.014,-.01]],!1)])ge.push(F);gt.push($n(Bt(2,.485,-.42,.42),[[-.022,.04],[-.018,.053],[.018,.053],[.022,.04]],!1));{let F=[];for(let k=0;k<=50;k++){let at=n.side(-2.62+k/50*3.5,2.475+.02*Math.min(1,k/6));at&&F.push(at)}mt(ge,$n(F,[[-.012,-.004],[-.014,.014],[.002,.018],[.01,.004],[.01,-.004]],!1))}{let F=[];for(let k=0;k<=30;k++){let at=n.side(-2.4+k/30*1.42,1.462);at&&F.push(at)}ge.push(Er($n(F,[[-.018,-.004],[-.018,.01],[-.004,.012],[.004,.012],[.018,.01],[.018,-.004]],!1)))}let vt=(F,k,at,Lt)=>{Lt.push(Ah(F,[[0,.002],[.004,-k]]))},xt=[],Ot=[];{let F=$(gi.lamp,.66,1.015,70),k=[];vt(F,.13,C,k),mt(xt,k[0]),mt(Ot,$n(F,[[-.01,-.004],[-.01,.004],[.004,.006],[.01,.002],[.01,-.004]]))}{let F=$(gi.grille,0,1.015,90),k=[];vt(F,.1,C,k),xt.push(k[0]),Ot.push($n(F,[[-.02,-.006],[-.018,.01],[0,.013],[.014,.006],[.016,-.006]]))}{let F=$(gi.intake,0,.6,90).map(at=>({p:at.p.clone().addScaledVector(at.n,.045),n:at.n})),k=[];vt(F,.09,C,k),xt.push(k[0])}t.add(Zt(Mt(xt),C,!1)),t.add(Zt(Mt(Ot),R,!1));let yt=(F,k)=>n.front(F,k)?.p.z??2.95,ae=Zt(new Ne(1.72,.7,.02),U,!1);ae.position.set(0,.86,2.8),t.add(ae);let kt=[],fe=(F,k,at,Lt,ie,Ht=0)=>{Ht&&k.rotateY(Ht),k.translate(at,Lt,ie),F.push(k)},ve=(F,k,at,Lt,ie)=>{let Ht=new Ne(F,k,at,24,1,1),we=Ht.attributes.position;for(let Kt=0;Kt<we.count;Kt++)we.setZ(Kt,we.getZ(Kt)+yt(we.getX(Kt),Lt)+ie);return Ht.computeVertexNormals(),Ht.translate(0,Lt,0),Ht};for(let F=0;F<4;F++)kt.push(ve(.89,.018,.05,.942+F*.049,-.035));for(let F=-7;F<=7;F++)fe(kt,new Ne(.006,.2,.03),F*.058,1.015,yt(F*.058,1.015)-.05);for(let F=0;F<3;F++)kt.push(ve(.98,.014,.03,.56+F*.04,0));gt.push(ve(.89,.007,.008,1.064,-.008),ve(.89,.007,.008,.966,-.008));{let F=Zt(Hn(.13,.05,.02,.008),new Jt({color:16734751,roughness:.3}),!1);F.position.set(0,1.015,yt(0,1.015)+.004),t.add(F)}let Ce=[],G=[];for(let F of[-1,1]){for(let[V,ot]of[[.58,.074],[.742,.072]]){let bt=yt(V,1.03),ht=[];for(let $t=0;$t<=12;$t++){let te=$t/12;ht.push(new rt(.026+(ot-.026)*te,.07*te*te))}fe(G,new Ls(ht,36).rotateX(Math.PI/2),F*V,1.03,bt-.1);let Pt=Zt(new ii(.034,24,14),new fs({color:10465469,roughness:.02,metalness:.9,clearcoat:1}),!1);Pt.scale.z=.7,Pt.position.set(F*V,1.03,bt-.085),t.add(Pt),fe(gt,new On(.036,.005,10,30),F*V,1.03,bt-.075),fe(gt,new On(ot,.004,8,40),F*V,1.03,bt-.032)}let k=new Ne(.3,.012,.012,12,1,1),at=k.attributes.position;for(let V=0;V<at.count;V++){let ot=at.getX(V)+.66;at.setXYZ(V,F*ot,at.getY(V)+.928,at.getZ(V)+yt(ot,.928)-.022)}k.computeVertexNormals(),Ce.push(k);let Lt=Zt(Hn(.055,.028,.02,.008),z,!1);{let V=n.side(1.12,1.22);if(V){Lt.rotation.y=Math.PI/2,Lt.position.set(F*(V.p.x+.002),1.22,1.12+1.05);let ot=n.side(2.17,1.215);ot&&(Lt.position.x=F*(ot.p.x+.002)),t.add(Lt)}}let ie=yt(.7,.6)+.045,Ht=new On(.058,.012,10,30);fe(kt,Ht,F*.7,.605,ie+.004,F*.28);let we=Zt(new He(.052,.052,.02,26).rotateX(Math.PI/2),this.headMat2||(this.headMat2=new fs({color:12172995,roughness:.15,metalness:.9,clearcoat:1})),!1);we.rotation.y=F*.28,we.position.set(F*.7,.605,ie),t.add(we);for(let V of[.66,...F<0?[.28]:[]]){let ot=n.side(V,1.415),bt=new ds(.013,.15,6,12).rotateX(Math.PI/2);bt.translate(F*(ot.p.x+.026),1.415,V);let ht=new ii(.05,20,12).scale(.16,.5,1.5);if(ht.translate(F*(ot.p.x+.001),1.41,V),V<.5){let Pt=Zt(Mt([bt,ht]),_,!1);m.add(Pt)}else kt.push(bt,ht)}let Kt=new ue;Kt.position.set(F*1.155,1.83,1.6),Kt.rotation.y=F*.1;let Me=new Ne(2,2,2,10,14,6),E=Me.attributes.position;for(let V=0;V<E.count;V++){let ot=[E.getX(V),E.getY(V),E.getZ(V)],bt=Math.pow(ot.reduce((ht,Pt)=>ht+Math.pow(Math.abs(Pt),5),0),.2);ot=ot.map(ht=>ht/bt),E.setXYZ(V,ot[0]*.105,ot[1]*.195,ot[2]<0?ot[2]*.028:ot[2]*.075*(1-.25*ot[1]*ot[1]))}Me.computeVertexNormals(),Kt.add(Zt(Me,_));let H=Zt(Hn(.175,.24,.006,.02,3),this.cm.mirror,!1);H.position.set(0,.055,-.029),Kt.add(H);let J=Zt(Hn(.175,.085,.006,.02,3),this.cm.mirror,!1);J.position.set(0,-.125,-.029),Kt.add(J);let X=Zt(Hn(.012,.03,.05,.005),z,!1);X.position.set(F*.102,.02,.02),Kt.add(X),t.add(Kt);for(let V of[1.7,1.95]){let ot=n.side(1.58-(V-1.7)*.7,V),bt=new L(F*((ot?ot.p.x:.9)-.02),V,1.6-(V-1.7)*.7),ht=new L(F*1.1,V,1.62);kt.push(new cr(new ia(bt,ht),2,.016,10))}for(let V of[.95,1.4,2.32]){let ot=n.back(.83,V);if(ot){let bt=Hn(.05,.075,.03,.01);bt.translate(F*.845,V,ot.p.z-.008),kt.push(bt)}}for(let V of[1.7,-1.75]){let ot=Hn(.25,.28,.014,.006);ot.translate(F*.85,.37,V-.6),kt.push(ot)}}t.add(Zt(Mt(Ce),this.drlMat,!1)),t.add(Zt(Mt(G),this.headMat,!1));{let F=[];for(let k of[1.7,-1.75]){let at=[],Lt=[];for(let Ht=0;Ht<=24;Ht++){let we=Ht/24*Math.PI,Kt=Math.sin(we)*.56,Me=Math.cos(we)*.56;if(at.push(.6,Kt,Me,.985,Kt,Me,.6,0,Me),Ht){let E=Ht*3;Lt.push(E-3,E-2,E,E,E-2,E+1,E-3,E,E-1,E-1,E,E+2)}}let ie=new de;ie.setAttribute("position",new Gt(at,3)),ie.setIndex(Lt),ie.computeVertexNormals(),ie.translate(0,.44,k),mt(F,ie)}t.add(Zt(Mt(F),U,!1))}this.wipers=[.1,-.62].map(F=>{let k=new ue,at=n.front(F,1.7)?.n||new L(0,.55,.83),Lt=n.front(F,1.66)?.p.z??1.72;k.position.set(F,1.6,Lt+.055);let ie=new ue;ie.rotation.x=-Math.atan2(at.y,at.z),k.add(ie);let Ht=new ue;ie.add(Ht);let we=Zt(Hn(.012,.34,.012,.004),_,!1);we.position.y=.17;let Kt=Zt(Hn(.012,.6,.018,.004),R,!1);Kt.position.set(.012,.4,-.012),Ht.add(we,Kt);let Me=Zt(new He(.018,.02,.03,14).rotateX(Math.PI/2),_,!1);return ie.add(Me),Ht.rotation.z=-1.42,t.add(k),Ht});let Xe=n.back(0,1.3).p.z;{let F=Hn(.05,.17,.035,.014);F.translate(-.075,1.34,Xe-.018),kt.push(F);let k=new ds(.012,.11,6,12);k.translate(-.075,1.34,Xe-.046),gt.push(k)}this.spare=new ue,this.spare.position.set(.44,1.1,Xe-.15),this.spare.rotation.y=Math.PI/2,t.add(this.spare);let me=document.createElement("canvas");me.width=256,me.height=72;{let F=me.getContext("2d");F.fillStyle="#dcdad2",F.fillRect(0,0,256,72),F.strokeStyle="#33363a",F.lineWidth=3,F.strokeRect(5,5,246,62),F.fillStyle="#23262b",F.font='600 46px "IBM Plex Mono", monospace',F.textAlign="center",F.fillText("SWB\xB7K26",128,52)}let Be=new ei(me);Be.colorSpace=je,Be.anisotropy=8;let wt=new Jt({map:Be,roughness:.5}),qe=Zt(new en(.42,.118),wt,!1);qe.rotation.y=Math.PI,qe.position.set(-.42,.94,Xe-.012),t.add(qe);{let F=Hn(.46,.15,.014,.01);F.translate(-.42,.94,Xe-.003),kt.push(F)}let jt=yt(0,.72)+.055,se=Zt(new en(.42,.118),wt,!1);se.position.set(0,.728,jt+.009),t.add(se);{let F=Hn(.45,.145,.016,.008);F.translate(0,.728,jt),kt.push(F)}{let F=[new Ne(1.8,.04,2.3).translate(0,.46,-.02),new Ne(1.18,.06,5.4).translate(0,.47,.05),new Ne(.1,.13,5).translate(.45,.4,0),new Ne(.1,.13,5).translate(-.45,.4,0),new He(.05,.05,1.4,12).rotateZ(Math.PI/2).translate(0,.42,-1.75),new ii(.14,16,12).translate(0,.42,-1.75),new He(.04,.04,1.4,12).rotateZ(Math.PI/2).translate(0,.36,1.7),new He(.09,.09,.7,14).rotateX(Math.PI/2).translate(-.25,.36,-.6)];t.add(Zt(Mt(F),P))}for(let F of[-1,1]){let k=Hn(.16,.035,1.95,.014);k.translate(F*1,.41,-.03),kt.push(k);for(let at of[-.8,0,.8]){let Lt=new Ne(.2,.03,.05);Lt.translate(F*.88,.42,at),kt.push(Lt)}for(let at=0;at<3;at++){let Lt=new Ne(.012,.006,1.8);Lt.translate(F*(.97+at*.035),.43,-.03),gt.push(Lt)}}gt.push(new He(.03,.03,.35,16,1,!0).rotateX(Math.PI/2).translate(-.6,.36,-2.7)),t.add(Zt(Mt(kt),_)),t.add(Zt(Mt(ge),P)),t.add(Zt(Mt(gt),O,!1));let D=Zt(Hn(.44,.075,.44,.03),new Jt({color:13618630,roughness:.6}));D.position.set(0,2.735,-.55),t.add(D);let A=this.cab=wm(this.cm);t.add(A.cab,A.base,A.bare,A.full,A.wheel,A.gauges,A.screen,A.tag),this.lampMat=this.cm.glow,this.doorOpen=0,this.lampOn=0,this.wheels=[];let Z=Sr(new Jt({color:1776153,roughness:.95,normalMap:d.normalMap,normalScale:new rt(1.6,1.6),aoMap:d.aoMap})),dt=new Jt({color:1907739,roughness:.82,bumpScale:1.6,bumpMap:Uo(2048,128,(F,k,at)=>{F.fillStyle="#555",F.fillRect(0,0,k,at),F.fillStyle="#666";for(let Lt=0;Lt<256;Lt++)F.fillRect(Lt*8,108,4,16);F.fillStyle="#777",F.fillRect(0,98,k,4),F.fillRect(0,14,k,5),F.font="700 48px Inter, Arial, sans-serif",F.textBaseline="middle",F.fillStyle="#aaa";for(let Lt of[40,1064])F.fillText("SWITCHBACK",Lt,60),F.font="500 30px Inter, Arial, sans-serif",F.fillText("A/T  LT245/75 R17  M+S",Lt+380,62),F.font="700 48px Inter, Arial, sans-serif"},!1)});this.tireMat=Z,this.rimMat=new Jt({color:5592666,roughness:.34,metalness:.85});let st=new Jt({color:2895152,roughness:.5,metalness:.8,side:Fe}),At=new Jt({color:9211280,roughness:.3,metalness:1}),Ct=new Wi;Ct.absarc(0,0,.232,0,Math.PI*2);for(let F=0;F<6;F++){let k=F/6*Math.PI*2,at=(Kt,Me)=>[Math.cos(k+Me)*Kt,Math.sin(k+Me)*Kt],Lt=new or,ie=[at(.092,-.22),at(.204,-.375),at(.204,.375),at(.092,.22)],Ht=4,we=(Kt,Me,E)=>[Kt[0]+(Me[0]-Kt[0])*E,Kt[1]+(Me[1]-Kt[1])*E];for(let Kt=0;Kt<Ht;Kt++){let Me=ie[Kt],E=ie[(Kt+1)%Ht],H=ie[(Kt+2)%Ht],J=we(Me,E,.18),X=we(Me,E,.82),V=we(E,H,.18);Kt||Lt.moveTo(...J),Lt.lineTo(...X),Lt.quadraticCurveTo(...E,...V)}Lt.closePath(),Ct.holes.push(Lt)}let nt=new Is(Ct,{depth:.022,bevelEnabled:!0,bevelThickness:.012,bevelSize:.009,bevelOffset:-.004,bevelSegments:3,curveSegments:14});{let F=nt.attributes.position;for(let k=0;k<F.count;k++){let at=Math.hypot(F.getX(k),F.getY(k));F.setZ(k,F.getZ(k)-.028*Math.exp(-(((at-.1)/.05)**2))+.012*Math.max(0,(at-.12)/.11))}nt.computeVertexNormals()}nt.rotateY(Math.PI/2);let it=F=>{let k=new ue,at=.135,Lt=.238,ie=F/.42,Ht=bt=>new Ls(bt.map(ht=>new rt(ht[0],ht[1])),64),we=Ht([[F*.955,-at*1],[F*.988,-at*.86],[F,-at*.55],[F,0],[F,at*.55],[F*.988,at*.86],[F*.955,at*1]]);{let bt=we.attributes.uv;for(let ht=0;ht<bt.count;ht++)bt.setX(ht,bt.getX(ht)*8)}we.rotateZ(Math.PI/2),k.add(Zt(we,Z));for(let bt of[1,-1]){let ht=Ht([[Lt-.004,.105],[Lt+.008,.124],[Lt+.03,.136],[F*.78,.147],[F*.88,.145],[F*.958,at*.99]].reverse());ht.rotateZ(-Math.PI/2);let Pt=Zt(ht,dt);bt<0&&(Pt.rotation.y=Math.PI),k.add(Pt)}let Kt=Ht([[.225,-.115],[.215,-.06],[.205,.03],[.222,.085],[.232,.118],[.243,.121],[.243,.108]]);Kt.rotateZ(-Math.PI/2);let Me=new ue;k.add(Me),k.userData.face=Me,Me.add(Zt(Kt,st,!1));let E=Zt(nt,this.rimMat,!1);E.position.x=.052,Me.add(E);let H=Zt(new He(.034,.038,.03,28).rotateZ(-Math.PI/2),_,!1);H.position.x=.066,Me.add(H);let J=Zt(new He(.012,.012,.004,20).rotateZ(-Math.PI/2),new Jt({color:16734751,roughness:.4}),!1);J.position.x=.082,Me.add(J);let X=[];for(let bt=0;bt<6;bt++){let ht=(bt+.5)/6*6.283;X.push(new He(.0095,.0105,.03,6).rotateZ(-Math.PI/2).translate(.064,Math.cos(ht)*.062,Math.sin(ht)*.062))}Me.add(Zt(Mt(X),O,!1));let V=Zt(new He(.165,.165,.02,40).rotateZ(Math.PI/2),At,!1);V.position.x=-.02,Me.add(V);let ot=Zt(new He(.215,.215,.004,32).rotateZ(Math.PI/2),U,!1);return ot.position.x=-.06,Me.add(ot),k};this.mkWheel=it;{let F=it(.4);F.scale.set(.9,.93,.93),this.spare.add(F)}for(let[F,k]of[[.855,1.7],[-.855,1.7],[.855,-1.75],[-.855,-1.75]]){let at=new ue;at.position.set(F,.42,k),this.root.add(at);let Lt=it(.42);Lt.userData.face.rotation.y=F<0?Math.PI:0,at.add(Lt),this.wheels.push({piv:at,w:Lt,x:F,z:k,front:k>0})}let St=.985;this.blob=new oe(new en(2.9,6.4).rotateX(-Math.PI/2),new fn({map:$p(),transparent:!0,depthWrite:!1,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-4})),this.blob.renderOrder=2,this.scene.add(this.blob),this.spots=[];for(let F of[-.68,.68]){let k=new oa(16773590,0,70,.48,.55,1.4);k.position.set(F,1.02,2.95),k.target.position.set(F*1.6,-.6,22),t.add(k,k.target),this.spots.push(k)}this.barSpot=new oa(15988479,0,120,.75,.6,1.2),this.barSpot.position.set(0,2.95,1),this.barSpot.target.position.set(0,-1,30),t.add(this.barSpot,this.barSpot.target),this.beamMat=new Le({transparent:!0,depthWrite:!1,blending:fi,side:Fe,uniforms:{uI:{value:0},uTime:Ge.uTime},vertexShader:"varying float vT; varying vec3 vP; void main(){ vT = uv.y; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying float vT; varying vec3 vP; uniform float uI; uniform float uTime;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        void main(){ float a = pow(vT, 3.0) * smoothstep(0.0, 0.25, 1.0 - vT) * uI; gl_FragColor = vec4(vec3(1.0,0.93,0.8)*a*0.05, 1.0); }`}),this.beams=new ue,t.add(this.beams);for(let F of[-.68,.68]){let k=new oe(new He(.1,5.5,22,20,1,!0),this.beamMat);k.geometry.translate(0,-11,0),k.rotation.x=-Math.PI/2+.03,k.position.set(F,1.02,2.95),k.rotation.z=F*.01,this.beams.add(k)}let Ft=this.parts={},B=this.mats.darkMetal,Q=(F,k=.025)=>new He(k,k,F,8),ct=new ue;for(let F of[-.82,.82]){let k=Zt(Q(4),B);k.rotation.x=Math.PI/2,k.position.set(F,2.82,-.85),ct.add(k)}for(let F=0;F<6;F++){let k=Zt(Q(1.7),B);k.rotation.z=Math.PI/2,k.position.set(0,2.82,-2.8+F*.78+.05),ct.add(k)}for(let F of[-.82,.82])for(let k of[-2.6,-.9,.9]){let at=Zt(Q(.22,.03),B);at.position.set(F,2.72,k),ct.add(at)}for(let F of[-.82,-.38]){let k=Zt(Q(2.1,.022),B);k.position.set(F,1.75,-2.83),ct.add(k)}for(let F=0;F<6;F++){let k=Zt(Q(.44,.02),B);k.rotation.z=Math.PI/2,k.position.set(-.6,.95+F*.32,-2.83),ct.add(k)}Ft.rack=ct;let _t=new ue,It=Sr(new Jt({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,metalness:.4,roughness:1,envMapIntensity:1.4}));for(let F of[-2.15,-1.05]){let k=Zt(new Ne(1.62,.04,1.02),[B,B,It,B,B,B]);k.position.set(0,2.88,F),_t.add(k)}Ft.solar=_t;let Dt=new ue;{let F=new Ne(2,2,2,20,12,28),k=F.attributes.position;for(let ie=0;ie<k.count;ie++){let Ht=[k.getX(ie),k.getY(ie),k.getZ(ie)],we=Math.pow(Ht.reduce((Me,E)=>Me+Math.abs(E)**7,0),1/7);Ht=Ht.map(Me=>Me/we);let Kt=Ht[2]>.2?1-.45*((Ht[2]-.2)/.8)**2:1;k.setXYZ(ie,Ht[0]*.44*(.9+.1*Kt),Ht[1]>0?Ht[1]*.24*Kt:Ht[1]*.13,Ht[2]*.7)}F.computeVertexNormals();let at=Zt(F,new fs({color:1513498,roughness:.42,clearcoat:.5,clearcoatRoughness:.2}));at.position.set(0,2.99,.14),Dt.add(at);let Lt=Zt(Hn(.89,.012,1.38,.005),_,!1);Lt.position.set(0,2.99,.13),Dt.add(Lt)}Ft.box=Dt;let Qt=new ue,ut=Zt(new Ne(1.5,.12,.12),B);ut.position.set(0,2.95,.98),Qt.add(ut),this.barMat=new Jt({color:16777215,emissive:15988479,emissiveIntensity:.1,roughness:.1});for(let F=0;F<8;F++){let k=Zt(new Ri(.045,12),this.barMat,!1);k.position.set(-.63+F*.18,2.95,1.045),Qt.add(k)}Ft.lights=Qt;let ce=Bo(new Jt({color:14273972,roughness:.9,side:Fe,normalMap:f,normalScale:new rt(.6,.6)}),16767136,1.4);ce.onBeforeCompile=(F=>k=>{F(k),k.fragmentShader=k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.35,0.12)*0.8, step(0.5, fract(vNormalMapUv.x*0.999)) * 0.0 + step(fract(vNormalMapUv.x/8.0), 0.18));`)})(ce.onBeforeCompile);let Xt=new ue,Nt=Zt(new He(.09,.09,3.2,12).rotateX(Math.PI/2),new Jt({color:2763565,roughness:.4,metalness:.4}));Nt.position.set(-St-0,2.5,-1),Xt.add(Nt),Ft.awning=Xt;let he=new ue,Ye=new en(2.6,3.1,8,4);Ye.rotateX(-Math.PI/2);let An=Ye.attributes.position,$o=Ye.attributes.uv;for(let F=0;F<An.count;F++){let k=An.getX(F);An.setY(F,-.12*(k+1.3)-.05*Math.sin((k+1.3)/2.6*Math.PI)),$o.setXY(F,An.getZ(F)*8,k)}Ye.computeVertexNormals();let Ir=Zt(Ye,ce);Ir.position.set(-St-1.38,2.52,-1),he.add(Ir);for(let F of[-2.45,.45]){let k=Zt(Q(2.2,.025),B);k.position.set(-St-2.6,1.1,F),he.add(k)}this.stringLights=[];let Jo=new Jt({color:3351040,emissive:16758880,emissiveIntensity:0});for(let F=0;F<12;F++){let k=Zt(new ii(.035,8,6),Jo,!1),at=F/11;k.position.set(-St-2.58,2.18-Math.sin(at*Math.PI)*.15,-2.45+at*2.9),he.add(k)}this.bulbMat=Jo,Ft.awningOpen=he;let Fa=new ue,Ko=new Jt({color:4151861,roughness:.55});for(let F of[-.62,.62]){let k=Zt(new Ne(.2,.5,.36),Ko);k.position.set(F,1.4,-2.98),Fa.add(k)}Ft.tank=Fa;let Fi=new ue,Lr=Zt(new He(.16,.16,.6,14).rotateZ(Math.PI/2),new Jt({color:3108771,roughness:.4}));Lr.position.set(St-.15,.4,-.7),Fi.add(Lr),Ft.water=Fi;let Ss=new ue;for(let F of[-.75,.75]){let k=Zt(Q(.75,.04),B);k.position.set(F,.88,3.08),Ss.add(k)}let Dr=Zt(Q(1.6,.04),B);Dr.rotation.z=Math.PI/2,Dr.position.set(0,1.24,3.08),Ss.add(Dr);let ws=Zt(Q(1.6,.04),B);ws.rotation.z=Math.PI/2,ws.position.set(0,.72,3.12),Ss.add(ws);for(let F of[-.3,.3]){let k=Zt(Q(.55,.03),B);k.position.set(F,.98,3.1),Ss.add(k)}Ft.bull=Ss;let Ua=new ue;for(let F of[-.6,-.42]){let k=Zt(new He(.045,.045,.3,10).rotateX(Math.PI/2),N);k.position.set(F,.45,-2.85),Ua.add(k)}Ft.engine=Ua;for(let F in Ft)Ft[F].visible=!1,t.add(Ft[F]);this.body.traverse(F=>F.layers.enable(1));for(let F of this.wheels)F.piv.traverse(k=>k.layers.enable(1));for(let F of this.glass)F.layers.disable(1);this.beams.traverse(F=>F.layers.disable(1))}applyLook(){let t=ko[this.paint]||ko.sage;this.paintU.uUp.value.set(t.up),this.paintU.uLo.value.set(t.lo),this.paintU.uStripe.value.set(t.stripe);for(let n of["rack","solar","box","lights","awning","tank","water","bull","engine"])this.parts[n].visible=!!this.ups[n];this.parts.awningOpen.visible=!!this.ups.awning&&this.camped,this.parts.awning.visible=!!this.ups.awning&&!this.camped,this.cab.full.visible=!!this.ups.bed,this.cab.bare.visible=!this.ups.bed,Tr.uWoodC.value=this.ups.bed?1:0;let e=this.stats;for(let n of this.wheels)n.r!==e.rad&&(n.piv.remove(n.w),n.w=this.mkWheel(e.rad),n.piv.add(n.w),n.r=e.rad,n.w.traverse(s=>s.layers.enable(1)),n.w.userData.face.rotation.y=n.x<0?Math.PI:0),n.piv.position.y=e.rad;this.tireMat.normalScale.set(this.ups.tires?3:1.6,this.ups.tires?3:1.6),this.body.position.y=e.lift+(e.rad-.42)}place(t,e,n){this.x=t,this.z=e,this.yaw=n,this.v=0,this.y=Gs(t,e)+0,this.vy=0}update(t,e,n,s){let r=this.stats,a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=o,c=-a,h={},d=Gs(this.x,this.z,h);this.onRoad=h.d<an/2+.4;let u=h.d<an/2+1.8,f=h.lake;this.inWater=!!(f&&d<f.level-.35);let p=this.wheels.map(tt=>Gs(this.x+a*tt.z+l*tt.x,this.z+o*tt.z+c*tt.x)),y=(p[0]+p[1])/2,g=(p[2]+p[3])/2,m=(p[1]+p[3])/2,v=(p[0]+p[2])/2,b=Math.atan2(y-g,3.45),M=Math.atan2(v-m,1.72),T=e.throttle,w=e.brake;s||(T=0),this.camped&&(T=0,w=1);let x=0,S=this.onRoad?1:u?.85:r.off,I=r.vmax*S;this.v>=-.3?(x+=T*r.accel*Math.max(0,1-(this.v/I)**2),w>0&&this.v>.4?x-=w*9:w>0&&(x-=w*2.4*(this.v>-25/3.6?1:0))):(T>0&&(x+=T*9),w>0&&(x-=w*2.4*(this.v>-25/3.6?1:0))),e.hand&&(x-=Math.sign(this.v)*7);let _=this.onRoad?.12:u?.5:this.ups.tires?.8:1.5;x-=Math.sign(this.v)*(_+42e-5*this.v*this.v),this.v>I&&(x-=(this.v-I)*1.2),x-=9.81*Math.sin(b)*(this.ups.engine?.62:.8),this.inWater&&(x-=this.v*3);let R=this.v+x*t;T===0&&Math.abs(R)<.15&&Math.sign(R)!==Math.sign(this.v)?this.v=0:this.v=R,T===0&&w===0&&Math.abs(this.v)<.25&&Math.abs(Math.sin(b))<.12&&(this.v*=.9),this.braking=w>0&&this.v>.3;let P=.6/(1+Math.abs(this.v)*.065);this.steer+=(e.steer*P-this.steer)*Math.min(1,t*5);let C=this.v*Math.tan(this.steer)/3.45;e.hand&&Math.abs(this.v)>6&&(C*=1.5),this.yaw-=C*t;let N=this.x,O=this.z;this.x+=Math.sin(this.yaw)*this.v*t,this.z+=Math.cos(this.yaw)*this.v*t,this.bump=Math.max(0,this.bump-t*3);let U=0;for(let tt of[-1.7,0,1.7]){let ft=this.x+Math.sin(this.yaw)*tt,Tt=this.z+Math.cos(this.yaw)*tt;n.obstaclesNear(ft,Tt,(q,lt,pt)=>{let zt=ft-q,mt=Tt-lt,Mt=Math.hypot(zt,mt),ge=pt+1;Mt<ge&&Mt>1e-4&&(this.x+=zt/Mt*(ge-Mt),this.z+=mt/Mt*(ge-Mt),U=Math.max(U,Math.abs(this.v)))})}U>1.5&&(this.v*=this.ups.bull?.75:-.2,this.bump=Math.min(1,U/10),this.onHit&&this.onHit(U));let z=Gs(this.x,this.z,h);((z-d)/Math.max(.01,Math.hypot(this.x-N,this.z-O))>.9&&!this.onRoad||h.lake&&z<h.lake.level-1.1)&&(this.x=N,this.z=O,this.v*=-.15,this.onHit&&this.onHit(4));let W=this.onRoad?0:(Pe(this.x*.9,this.z*.9)*.05+Pe(this.x*3,this.z*3)*.02)*Math.min(1,Math.abs(this.v)/6)*(this.ups.lift?.6:1),$=(p[0]+p[1]+p[2]+p[3])/4+W;return this.vy+=(($-this.y)*90-this.vy*14)*t,this.y+=this.vy*t,this.y<$-.15&&(this.y=$-.15,this.vy=0),this.pitch+=(b-this.pitch)*Math.min(1,t*10),this.roll+=(M-this.roll)*Math.min(1,t*10),this.lean+=(-C*this.v*.006-this.lean)*Math.min(1,t*4),this.dive+=(-x*.006-this.dive)*Math.min(1,t*5),this.wheelRot+=this.v*t/r.rad,this.accel=x,this.sync(),{dist:Math.hypot(this.x-N,this.z-O)}}sync(){this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,0,0),this.root.rotateY(this.yaw),this.root.rotateX(-this.pitch),this.root.rotateZ(this.roll),this.body.rotation.set(this.dive,0,this.lean),this.fwdU.value.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.root.updateMatrixWorld(!0),Tr.uVanInv.value.copy(this.body.matrixWorld).invert();for(let t of this.wheels)t.piv.rotation.y=t.front?-this.steer:0,t.w.rotation.x=this.wheelRot;this.blob.position.set(this.x,Gs(this.x,this.z)+.04,this.z),this.blob.rotation.set(-this.pitch*0,0,0),this.blob.rotation.y=this.yaw,this.blob.quaternion.copy(this.root.quaternion),this.blob.material.opacity=.8-Math.min(.5,(this.y-Gs(this.x,this.z))*.8)}animate(t,e){let n=this.cab,s=Math.min(1,t*2.2);this.doorOpen+=Math.sign((e.door?1:0)-this.doorOpen)*Math.min(Math.abs((e.door?1:0)-this.doorOpen),t*.9);let r=this.doorOpen,a=Math.min(1,r*5),o=Math.max(0,(r-.12)/.88),l=o*o*(3-2*o);this.door.position.set(-.085*a*a*(3-2*a),0,-1.3*l),Tr.uDoorO.value=l,n.spin.rotation.z=this.steer*5.5,n.nSpeed.rotation.z=-Math.PI*(.75+1.5*Math.min(1,Math.abs(this.v)*3.6/160))+0;let c=Math.abs(this.v)*3.6%34/34;this.rev=(this.rev||0)+((e.engine?.85+(Math.abs(this.v)>1?1.1+c*1.7:0)+e.throttle*.5:0)-(this.rev||0))*Math.min(1,t*5),n.nRev.rotation.z=-Math.PI*(.75+1.5*this.rev/6),this.wipeT=(this.wipeT||0)+t;let h=e.rain>.25?.5-.5*Math.cos(this.wipeT*4.2):0;this.wipe=(this.wipe||0)+(h-(this.wipe||0))*Math.min(1,t*12);for(let p of this.wipers)p.rotation.z=-1.42+this.wipe*1.75;this.swing=this.swing||[0,0,0,0];let d=this.swing,u=(this.accel||0)*.03,f=this.steer*this.v*.03;if(d[1]+=((-d[0]+u)*60-d[1]*2.2)*t,d[0]+=d[1]*t,d[3]+=((-d[2]+f)*60-d[3]*2.2)*t,d[2]+=d[3]*t,n.tag.rotation.set(d[0],0,d[2]),this.lampOn+=((e.lamp?1:0)-this.lampOn)*s,Tr.uLamp.value=this.lampOn*e.lampK,this.lampMat.color.setRGB(.55,.52,.46).multiplyScalar(.4+0).lerp(new Et(7,4.6,2.4).multiplyScalar(e.lampK),this.lampOn),this.cm.gauge.emissiveIntensity=e.night>.3&&e.engine?.55:.12,this.cm.screen.emissiveIntensity=e.engine?e.night>.3?.5:1.6:0,n.radio.s!==e.clock){n.radio.s=e.clock;let p=n.radio.c.getContext("2d");p.fillStyle="#040404",p.fillRect(0,0,256,112),p.fillStyle="#ff6a2c",p.font='500 54px "IBM Plex Mono", monospace',p.textAlign="center",p.fillText(e.clock,128,58),p.font='400 19px "IBM Plex Mono", monospace',p.fillStyle="#b8471c",p.fillText("FM 98.6 \xB7 SWB",128,94),n.radio.t.needsUpdate=!0}}mask(t){for(let[e,n,s]of this.skins)e.material=t?s:n}setLights(t,e){let n=this.headlights;for(let s of this.spots)s.intensity=n?135:0;this.barSpot.intensity=n&&this.ups.lights&&e?380:0,this.headMat.emissiveIntensity=n?16:0,this.barMat.emissiveIntensity=n&&this.ups.lights&&e?40:.1,this.paintU.uTailI.value=this.braking?9:n?2:0,this.drlMat.emissiveIntensity=n?6:this.engineOn&&!this.camped?2.2:.05,this.beamMat.uniforms.uI.value=n?t?1:.25:0,this.beams.visible=n}};var nf=512,Tm=32,Em=new Ie;function FM(i,t){let e=i.value;Object.defineProperty(i,"value",{get:()=>e,set:n=>{Gn(t),e=n}})}var wa=class i extends oe{constructor(){let t=i.SkyShader,e=new Le({name:t.name,uniforms:Yi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:pn,depthWrite:!1});super(new Ne(1,1,1),e),FM(e.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new ke(nf,nf,{type:We,format:ha,depthBuffer:!1,generateMipmaps:!0,minFilter:Xn,magFilter:on,wrapS:Vn,wrapT:Vn});let n=new de;n.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new Gt([0,2,0,0,2,0],2)),this._noiseMesh=new oe(n,new Le({name:ef.name,vertexShader:ef.vertexShader,fragmentShader:ef.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new Ci(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh,o=!0;e.uniforms.noiseMap.value=r.texture,e.onBeforeRender=function(c,h,d){o===!0&&(o=!1,l(c,d)),c.getCurrentViewport(Em),e.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*Em.w),e.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function l(c,h){let d=c.getRenderTarget(),u=c.getActiveCubeFace(),f=c.getActiveMipmapLevel(),p=c.xr.enabled,y=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=p,c.shadowMap.autoUpdate=y,c.setRenderTarget(d,u,f);let g=h.viewport;g!==void 0&&c.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},ef={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Tm}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};wa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Et(.451084,.681483,1)},mieAlbedo:{value:new Et(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Et(.3125,1,.04375)},sunPosition:{value:new L},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new L(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${nf}.0;
		const float NOISE_CELLS = ${Tm}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Rm=.22,Ch=[[-.12,.002],[0,.03],[.05,.12],[.15,.5],[.24,1.2],[.53,3],[.75,4.2],[1.2,5]],UM=i=>{for(let t=1;t<Ch.length;t++)if(i<Ch[t][0]){let[e,n]=Ch[t-1],[s,r]=Ch[t];return n+(r-n)*Math.max(0,(i-e)/(s-e))}return 5};function Am(i,t){let e=i.material;e.uniforms.uSkyK={value:Rm},e.uniforms.uGround={value:new Et},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform float uSkyK; uniform vec3 uGround;
void main() {`).replace("gl_FragColor = vec4( texColor, 1.0 );",`vec3 oc = min( texColor, vec3( 400.0 ) ) * uSkyK; ${t?"oc = mix( oc, uGround, smoothstep( 0.02, -0.06, direction.y ) );":""} gl_FragColor = vec4( oc, 1.0 );`)}var Ph=class{constructor(t,e,n){this.r=t,this.scene=e,this.Q=n,this.sky=new wa,this.sky.scale.setScalar(9e3),this.sky.renderOrder=-10,e.add(this.sky),Am(this.sky,!1);let s=this.sky.material.uniforms;s.rayleigh.value=1.4,s.mieCoefficient.value=.0045,s.mieDirectionalG.value=.82,s.cloudCoverage.value=.38,s.cloudDensity.value=.5,s.cloudScale.value=18e-5,this.envScene=new cs,this.envSky=new wa,this.envSky.scale.setScalar(900),this.envScene.add(this.envSky),Am(this.envSky,!0),this.pmrem=new da(t),this.envRT=null,this.lastEnv=-1,this.cubeRT=new vr(32,{type:We}),this.cubeCam=new Us(1,2e3,this.cubeRT),this.envScene.add(this.cubeCam),this.sun=new yo(16777215,3),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(n.shadow,n.shadow);let a=this.ext=n.shadowExt;r.camera.left=-a,r.camera.right=a,r.camera.top=a,r.camera.bottom=-a,r.camera.near=1,r.camera.far=900,r.bias=-4e-4,r.normalBias=.06,r.radius=n.shadowRadius,r.blurSamples=12,e.add(this.sun,this.sun.target),this.hemi=new xo(9414344,2564893,0),e.add(this.hemi),this.sunDir=new L,this.lightDir=new L;let o=4500,l=new Float32Array(o*3),c=new Float32Array(o),h=Math.random;for(let u=0;u<o;u++){let f=new L(h()*2-1,h()*2-1,h()*2-1);u<o*.45&&f.set(h()*2-1,(h()-.5)*.18,h()*2-1).applyAxisAngle(new L(1,.2,.3).normalize(),1.1),f.normalize().multiplyScalar(4e3),l.set([f.x,f.y,f.z],u*3),c[u]=Math.pow(h(),6)*3+.6}let d=new de;d.setAttribute("position",new _e(l,3)),d.setAttribute("size",new _e(c,1)),this.starMat=new Le({transparent:!0,depthWrite:!1,blending:fi,uniforms:{uA:{value:0},uTime:Ge.uTime},vertexShader:"attribute float size; varying float vS; uniform float uTime; void main(){ vS = size; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = size * (0.8 + 0.35*sin(uTime*3.0 + position.x)); }",fragmentShader:"uniform float uA; varying float vS; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vec3(0.9,0.95,1.0)*a*uA*vS*0.9, 1.0); }"}),this.stars=new us(d,this.starMat),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new oe(new Ri(70,32),new fn({color:new Et(2.4,2.35,2.2),transparent:!0,depthWrite:!1,fog:!1})),this.moon.renderOrder=-8,e.add(this.moon),this.fogColor=new Et,this.sunFog=new Et,this.night=0,this.golden=0}update(t,e,n,s){let r=(t-5.75)/14.5,a=((t-20.25)%24+24)%24/9.5,o=r>=0&&r<=1?Math.sin(r*Math.PI)*1.05:-Math.sin(Math.min(1,a)*Math.PI)*.55,l=r>=0&&r<=1?r*Math.PI:Math.PI+Math.min(1,a)*Math.PI;this.sunDir.set(Math.cos(l),Math.sin(o),Math.sin(l)*.35+.45).normalize();let c=this.sunDir.y,h=this.sky.material.uniforms,d=this.envSky.material.uniforms,u=.3+s*.55;for(let S of[h,d])S.sunPosition.value.copy(this.sunDir),S.cloudCoverage.value=u,S.cloudDensity.value=.45+s*.4,S.rayleigh.value=1.2+(1-Math.min(1,Math.abs(c)*3))*1.6,S.mieCoefficient.value=.004+s*.01,S.time.value=Ge.uTime.value;d.showSunDisc.value=0,this.sky.position.copy(e),this.stars.position.copy(e),this.night=Mn.smoothstep(-c,-.02,.16),this.golden=Math.max(0,1-Math.abs(c-.07)/.12)*(1-this.night),this.starMat.uniforms.uA.value=this.night*1.7*(1-s*.8);let f=new L(-this.sunDir.x,Math.abs(this.sunDir.y)*.8+.15,-this.sunDir.z+.3).normalize();this.moon.position.copy(e).addScaledVector(f,3800),this.moon.lookAt(e),this.moon.material.opacity=this.night*(1-s*.7);let p=c>-.06;if(this.lightDir.copy(p?this.sunDir:f),p){let S=1/(Math.max(c,0)+.045),I=Mn.smoothstep(c,-.045,.02),_=Math.exp(-.045*S),R=Math.exp(-.095*S),P=Math.exp(-.2*S),C=_;this.sun.color.setRGB(1,R/C,P/C),this.sun.intensity=17*_*I*(1-s*.93)}else this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.55*(1-s*.7);this.hemi.intensity=this.night*.25,Ge.uSunDir.value.copy(this.lightDir),Ge.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI);let y=this.sun.shadow,g=this.ext*2/y.mapSize.x,m=n.clone().addScaledVector(this.ahead||new L,this.ext*.45);m.x=Math.round(m.x/g)*g,m.z=Math.round(m.z/g)*g,this.sun.position.copy(m).addScaledVector(this.lightDir,400),this.sun.target.position.copy(m),this.sun.target.updateMatrixWorld();let v=Mn.smoothstep(c,-.1,.3),b=UM(c)*Rm*(1-s*.45);this.day=v;let M=this.sun.intensity*Math.max(.02,this.lightDir.y);d.uGround.value.setRGB(.075,.078,.05).multiplyScalar(M/Math.PI*.8).multiply(this.sun.color).add(new Et(.06,.068,.06).multiplyScalar(b)),this.fogColor.setRGB(.8,.95,1.2).multiplyScalar(b*.9).lerp(new Et(.012,.016,.03),this.night),this.sunFog.copy(this.sun.color).multiplyScalar(p?this.sun.intensity*.01:.02);let T=this.sun.color.r*.21+this.sun.color.g*.72+this.sun.color.b*.07,w=M*T+Math.PI*b;this.exposure=Mn.lerp(Math.min(5,.56*Math.pow(12/Math.max(w,.02),.78)),1.7,this.night),this.exposure*=1-s*.22,this.av=b;let x=Math.round(t*12)+Math.round(s*10)*1e3;if(x!==this.lastEnv){this.lastEnv=x;let S=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,.02,1,2e3),this.scene.environment=this.envRT.texture,S&&S.dispose(),this.cubeCam.update(this.r,this.envScene)}this.scene.environmentIntensity=this.Q.envOn*(1.35-this.night*.8)}};var Ih=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BM=new Ci(-1,1,1,-1,0,1),sf=class extends de{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},OM=new sf,Ea=class{constructor(t){this._mesh=new oe(OM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Lh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Cm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ta=class i extends Ih{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(r,a,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new ke(r,a,{type:We,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new ke(r,a,{type:We,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Cm;this.highPassUniforms=Yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yi.clone(Lh.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Lh.vertexShader,fragmentShader:Lh.fragmentShader,premultipliedAlpha:!0,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new Ea(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ta.BlurDirectionX=new rt(1,0);Ta.BlurDirectionY=new rt(0,1);var Ho="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",zM=`uniform float cNear; uniform float cFar;
  float linDepth(float d){ float z = d * 2.0 - 1.0; return 2.0 * cNear * cFar / (cFar + cNear - z * (cFar - cNear)); }`,Dh=class{constructor(t,e){this.r=t,this.Q=e;let n={type:We,depthBuffer:!0};this.sceneRT=new ke(1,1,{...n,samples:e.msaa}),this.sceneRT.depthTexture=new Ai(1,1),this.sceneRT.depthTexture.type=ri,this.a=new ke(1,1,{type:We,depthBuffer:!1}),this.b=new ke(1,1,{type:We,depthBuffer:!1}),this.rays=new ke(1,1,{type:We,depthBuffer:!1}),this.mask=new ke(1,1,{type:Ln,depthBuffer:!0}),this.white=new fn({color:16777215}),this.on={fog:!0,rays:!0,blur:!0,bloom:!0,grade:!0,ao:!0},this.prevVP=new pe,this.invVP=new pe,this.first=!0,this.aoRT=new ke(1,1,{type:We,depthBuffer:!1}),this.invP=new pe,this.aoM=new Le({vertexShader:Ho,uniforms:{tD:{value:null},invP:{value:this.invP},p11:{value:1},rad:{value:1.6},k:{value:1},res:{value:new rt}},fragmentShader:`varying vec2 vUv; uniform sampler2D tD; uniform mat4 invP; uniform float p11; uniform float rad; uniform float k; uniform vec2 res;
      vec3 vp(vec2 uv){ float d = texture2D(tD, uv).r; vec4 p = invP * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        float d0 = texture2D(tD, vUv).r; if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
        vec3 P = vp(vUv);
        vec2 px = 1.0 / res;
        vec3 Pr = vp(vUv + vec2(px.x, 0.0)), Pl = vp(vUv - vec2(px.x, 0.0)), Pu = vp(vUv + vec2(0.0, px.y)), Pd = vp(vUv - vec2(0.0, px.y));
        vec3 dx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl;
        vec3 dy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
        vec3 N = normalize(cross(dx, dy));
        float r = rad * p11 * 0.5 / max(0.5, -P.z);
        r = min(r, 0.12);
        float a0 = hash(vUv * res) * 6.2831, ao = 0.0;
        const int D = 8; const int S = 5;
        for (int i = 0; i < D; i++) {
          float a = a0 + float(i) * 6.2831 / float(D);
          vec2 dir = vec2(cos(a), sin(a));
          float maxh = 0.0;
          for (int j = 1; j <= S; j++) {
            float t = (float(j) - hash(vUv * 31.0 + float(i))) / float(S);
            vec3 v = vp(vUv + dir * r * t) - P; float L = length(v);
            float h = dot(N, v) / (L + 1e-4) - 0.08;
            float fall = 1.0 - smoothstep(rad * 0.5, rad * 1.6, L);
            maxh = max(maxh, h * fall);
          }
          ao += maxh;
        }
        ao = 1.0 - clamp(ao / float(D) * k, 0.0, 0.85);
        gl_FragColor = vec4(ao, ao, ao, 1.0);
      }`}),this.fogM=new Le({vertexShader:Ho,uniforms:{tAO:{value:null},aoOn:{value:1},tSky:{value:null},aoRes:{value:new rt},tC:{value:null},tD:{value:null},invVP:{value:this.invVP},camPos:{value:new L},cNear:{value:.1},cFar:{value:1},fogCol:{value:new Et},sunCol:{value:new Et},sunDir:{value:new L},dens:{value:6e-4},hFall:{value:.006},h0:{value:0},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tAO; uniform float aoOn; uniform samplerCube tSky; uniform vec2 aoRes; uniform sampler2D tC; uniform sampler2D tD; uniform mat4 invVP; uniform vec3 camPos; uniform vec3 fogCol; uniform vec3 sunCol; uniform vec3 sunDir; uniform float dens; uniform float hFall; uniform float h0; uniform float on; ${zM}
      void main(){
        vec4 c = texture2D(tC, vUv); float d = texture2D(tD, vUv).r;
        if (d < 0.99999 && aoOn > 0.5) { // depth-aware blur of the half-res AO
          float s = 0.0, w = 0.0, ld = linDepth(d);
          for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { vec2 o = vec2(float(x) - 0.5, float(y) - 0.5) / aoRes; float dd = texture2D(tD, vUv + o * 0.5).r; float ww = 1.0 / (1.0 + abs(linDepth(dd) - ld) / ld * 120.0); s += texture2D(tAO, vUv + o).r * ww; w += ww; }
          c.rgb *= s / w;
        }
        if (d >= 0.99999 || on < 0.5) { gl_FragColor = c; return; }
        vec4 w = invVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); w /= w.w;
        vec3 ray = w.xyz - camPos; float dist = length(ray); vec3 dir = ray / dist;
        // exponential height fog, integrated along the view ray
        float a = dens * exp(-(camPos.y - h0) * hFall);
        float dy = ray.y * hFall;
        float k = abs(dy) > 1e-4 ? (1.0 - exp(-dy)) / dy : 1.0;
        vec3 f = 1.0 - exp(-a * dist * k * vec3(0.72, 1.0, 1.42)); // blue scatters in first
        float sa = max(dot(dir, sunDir), 0.0);
        vec3 sky = textureCube(tSky, normalize(vec3(-dir.x, max(dir.y, 0.0) * 0.5 + 0.10, dir.z))).rgb;
        vec3 fc = mix(fogCol, min(sky, fogCol * 2.5), 0.6) + sunCol * (pow(sa, 8.0) * 0.8 + pow(sa, 2.0) * 0.12);
        vec3 col = mix(c.rgb, fc, clamp(f, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }`}),this.raysM=new Le({vertexShader:Ho,uniforms:{tC:{value:null},tD:{value:null},sun:{value:new rt},amt:{value:0},col:{value:new Et},aspect:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform vec2 sun; uniform float amt; uniform vec3 col; uniform float aspect;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main(){
        if (amt <= 0.001) { gl_FragColor = vec4(0.0); return; }
        vec2 delta = (sun - vUv); float L = length(delta * vec2(aspect, 1.0));
        const int N = 56; vec2 st = delta / float(N) * 0.95;
        vec2 p = vUv + st * hash(vUv * 917.0);
        float acc = 0.0, wsum = 0.0, decay = 1.0;
        for (int i = 0; i < N; i++) {
          float sky = step(0.99999, texture2D(tD, p).r);
          vec3 c = texture2D(tC, p).rgb;
          float br = min(dot(c, vec3(0.3, 0.5, 0.2)), 2.5);
          acc += sky * br * decay; wsum += decay; decay *= 0.975; p += st;
        }
        float fall = exp(-L * 2.2);
        gl_FragColor = vec4(col * (acc / wsum) * fall * amt * 0.35, 1.0);
      }`}),this.blurM=new Le({vertexShader:Ho,uniforms:{tC:{value:null},tD:{value:null},tM:{value:null},invVP:{value:this.invVP},prevVP:{value:this.prevVP},k:{value:.5},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform sampler2D tM; uniform mat4 invVP; uniform mat4 prevVP; uniform float k; uniform float on;
      void main(){
        vec4 c = texture2D(tC, vUv);
        float m = texture2D(tM, vUv).r;
        if (on < 0.5 || m > 0.5) { gl_FragColor = c; return; }
        float d = min(texture2D(tD, vUv).r, 0.99995);
        vec4 w = invVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); w /= w.w;
        vec4 pp = prevVP * w; pp /= pp.w; vec2 prev = pp.xy * 0.5 + 0.5;
        vec2 vel = (vUv - prev) * k; float l = length(vel); if (l > 0.06) vel *= 0.06 / l;
        if (l < 0.0008) { gl_FragColor = c; return; }
        vec3 acc = c.rgb; float n = 1.0;
        for (int i = 1; i <= 12; i++) {
          vec2 q = vUv + vel * (float(i) / 12.0 - 0.5);
          if (texture2D(tM, q).r > 0.5) continue;
          acc += texture2D(tC, q).rgb; n += 1.0;
        }
        gl_FragColor = vec4(acc / n, 1.0);
      }`}),this.gradeM=new Le({vertexShader:Ho,uniforms:{tC:{value:null},tR:{value:null},exposure:{value:1},toneMappingExposure:{value:1},on:{value:1},time:{value:0},drowsy:{value:0},flash:{value:0},lift:{value:new L(0,.01,.025)},gain:{value:new L(1.04,1,.94)},sat:{value:1.08},contrast:{value:1.06},vig:{value:.35},warm:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tR; uniform float exposure; uniform float on; uniform float time; uniform float drowsy; uniform float flash;
      uniform vec3 lift; uniform vec3 gain; uniform float sat; uniform float contrast; uniform float vig; uniform float warm;
      ${ne.tonemapping_pars_fragment}
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
      void main(){
        vec2 uv = vUv;
        vec2 cc = uv - 0.5;
        vec3 c;
        if (on > 0.5) { // slight lens chromatic aberration at the edges
          float ca = dot(cc, cc) * 0.0025;
          c = vec3(texture2D(tC, uv - cc * ca).r, texture2D(tC, uv).g, texture2D(tC, uv + cc * ca).b);
        } else c = texture2D(tC, uv).rgb;
        c += texture2D(tR, uv).rgb;
        if (drowsy > 0.0) { vec3 b = texture2D(tC, uv + vec2(sin(time*1.3), cos(time)) * 0.006 * drowsy).rgb; c = mix(c, b, 0.5 * drowsy); }
        c *= exposure;
        if (on > 0.5) {
          c *= mix(vec3(1.0), vec3(1.08, 0.98, 0.86), warm);
          c = AgXToneMapping(c);
          // lift / gamma / gain + contrast + saturation, in display space
          c = toSRGB(c);
          c = c * gain + lift * (1.0 - c);
          c = (c - 0.5) * contrast + 0.5;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = mix(vec3(l), c, sat * (1.0 - drowsy * 0.6));
          // split tone: teal shadows, warm highlights
          c += (vec3(-0.012, 0.004, 0.02) * (1.0 - l) + vec3(0.018, 0.006, -0.016) * l);
          float v = 1.0 - dot(cc, cc) * vig * (1.0 + drowsy * 2.0);
          c *= v;
          c += (hash(uv * 1000.0) - 0.5) * 0.018;
          c = clamp(c, 0.0, 1.0);
        } else {
          c = toSRGB(clamp(c / (1.0 + c), 0.0, 1.0));
        }
        c = mix(c, vec3(1.0), flash);
        gl_FragColor = vec4(c, 1.0);
      }`}),this.quad=new Ea,this.bloom=new Ta(new rt(256,256),.32,.55,1.4),this.setSize(2,2)}setSize(t,e){this.w=t,this.h=e,this.sceneRT.setSize(t,e),this.a.setSize(t,e),this.b.setSize(t,e),this.rays.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoRT.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.fogM.uniforms.aoRes.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoM.uniforms.res.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.mask.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.bloom.setSize(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.quad.render(this.r)}render(t,e,n){let s=this.r;e.updateMatrixWorld();let r=new pe().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);if(this.invVP.copy(r).invert(),this.first&&(this.prevVP.copy(r),this.first=!1),s.setRenderTarget(this.sceneRT),s.clear(),s.render(t,e),this.stats={calls:s.info.render.calls,tris:s.info.render.triangles},this.on.blur){let u=e.layers.mask;e.layers.set(1),t.overrideMaterial=this.white,n.mask&&n.mask(!0);let f=t.background;t.background=null,s.setRenderTarget(this.mask),s.setClearColor(0,1),s.clear(),s.render(t,e),t.overrideMaterial=null,n.mask&&n.mask(!1),t.background=f,e.layers.mask=u}let a=this.sceneRT.depthTexture;if(this.on.ao){this.invP.copy(e.projectionMatrix).invert();let u=this.aoM.uniforms;u.tD.value=a,u.p11.value=e.projectionMatrix.elements[5],this.pass(this.aoM,this.aoRT)}let o=this.fogM.uniforms;o.tAO.value=this.aoRT.texture,o.aoOn.value=this.on.ao?1:0,o.tSky.value=n.skyCube,o.tC.value=this.sceneRT.texture,o.tD.value=a,o.camPos.value.copy(e.position),o.cNear.value=e.near,o.cFar.value=e.far,o.fogCol.value.copy(n.fogCol),o.sunCol.value.copy(n.sunFog),o.sunDir.value.copy(n.sunDir),o.dens.value=n.fogDensity,o.h0.value=n.fogBase,o.on.value=this.on.fog?1:0,this.pass(this.fogM,this.a);let l=this.raysM.uniforms,c=0;if(this.on.rays){let u=n.sunDir.clone().multiplyScalar(5e3).add(e.position).project(e),f=new L;e.getWorldDirection(f),c=Mn.smoothstep(f.dot(n.sunDir),0,.5)*n.raysAmt,l.sun.value.set(u.x*.5+.5,u.y*.5+.5)}l.amt.value=c,l.tC.value=this.sceneRT.texture,l.tD.value=a,l.col.value.copy(n.raysCol),l.aspect.value=this.w/this.h,this.pass(this.raysM,this.rays);let h=this.blurM.uniforms;h.tC.value=this.a.texture,h.tD.value=a,h.tM.value=this.mask.texture,h.k.value=n.shutter,h.on.value=this.on.blur?1:0,this.pass(this.blurM,this.b),this.on.bloom&&(this.bloom.threshold=3.2/n.exposure,this.bloom.strength=.16,this.bloom.render(s,null,this.b,0,!1));let d=this.gradeM.uniforms;d.tC.value=this.b.texture,d.tR.value=this.rays.texture,d.on.value=this.on.grade?1:0,d.exposure.value=n.exposure,d.time.value=n.time,d.drowsy.value=n.drowsy,d.flash.value=n.flash,this.pass(this.gradeM,null),this.prevVP.copy(r)}},Aa={film:{lift:[0,.012,.03],gain:[1.04,1,.94],sat:1.3,contrast:1.08,vig:.35,warm:0,name:"Film"},golden:{lift:[.02,.008,0],gain:[1.08,1,.86],sat:1.12,contrast:1.04,vig:.4,warm:.6,name:"Golden"},cool:{lift:[0,.02,.05],gain:[.95,1,1.06],sat:.95,contrast:1.1,vig:.3,warm:0,name:"Cool"},faded:{lift:[.06,.06,.07],gain:[.98,.97,.94],sat:.82,contrast:.92,vig:.25,warm:.15,name:"Faded"},neutral:{lift:[0,0,0],gain:[1,1,1],sat:1,contrast:1,vig:.15,warm:0,name:"Neutral"}};function rf(i,t){let e=i.gradeM.uniforms;e.lift.value.set(...t.lift),e.gain.value.set(...t.gain),e.sat.value=t.sat,e.contrast.value=t.contrast,e.vig.value=t.vig,e.warm.value=t.warm}var af=Zp(64,1.6),Ar=class{constructor(t,e,{additive:n=!1,lit:s=!0,size:r=1}={}){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s=new Float32Array(e),this.c=new Float32Array(e*4),this.grow=new Float32Array(e);let a=new de;a.setAttribute("position",new _e(this.p,3)),a.setAttribute("size",new _e(this.s,1)),a.setAttribute("col",new _e(this.c,4)),this.mat=new Le({transparent:!0,depthWrite:!1,blending:n?fi:Bs,uniforms:{map:{value:af},light:{value:new Et(1,1,1)},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 col; varying vec4 vC; uniform float scale; void main(){ vC = col; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / -mv.z; }",fragmentShader:`uniform sampler2D map; uniform vec3 light; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb * ${s?"light":"vec3(1.0)"} * ${n?"t.a * vC.a":"1.0"}, ${n?"1.0":"t.a * vC.a"}); }`}),this.pts=new us(a,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5,t.add(this.pts),this.g=a,this.base=new Float32Array(e*4),this.drag=1,this.grav=0}emit(t,e,n,s,r,a,o,l,c,h,d,u,f=1){let p=this.i;this.i=(this.i+1)%this.n,this.p.set([t,e,n],p*3),this.v.set([s,r,a],p*3),this.life[p]=o,this.max[p]=o,this.s[p]=l,this.grow[p]=f,this.base.set([c,h,d,u],p*4)}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.c[e*4+3]=0;continue}this.life[e]-=t;let n=1-this.life[e]/this.max[e];this.v[e*3+1]+=this.grav*t;let s=Math.exp(-this.drag*t);this.v[e*3]*=s,this.v[e*3+1]*=s,this.v[e*3+2]*=s,this.p[e*3]+=this.v[e*3]*t,this.p[e*3+1]+=this.v[e*3+1]*t,this.p[e*3+2]+=this.v[e*3+2]*t,this.s[e]*=1+(this.grow[e]-1)*t;let r=Math.min(1,n*6)*(1-n);this.c[e*4]=this.base[e*4],this.c[e*4+1]=this.base[e*4+1],this.c[e*4+2]=this.base[e*4+2],this.c[e*4+3]=this.base[e*4+3]*r}this.g.attributes.position.needsUpdate=this.g.attributes.size.needsUpdate=this.g.attributes.col.needsUpdate=!0}},Nh=class{constructor(t){this.scene=t,this.enabled=!0,this.dust=new Ar(t,700,{size:1}),this.dust.drag=1.4,this.dust.grav=.15,this.smoke=new Ar(t,160),this.smoke.drag=.8,this.smoke.grav=.5,this.splash=new Ar(t,300),this.splash.drag=.5,this.splash.grav=-9,this.sparks=new Ar(t,260,{additive:!0,lit:!1}),this.sparks.drag=.6,this.sparks.grav=1.2,this.fire=new Ar(t,200,{additive:!0,lit:!1}),this.fire.drag=1.5,this.fire.grav=2.2;let e=(o,{add:l,size:c})=>{let h=new Float32Array(o*3),d=new Float32Array(o);for(let f=0;f<o;f++)h.set([(Math.random()-.5)*60,Math.random()*14,(Math.random()-.5)*60],f*3),d[f]=Math.random()*100;let u=new de;return u.setAttribute("position",new _e(h,3)),u.setAttribute("ph",new _e(d,1)),u};this.moteMat=new Le({transparent:!0,depthWrite:!1,blending:fi,uniforms:{uTime:Ge.uTime,map:{value:af},uCam:{value:new L},uA:{value:0},uCol:{value:new Et},uFire:{value:0},uRain:{value:0},uNear:{value:0}},vertexShader:`attribute float ph; uniform float uTime; uniform vec3 uCam; uniform float uFire; uniform float uNear; varying float vA; varying float vF;
        void main(){
          vec3 p = position; p.x += sin(uTime * 0.3 + ph) * 2.0; p.y += sin(uTime * 0.2 + ph * 1.7) * 1.2; p.z += cos(uTime * 0.25 + ph) * 2.0;
          p.xz = mod(p.xz - uCam.xz + 30.0, 60.0) - 30.0 + uCam.xz; p.y += uCam.y - 4.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          float blink = uFire > 0.5 ? pow(max(0.0, sin(uTime * 1.6 + ph * 3.0)), 6.0) : 1.0;
          vA = blink * smoothstep(60.0, 10.0, -mv.z) * smoothstep(uNear, uNear + 1.0, -mv.z); vF = uFire;
          gl_PointSize = (uFire > 0.5 ? 90.0 : 45.0) / -mv.z;
        }`,fragmentShader:"uniform sampler2D map; uniform float uA; uniform vec3 uCol; varying float vA; varying float vF; void main(){ float a = texture2D(map, gl_PointCoord).a; gl_FragColor = vec4(uCol * a * vA * uA, 1.0); }"}),this.motes=new us(e(500,{}),this.moteMat),this.motes.frustumCulled=!1,t.add(this.motes),this.flyMat=this.moteMat.clone(),this.flyMat.uniforms.uTime=Ge.uTime,this.flyMat.uniforms.map.value=af,this.flyMat.uniforms.uFire.value=1,this.flies=new us(e(180,{}),this.flyMat),this.flies.frustumCulled=!1,t.add(this.flies);let n=2600,s=new Float32Array(n*6),r=new Float32Array(n*2);for(let o=0;o<n;o++){let l=(Math.random()-.5)*70,c=Math.random()*30,h=(Math.random()-.5)*70;s.set([l,c,h,l,c,h],o*6),r[o*2+1]=1}let a=new de;a.setAttribute("position",new _e(s,3)),a.setAttribute("e",new _e(r,1)),this.rainMat=new Le({transparent:!0,depthWrite:!1,uniforms:{uTime:Ge.uTime,uCam:{value:new L},uA:{value:0},uNear:{value:0},uWind:{value:new rt(1,.4)}},vertexShader:`attribute float e; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uNear; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y - uTime * 22.0, 30.0) - e * 0.8;
          p.xz += uWind * (30.0 - p.y) * 0.08; p.xz = mod(p.xz - uCam.xz + 35.0, 70.0) - 35.0 + uCam.xz; p.y += uCam.y - 8.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vA = smoothstep(70.0, 5.0, -mv.z) * smoothstep(uNear, uNear + 0.8, -mv.z); }`,fragmentShader:"uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.7,0.75,0.8), 0.28 * vA * uA); }"}),this.rain=new eo(a,this.rainMat),this.rain.frustumCulled=!1,t.add(this.rain),this.fireLight=new ur(16751957,0,18,1.7),this.fireLight.castShadow=!1,t.add(this.fireLight),this.firePos=null,this.acc=0}setEnabled(t){this.enabled=t;for(let e of[this.dust,this.smoke,this.splash,this.sparks,this.fire])e.pts.visible=t;this.motes.visible=this.flies.visible=this.rain.visible=t}update(t,e){let{van:n,cam:s,night:r,golden:a,rain:o,sunCol:l,light:c,campfire:h}=e;this.acc+=t;for(let d of[this.dust,this.smoke,this.splash])d.mat.uniforms.light.value.copy(c);if(this.enabled){let d=Math.abs(n.v),u=Math.sin(n.yaw),f=Math.cos(n.yaw);if(!n.onRoad&&d>2&&!n.inWater&&o<.5){let p=Math.min(4,d*.25*t*30);for(let y=0;y<p;y++)for(let g of[-1,1]){let m=n.x-u*1.9+f*g*.9,v=n.z-f*1.9-u*g*.9;this.dust.emit(m,n.y+.2,v,(Math.random()-.5)*2-u*d*.15,Math.random()*1.2+.3,(Math.random()-.5)*2-f*d*.15,1.8+Math.random()*1.5,.9,.62,.55,.45,.45,2.2)}}if(n.inWater&&d>1)for(let p=0;p<6;p++){let y=Math.random()<.5?-1:1;this.splash.emit(n.x+f*y*1,n.y+.3,n.z-u*y*1,f*y*2+(Math.random()-.5)*2,2+Math.random()*3,-u*y*2+(Math.random()-.5)*2,.9,.35,.8,.88,.95,.6,1.2)}if(n.engineOn&&Math.random()<.35+Math.max(0,n.accel)*.1&&this.smoke.emit(n.x-u*2.9-f*.5,n.y+.45,n.z-f*2.9+u*.5,-u*.6,.3,-f*.6,1.4,.25,.55,.55,.56,.18,2.5),h){let[p,y,g]=h;for(let m=0;m<3;m++)this.fire.emit(p+(Math.random()-.5)*.5,y+.15,g+(Math.random()-.5)*.5,(Math.random()-.5)*.3,.8+Math.random()*.8,(Math.random()-.5)*.3,.5+Math.random()*.5,.55,1.6,.55,.12,.8,.5);Math.random()<.25&&this.sparks.emit(p,y+.4,g,(Math.random()-.5)*1.2,2+Math.random()*3,(Math.random()-.5)*1.2,1.5+Math.random()*1.5,.1,3,1.2,.3,1,1),this.fireLight.position.set(p,y+1,g),this.fireLight.intensity=13+Math.sin(this.acc*17)*2.2+Math.sin(this.acc*7.3)*3}else this.fireLight.intensity=0}for(let d of[this.dust,this.smoke,this.splash,this.sparks,this.fire])d.update(t);this.moteMat.uniforms.uCam.value.copy(s.position),this.flyMat.uniforms.uCam.value.copy(s.position),this.rainMat.uniforms.uCam.value.copy(s.position),this.moteMat.uniforms.uA.value=(1-r)*(.25+a*.8)*(1-o),this.moteMat.uniforms.uCol.value.copy(l).multiplyScalar(.35),this.flyMat.uniforms.uA.value=r*(1-o)*e.firefly,this.flyMat.uniforms.uCol.value.setRGB(2.5,3.2,.9),this.rainMat.uniforms.uA.value=o;for(let d of[this.rainMat,this.moteMat,this.flyMat])d.uniforms.uNear.value=e.near||0;this.rain.visible=this.enabled&&o>.02}};var Fh=class{constructor(){this.ctx=null,this.on=!0}start(){if(this.ctx){this.ctx.resume();return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=.6,this.master.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),s=0;for(let l=0;l<n.length;l++)s=.97*s+.03*(Math.random()*2-1),n[l]=s*4;let r=()=>{let l=t.createBufferSource();return l.buffer=e,l.loop=!0,l.start(),l};this.eF=t.createBiquadFilter(),this.eF.type="lowpass",this.eF.frequency.value=400,this.eF.Q.value=2,this.eG=t.createGain(),this.eG.gain.value=0,this.eF.connect(this.eG).connect(this.master),this.o1=t.createOscillator(),this.o1.type="sawtooth",this.o2=t.createOscillator(),this.o2.type="sawtooth",this.o3=t.createOscillator(),this.o3.type="sine";let a=t.createGain();a.gain.value=.25;let o=t.createGain();o.gain.value=.6,this.o1.connect(a).connect(this.eF),this.o2.connect(a),this.o3.connect(o).connect(this.eF),this.o1.start(),this.o2.start(),this.o3.start(),this.wF=t.createBiquadFilter(),this.wF.type="bandpass",this.wF.frequency.value=500,this.wF.Q.value=.6,this.wG=t.createGain(),this.wG.gain.value=0,r().connect(this.wF).connect(this.wG).connect(this.master),this.gF=t.createBiquadFilter(),this.gF.type="lowpass",this.gF.frequency.value=250,this.gG=t.createGain(),this.gG.gain.value=0,r().connect(this.gF).connect(this.gG).connect(this.master),this.rF=t.createBiquadFilter(),this.rF.type="highpass",this.rF.frequency.value=2500,this.rG=t.createGain(),this.rG.gain.value=0,r().connect(this.rF).connect(this.rG).connect(this.master),this.t=0,this.nextBird=2,this.nextCricket=0,this.nextCrack=0}chirp(t,e,n,s,r="sine"){let a=this.ctx,o=a.createOscillator(),l=a.createGain(),c=a.currentTime;o.type=r,o.frequency.setValueAtTime(t,c),o.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(s,c+n*.2),l.gain.exponentialRampToValueAtTime(1e-4,c+n);let h=a.createStereoPanner?a.createStereoPanner():null;h?(h.pan.value=Math.random()*1.6-.8,o.connect(l).connect(h).connect(this.master)):o.connect(l).connect(this.master),o.start(c),o.stop(c+n+.05)}shutter(){this.ctx&&(this.chirp(3e3,800,.05,.3,"square"),setTimeout(()=>this.chirp(2500,600,.06,.25,"square"),90))}thud(t){this.ctx&&this.chirp(120,40,.25,Math.min(.8,t*.1),"sine")}ding(){this.ctx&&(this.chirp(880,880,.35,.15,"triangle"),setTimeout(()=>this.chirp(1320,1320,.5,.12,"triangle"),120))}update(t,e){if(!this.ctx)return;this.master.gain.setTargetAtTime(this.on?.6:0,this.ctx.currentTime,.1);let n=Math.abs(e.v),s=Math.min(5,Math.floor(n/7)),r=e.engineOn?800+(n-s*7)/7*2600*(.6+s*.08)+e.throttle*500:0,a=r/60*1.5,o=this.ctx.currentTime;if(this.o1.frequency.setTargetAtTime(a,o,.05),this.o2.frequency.setTargetAtTime(a*1.007,o,.05),this.o3.frequency.setTargetAtTime(a/2,o,.05),this.eF.frequency.setTargetAtTime(250+e.throttle*900+r*.15,o,.08),this.eG.gain.setTargetAtTime(e.engineOn?(.06+e.throttle*.09)*e.inside:0,o,.1),this.wG.gain.setTargetAtTime(Math.min(.25,n*.006)*(e.onRoad?1:.6),o,.2),this.wF.frequency.setTargetAtTime(300+n*25,o,.2),this.gG.gain.setTargetAtTime(e.onRoad?0:Math.min(.5,n*.03),o,.1),this.rG.gain.setTargetAtTime(e.rain*.12,o,.5),this.t+=t,!e.night&&e.rain<.3&&this.t>this.nextBird){this.nextBird=this.t+1.5+Math.random()*5;let l=2200+Math.random()*1800,c=2+(Math.random()*4|0);for(let h=0;h<c;h++)setTimeout(()=>this.chirp(l,l*(.7+Math.random()*.6),.09+Math.random()*.08,.025),h*130)}if(e.night&&e.rain<.3&&this.t>this.nextCricket){this.nextCricket=this.t+.6+Math.random()*.5;for(let l=0;l<3;l++)setTimeout(()=>this.chirp(4600,4500,.04,.012,"square"),l*55)}e.fire&&this.t>this.nextCrack&&(this.nextCrack=this.t+.05+Math.random()*.4,this.chirp(800+Math.random()*2e3,200,.02,.05*Math.random(),"square"))}};var kM="1.2.0",Rt=i=>document.getElementById(i),HM={low:{pr:.75,shadow:1024,shadowExt:60,shadowRadius:2,msaa:0,seg:50,ring:3,detailRing:1,treeStep:9,treeHi:40,treeLo:400,treeBB:9e3,lod0:22,lod1:90,treeFar:600,grass:9e3,tex:256,aniso:4,reflect:0},medium:{pr:1,shadow:2048,shadowExt:80,shadowRadius:2.5,msaa:0,seg:66,ring:4,detailRing:1,treeStep:7,treeHi:100,treeLo:900,treeBB:18e3,lod0:34,lod1:125,treeFar:850,grass:26e3,tex:512,aniso:8,reflect:256},high:{pr:1.25,shadow:4096,shadowExt:105,shadowRadius:3,msaa:4,seg:100,ring:5,detailRing:1,treeStep:5.8,treeHi:260,treeLo:1800,treeBB:4e4,lod0:50,lod1:165,treeFar:1050,grass:56e3,tex:512,aniso:8,reflect:512},ultra:{pr:2,shadow:4096,shadowExt:130,shadowRadius:3.5,msaa:4,seg:100,ring:6,detailRing:2,treeStep:5.2,treeHi:700,treeLo:3500,treeBB:7e4,lod0:75,lod1:220,treeFar:1300,grass:1e5,tex:1024,aniso:16,reflect:1024}},Um=matchMedia("(pointer: coarse)").matches,Pm=(()=>{try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return i.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}})(),GM=/intel|uhd|iris|vega \d+ graphics|radeon\(tm\) graphics|mali|adreno/i.test(Pm)&&!/arc/i.test(Pm),Cr=localStorage.getItem("sb-quality")||(Um?"low":GM?"medium":"high"),Fn={...HM[Cr],name:Cr,envOn:1};Fn.pr=Math.min(Fn.pr,window.devicePixelRatio||1)*1;if(Cr!=="low"){let i="shadowmap_pars_fragment",t=ne[i],e=t.indexOf("float phi = interleavedGradientNoise"),n=t.indexOf(") * 0.2;",e);e>0&&n>e&&(ne[i]=t.slice(0,e)+`shadow = 0.0; for ( int i = 0; i < 5; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 5, 0.4 ) * radius, shadowCoord.z ) );
    shadow *= 0.2; if ( shadow > 0.001 && shadow < 0.999 ) { shadow = 0.0; float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 0.5; for ( int i = 0; i < 16; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 16, phi ) * radius, shadowCoord.z ) ); shadow *= 0.0625; }`+t.slice(n+8))}var ns=Rt("gl"),yi=new ah({canvas:ns,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});yi.setPixelRatio(Fn.pr);yi.shadowMap.enabled=!0;yi.shadowMap.type=dr;yi.toneMapping=pi;yi.outputColorSpace=ir;var bs=new cs,Ee=new dn(62,1,.3,14e3),xf=am(Fn),Ue=new Ph(yi,bs,Fn),Di=new bh(bs,xf,Fn,yi),VM=performance.now(),K=new Rh(bs,xf),WM=performance.now()-VM,Ni=new Dh(yi,Fn),Bm=new Nh(bs),ci=new Fh,hn=null;if(Fn.reflect){hn=new ch(new Ri(1,72),{textureWidth:Fn.reflect,textureHeight:Fn.reflect,waterNormals:Yp(),sunDirection:new L,sunColor:16777215,waterColor:797235,distortionScale:1.6,fog:!1,alpha:1}),hn.material.fragmentShader=hn.material.fragmentShader.replace("diffuseLight * 0.3 + scatter","diffuseLight * 0.012 + scatter"),hn.material.uniforms.size.value=5,hn.visible=!1,hn.rotation.x=-Math.PI/2,bs.add(hn);let i=hn.onBeforeRender;hn.onBeforeRender=(...t)=>{let e=Di.grass.meshes;e.forEach(n=>n.visible=!1),i.apply(hn,t),e.forEach(n=>n.visible=!0)}}var qh="switchback-save",vf="switchback-album",Om=()=>({v:1,cash:250,fuel:70,rest:.9,hour:7.4,day:1,ups:{},paint:"sage",paints:["sage"],seen:{},sold:{},job:null,km:0,photos:0,x:En(0)+1.8,z:0,yaw:0,weather:0,grade:"film",fx:{}}),j=Om();try{let i=JSON.parse(localStorage.getItem(qh));i&&i.v===1&&(j={...Om(),...i})}catch{}var yf=!!localStorage.getItem(qh),qs=[];try{qs=JSON.parse(localStorage.getItem(vf))||[]}catch{}function Tn(){j.x=K.x,j.z=K.z,j.yaw=K.yaw,j.ups=K.ups,j.paint=K.paint;try{localStorage.setItem(qh,JSON.stringify(j))}catch{}}K.ups=j.ups;K.paint=j.paint;K.applyLook();K.place(j.x,j.z,j.yaw);K.onHit=i=>{ci.thud(i),es=Math.min(1,i/8)};j.grade&&Aa[j.grade]&&rf(Ni,Aa[j.grade]);var zm=[["noise","Procedural noise","The whole world: terrain, road, forests, textures",null],["normal","Normal maps","Asphalt, ground, rock, bark, paint, tyres",i=>vh("normal",i)],["rough","Roughness maps","Wet patches, paint lines, solar glass",i=>vh("rough",i)],["ao","Ambient occlusion","Screen-space AO + baked cavity AO + maps + contact shadow",i=>{vh("ao",i),K.blob.visible=i,Ni.on.ao=i}],["hdr","HDR sky lighting","Physical sky with clouds lights the scene",i=>{Fn.envOn=i?1:0}],["shadow","Soft shadows","Filtered sun/moon shadows",i=>{yi.shadowMap.enabled=i,bs.traverse(t=>t.material&&(t.material.needsUpdate=!0))}],["reflect","Planar reflection","Mirror-camera lake reflections",i=>{mf=i}],["sss","Subsurface scattering","Light through leaves, grass and the awning",i=>{Ge.uSSS.value=i?1:0}],["particles","Particles","Dust, exhaust, splashes, motes, fireflies, rain, fire",i=>Bm.setEnabled(i)],["rays","Volumetric light","God rays, height fog, headlight beams",i=>{Ni.on.rays=i,Ni.on.fog=i,km=i}],["blur","Motion blur","Camera motion blur, van stays sharp",i=>{Ni.on.blur=i}],["grade","Colour grade","AgX tone map, lift/gain, split tone, vignette, grain",i=>{Ni.on.grade=i}],["bloom","Bloom","HDR glow on sun, lamps, fire",i=>{Ni.on.bloom=i}]],mf=!!Fn.reflect,km=!0;for(let[i,,,t]of zm)t&&j.fx[i]===!1&&t(!1);function Hm(){let i=Rt("fxList");i.innerHTML="";for(let[e,n,s,r]of zm){let a=document.createElement("div");a.className="tog";let o=j.fx[e]!==!1&&!(e==="reflect"&&!Fn.reflect);a.innerHTML=`<div>${n}<small>${s}${e==="reflect"&&!Fn.reflect?" (off on Low)":""}${r?"":" \xB7 always on"}</small></div><div class="switch ${o?"on":""}"></div>`,r&&(a.querySelector(".switch").onclick=l=>{let c=j.fx[e]===!1;j.fx[e]=c,l.target.classList.toggle("on",c),r(c),Tn()}),i.appendChild(a)}let t=Rt("gTabs");t.innerHTML="";for(let e in Aa){let n=document.createElement("button");n.className="k"+(j.grade===e?" sel":""),n.textContent=Aa[e].name,n.onclick=()=>{j.grade=e,rf(Ni,Aa[e]),Hm(),Tn()},t.appendChild(n)}document.querySelectorAll("#qTabs .k").forEach(e=>{e.classList.toggle("sel",e.dataset.q===Cr),e.onclick=()=>{Tn(),localStorage.setItem("sb-quality",e.dataset.q),location.reload()}})}var Vo={},Ys=null,_i=0,li=0,Pr=0,La=1,be=0,es=0,of=[0,1,2,5,3],XM={0:"Chase cam",1:"Far cam",2:"Driver's seat",3:"Cinematic cam",5:"In the back \xB7 V moves you around"},Ra=[{n:"Standing in the back",p:[-.16,2.2,.16],yaw:Math.PI-.16,pitch:.34,walk:!0},{n:"In bed",p:[.02,1.92,-2.4],yaw:.05,pitch:.14},{n:"Sitting in the doorway",p:[-.5,1.72,-.28],yaw:-Math.PI/2,pitch:.12,door:!0}],vi=0,Ca=0;function _f(i){Re||(be=of[(of.indexOf(be)+1)%of.length],xi=null,vi=0,Ca=0,_i=li=0,i&&nn(XM[be]))}function Mf(){_i=li=0,Ca=0,xi=null,be!==5?(be=5,vi=0):vi<Ra.length-1?vi++:(be=Re?4:0,vi=0,Xo=!1),nn(be===5?Ra[vi].n+" \xB7 drag to look around":Re?"Back outside":"Chase cam"),Rt("cIn").textContent=be!==5?"Get in the van":vi<Ra.length-1?"Next spot: "+Ra[vi+1].n.toLowerCase():"Step back outside"}var Sn={throttle:0,brake:0,steer:0,hand:!1};addEventListener("keydown",i=>{if(i.repeat){["Tab","Space"].includes(i.code)&&i.preventDefault();return}Vo[i.code]=!0,ci.start(),Rr&&!Wo()&&(i.code==="KeyE"&&Yh(),i.code==="KeyC"&&_f(!0),i.code==="KeyL"&&(K.headlights=!K.headlights,Zh=!0),i.code==="KeyP"&&bf(!1),i.code==="KeyH"&&document.body.classList.toggle("hide-ui")),i.code==="KeyV"&&Rr&&(!Wo()||Re)&&Mf(),i.code==="KeyN"&&Wm(),i.code==="Tab"&&(i.preventDefault(),Zs("albumS")),i.code==="KeyO"&&Zs("setS"),i.code==="F1"&&(i.preventDefault(),Zs("helpS")),i.code==="Escape"&&Na(),["Space","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{Vo[i.code]=!1});ns.addEventListener("pointerdown",i=>{Ys={x:i.clientX,y:i.clientY},ns.setPointerCapture(i.pointerId)});ns.addEventListener("pointermove",i=>{!Ys||i.pointerType==="touch"&&be!==5&&be!==2||(_i-=(i.clientX-Ys.x)*.006,li=Mn.clamp(li+(i.clientY-Ys.y)*.004,be===5?-1.1:-.4,.9),Ys={x:i.clientX,y:i.clientY},Pr=2.5)});ns.addEventListener("pointerup",()=>{Ys=null});ns.addEventListener("wheel",i=>{La=Mn.clamp(La*(1+Math.sign(i.deltaY)*.1),.6,2.2)},{passive:!0});var Pa={L:0,R:0,G:0,B:0};if(Um){Rt("touch").style.display="block";for(let[i,t]of[["tL","L"],["tR","R"],["tG","G"],["tB","B"]]){let e=Rt(i);e.addEventListener("pointerdown",n=>{Pa[t]=1,e.classList.add("down"),ci.start(),n.preventDefault()});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>{Pa[t]=0,e.classList.remove("down")})}Rt("tE").onclick=()=>Yh(),Rt("tC").onclick=()=>_f(!0)}var Im=[];function qM(){let i=e=>Vo[e]?1:0;Sn.throttle=Math.max(i("KeyW"),i("ArrowUp"),Pa.G),Sn.brake=Math.max(i("KeyS"),i("ArrowDown"),Pa.B),Sn.steer=Math.max(i("KeyD"),i("ArrowRight"),Pa.R)-Math.max(i("KeyA"),i("ArrowLeft"),Pa.L),Sn.hand=!!Vo.Space;let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=Math.abs(e.axes[0])>.12?e.axes[0]:0;n&&(Sn.steer=Math.sign(n)*Math.pow(Math.abs(n),1.4)),Sn.throttle=Math.max(Sn.throttle,e.buttons[7]?.value||0),Sn.brake=Math.max(Sn.brake,e.buttons[6]?.value||0),e.buttons[1]?.pressed&&(Sn.hand=!0);let s=e.buttons.map(a=>a.pressed),r=a=>Im[a];s[0]&&!r(0)&&(Wo()?Na():Yh()),s[3]&&!r(3)&&_f(!1),s[4]&&!r(4)&&Mf(),s[2]&&!r(2)&&(K.headlights=!K.headlights,Zh=!0),s[9]&&!r(9)&&Zs("setS"),s[8]&&!r(8)&&Zs("albumS"),Math.abs(e.axes[2])>.2&&(_i-=e.axes[2]*.04,Pr=1.5),Im=s;break}}function nn(i,t=3200){let e=document.createElement("div");for(e.className="toast disp",e.innerHTML=i,Rt("toasts").appendChild(e),setTimeout(()=>e.remove(),t);Rt("toasts").children.length>4;)Rt("toasts").firstChild.remove()}var Lm=0;function Gm(i,t){Rt("bannerS").textContent=i,Rt("bannerT").textContent=t,Rt("banner").style.opacity=1,clearTimeout(Lm),Lm=setTimeout(()=>Rt("banner").style.opacity=0,3500)}var Wo=()=>!!document.querySelector(".sheet.open");function Vm(i){Na(),Rt(i).classList.add("open"),i==="setS"&&Hm(),i==="albumS"&&$M()}function Zs(i){Rt(i).classList.contains("open")?Na():Vm(i)}function Na(){for(let i of document.querySelectorAll(".sheet.open"))i.id!=="campS"&&i.classList.remove("open")}document.querySelectorAll("[data-close]").forEach(i=>i.onclick=Na);Rt("bAlbum").onclick=()=>Zs("albumS");Rt("bSet").onclick=()=>Zs("setS");Rt("bHelp").onclick=Rt("bHelp2").onclick=()=>Zs("helpS");function Wm(){ci.on=!ci.on,Rt("bSnd").classList.toggle("orange",!ci.on),Rt("bSnd").textContent=ci.on?"Snd":"Muted"}Rt("bSnd").onclick=Wm;var oi=i=>"$"+Math.round(i).toLocaleString();function Yo(i){let t=Math.floor(i)%24,e=Math.floor(i%1*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var zh=null;function Xm(){zh=null;let i=1e9;for(let t of zn(K.z,80)){let e=Math.hypot(t.x-K.x,t.z-K.z);e<(t.type==="outpost"?26:22)&&e<i&&(i=e,zh=t)}return zh}function YM(){return j.weather>.5?["rain","in the rain",1.4]:Ue.night>.6?["night","at night",1.7]:Ue.golden>.35?["golden","at golden hour",1.8]:["day","by day",1]}function Yh(){if(Re)return;if(j.fuel<=.05&&Math.abs(K.v)<1){let t=Math.min(90,Math.max(0,j.cash));j.cash-=t,j.fuel=20,nn(t?`Fuel truck came by: <b>\u2212${oi(t)}</b> for 20 L`:"Fuel truck driver felt sorry for you: 20 L free"),Tn();return}let i=Xm();if(Math.abs(K.v)>2.5){i&&nn("Stop first");return}if(i&&i.type==="outpost")return Zm(i);if(i&&i.type==="view")return bf(!0,i);if(i&&i.type==="camp")return gf(i);if(qm())return gf(null)}var qm=()=>K.ups.solar&&K.ups.water&&!K.onRoad&&Math.abs(K.v)<1&&!zh,Ym=null,Ia="fuel";function Zm(i){if(Ym=i,Vm("shop"),Rt("shopT").textContent=i.name,Rt("shopSub").textContent="Outpost "+i.outpostIndex+" \xB7 "+Mr(i.rz),j.job&&j.job.to===i.outpostIndex){let t=j.job.pay;j.cash+=t,nn(`Delivered ${j.job.what}: <b>+${oi(t)}</b>`),ci.ding(),j.job=null,Tn()}Ia="fuel",Xs()}document.querySelectorAll("#shopTabs .k").forEach(i=>i.onclick=()=>{Ia=i.dataset.tab,Xs()});var Uh=1.55;function Xs(){document.querySelectorAll("#shopTabs .k").forEach(s=>s.classList.toggle("sel",s.dataset.tab===Ia)),Rt("shopCash").textContent=oi(j.cash);let i=Rt("shopBody"),t=K.stats;i.innerHTML="";let e=(s,r,a,o,l,c,h="")=>{let d=document.createElement("div");if(d.className="item"+(c?" own":""),d.innerHTML=`<div><h4>${h}${s}</h4><p>${r}</p></div><div class="row"><span class="cost">${a}</span></div>`,o){let u=document.createElement("button");u.className="k orange",u.textContent=o,u.onclick=l,d.querySelector(".row").appendChild(u),o==="\u2014"&&(u.disabled=!0)}return i.appendChild(d),d},n=document.createElement("div");if(n.className="list",i.appendChild(n),Ia==="fuel"){let s=t.tank-j.fuel,r=s*Uh;e("Fill the tank",`${j.fuel.toFixed(0)} / ${t.tank} L. Diesel is ${oi(Uh)}.55 a litre today.`.replace(".55.55",".55"),oi(r),s>.5?"Fill up":"\u2014",()=>{let a=Math.min(s,j.cash/Uh);if(a<=0)return nn("Not enough cash");j.fuel+=a,j.cash-=a*Uh,nn(`Filled ${a.toFixed(0)} L`),Tn(),Xs()}),e("Coffee + a sandwich","Wakes you up a bit: +20% rest.",oi(9),"Buy",()=>{if(j.cash<9)return nn("Not enough cash");j.cash-=9,j.rest=Math.min(1,j.rest+.2),nn("That hit the spot"),Tn(),Xs()}),e("Save the game","The game also saves when you camp and at every outpost.","","Save",()=>{Tn(),nn("Saved")})}else if(Ia==="garage")for(let s of tf){let r=!!K.ups[s.id],a=s.needs&&!K.ups[s.needs];e(s.name,s.desc+(a?` Needs: ${tf.find(o=>o.id===s.needs).name}.`:""),r?"":oi(s.cost),r?null:a?"\u2014":"Fit",()=>{if(j.cash<s.cost)return nn("Not enough cash");j.cash-=s.cost,K.ups[s.id]=!0,K.applyLook(),ci.ding(),nn(`Fitted: <b>${s.name}</b>`),Tn(),Xs()},r)}else if(Ia==="paint")for(let s in ko){let r=ko[s],a=j.paints.includes(s),o=K.paint===s,l=`<span class="sw" style="background:linear-gradient(#${r.up.toString(16).padStart(6,"0")} 50%, #${r.lo.toString(16).padStart(6,"0")} 50%)"></span>`;e(r.name,o?"On the van now.":a?"You own this one.":"Respray in a couple of hours.",a?"":oi(r.cost),o?null:a?"Use":"Spray",()=>{if(!a){if(j.cash<r.cost)return nn("Not enough cash");j.cash-=r.cost,j.paints.push(s),j.hour+=2}K.paint=s,K.applyLook(),Tn(),Xs()},o,l)}else{let s=Ym.outpostIndex,r=["a crate of apples","mail sacks","a guitar amp","bike parts","seed packets","a box of books","fresh bread","a fridge motor","canning jars","a wedding cake","climbing rope","honey jars"];j.job&&e("Current job",`${j.job.what} to outpost ${j.job.to}. Pays ${oi(j.job.pay)}.`,"","Drop it",()=>{j.job=null,Tn(),Xs()});for(let a=0;a<4;a++){let o=a%2?-1:1,l=a<2?1:2,c=s+o*l,h=r[Math.abs((s*7+a*3+j.day*5)%r.length)],d=l*yr*4/1e3,u=Math.round((55+d*38*(1+(l-1)*.15))*(K.ups.box?1.25:1));e(`${h[0].toUpperCase()+h.slice(1)} \u2192 Outpost ${c}`,`${d.toFixed(1)} km ${o>0?"north, the way you are going":"south, back the way"}.`,oi(u),j.job?"\u2014":"Take",()=>{j.job={to:c,pay:u,what:h},nn(`Job: ${h} to outpost ${c}`),Tn(),Xs()})}}}async function bf(i,t){ci.shutter(),kh=e=>{let[n,s,r]=YM(),a=0,o=t?t.name:Mr(K.z);if(i&&t){let l=t.id+":"+n;if(j.sold[l])nn(`Already sold ${t.name} ${s}. Come back at another time of day.`,4200);else{let c=xs(t.rz,300).some(h=>Math.abs(h.zc-t.rz)<300)?25:0;a=Math.round((45+c)*r*(K.ups.camera?1.6:1)*(.9+Ki(t.rz)*.5)),j.sold[l]=1,j.cash+=a,nn(`Sold a photo of ${t.name} ${s}: <b>+${oi(a)}</b>`,4200)}}j.photos++,qs.unshift({url:e,place:o,when:`Day ${j.day} \xB7 ${Yo(j.hour)}`,pay:a}),qs=qs.slice(0,30);try{localStorage.setItem(vf,JSON.stringify(qs))}catch{qs.pop()}Tn()}}var kh=null,Bh=0;function ZM(){let i=document.createElement("canvas");i.width=384,i.height=216;let t=i.getContext("2d"),e=ns.width,n=ns.height,s=16/9,r=e,a=e/s;return a>n&&(a=n,r=n*s),t.drawImage(ns,(e-r)/2,(n-a)/2,r,a,0,0,384,216),i.toDataURL("image/jpeg",.82)}function $M(){let i=Rt("albumG");i.innerHTML=qs.length?"":'<p style="color:#9a9a96;font:300 14px Inter">No photos yet. Stop at a lookout and press E, or press P anywhere.</p>',Rt("albumSub").textContent=`${j.photos} photos taken \xB7 ${Object.keys(j.sold).length} sold`;for(let t of qs){let e=document.createElement("figure");e.innerHTML=`<img src="${t.url}" alt=""><figcaption>${t.place}<br>${t.when}${t.pay?" \xB7 +$"+t.pay:""}</figcaption>`,i.appendChild(e)}}var Re=null;function gf(i){Re={p:i,fire:null},K.v=0,K.camped=!0,K.applyLook();{let t=Math.cos(K.yaw),e=-Math.sin(K.yaw),n=Math.sin(K.yaw),s=Math.cos(K.yaw),r=K.x-t*4.6+n*.6,a=K.z-e*4.6+s*.6;Re.fire=[r,Nn(r,a),a]}Re.ring=JM(Re.fire),Sf(i,!1),document.body.classList.add("camping"),Rt("campT").textContent=i?i.name:"Wild camp",Rt("campSub").textContent=i?"Campsite":"Off grid \xB7 solar + water",Rt("campTxt").textContent=(K.ups.awning?"Awning out, string lights on. ":"")+(K.ups.bed?"The bed is made and the kettle is on. ":"You sleep on a foam pad in the back. ")+`Rest ${Math.round(j.rest*100)}%.`,Rt("campS").classList.add("open"),be=4,vi=0,Rt("cIn").textContent="Get in the van",Zh=!1,Tn()}function JM(i){let t=Xd(xf);return t.position.set(i[0],i[1],i[2]),bs.add(t),t}function Sf(i,t){let e=i&&Di.placeObjs.get(i.id);e?.userData.ring&&(e.userData.ring.visible=t)}function $m(){Re&&(Re.ring&&bs.remove(Re.ring),Sf(Re.p,!0),Re=null,K.camped=!1,K.applyLook(),Rt("campS").classList.remove("open"),be=0,document.body.classList.remove("camping"))}function Jm(i,t){Rt("fade").style.opacity=1,setTimeout(()=>{let e=(i-j.hour%24+24)%24;e<.5&&(e+=24),j.hour+=e,j.day=Math.floor(j.hour/24)+1,j.rest=Math.min(1,Math.max(j.rest,t*(K.ups.awning?1:.85))),K.ups.bed&&e>6&&(j.cash+=25,nn("Cooked dinner in the van: <b>+$25</b> saved")),j.weather=Math.random()<.2?1:0,qo=j.weather,nn(`Day ${j.day}. Rest ${Math.round(j.rest*100)}%`),Tn(),Rt("campTxt").textContent=`Day ${j.day}, ${Yo(j.hour)}. Rest ${Math.round(j.rest*100)}%.`,setTimeout(()=>Rt("fade").style.opacity=0,300)},850)}Rt("cSleep").onclick=()=>Jm(7,1);Rt("cSunset").onclick=()=>Jm(19.4,.75);Rt("cHour").onclick=()=>{j.hour+=1,j.rest=Math.min(1,j.rest+.08),Rt("campTxt").textContent=`${Yo(j.hour)}. Rest ${Math.round(j.rest*100)}%.`};Rt("cPack").onclick=$m;Rt("cIn").onclick=Mf;var Zo=i=>{j.hour=Math.floor(j.hour/24)*24+i};Rt("tDawn").onclick=()=>Zo(6.2);Rt("tNoon").onclick=()=>Zo(12.5);Rt("tDusk").onclick=()=>Zo(19.6);Rt("tNight").onclick=()=>Zo(22.5);Rt("tRain").onclick=()=>{qo=qo>.5?0:1};Rt("tHide").onclick=()=>{Na(),document.body.classList.toggle("hide-ui")};Rt("gSave").onclick=()=>{Tn(),nn("Saved")};Rt("gNew").onclick=Rt("bNew").onclick=()=>{confirm("Start over with a new van? Your save and album are wiped.")&&(localStorage.removeItem(qh),localStorage.removeItem(vf),location.reload())};var Ws=new L,Go=new L,xi=null,Xo=!1;function KM(i){let t=be===2?{p:[.42,1.95,.46],yaw:0,pitch:.17}:Ra[vi],e=new L(...t.p),n=new L;if(be===2&&(Pr-=i,Pr<0&&!Ys&&(_i*=Math.exp(-i*2.5),li*=Math.exp(-i*2.5)),e.x-=K.lean*.6,e.z+=Mn.clamp(-K.accel*.004||0,-.03,.03)),t.walk&&Math.abs(K.v)<.5){let a=Math.cos(t.yaw+_i);Ca=Mn.clamp(Ca+(Sn.throttle-Sn.brake)*(Re?1:0)*i*.9*Math.sign(a),-1.15,.05),e.z+=Ca,e.y+=Math.sin(Ca*9)*.012}K.body.localToWorld(e);let s=t.yaw+_i,r=-t.pitch-li;n.set(Math.sin(s)*Math.cos(r),Math.sin(r),Math.cos(s)*Math.cos(r)),n.transformDirection(K.body.matrixWorld),Ws.copy(e),Ee.position.copy(e),es>0&&(Ee.position.y+=(Math.random()-.5)*es*.05,es=Math.max(0,es-i*2.5)),Go.copy(e).addScaledVector(n,10),Ee.up.set(0,1,0).transformDirection(K.body.matrixWorld),Ee.lookAt(Go),Ee.up.set(0,1,0),Ee.fov=be===2?64:66,Ee.updateProjectionMatrix(),Xo=!1}function Km(i){let t=window.__sb&&window.__sb.tune.cam;if(t){Ee.position.set(...t[0]),Ee.lookAt(...t[1]),Ee.fov=t[2]||60,Ee.near=t[3]||.3,Ee.updateProjectionMatrix();return}let e=new L(Math.sin(K.yaw),0,Math.cos(K.yaw)),n=new L(K.x,K.y,K.z),s=be===2||be===5?.09:.3;if(Ee.near!==s&&(Ee.near=s),be===2||be===5){KM(i);return}Pr-=i,Pr<0&&!Ys&&(_i*=Math.exp(-i*1.5),li*=Math.exp(-i*1.5));let r=new L,a=new L,o=62,l=6;if(be===4&&Re){let h=Math.cos(K.yaw),d=-Math.sin(K.yaw),u=Math.sin(K.yaw),f=Math.cos(K.yaw),p=Math.sin(Ge.uTime.value*.05)*3,y=9*La,g=_i,m=-h*y+u*(5+p),v=-d*y+f*(5+p);r.set(K.x+m*Math.cos(g)-v*Math.sin(g),K.y+2.2+li*6,K.z+m*Math.sin(g)+v*Math.cos(g)),a.set((K.x+Re.fire[0])/2,K.y+1.2,(K.z+Re.fire[2])/2),o=55,l=3}else if(be===0||be===1||be===4){let h=be===1?1.7:1,d=(be===4?11:9.5)*h*La,u=(be===4?3.2:3.4)*h*La,f=K.yaw+_i+(be===4?2.2+Ge.uTime.value*.03:0);r.set(K.x-Math.sin(f)*d*Math.cos(li),K.y+u+Math.sin(li)*d,K.z-Math.cos(f)*d*Math.cos(li)),a.copy(n).addScaledVector(e,be===4?0:3).add(new L(0,1.8,0)),o=60+Math.min(12,Math.abs(K.v)*.25)}else{if(!xi||Math.hypot(xi.x-K.x,xi.z-K.z)>70||(xi.z-K.z)*Math.sign(K.v||1)*Math.cos(K.yaw)<-45){let h=K.z+Math.cos(K.yaw)*(30+Math.random()*30)*Math.sign(K.v||1),d=Math.random()<.5?-1:1,u=9+Math.random()*18,f=_r(h),p=Math.hypot(f,1),y=En(h)+d*u/p,g=h-d*u*f/p;xi={x:y,z:g,y:Nn(y,g)+1.6+Math.random()*5,fov:35+Math.random()*20}}r.set(xi.x,xi.y,xi.z),a.copy(n).add(new L(0,1.3,0)),o=xi.fov,l=50}Xo||(Ws.copy(r),Go.copy(a),Xo=!0),Ws.lerp(r,1-Math.exp(-i*l)),Go.lerp(a,1-Math.exp(-i*(l+4)));let c=Nn(Ws.x,Ws.z)+.9;Ws.y<c&&(Ws.y=c),Ee.position.copy(Ws),es>0&&(Ee.position.x+=(Math.random()-.5)*es*.3,Ee.position.y+=(Math.random()-.5)*es*.3,es=Math.max(0,es-i*2.5)),Ee.lookAt(Go),Ee.fov+=(o-Ee.fov)*Math.min(1,i*3),Ee.updateProjectionMatrix()}var jM=Rt("map").getContext("2d");function QM(){let e=jM;e.clearRect(0,0,360,360),e.fillStyle="#0b0c0d",e.fillRect(0,0,360,360),e.save(),e.translate(360/2,360/2+60),e.rotate(K.yaw+Math.PI),e.scale(-1,1),e.strokeStyle="#1c1d1f",e.lineWidth=1;let n=K.x%100,s=K.z%100;for(let r=-8;r<=8;r++)e.beginPath(),e.moveTo((r*100-n)*.28,-800*.28),e.lineTo((r*100-n)*.28,800*.28),e.stroke(),e.beginPath(),e.moveTo(-800*.28,(r*100-s)*.28),e.lineTo(800*.28,(r*100-s)*.28),e.stroke();for(let r of xs(K.z,900))e.fillStyle="#1d3842",e.beginPath(),e.arc((r.xc-K.x)*.28,(r.zc-K.z)*.28,r.rad*.28,0,7),e.fill();e.strokeStyle="#d8d8d4",e.lineWidth=3,e.beginPath();for(let r=K.z-900;r<K.z+900;r+=10){let a=(En(r)-K.x)*.28,o=(r-K.z)*.28;r===K.z-900?e.moveTo(a,o):e.lineTo(a,o)}e.stroke();for(let r of zn(K.z,900)){let a=(r.x-K.x)*.28,o=(r.z-K.z)*.28;e.fillStyle=r.type==="outpost"?"#ff5a1f":r.type==="camp"?"#6fbf5a":"#f2d36b",e.beginPath(),r.type==="outpost"?e.rect(a-6,o-6,12,12):e.arc(a,o,5.5,0,7),e.fill()}e.restore(),e.fillStyle="#ff5a1f",e.beginPath(),e.moveTo(360/2,360/2+48),e.lineTo(360/2-9,360/2+70),e.lineTo(360/2+9,360/2+70),e.fill(),e.fillStyle="#8d8d89",e.font="500 18px IBM Plex Mono, monospace",e.fillText("N",360/2-6,24)}var lf=0,Hh="",Da=60;function tb(i){if(lf-=i,lf>0)return;lf=.15,Rt("spd").firstChild.nodeValue=Math.round(Math.abs(K.v)*3.6);let t=K.stats;Rt("fuelT").textContent=j.fuel.toFixed(0)+" / "+t.tank+" L",Rt("fuelB").firstChild.style.width=j.fuel/t.tank*100+"%",Rt("fuelB").classList.toggle("low",j.fuel<12),Rt("restT").textContent=Math.round(j.rest*100)+"%",Rt("restB").firstChild.style.width=j.rest*100+"%",Rt("restB").classList.toggle("low",j.rest<.2),Rt("ledL").classList.toggle("on",K.headlights),Rt("surf").textContent=K.inWater?"Water":K.onRoad?"Asphalt":"Off road",Rt("odo").textContent=j.km.toFixed(1)+" km",Rt("clock").textContent=Yo(j.hour),Rt("day").textContent="Day "+j.day,Rt("cash").textContent=oi(j.cash),Rt("wx").textContent=j.weather>.5?"Rain":Ue.night>.5?"Clear night":"Clear",Rt("fps").textContent=Math.round(Da)+" fps \xB7 "+Cr;let e=Mr(K.z);Rt("region").textContent=e,e!==Hh&&(Hh&&Gm("Entering",e),Hh=e);let n=Math.cos(K.yaw)>=0?1:-1,s=zn(K.z+n*1600,1700).filter(l=>(l.rz-K.z)*n>15).sort((l,c)=>(l.rz-c.rz)*n).slice(0,3),r={outpost:"Outpost",camp:"Camp",view:"Lookout"};if(s[0]&&(Rt("nextName").textContent=s[0].name+" \xB7 "+(Math.abs(s[0].rz-K.z)/1e3).toFixed(1)+" km"),Rt("nextList").innerHTML=s.slice(1).map(l=>`${r[l.type]} ${(Math.abs(l.rz-K.z)/1e3).toFixed(1)} km`).join("<br>"),j.job){Rt("job").style.display="block";let l=j.job.to*4*yr+325-K.z;Rt("job").textContent=`JOB \xB7 ${j.job.what} \u2192 Outpost ${j.job.to} \xB7 ${(Math.abs(l)/1e3).toFixed(1)} km ${l>0?"N":"S"} \xB7 ${oi(j.job.pay)}`}else Rt("job").style.display="none";let a=Xm(),o="";Re?o="":j.fuel<=.05?o=Math.abs(K.v)<1?"Out of fuel. Call the fuel truck ($90 for 20 L)":"Out of fuel\u2026":a?o=Math.abs(K.v)>2.5?"Stop to use "+a.name:a.type==="outpost"?"Fuel, garage and jobs":a.type==="camp"?"Make camp here":"Take a photo to sell":qm()&&(o="Wild camp here"),Rt("prompt").style.display=o?"flex":"none",Rt("pt").textContent=o,QM()}var cf=0,hf=1,Dm=new L(1e9,0,0),Rr=!1,Vh=performance.now(),qo=j.weather,uf=0,Zh=!1,df=0,ff=0,Ms=1,Oh=4,Nm=1;function eb(i){Oh-=i,!(Oh>0||document.hidden)&&(Oh=1.5,Da<42&&Ms>.56?(Nm=Ms,Ms=Math.max(.55,Ms*.87),Wh()):Da>57&&Ms<1&&Ms*1.1<Nm&&(Ms=Math.min(1,Ms*1.08),Wh(),Oh=4))}function Wh(){let i=innerWidth,t=innerHeight;yi.setSize(i,t,!1),Ee.aspect=i/t,Ee.updateProjectionMatrix();let e=Fn.pr*Ms;yi.setPixelRatio(e),yi.setSize(i,t,!1),Ni.setSize(Math.floor(i*e),Math.floor(t*e))}addEventListener("resize",Wh);Wh();var nb=()=>(window.__sb?.tune.lamp??1)*(be===5?.75:2.2),Xh=!1,Gh=1;function $h(i){Xh||requestAnimationFrame($h);let t=Math.min(.05,(i-Vh)/1e3);Vh=i,Da+=(1/Math.max(t,.001)-Da)*.05,Ge.uTime.value+=t,qM();let e=!Rr||Wo()&&!Re;if(!e||Re){let l=Re?t*2:t;j.hour+=l/60,j.day=Math.floor(j.hour/24)+1,Re||(j.rest=Math.max(0,j.rest-l/60/17)),uf-=l,uf<0&&(uf=25+Math.random()*40,qo=Math.random()<.16?1:0),j.weather+=(qo-j.weather)*Math.min(1,t*.08)}let n=Ue.night;if(Zh||(K.headlights=(n>.35||j.weather>.6)&&!Re),!e&&!Re){let l=K.update(t,{...Sn,throttle:Sn.throttle*(j.rest<.05?.6:1)},Di,j.fuel>.05);if(j.km+=l.dist/1e3,j.fuel=Math.max(0,j.fuel-l.dist*125e-6*(.45+Sn.throttle*.9)*(K.onRoad?1:1.3)-(K.engineOn?t*4e-4:0)),K.engineOn=j.fuel>.05,df-=t,df<0){df=1;for(let c of xs(K.z,200))!j.seen[c.id]&&Math.hypot(c.xc-K.x,c.zc-K.z)<c.rad+140&&(j.seen[c.id]=1,j.cash+=30,nn(`Found <b>${c.name}</b> \xB7 +$30`),ci.ding());for(let c of zn(K.z,60))!j.seen[c.id]&&Math.hypot(c.x-K.x,c.z-K.z)<40&&(j.seen[c.id]=1,c.type==="view"&&nn(`Lookout: <b>${c.name}</b> \xB7 stop and press E`));j.rest<.15&&Math.random()<.05&&nn("You are getting tired. Find a campsite."),j.fuel<8&&Math.random()<.04&&nn("Fuel is low")}ff-=t,ff<0&&(ff=20,Tn())}else K.v*=.9,K.sync();let s=Re||Math.abs(K.v)<.5,r=Ue.sunDir.y<.07||j.weather>.8;if(K.animate(t,{door:Re&&j.weather<.5||be===5&&Ra[vi].door&&s,lamp:r&&(Re||be===5),lampK:nb(),rain:Mn.smoothstep(j.weather,.3,.8),night:n,engine:K.engineOn&&!Re,throttle:Sn.throttle,clock:Yo(j.hour)}),K.setLights(n,!0),Ge.uWet.value=Mn.smoothstep(j.weather,.3,.9),Ge.uWind.value=1+j.weather*1.5,Km(t),Ee.getWorldDirection(Ue.ahead||(Ue.ahead=new L)),Ue.ahead.y=0,Ue.ahead.normalize(),Ue.update(j.hour%24,Ee.position,new L(K.x,K.y,K.z),j.weather),cf-=t,cf<0||Ee.position.distanceTo(Dm)>15?(cf=.3,Dm.copy(Ee.position),hf=Di.update(Ee.position,Rr?6:30)):hf&&(hf=Di.update(Ee.position,4)),Di.nightLights(n>.3),Re&&Sf(Re.p,!1),Re?K.bulbMat.emissiveIntensity=Ue.sunDir.y<.07?be===5?5:10:0:K.bulbMat.emissiveIntensity=0,hn){let l=null,c=1e9;for(let h of Di.lakeObjs.values()){let d=h.userData.lake,u=Math.hypot(d.xc-Ee.position.x,d.zc-Ee.position.z)-d.rad;u<c&&(c=u,l=h)}for(let h of Di.lakeObjs.values())h.visible=!(mf&&h===l&&c<420);if(l&&mf&&c<420){let h=l.userData.lake;hn.visible=!0,hn.position.set(h.xc,h.level+.02,h.zc),hn.scale.setScalar(h.rad+80),hn.material.uniforms.sunDirection.value.copy(Ue.lightDir),hn.material.uniforms.sunColor.value.copy(Ue.sun.color).multiplyScalar(Ue.sun.intensity/10),hn.material.uniforms.time.value=Ge.uTime.value*.4,hn.material.uniforms.waterColor.value.setRGB(.012,.045,.05).multiplyScalar(Ue.av*1.1+.02),hn.material.uniforms.distortionScale.value=1.2+j.weather*3}else hn.visible=!1}Bm.update(t,{van:K,cam:Ee,night:n,golden:Ue.golden,rain:Mn.smoothstep(j.weather,.4,.9),sunCol:Ue.sun.color,light:new Et(.8,.9,1).multiplyScalar(Ue.av*.6+.03).add(Ue.sun.color.clone().multiplyScalar(Ue.sun.intensity*.09)),near:be===2||be===5?1.6:0,campfire:Re?Re.fire:null,firefly:1-Ki(K.z)*.6}),ci.update(t,{v:K.v,throttle:e?0:Sn.throttle,engineOn:K.engineOn&&!Re,onRoad:K.onRoad,rain:Mn.smoothstep(j.weather,.4,.9),night:n>.5,inside:be===2||be===5?1.4:1,fire:!!Re}),K.beams.visible=K.beams.visible&&km;let a=Ue.sunDir.y,o=95e-6+j.weather*.0011+Math.max(0,1-Math.abs(j.hour%24-6.7)/1.5)*55e-5+Ue.golden*8e-5;Bh=Math.max(0,Bh-t*3);{let l=be===5?1+.5*(1-n):be===2?1+.35*(1-n):1;Gh+=(l-Gh)*Math.min(1,t*5)}if(Ni.render(bs,Ee,{fogCol:Ue.fogColor,sunFog:Ue.sunFog,skyCube:Ue.cubeRT.texture,sunDir:Ue.lightDir,fogDensity:o,fogBase:Ji(K.z)-20,raysAmt:(a>-.05?.05+Ue.golden*.4:.2*n)*(1-j.weather*.85),raysCol:a>-.05?Ue.sun.color.clone().multiplyScalar(.55):new Et(.3,.35,.5),shutter:Math.min(1,1/60/Math.max(t,1/240))*.55,mask:l=>K.mask(l),exposure:(window.__sb?.tune.exp??1)*Gh*Ue.exposure*(j.rest<.1?.92:1),time:Ge.uTime.value,drowsy:Math.max(0,(.12-j.rest)/.12),flash:Bh}),kh){let l=kh;kh=null,l(ZM()),Bh=1}Rr&&(tb(t),Xh||eb(t)),Rr&&!Wo()&&(pf=Da<24?pf+t:0,pf>6&&!Fm&&Cr!=="low"&&(Fm=!0,nn("Running slow on this computer. Try a lower quality in Visuals (O).",6e3)))}var pf=0,Fm=!1;Rt("ver").textContent="v"+kM;yf&&(Rt("bNew").style.display="");Km(.016);Ue.update(j.hour%24,Ee.position,new L(K.x,K.y,K.z),j.weather);function jm(){let i=Di.update(Ee.position,40);if(Rt("load").textContent=i>0?`Growing a world\u2026 ${i} pieces left`:"Ready",i>0)return setTimeout(jm,0);Rt("bGo").disabled=!1,Rt("bGo").textContent=yf?"Continue":"Start driving",requestAnimationFrame($h)}Rt("bGo").onclick=()=>{Rr=!0,Rt("start").style.display="none",document.body.classList.remove("menu"),ci.start(),Gm(yf?"Day "+j.day:"Day 1 \xB7 your van, your road",Mr(K.z)),Hh=Mr(K.z)};jm();window.__sb={vanMs:WM,S:j,van:K,atm:Ue,world:Di,post:Ni,cam:Ee,Q:Fn,setHour:Zo,start:()=>Rt("bGo").click(),setCam:(i,t=0)=>{be=i,vi=t,xi=null,Gh=i===5?1.5:i===2?1.35:1,_i=li=0},look:(i,t)=>{_i=i,li=t,Pr=1e9},setZoom:i=>{La=i},tune:{},inp:Sn,keys:Vo,R:En,T:br,openShop:Zm,interact:Yh,startCamp:gf,endCamp:$m,takePhoto:bf};window.__sb.snap=(i=1)=>{Xh=!0;for(let t=0;t<i;t++)$h(Vh+33);return ns.toDataURL("image/png")};window.__sb.resetCam=()=>{Xo=!1};window.__sb.fill=(i=4e3)=>{Xh=!0;let t=performance.now();for($h(Vh+33);performance.now()-t<i&&Di.update(Ee.position,200););return performance.now()-t};
