var zg=Object.defineProperty;var Hg=(i,t)=>{for(var e in t)zg(i,e,{get:t[e],enumerable:!0})};var qf=0,u0=1,Yf=2;var Pr=1,Zf=2,Po=3,ss=0,xn=1,Ee=2,Ir=0,Qs=1,Si=2,d0=3,f0=4,Io=5;var Lr=100,$f=101,Jf=102,Kf=103,jf=104,Qf=200,Lo=201,tp=202,ep=203,p0=204,Dr=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,rc=0,oc=1,ac=2,vo=3,lc=4,cc=5,hc=6,uc=7,m0=0,up=1,dp=2,wi=0,g0=1,x0=2,v0=3,y0=4,_0=5,M0=6,b0=7;var S0=300,Rs=301,tr=302,Xa=303,qa=304,Jn=1e3,Ki=1001,dc=1002,en=1003,Gc=1004;var w0=1005;var ln=1006,fp=1007;var jn=1008;var On=1009,E0=1010,T0=1011,Do=1012,Vc=1013,fi=1014,vn=1015,Ye=1016,Wc=1017,Xc=1018,Nr=1020,A0=35902,R0=35899,C0=1021,P0=1022,yn=1023,Qi=1026,rs=1027,No=1028,qc=1029,er=1030,Yc=1031;var Zc=1033,Ya=33776,Za=33777,$a=33778,Ja=33779,$c=35840,Jc=35841,Kc=35842,jc=35843,Qc=36196,th=37492,eh=37496,nh=37488,ih=37489,Ka=37490,sh=37491,rh=37808,oh=37809,ah=37810,lh=37811,ch=37812,hh=37813,uh=37814,dh=37815,fh=37816,ph=37817,mh=37818,gh=37819,xh=37820,vh=37821,yh=36492,_h=36494,Mh=36495,bh=36283,Sh=36284,ja=36285,wh=36286;var ba=2300,fc=2301,ic=2302,ju=2303,Qu=2400,t0=2401,e0=2402;var pp=3200;var Eh=0,mp=1,Cs="",qe="srgb",yr="srgb-linear",Sa="linear",ke="srgb";var sc=7680;var gp=519,xp=512,vp=513,yp=514,I0=515,_p=516,Mp=517,L0=518,D0=519,bp=35044;var N0="300 es",_i=2e3,yo=2001;function kg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gg.Float16Array=Float16Array);function Vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=wa("canvas");return i.style.display="block",i}var rf={},_o=null;function F0(...i){let t="THREE."+i.shift();_o?_o("log",t,...i):console.log(t,...i)}function wp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=wp(i);let t="THREE."+i.shift();if(_o)_o("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=wp(i);let t="THREE."+i.shift();if(_o)_o("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in rf||(rf[t]=!0,ne(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[rc]:rc,[ac]:hc,[lc]:lc,[vo]:cc,[oc]:oc,[hc]:ac,[uc]:uc,[cc]:vo},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,va=Math.PI/180,_r=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function U0(i,t){return(i%t+t)%t}function Wg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xg(i,t,e){return i!==t?(e-i)/(t-i):0}function ya(i,t,e){return(1-e)*i+e*t}function qg(i,t,e,n){return ya(i,t,1-Math.exp(-e*n))}function Yg(i,t=1){return t-Math.abs(U0(i,t*2)-t)}function Zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $g(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kg(i,t){return i+Math.random()*(t-i)}function jg(i){return i*(.5-Math.random())}function Qg(i){i!==void 0&&(of=i);let t=of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tx(i){return i*va}function ex(i){return i*_r}function nx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ix(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function B0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=B0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=B0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rn={DEG2RAD:va,RAD2DEG:_r,generateUUID:Fr,clamp:be,euclideanModulo:U0,mapLinear:Wg,inverseLerp:Xg,lerp:ya,damp:qg,pingpong:Yg,smoothstep:Zg,smootherstep:$g,randInt:Jg,randFloat:Kg,randFloatSpread:jg,seededRandom:Qg,degToRad:tx,radToDeg:ex,isPowerOfTwo:nx,ceilPowerOfTwo:ix,floorPowerOfTwo:Qa,setQuaternionFromProperEuler:sx,normalize:Rp,denormalize:Ap},V0=class V0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};V0.prototype.isVector2=!0;var at=V0,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);m=Math.sin(m*x)/b,a=Math.sin(a*x)/b,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+y*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+y*a;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W0=class W0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tu.copy(this).projectOnVector(t),this.sub(Tu)}reflect(t){return this.sub(Tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};W0.prototype.isVector3=!0;var L=W0,Tu=new L,af=new Kn,X0=class X0{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],x=s[1],b=s[4],M=s[7],E=s[2],w=s[5],v=s[8];return r[0]=o*y+a*x+c*E,r[3]=o*g+a*b+c*w,r[6]=o*m+a*M+c*v,r[1]=l*y+h*x+d*E,r[4]=l*g+h*b+d*w,r[7]=l*m+h*M+d*v,r[2]=u*y+f*x+p*E,r[5]=u*g+f*b+p*w,r[8]=u*m+f*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Au.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Au.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};X0.prototype.isMatrix3=!0;var de=X0,Au=new de,lf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Ce=rx();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var no,pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{no===void 0&&(no=wa("canvas")),no.width=t.width,no.height=t.height;let s=no.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=no}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ox=0,Mo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ru(s[o].image)):r.push(Ru(s[o]))}else r=Ru(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var ax=0,Cu=new L,Wn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=ln,o=jn,a=yn,c=On,l=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Fr(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=S0;Wn.DEFAULT_ANISOTROPY=1;var q0=class q0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(f+1)/2,E=(m+1)/2,w=(h+u)/4,v=(d+y)/4,_=(p+g)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=_/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};q0.prototype.isVector4=!0;var Ne=q0,mc=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ea=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kc=class kc{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,p,y,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/io.setFromMatrixColumn(t,0).length(),r=1/io.setFromMatrixColumn(t,1).length(),o=1/io.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,y=l*d;e[0]=u+y*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,y=l*d;e[0]=u-y*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,y=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=y-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lx,t,cx)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Vs.crossVectors(n,oi),Vs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Vs.crossVectors(n,oi)),Vs.normalize(),El.crossVectors(oi,Vs),s[0]=Vs.x,s[4]=El.x,s[8]=oi.x,s[1]=Vs.y,s[5]=El.y,s[9]=oi.y,s[2]=Vs.z,s[6]=El.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],x=n[3],b=n[7],M=n[11],E=n[15],w=s[0],v=s[4],_=s[8],T=s[12],S=s[1],C=s[5],I=s[9],P=s[13],N=s[2],z=s[6],k=s[10],G=s[14],W=s[3],H=s[7],q=s[11],Q=s[15];return r[0]=o*w+a*S+c*N+l*W,r[4]=o*v+a*C+c*z+l*H,r[8]=o*_+a*I+c*k+l*q,r[12]=o*T+a*P+c*G+l*Q,r[1]=h*w+d*S+u*N+f*W,r[5]=h*v+d*C+u*z+f*H,r[9]=h*_+d*I+u*k+f*q,r[13]=h*T+d*P+u*G+f*Q,r[2]=p*w+y*S+g*N+m*W,r[6]=p*v+y*C+g*z+m*H,r[10]=p*_+y*I+g*k+m*q,r[14]=p*T+y*P+g*G+m*Q,r[3]=x*w+b*S+M*N+E*W,r[7]=x*v+b*C+M*z+E*H,r[11]=x*_+b*I+M*k+E*q,r[15]=x*T+b*P+M*G+E*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15],x=c*f-l*u,b=a*f-l*d,M=a*u-c*d,E=o*f-l*h,w=o*u-c*h,v=o*d-a*h;return e*(y*x-g*b+m*M)-n*(p*x-g*E+m*w)+s*(p*b-y*E+m*v)-r*(p*M-y*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],x=e*a-n*o,b=e*c-s*o,M=e*l-r*o,E=n*c-s*a,w=n*l-r*a,v=s*l-r*c,_=h*y-d*p,T=h*g-u*p,S=h*m-f*p,C=d*g-u*y,I=d*m-f*y,P=u*m-f*g,N=x*P-b*I+M*C+E*S-w*T+v*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(a*P-c*I+l*C)*z,t[1]=(s*I-n*P-r*C)*z,t[2]=(y*v-g*w+m*E)*z,t[3]=(u*w-d*v-f*E)*z,t[4]=(c*S-o*P-l*T)*z,t[5]=(e*P-s*S+r*T)*z,t[6]=(g*M-p*v-m*b)*z,t[7]=(h*v-u*M+f*b)*z,t[8]=(o*I-a*S+l*_)*z,t[9]=(n*S-e*I-r*_)*z,t[10]=(p*w-y*M+m*x)*z,t[11]=(d*M-h*w-f*x)*z,t[12]=(a*T-o*C-c*_)*z,t[13]=(e*C-n*T+s*_)*z,t[14]=(y*b-p*E-g*x)*z,t[15]=(h*E-d*b+u*x)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,y=o*h,g=o*d,m=a*d,x=c*l,b=c*h,M=c*d,E=n.x,w=n.y,v=n.z;return s[0]=(1-(y+m))*E,s[1]=(f+M)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(p+b)*v,s[9]=(g-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=io.set(s[0],s[1],s[2]).length(),a=io.set(s[4],s[5],s[6]).length(),c=io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let l=1/o,h=1/a,d=1/c;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===yo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===_i)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===yo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kc.prototype.isMatrix4=!0;var ue=kc,io=new L,Li=new ue,lx=new L(0,0,0),cx=new L(1,1,1),Vs=new L,El=new L,oi=new L,hf=new ue,uf=new Kn,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,df=new L,so=new Kn,gs=new ue,Tl=new L,ha=new L,ux=new L,dx=new Kn,ff=new L(1,0,0),pf=new L(0,1,0),mf=new L(0,0,1),gf={type:"added"},fx={type:"removed"},ro={type:"childadded",child:null},Pu={type:"childremoved",child:null},Iu=!0,Lu=!0,Tn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new ci,n=new Kn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new de}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Iu,this.matrixWorldAutoUpdate=Lu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return so.setFromAxisAngle(t,e),this.quaternion.multiply(so),this}rotateOnWorldAxis(t,e){return so.setFromAxisAngle(t,e),this.quaternion.premultiply(so),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tl.copy(t):Tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(ha,Tl,this.up):gs.lookAt(Tl,ha,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),so.setFromRotationMatrix(gs),this.quaternion.premultiply(so.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),ro.child=t,this.dispatchEvent(ro),ro.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),Pu.child=t,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lu=t}};Tn.DEFAULT_UP=new L(0,1,0);var jt=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=U0(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Du(o,r,t+1/3),this.g=Du(o,r,t),this.b=Du(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Ce.workingToColorSpace(Bn.copy(this),t),Math.round(be(Bn.r*255,0,255))*65536+Math.round(be(Bn.g*255,0,255))*256+Math.round(be(Bn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=qe){Ce.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(pr),Di.s===0&&(Di.h=pr.h),pr.s===0&&(pr.h=Di.h);let n=ya(Di.h,pr.h,e),s=ya(Di.s,pr.s,e),r=ya(Di.l,pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Tt;Tt.NAMES=Cp;var bs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new L,xs=new L,Nu=new L,vs=new L,oo=new L,ao=new L,xf=new L,Fu=new L,Uu=new L,Bu=new L,Ou=new Ne,zu=new Ne,Hu=new Ne,Aa=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),xs.subVectors(n,e),Nu.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(xs),c=Ni.dot(Nu),l=xs.dot(xs),h=xs.dot(Nu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(o,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ou.setScalar(0),zu.setScalar(0),Hu.setScalar(0),Ou.fromBufferAttribute(t,e),zu.fromBufferAttribute(t,n),Hu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ou,r.x),o.addScaledVector(zu,r.y),o.addScaledVector(Hu,r.z),o}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),xs.subVectors(t,e),Ni.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Ni.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,n),ao.subVectors(r,n),Fu.subVectors(t,n);let c=oo.dot(Fu),l=ao.dot(Fu);if(c<=0&&l<=0)return e.copy(n);Uu.subVectors(t,s);let h=oo.dot(Uu),d=ao.dot(Uu);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(oo,o);Bu.subVectors(t,r);let f=oo.dot(Bu),p=ao.dot(Bu);if(p>=0&&f<=p)return e.copy(r);let y=f*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ao,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return xf.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(xf,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(oo,o).addScaledVector(ao,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(t.matrixWorld),this.union(Al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ua),Rl.subVectors(this.max,ua),lo.subVectors(t.a,ua),co.subVectors(t.b,ua),ho.subVectors(t.c,ua),!ku(mx,lo,co,ho,Rl)))return!1;Ws.subVectors(co,lo),Xs.subVectors(ho,co),mr.subVectors(lo,ho);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-mr.z,mr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,mr.z,0,-mr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-mr.y,mr.x,0];return ku(e,lo,co,ho,Rl)?(Cl.crossVectors(Ws,Xs),e=[Cl.x,Cl.y,Cl.z],ku(e,lo,co,ho,Rl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new L,new L,new L,new L,new L,new L,new L,new L],Fi=new L,Al=new es,lo=new L,co=new L,ho=new L,Ws=new L,Xs=new L,mr=new L,ua=new L,Rl=new L,Cl=new L,gr=new L,mx=[1,0,0,0,1,0,0,0,1];function ku(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gr.fromArray(i,r);let a=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),c=t.dot(gr),l=e.dot(gr),h=n.dot(gr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dn=new L,Pl=new at,gx=0,Se=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?B0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pl.fromBufferAttribute(this,e),Pl.applyMatrix3(t),this.setXY(e,Pl.x,Pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Mr=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},xx=new es,da=new L,Gu=new L,Mi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Gu)),this.expandByPoint(da.copy(t.center).sub(Gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vx=0,yi=new ue,Vu=new Tn,uo=new L,ai=new es,fa=new es,$i=new L,Il=new L,Ll=new L,ce=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kg(t)?br:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Vu.lookAt(t),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Il.addVectors(this.boundingBox.min,ai.min),Ll.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Il),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Il.addVectors(ai.min,fa.min),Ll.addVectors(ai.max,fa.max),ai.expandByPoint(Il),ai.expandByPoint(Ll)):(ai.expandByPoint(fa.min),ai.expandByPoint(fa.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($i));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$i.fromBufferAttribute(a,l),c&&(uo.fromBufferAttribute(t,l),$i.add(uo)),s=Math.max(s,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Se(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new L,c[T]=new L;let h=new L,d=new L,u=new L,f=new at,p=new at,y=new at,g=new L,m=new L;function x(T,S,C){l[T]=l[S]=l[C]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),y.fromBufferAttribute(r,C),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(I),a[T].add(g),a[S].add(g),a[C].add(g),c[T].add(m),c[S].add(m),c[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,S=b.length;T<S;++T){let C=b[T],I=C.start,P=C.count;for(let N=I,z=Math.min(t.count,I+P);N<z;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new L,E=new L,w=new L,v=new L;function _(T){w.fromBufferAttribute(s,T),v.copy(w);let S=a[T];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,S);let I=E.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,I)}for(let T=0,S=n.count;T<S;++T)l[T]&&_(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new Se(u,h,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wu=new L,yx=new L,_x=new de,li=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wu.subVectors(n,e).cross(yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_x.getNormalMatrix(t),s=this.coplanarPoint(Wu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mx=0,ns=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Qs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=p0,this.blendDst=Dr,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new L,Xu=new L,Dl=new L,Nl=new L,So=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xu.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),Nl.copy(this.origin).sub(Xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),c=-Nl.dot(Dl),l=Nl.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xu).addScaledVector(Dl,u),f}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,y=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,b=n.z-o.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(h),v,_,T,S,C,I,P,N,z,k,G,W;if(M>=E&&M>=w?(T=c,I=d,z=p,W=m,c>=0?(v=l,_=h,S=u,C=f,P=y,N=g,k=x,G=b):(v=h,_=l,S=f,C=u,P=g,N=y,k=b,G=x)):E>=w?(T=l,I=u,z=y,W=x,l>=0?(v=h,_=c,S=f,C=d,P=g,N=p,k=b,G=m):(v=c,_=h,S=d,C=f,P=p,N=g,k=m,G=b)):(T=h,I=f,z=g,W=b,h>=0?(v=c,_=l,S=d,C=u,P=p,N=y,k=m,G=x):(v=l,_=c,S=u,C=d,P=y,N=p,k=x,G=m)),T===0)return null;let H=v/T,q=_/T,Q=1/T,ut=S-H*I,bt=C-q*I,U=P-H*z,$=N-q*z,rt=k-H*W,xt=G-q*W,dt=rt*$-xt*U,it=ut*xt-bt*rt,Lt=U*bt-$*ut;if(s){if(dt<0||it<0||Lt<0)return null}else if((dt<0||it<0||Lt<0)&&(dt>0||it>0||Lt>0))return null;let Et=dt+it+Lt;if(Et===0)return null;let Vt=Q*(dt*I+it*z+Lt*W);return(Et>0?Vt<0:Vt>0)?null:this.at(Vt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new ue,xr=new So,Fl=new Mi,yf=new L,Ul=new L,Bl=new L,Ol=new L,_f=new L,Mf=new L,bf=new L,zl=new at,Hl=new at,kl=new at,qu=new Ne,Gl=new Ne,Sf=new L,Vl=new L,se=class extends Tn{constructor(t=new ce,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Gl.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=c[l];d!==0&&(qu.fromBufferAttribute(o[l],e),a?Gl.addScaledVector(qu,d):Gl.addScaledVector(qu.sub(n),d))}n.add(Gl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(Fl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Fl,yf)===null||xr.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),xr.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,E=b;M<E;M+=3){let w=a.getX(M),v=a.getX(M+1),_=a.getX(M+2);s=Wl(this,m,t,n,l,h,d,w,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=Wl(this,o,t,n,l,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,E=b;M<E;M+=3){let w=M,v=M+1,_=M+2;s=Wl(this,m,t,n,l,h,d,w,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=g,b=g+1,M=g+2;s=Wl(this,o,t,n,l,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bx(i,t,e,n,s,r,o,a){let c;if(t.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;Vl.copy(a),Vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vl);return l<e.near||l>e.far?null:{distance:l,point:Vl.clone(),object:i}}function Wl(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ul),i.getVertexAttribute("position",c,Bl),i.getVertexAttribute("position",l,Ol);let h=bx(i,t,e,n,Ul,Bl,Ol,Sf);if(h){let d=new L;Aa.getBarycoord(Sf,Ul,Bl,Ol,d),s&&(i.getVertexAttribute("uv",a,zl),i.getVertexAttribute("uv",c,Hl),i.getVertexAttribute("uv",l,kl),h.uv=new at().addScaledVector(zl,d.x).addScaledVector(Hl,d.y).addScaledVector(kl,d.z)),r&&(i.getVertexAttribute("uv1",a,zl),i.getVertexAttribute("uv1",c,Hl),i.getVertexAttribute("uv1",l,kl),h.uv1=new at().addScaledVector(zl,d.x).addScaledVector(Hl,d.y).addScaledVector(kl,d.z)),o&&(i.getVertexAttribute("normal",a,_f),i.getVertexAttribute("normal",c,Mf),i.getVertexAttribute("normal",l,bf),h.normal=new L().addScaledVector(_f,d.x).addScaledVector(Mf,d.y).addScaledVector(bf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Aa.getNormal(Ul,Bl,Ol,u.normal),h.face=u,h.barycoord=d}return h}var hi=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,h=en,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fo=new ue,wf=new ue,Xl=[],Ef=new es,Sx=new ue,pa=new se,ma=new Mi,Ss=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),Ef.copy(t.boundingBox).applyMatrix4(fo),this.boundingBox.union(Ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),ma.copy(t.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),wf.multiplyMatrices(n,fo),pa.matrixWorld=wf,pa.raycast(t,Xl);for(let o=0,a=Xl.length;o<a;o++){let c=Xl[o];c.instanceId=r,c.object=this,e.push(c)}Xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,No,vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new Mi,wx=new at(.5,.5),ql=new L,Ys=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],x=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,m-p,E-x).normalize(),s[1].setComponents(l+o,f+h,m+p,E+x).normalize(),s[2].setComponents(l+a,f+d,m+y,E+b).normalize(),s[3].setComponents(l-a,f-d,m-y,E-b).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,f-u,m-g,E-M).normalize();else if(s[4].setComponents(l-c,f-u,m-g,E-M).normalize(),e===_i)s[5].setComponents(l+c,f+u,m+g,E+M).normalize();else if(e===yo)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=wx.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new ue,xc=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vc=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yc=new L,_c=new L,Af=new ue,ga=new So,Yl=new Mi,Yu=new L,Rf=new L,Mc=class extends Tn{constructor(t=new ce,e=new vc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yc.fromBufferAttribute(e,s-1),_c.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yc.distanceTo(_c);t.setAttribute("lineDistance",new zt(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,t.ray.intersectsSphere(Yl)===!1)return;Af.copy(s).invert(),ga.copy(t.ray).applyMatrix4(Af);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=l){let m=h.getX(y),x=h.getX(y+1),b=Zl(this,t,ga,c,m,x,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=Zl(this,t,ga,c,y,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=l){let m=Zl(this,t,ga,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Zl(this,t,ga,c,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(yc.fromBufferAttribute(a,s),_c.fromBufferAttribute(a,r),e.distanceSqToSegment(yc,_c,Yu,Rf)>n)return;Yu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yu);if(!(l<t.near||l>t.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cf=new L,Pf=new L,Ra=class extends Mc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new zt(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bc=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new ue,n0=new So,$l=new Mi,Jl=new L,ws=class extends Tn{constructor(t=new ce,e=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,t.ray.intersectsSphere($l)===!1)return;If.copy(s).invert(),n0.copy(t.ray).applyMatrix4(If);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,y=f;p<y;p++){let g=l.getX(p);Jl.fromBufferAttribute(d,g),Lf(Jl,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,y=f;p<y;p++)Jl.fromBufferAttribute(d,p),Lf(Jl,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,t,e,n,s,r,o){let a=n0.distanceSqToPoint(i);if(a<e){let c=new L;n0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends Wn{constructor(t=[],e=Rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xn=class extends Wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Wn{constructor(t,e,n=fi,s,r,o,a=en,c=en,l,h=Qi,d=1){if(h!==Qi&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Bi{constructor(t,e=fi,n=Rs,s,r,o=en,a=en,c,l=Qi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function p(y,g,m,x,b,M,E,w,v,_,T){let S=M/v,C=E/_,I=M/2,P=E/2,N=w/2,z=v+1,k=_+1,G=0,W=0,H=new L;for(let q=0;q<k;q++){let Q=q*C-P;for(let ut=0;ut<z;ut++){let bt=ut*S-I;H[y]=bt*x,H[g]=Q*b,H[m]=N,l.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),d.push(ut/v),d.push(1-q/_),G+=1}}for(let q=0;q<_;q++)for(let Q=0;Q<v;Q++){let ut=u+Q+z*q,bt=u+Q+z*(q+1),U=u+(Q+1)+z*(q+1),$=u+(Q+1)+z*q;c.push(ut,bt,$),c.push(bt,U,$),W+=6}a.addGroup(f,W,T),f+=W,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class i extends ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,y=s+1,g=new L,m=new L;for(let x=0;x<=p;x++){let b=0,M=0,E=0,w=0;if(x<=n){let T=x/n,S=T*Math.PI/2;M=-h-t*Math.cos(S),E=t*Math.sin(S),w=-t*Math.cos(S),b=T*d}else if(x<=n+r){let T=(x-n)/r;M=-h+T*e,E=t,w=0,b=d+T*u}else{let T=(x-n-r)/n,S=T*Math.PI/2;M=h+t*Math.sin(S),E=t*Math.cos(S),w=t*Math.sin(S),b=d+u+T*d}let v=Math.max(0,Math.min(1,b/f)),_=0;x===0?_=-.5/s:x===p&&(_=.5/s);for(let T=0;T<=s;T++){let S=T/s,C=S*Math.PI*2,I=Math.sin(C),P=Math.cos(C);m.x=-E*P,m.y=M,m.z=E*I,a.push(m.x,m.y,m.z),g.set(-E*P,w,E*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+_,v)}if(x>0){let T=(x-1)*y;for(let S=0;S<s;S++){let C=T+S,I=T+S+1,P=x*y+S,N=x*y+S+1;o.push(C,I,P),o.push(I,N,P)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Oi=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,y=[],g=n/2,m=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function x(){let M=new L,E=new L,w=0,v=(e-t)/n;for(let _=0;_<=r;_++){let T=[],S=_/r,C=S*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,N=P*c+a,z=Math.sin(N),k=Math.cos(N);E.x=C*z,E.y=-S*n+g,E.z=C*k,d.push(E.x,E.y,E.z),M.set(z,v,k).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-S),T.push(p++)}y.push(T)}for(let _=0;_<s;_++)for(let T=0;T<r;T++){let S=y[T][_],C=y[T+1][_],I=y[T+1][_+1],P=y[T][_+1];(t>0||T!==0)&&(h.push(S,C,P),w+=3),(e>0||T!==r-1)&&(h.push(C,I,P),w+=3)}l.addGroup(m,w,0),m+=w}function b(M){let E=p,w=new at,v=new L,_=0,T=M===!0?t:e,S=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let N=I/s*c+a,z=Math.cos(N),k=Math.sin(N);v.x=T*k,v.y=g*S,v.z=T*z,d.push(v.x,v.y,v.z),u.push(0,S,0),w.x=z*.5+.5,w.y=k*.5*S+.5,f.push(w.x,w.y),p++}for(let I=0;I<s;I++){let P=E+I,N=C+I;M===!0?h.push(N,N+1,P):h.push(N+1,N,P),_+=3}l.addGroup(m,_,M===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class i extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new L,M=new L,E=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],b),f(e[w+1],M),f(e[w+2],E),c(b,M,E,x)}function c(x,b,M,E){let w=E+1,v=[];for(let _=0;_<=w;_++){v[_]=[];let T=x.clone().lerp(M,_/w),S=b.clone().lerp(M,_/w),C=w-_;for(let I=0;I<=C;I++)I===0&&_===w?v[_][I]=T:v[_][I]=T.clone().lerp(S,I/C)}for(let _=0;_<w;_++)for(let T=0;T<2*(w-_)-1;T++){let S=Math.floor(T/2);T%2===0?(u(v[_][S+1]),u(v[_+1][S]),u(v[_][S])):(u(v[_][S+1]),u(v[_+1][S+1]),u(v[_+1][S]))}}function l(x){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new L;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(M,1-E)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let b=o[x+0],M=o[x+2],E=o[x+4],w=Math.max(b,M,E),v=Math.min(b,M,E);w>.9&&v<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,b){let M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let x=new L,b=new L,M=new L,E=new L,w=new at,v=new at,_=new at;for(let T=0,S=0;T<r.length;T+=9,S+=6){x.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),w.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),_.set(o[S+4],o[S+5]),E.copy(x).add(b).add(M).divideScalar(3);let C=g(E);y(w,S+0,x,C),y(v,S+2,b,C),y(_,S+4,M,C)}}function y(x,b,M,E){E<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new ue;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wc=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function O0(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Df=new L,Nf=new L,Zu=new O0,$u=new O0,Ju=new O0,Ts=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),l=Nf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Zu.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,y,g),$u.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,y,g),Ju.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),$u.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ju.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Zu.calc(c),$u.calc(c),Ju.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ff(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ex(i,t){let e=1-i;return e*e*t}function Tx(i,t){return 2*(1-i)*i*t}function Ax(i,t){return i*i*t}function _a(i,t,e,n){return Ex(i,t)+Tx(i,e)+Ax(i,n)}function Rx(i,t){let e=1-i;return e*e*e*t}function Cx(i,t){let e=1-i;return 3*e*e*i*t}function Px(i,t){return 3*(1-i)*i*i*t}function Ix(i,t){return i*i*i*t}function Ma(i,t,e,n,s){return Rx(i,t)+Cx(i,e)+Px(i,n)+Ix(i,s)}var La=class extends ui{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(t,s.x,r.x,o.x,a.x),Ma(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends ui{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(t,s.x,r.x,o.x,a.x),Ma(t,s.y,r.y,o.y,a.y),Ma(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends ui{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends ui{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends ui{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_a(t,s.x,r.x,o.x),_a(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends ui{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_a(t,s.x,r.x,o.x),_a(t,s.y,r.y,o.y),_a(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ff(a,c.x,l.x,h.x,d.x),Ff(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ts,CubicBezierCurve:La,CubicBezierCurve3:Ec,EllipseCurve:wo,LineCurve:Da,LineCurve3:Eo,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Fa,SplineCurve:Ua}),Ac=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},As=class extends Ac{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Da(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Na(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new La(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new wo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends As{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new As().fromJSON(s))}return this}};function Lx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bx(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Ba(r,o,e,a,c,l,0),o}function Pp(i,t,e,n,s){let r;if(s===Zx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&To(r,r.next)&&(za(r),r=r.next),r}function wr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(To(e,e.next)||rn(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ba(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Nx(i,n,s,r):Dx(i)){t.push(c.i,i.i,l.i),za(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fx(wr(i),t),Ba(i,t,e,n,s,r,2)):o===2&&Ux(i,t,e,n,s,r):Ba(wr(i),t,e,n,s,r,1);break}}}function Dx(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&xa(s,a,r,c,o,l,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Nx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),y=Math.max(a,c,l),g=Math.max(h,d,u),m=i0(f,p,t,e,n),x=i0(y,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&xa(a,h,c,d,l,u,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&xa(a,h,c,d,l,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&xa(a,h,c,d,l,u,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&xa(a,h,c,d,l,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!To(n,s)&&Lp(n,e,e.next,s)&&Oa(n,s)&&Oa(s,n)&&(t.push(n.i,e.i,s.i),za(e),za(e.next),e=i=s),e=e.next}while(e!==i);return wr(e)}function Ux(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xx(o,a)){let c=Dp(o,a);o=wr(o,o.next),c=wr(c,c.next),Ba(o,t,e,n,s,r,0),Ba(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Pp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Wx(l))}s.sort(Ox);for(let r=0;r<s.length;r++)e=zx(s[r],e);return e}function Ox(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zx(i,t){let e=Hx(i,t);if(!e)return t;let n=Dp(e,i);return wr(n,n.next),wr(e,e.next)}function Hx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(To(i,e))return e;do{if(To(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ip(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Oa(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&kx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function kx(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function Gx(i,t,e,n){let s=i;do s.z===0&&(s.z=i0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function i0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ip(i,t,e,n,s,r,o,a)}function Xx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qx(i,t)&&(Oa(i,t)&&Oa(t,i)&&Yx(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||To(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function To(i,t){return i.x===t.x&&i.y===t.y}function Lp(i,t,e,n){let s=jl(rn(i,t,e)),r=jl(rn(i,t,n)),o=jl(rn(e,n,i)),a=jl(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&Kl(i,e,t)||r===0&&Kl(i,n,t)||o===0&&Kl(e,i,n)||a===0&&Kl(e,t,n))}function Kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jl(i){return i>0?1:i<0?-1:0}function qx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oa(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function Yx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=s0(i.i,i.x,i.y),n=s0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uf(i,t,e,n){let s=s0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function s0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var r0=class{static triangulate(t,e,n=2){return Lx(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),Of(n,t);let o=t.length;e.forEach(Bf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Of(n,e[c]);let a=r0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var is=class i extends ce{constructor(t=new In([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:$x,b,M=!1,E,w,v,_;if(m){b=m.getSpacedPoints(h),M=!0,u=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,lt),w=new L,v=new L,_=new L}u||(g=0,f=0,p=0,y=0);let T=a.extractPoints(l),S=T.shape,C=T.holes;!ji.isClockWise(S)&&(S=S.reverse());for(let lt=0,St=C.length;lt<St;lt++){let _t=C[lt];ji.isClockWise(_t)&&(C[lt]=_t.reverse())}function P(lt){let _t=10000000000000001e-36,Ht=lt[0];for(let At=1;At<=lt.length;At++){let he=At%lt.length,kt=lt[he],me=kt.x-Ht.x,Me=kt.y-Ht.y,Le=me*me+Me*Me,X=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ht.x),Math.abs(Ht.y)),Ze=_t*X*X;if(Le<=Ze){lt.splice(he,1),At--;continue}Ht=kt}}P(S),C.forEach(P);let N=C.length,z=S;for(let lt=0;lt<N;lt++){let St=C[lt];S=S.concat(St)}function k(lt,St,_t){return St||ae("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(St,_t)}let G=S.length;function W(lt,St,_t){let Ht,At,he,kt=lt.x-St.x,me=lt.y-St.y,Me=_t.x-lt.x,Le=_t.y-lt.y,X=kt*kt+me*me,Ze=kt*Le-me*Me;if(Math.abs(Ze)>Number.EPSILON){let xe=Math.sqrt(X),ze=Math.sqrt(Me*Me+Le*Le),Ct=St.x-me/xe,$e=St.y+kt/xe,Qt=_t.x-Le/ze,re=_t.y+Me/ze,D=((Qt-Ct)*Le-(re-$e)*Me)/(kt*Le-me*Me);Ht=Ct+kt*D-lt.x,At=$e+me*D-lt.y;let R=Ht*Ht+At*At;if(R<=2)return new at(Ht,At);he=Math.sqrt(R/2)}else{let xe=!1;kt>Number.EPSILON?Me>Number.EPSILON&&(xe=!0):kt<-Number.EPSILON?Me<-Number.EPSILON&&(xe=!0):Math.sign(me)===Math.sign(Le)&&(xe=!0),xe?(Ht=-me,At=kt,he=Math.sqrt(X)):(Ht=kt,At=me,he=Math.sqrt(X/2))}return new at(Ht/he,At/he)}let H=[];for(let lt=0,St=z.length,_t=St-1,Ht=lt+1;lt<St;lt++,_t++,Ht++)_t===St&&(_t=0),Ht===St&&(Ht=0),H[lt]=W(z[lt],z[_t],z[Ht]);let q=[],Q,ut=H.concat();for(let lt=0,St=N;lt<St;lt++){let _t=C[lt];Q=[];for(let Ht=0,At=_t.length,he=At-1,kt=Ht+1;Ht<At;Ht++,he++,kt++)he===At&&(he=0),kt===At&&(kt=0),Q[Ht]=W(_t[Ht],_t[he],_t[kt]);q.push(Q),ut=ut.concat(Q)}let bt;if(g===0)bt=ji.triangulateShape(z,C);else{let lt=[],St=[];for(let _t=0;_t<g;_t++){let Ht=_t/g,At=f*Math.cos(Ht*Math.PI/2),he=p*Math.sin(Ht*Math.PI/2)+y;for(let kt=0,me=z.length;kt<me;kt++){let Me=k(z[kt],H[kt],he);it(Me.x,Me.y,-At),Ht===0&&lt.push(Me)}for(let kt=0,me=N;kt<me;kt++){let Me=C[kt];Q=q[kt];let Le=[];for(let X=0,Ze=Me.length;X<Ze;X++){let xe=k(Me[X],Q[X],he);it(xe.x,xe.y,-At),Ht===0&&Le.push(xe)}Ht===0&&St.push(Le)}}bt=ji.triangulateShape(lt,St)}let U=bt.length,$=p+y;for(let lt=0;lt<G;lt++){let St=u?k(S[lt],ut[lt],$):S[lt];M?(v.copy(E.normals[0]).multiplyScalar(St.x),w.copy(E.binormals[0]).multiplyScalar(St.y),_.copy(b[0]).add(v).add(w),it(_.x,_.y,_.z)):it(St.x,St.y,0)}for(let lt=1;lt<=h;lt++)for(let St=0;St<G;St++){let _t=u?k(S[St],ut[St],$):S[St];M?(v.copy(E.normals[lt]).multiplyScalar(_t.x),w.copy(E.binormals[lt]).multiplyScalar(_t.y),_.copy(b[lt]).add(v).add(w),it(_.x,_.y,_.z)):it(_t.x,_t.y,d/h*lt)}for(let lt=g-1;lt>=0;lt--){let St=lt/g,_t=f*Math.cos(St*Math.PI/2),Ht=p*Math.sin(St*Math.PI/2)+y;for(let At=0,he=z.length;At<he;At++){let kt=k(z[At],H[At],Ht);it(kt.x,kt.y,d+_t)}for(let At=0,he=C.length;At<he;At++){let kt=C[At];Q=q[At];for(let me=0,Me=kt.length;me<Me;me++){let Le=k(kt[me],Q[me],Ht);M?it(Le.x,Le.y+b[h-1].y,b[h-1].x+_t):it(Le.x,Le.y,d+_t)}}}rt(),xt();function rt(){let lt=s.length/3;if(u){let St=0,_t=G*St;for(let Ht=0;Ht<U;Ht++){let At=bt[Ht];Lt(At[2]+_t,At[1]+_t,At[0]+_t)}St=h+g*2,_t=G*St;for(let Ht=0;Ht<U;Ht++){let At=bt[Ht];Lt(At[0]+_t,At[1]+_t,At[2]+_t)}}else{for(let St=0;St<U;St++){let _t=bt[St];Lt(_t[2],_t[1],_t[0])}for(let St=0;St<U;St++){let _t=bt[St];Lt(_t[0]+G*h,_t[1]+G*h,_t[2]+G*h)}}n.addGroup(lt,s.length/3-lt,0)}function xt(){let lt=s.length/3,St=0;dt(z,St),St+=z.length;for(let _t=0,Ht=C.length;_t<Ht;_t++){let At=C[_t];dt(At,St),St+=At.length}n.addGroup(lt,s.length/3-lt,1)}function dt(lt,St){let _t=lt.length;for(;--_t>=0;){let Ht=_t,At=_t-1;At<0&&(At=lt.length-1);for(let he=0,kt=h+g*2;he<kt;he++){let me=G*he,Me=G*(he+1),Le=St+Ht+me,X=St+At+me,Ze=St+At+Me,xe=St+Ht+Me;Et(Le,X,Ze,xe)}}}function it(lt,St,_t){c.push(lt),c.push(St),c.push(_t)}function Lt(lt,St,_t){Vt(lt),Vt(St),Vt(_t);let Ht=s.length/3,At=x.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);le(At[0]),le(At[1]),le(At[2])}function Et(lt,St,_t,Ht){Vt(lt),Vt(St),Vt(Ht),Vt(St),Vt(_t),Vt(Ht);let At=s.length/3,he=x.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);le(he[0]),le(he[1]),le(he[3]),le(he[1]),le(he[2]),le(he[3])}function Vt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function le(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new i(n,t.options)}},$x={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-d),new at(u,1-p),new at(y,1-m)]:[new at(a,1-c),new at(h,1-d),new at(f,1-p),new at(g,1-m)]}};function Jx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Er=class i extends Sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Zs=class i extends ce{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new L,u=new at,f=new L,p=new L,y=new L,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(p)}for(let x=0;x<=e;x++){let b=n+x*h*s,M=Math.sin(b),E=Math.cos(b);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*E,o.push(d.x,d.y,d.z),u.x=x/e,u.y=w/(t.length-1),a.push(u.x,u.y);let v=c[3*w+0]*M,_=c[3*w+1],T=c[3*w+0]*E;l.push(v,_,T)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){let M=b+x*t.length,E=M,w=M+t.length,v=M+t.length+1,_=M+1;r.push(E,w,_),r.push(v,_,w)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ie=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let x=m*u-o;for(let b=0;b<l;b++){let M=b*d-r;p.push(M,-x,0),y.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let b=x+l*m,M=x+l*(m+1),E=x+1+l*(m+1),w=x+1+l*m;f.push(b,M,w),f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Tr=class i extends ce{constructor(t=new In([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;ji.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];ji.isClockWise(x)===!0&&(p[g]=x.reverse())}let y=ji.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=y.length;g<m;g++){let x=y[g],b=x[0]+d,M=x[1]+d,E=x[2]+d;n.push(b,M,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Kx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Kx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var An=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new L,u=new L,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let x=[],b=m/n,M=o+b*a,E=t*Math.cos(M),w=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let T=_/e,S=s+T*r;d.x=-w*Math.cos(S),d.y=E,d.z=w*Math.sin(S),p.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(T+v,1-b),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let b=h[m][x+1],M=h[m][x],E=h[m+1][x],w=h[m+1][x+1];(m!==0||o>0)&&f.push(b,M,w),(m!==n-1||c<Math.PI)&&f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new L,f=new L,p=new L;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,M=(s+1)*y+g;c.push(m,x,M),c.push(x,b,M)}this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ar=class i extends ce{constructor(t=new Fa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new at,h=new L,d=[],u=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function y(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),m()}function g(b){h=t.getPointAt(b/e,h);let M=o.normals[b],E=o.binormals[b];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,_=Math.sin(v),T=-Math.cos(v);c.x=T*M.x+_*E.x,c.y=T*M.y+_*E.y,c.z=T*M.z+_*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),w=(s+1)*b+(M-1),v=(s+1)*b+M,_=(s+1)*(b-1)+M;p.push(E,w,_),p.push(w,v,_)}}function x(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)l.x=b/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function z0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var os={clone:Ur,merge:zn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rc=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bi=class extends Xt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ao=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function po(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case t0:r=t,a=2*e-n;break;case e0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case t0:o=t,c=2*n-e;break;case e0:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,M=f*g-f*y;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+x*o[l+E]+b*o[c+E]+M*o[d+E];return r}},Ic=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Lc=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dc=class extends $s{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let y=o[l+p],g=o[c+p],m=f*u+p*2,x=d[m],b=d[m+1],M=t*u+p*2,E=h[M],w=h[M+1],v=nv(n,e,x,E,s);r[p]=Np(v,y,b,w,g)}return r}};function Np(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ev(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Np(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ev(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ql(t.settings)&&(n.settings={inTangents:po(t.settings.inTangents,Array),outTangents:po(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case ju:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return ju}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ql(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ql(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ae("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ae("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=fc;var Js=class extends di{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ba;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="color";var Fc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Fc.prototype.ValueTypeName="number";var Uc=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ha=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends di{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ba;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Bc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Oc,zc=class{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ku=new ue,Gf=new L,Vf=new L,Ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===yo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new L,ec=new Kn,Ji=new L,Ga=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tc,ec,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new L,Wf=new at,Xf=new at,mn=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},o0=class extends Ro{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=_r*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Co=class extends Rr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new o0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},a0=class extends Ro{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Cr=class extends Rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new a0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zi=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},l0=class extends Ro{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wa=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mo=-90,go=1,js=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new mn(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new mn(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new mn(mo,go,t,e);a.layers=this.layers,this.add(a);let c=new mn(mo,go,t,e);c.layers=this.layers,this.add(c);let l=new mn(mo,go,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hc=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var H0="\\[\\]\\.:\\/",iv=new RegExp("["+H0+"]","g"),k0="[^"+H0+"]",sv="[^"+H0.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",k0),ov=/(WCOD+)?/.source.replace("WCOD",sv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",k0),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",k0),cv=new RegExp("^"+rv+ov+av+lv+"$"),hv=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],c0=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(t){let e=cv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(e.objectIndex)||nc.includes(s)||nc.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=c0;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kb=new Float32Array(1);var Y0=class Y0{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Y0.prototype.isMatrix2=!0;var h0=Y0;function G0(i,t,e,n){let s=uv(n);switch(e){case C0:return i*t;case No:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case P0:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case $c:case Kc:return Math.max(i,8)*Math.max(t,8)/2;case Qc:case th:case nh:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eh:case Ka:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yh:case _h:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uv(i){switch(i){case On:case E0:return{byteLength:1,components:1};case Do:case T0:case Ye:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case fi:case Vc:case vn:return{byteLength:4,components:1};case A0:case R0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function im(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vv(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_v=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Dv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Vv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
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
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`uniform sampler2D dfgLUT;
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
}`,x1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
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
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:yv,alphahash_pars_fragment:_v,alphamap_fragment:Mv,alphamap_pars_fragment:bv,alphatest_fragment:Sv,alphatest_pars_fragment:wv,aomap_fragment:Ev,aomap_pars_fragment:Tv,batching_pars_vertex:Av,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Pv,bsdfs:Iv,iridescence_fragment:Lv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Bv,color_fragment:Ov,color_pars_fragment:zv,color_pars_vertex:Hv,color_vertex:kv,common:Gv,defaultnormal_vertex:Vv,displacementmap_pars_vertex:Wv,displacementmap_vertex:Xv,emissivemap_fragment:qv,emissivemap_pars_fragment:Yv,colorspace_fragment:Zv,colorspace_pars_fragment:$v,envmap_fragment:Jv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:jv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:h1,envmap_vertex:t1,fog_vertex:e1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:u1,lights_toon_pars_fragment:d1,lights_phong_fragment:f1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:x1,lights_fragment_maps:v1,lights_fragment_end:y1,lightprobes_pars_fragment:_1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:I1,morphcolor_vertex:L1,morphnormal_vertex:D1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:U1,normal_fragment_maps:B1,normal_pars_fragment:O1,normal_pars_vertex:z1,normal_vertex:H1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:Z1,project_vertex:$1,dithering_fragment:J1,dithering_pars_fragment:K1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ey,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:vy,background_frag:yy,backgroundCube_vert:_y,backgroundCube_frag:My,cube_vert:by,cube_frag:Sy,depth_vert:wy,depth_frag:Ey,distance_vert:Ty,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:Uy,meshmatcap_frag:By,meshnormal_vert:Oy,meshnormal_frag:zy,meshphong_vert:Hy,meshphong_frag:ky,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:$y,sprite_vert:Jy,sprite_frag:Ky},Br=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ir});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=ln),new js(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new se(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Rs||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ch(i,t,e){return new Br(i,{minFilter:jn,generateMipmaps:t,type:Ye,colorSpace:yr,depthBuffer:e})}function Bo(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:xn,blending:Ir,depthTest:!1,depthWrite:!1})}function Up(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bp(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jy=256,Op=256,Qy=512,J0=class{constructor(t){this._cubeMapGenerator=new Rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qa(6/r),16),jy),a=Math.min(2*o,Op),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ch(o,!1,!1),n.texture.minFilter=ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qa(s),Op),Qy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t_(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ls={basic:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:zn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:zn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:zn([Ot.points,Ot.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:zn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:zn([Ot.common,Ot.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:zn([Ot.sprite,Ot.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:zn([Ot.common,Ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:zn([Ot.lights,Ot.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ls.physical={uniforms:zn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Th={r:0,b:0,g:0},e_=new ue,sm=new de;sm.set(-1,0,0,0,1,0,0,0,1);function n_(i,t,e,n,s,r){let o=new Tt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,p=null;function y(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Rs||v===tr||v===Xa||v===qa)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=t.get(w)}return w}function g(E){let w=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let _=E.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==_){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new J0(i)),v.renderTarget=p.fromTexture(w,_,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function m(E){let w=!1,v=y(E);v===null?b(o,a):v&&v.isColor&&(b(v,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,w){let v=y(w);v&&v.isCubeTexture?(l===void 0&&(l=new se(new Pe(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ur(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sm),l.material.toneMapped=Ce.getTransfer(v.colorSpace)!==ke,(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new se(new Ie(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ur(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(v.colorSpace)!==ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,w){E.getRGB(Th,z0(i)),e.buffers.color.setClear(Th.r,Th.g,Th.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),a=w,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:m,addToRenderList:x,dispose:M}}function i_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,I,P,N,z){let k=!1,G=d(C,N,P,I);r!==G&&(r=G,l(r.object)),k=f(C,N,P,z),k&&p(C,N,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(C,I,P,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,I,P,N){let z=N.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let G=C.isInstancedMesh===!0?C.id:0,W=k[G];W===void 0&&(W={},k[G]=W);let H=W[P.id];H===void 0&&(H={},W[P.id]=H);let q=H[z];return q===void 0&&(q=u(c()),H[z]=q),q}function u(C){let I=[],P=[],N=[];for(let z=0;z<e;z++)I[z]=0,P[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:N,object:C,attributes:{},index:null}}function f(C,I,P,N){let z=r.attributes,k=I.attributes,G=0,W=P.getAttributes();for(let H in W)if(W[H].location>=0){let Q=z[H],ut=k[H];if(ut===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),Q===void 0||Q.attribute!==ut||ut&&Q.data!==ut.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(C,I,P,N){let z={},k=I.attributes,G=0,W=P.getAttributes();for(let H in W)if(W[H].location>=0){let Q=k[H];Q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let ut={};ut.attribute=Q,Q&&Q.data&&(ut.data=Q.data),z[H]=ut,G++}r.attributes=z,r.attributesNum=G,r.index=N}function y(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function g(C){m(C,0)}function m(C,I){let P=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;P[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),z[C]!==I&&(i.vertexAttribDivisor(C,I),z[C]=I)}function x(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,N=I.length;P<N;P++)I[P]!==C[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function b(C,I,P,N,z,k,G){G===!0?i.vertexAttribIPointer(C,I,P,z,k):i.vertexAttribPointer(C,I,P,N,z,k)}function M(C,I,P,N){y();let z=N.attributes,k=P.getAttributes(),G=I.defaultAttributeValues;for(let W in k){let H=k[W];if(H.location>=0){let q=z[W];if(q===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let Q=q.normalized,ut=q.itemSize,bt=t.get(q);if(bt===void 0)continue;let U=bt.buffer,$=bt.type,rt=bt.bytesPerElement,xt=$===i.INT||$===i.UNSIGNED_INT||q.gpuType===Vc;if(q.isInterleavedBufferAttribute){let dt=q.data,it=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Lt=q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et,dt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Et=0;Et<H.locationSize;Et++)g(H.location+Et);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Et=0;Et<H.locationSize;Et++)b(H.location+Et,ut/H.locationSize,$,Q,it*rt,(Lt+ut/H.locationSize*Et)*rt,xt)}else{if(q.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt,q.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let dt=0;dt<H.locationSize;dt++)g(H.location+dt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let dt=0;dt<H.locationSize;dt++)b(H.location+dt,ut/H.locationSize,$,Q,ut*rt,ut/H.locationSize*dt*rt,xt)}}else if(G!==void 0){let Q=G[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}x()}function E(){T();for(let C in n){let I=n[C];for(let P in I){let N=I[P];for(let z in N){let k=N[z];for(let G in k)h(k[G].object),delete k[G];delete N[z]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let P in I){let N=I[P];for(let z in N){let k=N[z];for(let G in k)h(k[G].object),delete k[G];delete N[z]}}delete n[C.id]}function v(C){for(let I in n){let P=n[I];for(let N in P){let z=P[N];if(z[C.id]===void 0)continue;let k=z[C.id];for(let G in k)h(k[G].object),delete k[G];delete z[C.id]}}}function _(C){for(let I in n){let P=n[I],N=C.isInstancedMesh===!0?C.id:0,z=P[N];if(z!==void 0){for(let k in z){let G=z[k];for(let W in G)h(G[W].object),delete G[W];delete z[k]}delete P[N],Object.keys(P).length===0&&delete n[I]}}}function T(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function s_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function r_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let _=v===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==On&&v!==vn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:w}}function o_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,b=x*4,M=m.clippingState||null;c.value=M,M=h(p,u,b,f);for(let E=0;E!==b;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=f+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=f;b!==y;++b,M+=4)o.copy(d[b]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var zp=256,a_=3,l_=20,rm=256,om=16,c_=3,h_=new L,u_=new Tt,Uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=h_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(u_));let g=new js(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zp,Qa(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===tr?this._setSize(t.image.length===0?zp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ch(t,!1,!1),n=Math.log2(t)-a_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=f_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/om);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-c_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(rm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d_(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function f_(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`)}function p_(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function m_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xa||f===qa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Br(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Xa||f===qa,y=f===Rs||f===tr;if(p||y){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Uo(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Uo(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Xa?u.mapping=Rs:f===qa&&(u.mapping=tr),u}function c(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function g_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function x_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,b=g.count>=65535?br:Mr,M=new b(Math.ceil(x/3)*6,1),E=M.array;if(y!==null){let v=y.array;m=y.version;for(let _=0,T=0;_<x;_+=3){let S=v[_+0],C=v[_+1],I=v[_+2];E[T++]=S,E[T++]=C,E[T++]=C,E[T++]=I,E[T++]=I,E[T++]=S}}else{m=g.version;for(let v=0,_=0;v<x;v+=3){let T=v+0,S=v+1,C=v+2;E[_++]=T,E[_++]=S,E[_++]=S,E[_++]=C,E[_++]=C,E[_++]=T}}M.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function v_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function y_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function __(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*d),v=new Ea(w,M,E,d);v.type=vn,v.needsUpdate=!0;let _=b*4;for(let S=0;S<d;S++){let C=g[S],I=m[S],P=x[S],N=M*E*4*S;for(let z=0;z<C.count;z++){let k=z*_;f===!0&&(s.fromBufferAttribute(C,z),w[N+k+0]=s.x,w[N+k+1]=s.y,w[N+k+2]=s.z,w[N+k+3]=0),p===!0&&(s.fromBufferAttribute(I,z),w[N+k+4]=s.x,w[N+k+5]=s.y,w[N+k+6]=s.z,w[N+k+7]=0),y===!0&&(s.fromBufferAttribute(P,z),w[N+k+8]=s.x,w[N+k+9]=s.y,w[N+k+10]=s.z,w[N+k+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new at(M,E)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function M_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var b_={[g0]:"LINEAR_TONE_MAPPING",[x0]:"REINHARD_TONE_MAPPING",[v0]:"CINEON_TONE_MAPPING",[y0]:"ACES_FILMIC_TONE_MAPPING",[M0]:"AGX_TONE_MAPPING",[b0]:"NEUTRAL_TONE_MAPPING",[_0]:"CUSTOM_TONE_MAPPING"};function S_(i,t,e,n,s,r){let o=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ce;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let d=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),f=new zi(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,x=null,b=[],M=!1,E=performance.now();this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),c!==null&&c.setSize(w,v);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(w,v)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,_=o.height;b.length>0&&a===null&&(a=new Ge(v,_,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),c=new Ge(v,_,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Bi(v,_),r===!0&&(l.format=rs,l.type=Nr)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(v,_),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,v){if(g||w.toneMapping===wi&&b.length===0)return!1;if(x=v,v!==null){let _=v.width,T=v.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return M===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let v=performance.now(),_=(v-E)/1e3;E=v;let T=o,S=a;for(let C=0;C<b.length;C++){let I=b[C];I.enabled!==!1&&(I.render(w,S,T,_),I.needsSwap!==!1&&(T=S,S=S===a?c:a))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,d.defines={},Ce.getTransfer(p)===ke&&(d.defines.SRGB_TRANSFER="");let C=b_[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(x),w.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var am=new Wn,lm=new Bi(1,1),cm=new Pa(1),hm=new Ea,um=new gc,dm=new Ca,Hp=[],kp=[],Gp=new Float32Array(16),Vp=new Float32Array(9),Wp=new Float32Array(4);function Oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ih(i,t){let e=kp[t];e===void 0&&(e=new Int32Array(t),kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),Mn(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Vp.set(n),i.uniformMatrix3fv(this.addr,!1,Vp),Mn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),Mn(e,n)}}function I_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Lh(i){return i.version===0&&(i.compareFunction=D0,i.needsUpdate=!0),i}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lh(lm):r=am,e.setTexture2D(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||um,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lh(cm):r=dm,e.setTextureCube(t||r,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hm,s)}function V_(i){switch(i){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return U_;case 36295:return B_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(i,t){i.uniform1fv(this.addr,t)}function X_(i,t){let e=Oo(t,this.size,2);i.uniform2fv(this.addr,e)}function q_(i,t){let e=Oo(t,this.size,3);i.uniform3fv(this.addr,e)}function Y_(i,t){let e=Oo(t,this.size,4);i.uniform4fv(this.addr,e)}function Z_(i,t){let e=Oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $_(i,t){let e=Oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=Oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K_(i,t){i.uniform1iv(this.addr,t)}function j_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function tM(i,t){i.uniform4iv(this.addr,t)}function eM(i,t){i.uniform1uiv(this.addr,t)}function nM(i,t){i.uniform2uiv(this.addr,t)}function iM(i,t){i.uniform3uiv(this.addr,t)}function sM(i,t){i.uniform4uiv(this.addr,t)}function rM(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lh(lm):o=am;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function oM(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||um,r[o])}function aM(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lh(cm):o=dm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function lM(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hm,r[o])}function cM(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return $_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return tM;case 5125:return eM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}var K0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V_(e.type)}},j0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cM(e.type)}},Q0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Z0=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}function hM(i,t,e){let n=i.name,s=n.length;for(Z0.lastIndex=0;;){let r=Z0.exec(n),o=Z0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xp(e,l===void 0?new K0(a,i,t):new j0(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Q0(a),Xp(e,d)),e=d}}}var Fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);hM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uM=37297,dM=0;function fM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new de;function pM(i){Ce._getMatrix(Yp,Ce.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fM(i.getShaderSource(t),a)}else return r}function mM(i,t){let e=pM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[g0]:"Linear",[x0]:"Reinhard",[v0]:"Cineon",[y0]:"ACESFilmic",[M0]:"AgX",[b0]:"Neutral",[_0]:"Custom"};function xM(i,t){let e=gM[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ah=new L;function vM(){Ce.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function _M(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function MM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function el(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(i){return i.replace(bM,SM)}function SM(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return td(e)}var wM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(wM,EM)}function EM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var TM={[Pr]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function AM(i){return TM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[tr]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[m0]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function IM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":PM[i.combine]||"ENVMAP_BLENDING_NONE"}function LM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=AM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=CM(e),d=IM(e),u=yM(e),f=_M(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(el).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(el).join(`
`),g.length>0&&(g+=`
`)):(y=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),g=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ie.tonemapping_pars_fragment:"",e.toneMapping!==wi?xM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,mM("linearToOutputTexel",e.outputColorSpace),vM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(el).join(`
`)),o=td(o),o=$p(o,e),o=Jp(o,e),a=td(a),a=$p(a,e),a=Jp(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+y+o,b=m+g+a,M=qp(s,s.VERTEX_SHADER,x),E=qp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",N=C.trim(),z=I.trim(),k=P.trim(),G=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let H=Zp(s,M,"vertex"),q=Zp(s,E,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+H+`
`+q)}else N!==""?ne("WebGLProgram: Program Info Log:",N):(z===""||k==="")&&(W=!1);W&&(S.diagnostics={runnable:G,programLog:N,vertexShader:{log:z,prefix:y},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(E),v=new Fo(s,p),_=MM(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,uM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var DM=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nd(t),e.set(t,n)),n}},nd=class{constructor(t){this.id=DM++,this.code=t,this.usedTimes=0}};function NM(i){return i===er||i===Ka||i===ja}function FM(i,t,e,n,s,r){let o=new Ta,a=new ed,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,_,T,S,C,I){let P=S.fog,N=C.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||z,k),W=u[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&ne("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=q!==void 0?q.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let bt,U,$,rt;if(W){let Bt=ls[W];bt=Bt.vertexShader,U=Bt.fragmentShader}else{bt=v.vertexShader,U=v.fragmentShader;let Bt=a.getVertexShaderStage(v),pe=a.getFragmentShaderStage(v);a.update(v,Bt,pe),$=Bt.id,rt=pe.id}let xt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,Lt=C.isBatchedMesh===!0,Et=!!v.map,Vt=!!v.matcap,le=!!G,lt=le&&G.isPMREMTexture===!0,St=!!v.aoMap,_t=!!v.lightMap,Ht=!!v.bumpMap&&v.wireframe===!1,At=!!v.normalMap,he=!!v.displacementMap,kt=!!v.emissiveMap,me=!!v.metalnessMap,Me=!!v.roughnessMap,Le=v.anisotropy>0,X=v.clearcoat>0,Ze=v.diffuseRoughness>0,xe=v.dispersion>0,ze=v.retroreflectivity>0,Ct=v.iridescence>0,$e=v.sheen>0,Qt=v.transmission>0,re=Le&&!!v.anisotropyMap,D=X&&!!v.clearcoatMap,R=X&&!!v.clearcoatNormalMap,J=X&&!!v.clearcoatRoughnessMap,gt=Ze&&!!v.diffuseRoughnessMap,ct=Ct&&!!v.iridescenceMap,Pt=Ct&&!!v.iridescenceThicknessMap,It=$e&&!!v.sheenColorMap,nt=$e&&!!v.sheenRoughnessMap,st=!!v.specularMap,Rt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,B=Qt&&!!v.transmissionMap,et=Qt&&!!v.thicknessMap,ft=!!v.gradientMap,wt=!!v.alphaMap,Dt=v.alphaTest>0,Ft=!!v.alphaHash,te=!!v.extensions,mt=wi;v.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let fe=lt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Zt={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:bt,fragmentShader:U,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:Lt,batchingColor:Lt&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Et,matcap:Vt,envMap:le,envMapMode:le&&G.mapping,envMapPMREM:lt,envMapMaxLod:lt?fe.length-1:null,envMapSize:lt?fe[0].width:null,aoMap:St,lightMap:_t,bumpMap:Ht,normalMap:At,displacementMap:he,emissiveMap:kt,normalMapObjectSpace:At&&v.normalMapType===mp,normalMapTangentSpace:At&&v.normalMapType===Eh,packedNormalMap:At&&v.normalMapType===Eh&&NM(v.normalMap.format),metalnessMap:me,roughnessMap:Me,anisotropy:Le,anisotropyMap:re,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:Ze,diffuseRoughnessMap:gt,dispersion:xe,retroreflection:ze,iridescence:Ct,iridescenceMap:ct,iridescenceThicknessMap:Pt,sheen:$e,sheenColorMap:It,sheenRoughnessMap:nt,specularMap:st,specularColorMap:Rt,specularIntensityMap:Ut,transmission:Qt,transmissionMap:B,thicknessMap:et,gradientMap:ft,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:Dt,alphaHash:Ft,combine:v.combine,mapUv:Et&&f(v.map.channel),aoMapUv:St&&f(v.aoMap.channel),lightMapUv:_t&&f(v.lightMap.channel),bumpMapUv:Ht&&f(v.bumpMap.channel),normalMapUv:At&&f(v.normalMap.channel),displacementMapUv:he&&f(v.displacementMap.channel),emissiveMapUv:kt&&f(v.emissiveMap.channel),metalnessMapUv:me&&f(v.metalnessMap.channel),roughnessMapUv:Me&&f(v.roughnessMap.channel),anisotropyMapUv:re&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(v.sheenRoughnessMap.channel),specularMapUv:st&&f(v.specularMap.channel),specularColorMapUv:Rt&&f(v.specularColorMap.channel),specularIntensityMapUv:Ut&&f(v.specularIntensityMap.channel),transmissionMapUv:B&&f(v.transmissionMap.channel),thicknessMapUv:et&&f(v.thicknessMap.channel),alphaMapUv:wt&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||Le),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Et||wt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ut,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&Ce.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)_.push(T),_.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(_,v),m(_,v)),_.push(v.customProgramCacheKey),_.join()}function g(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let _=u[v.type],T;if(_){let S=ls[_];T=os.clone(S.uniforms)}else T=v.uniforms;return T}function b(v,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new LM(i,_,v,s),l.push(T),h.set(_,T)),T}function M(v){if(--v.usedTimes===0){let _=l.indexOf(v);l[_]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:w}}function UM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function BM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,y,g,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function c(u,f,p,y,g,m,x){x.reversedDepth===!0&&(g=-g);let b=a(u,f,p,y,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function l(u,f,p,y,g,m){let x=a(u,f,p,y,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||BM),n.length>1&&n.sort(f||Qp),s.length>1&&s.sort(f||Qp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function OM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Tt};break;case"SpotLight":e={position:new L,direction:new L,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function HM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kM=0;function GM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function VM(i){let t=new zM,e=HM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ue,o=new ue;function a(l){let h=0,d=0,u=0,f=0,p=0,y=0,g=0,m=0,x=0,b=0,M=0,E=0,w=0,v=0,_=0,T=0;l.sort(GM);for(let C=0,I=l.length;C<I;C++){let P=l[C],N=P.color,z=P.intensity,k=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===er?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*z,d+=N.g*z,u+=N.b*z;else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=G;let Q=H.getViewportCount();for(let ut=0;ut<Q;ut++)n.sunShadowMatrix[y+ut]=H.getMatrix(ut),n.sunShadowCascade[y+ut]=H._cascadeData[ut];y+=Q,p++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=W,g++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let H=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,H.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=H.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=G,v++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=W,b++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[M]=W,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==b||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==E||S.numPointShadows!==w||S.numSpotShadows!==v||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,S.sunLength=f,S.directionalLength=g,S.pointLength=m,S.spotLength=x,S.rectAreaLength=b,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=E,S.numPointShadows=w,S.numSpotShadows=v,S.numSpotMaps=_,n.version=kM++)}function c(l,h){let d=0,u=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let M=l[x];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function em(i){let t=new VM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function WM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new em(i),t.set(s,[a])):r>=o.length?(a=new em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`,YM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ZM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],nm=new ue,tl=new L,$0=new L;function $M(i,t,e){let n=new Ys,s=new at,r=new at,o=new Ne,a=new Ao,c=new Cc,l={},h=e.maxTextureSize,d={[ss]:xn,[xn]:ss,[Ee]:Ee},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(w,v,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Zf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let T=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ir),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=w.length;N<z;N++){let k=w[N],G=k.shadow;if(G===void 0){ne("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let W=G.getFrameExtents();s.multiply(W),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Po){if(k.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ge(s.x,s.y,{format:er,type:Ye,minFilter:ln,magFilter:ln,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Bi(s.x,s.y,vn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en}else k.isPointLight?(G.map=new Br(s.x),G.map.depthTexture=new Pa(s.x,fi)):(G.map=new Ge(s.x,s.y),G.map.depthTexture=new Bi(s.x,s.y,fi)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===Pr?(G.map.depthTexture.compareFunction=H?L0:I0,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,_);let Q=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let ut=0;ut<q;ut++){let bt=G.getCamera(ut);if(k.isPointLight){let U=G.camera,$=G.matrix,rt=k.distance||U.far;rt!==U.far&&(U.far=rt,U.updateProjectionMatrix()),tl.setFromMatrixPosition(k.matrixWorld),U.position.copy(tl),$0.copy(U.position),$0.add(YM[ut]),U.up.copy(ZM[ut]),U.lookAt($0),U.updateMatrixWorld(),$.makeTranslation(-tl.x,-tl.y,-tl.z),nm.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G._frustum.setFromProjectionMatrix(nm,U.coordinateSystem,U.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(G.map),i.clear());let U=G.getViewport(ut);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),I.viewport(o)}n=G.getFrustum(ut),M(v,_,bt,k,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Po&&x(G,_),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,C)};function x(w,v){let _=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ge(s.x,s.y,{format:er,type:Ye}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,_,f,y,null)}function b(w,v,_,T){let S=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=_.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=S.uuid,P=v.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let z=N[P];z===void 0&&(z=S.clone(),N[P]=z,v.addEventListener("dispose",E)),S=z}if(S.visible=v.visible,S.wireframe=v.wireframe,T===Po?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:d[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=i.properties.get(S);I.light=_}return S}function M(w,v,_,T,S,C){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=t.update(w),z=w.material;if(Array.isArray(z)){let k=N.groups;for(let G=0,W=k.length;G<W;G++){let H=k[G],q=z[H.materialIndex];if(q&&q.visible){let Q=b(w,q,T,C);w.onBeforeShadow(i,w,v,_,N,Q,H),i.renderBufferDirect(_,null,N,Q,w,H),w.onAfterShadow(i,w,v,_,N,Q,H)}}}else if(z.visible){let k=b(w,z,T,C);w.onBeforeShadow(i,w,v,_,N,k,null),i.renderBufferDirect(_,null,N,k,w,null),w.onAfterShadow(i,w,v,_,N,k,null)}}let P=w.children;for(let N=0,z=P.length;N<z;N++)M(P[N],v,_,T,S,C)}function E(w){w.target.removeEventListener("dispose",E);for(let _ in l){let T=l[_],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function JM(i,t){function e(){let B=!1,et=new Ne,ft=null,wt=new Ne(0,0,0,0);return{setMask:function(Dt){ft!==Dt&&!B&&(i.colorMask(Dt,Dt,Dt,Dt),ft=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Ft,te,mt,fe){fe===!0&&(Dt*=mt,Ft*=mt,te*=mt),et.set(Dt,Ft,te,mt),wt.equals(et)===!1&&(i.clearColor(Dt,Ft,te,mt),wt.copy(et))},reset:function(){B=!1,ft=null,wt.set(-1,0,0,0)}}}function n(){let B=!1,et=!1,ft=null,wt=null,Dt=null;return{setReversed:function(Ft){if(et!==Ft){let te=t.get("EXT_clip_control");Ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),et=Ft;let mt=Dt;Dt=null,this.setClear(mt)}},getReversed:function(){return et},setTest:function(Ft){Ft?dt(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Ft){ft!==Ft&&!B&&(i.depthMask(Ft),ft=Ft)},setFunc:function(Ft){if(et&&(Ft=Tp[Ft]),wt!==Ft){switch(Ft){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Ft}},setLocked:function(Ft){B=Ft},setClear:function(Ft){Dt!==Ft&&(Dt=Ft,et&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){B=!1,ft=null,wt=null,Dt=null,et=!1}}}function s(){let B=!1,et=null,ft=null,wt=null,Dt=null,Ft=null,te=null,mt=null,fe=null;return{setTest:function(Zt){B||(Zt?dt(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(Zt){et!==Zt&&!B&&(i.stencilMask(Zt),et=Zt)},setFunc:function(Zt,Bt,pe){(ft!==Zt||wt!==Bt||Dt!==pe)&&(i.stencilFunc(Zt,Bt,pe),ft=Zt,wt=Bt,Dt=pe)},setOp:function(Zt,Bt,pe){(Ft!==Zt||te!==Bt||mt!==pe)&&(i.stencilOp(Zt,Bt,pe),Ft=Zt,te=Bt,mt=pe)},setLocked:function(Zt){B=Zt},setClear:function(Zt){fe!==Zt&&(i.clearStencil(Zt),fe=Zt)},reset:function(){B=!1,et=null,ft=null,wt=null,Dt=null,Ft=null,te=null,mt=null,fe=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,g=!1,m=null,x=null,b=null,M=null,E=null,w=null,v=null,_=new Tt(0,0,0),T=0,S=!1,C=null,I=null,P=null,N=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=W>=2);let q=null,Q={},ut=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),U=new Ne().fromArray(ut),$=new Ne().fromArray(bt);function rt(B,et,ft,wt){let Dt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(B,Ft),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ft;te++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(et+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ft}let xt={};xt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(vo),At(!1),he(u0),dt(i.CULL_FACE),_t(Ir);function dt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function it(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Lt(B,et){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===et&&u[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),u[i.DRAW_FRAMEBUFFER]=et,u[i.READ_FRAMEBUFFER]=et,!0):u[B]===et?!1:(i.bindFramebuffer(B,et),u[B]=et,!0)}function Et(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function Vt(B,et){let ft=p,wt=!1;if(B){ft=f.get(et),ft===void 0&&(ft=[],f.set(et,ft));let Dt=B.textures;if(ft.length!==Dt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,te=Dt.length;Ft<te;Ft++)ft[Ft]=i.COLOR_ATTACHMENT0+Ft;ft.length=Dt.length,wt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ft)}function le(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let lt={[Lr]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};lt[Kf]=i.MIN,lt[jf]=i.MAX;let St={[Qf]:i.ZERO,[Lo]:i.ONE,[tp]:i.SRC_COLOR,[p0]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(B,et,ft,wt,Dt,Ft,te,mt,fe,Zt){if(B===Ir){g===!0&&(it(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),B!==Io){if(B!==m||Zt!==S){if((x!==Lr||E!==Lr)&&(i.blendEquation(i.FUNC_ADD),x=Lr,E=Lr),Zt)switch(B){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case d0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case f0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",B);break}else switch(B){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case d0:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",B);break}b=null,M=null,w=null,v=null,_.set(0,0,0),T=0,m=B,S=Zt}return}Dt=Dt||et,Ft=Ft||ft,te=te||wt,(et!==x||Dt!==E)&&(i.blendEquationSeparate(lt[et],lt[Dt]),x=et,E=Dt),(ft!==b||wt!==M||Ft!==w||te!==v)&&(i.blendFuncSeparate(St[ft],St[wt],St[Ft],St[te]),b=ft,M=wt,w=Ft,v=te),(mt.equals(_)===!1||fe!==T)&&(i.blendColor(mt.r,mt.g,mt.b,fe),_.copy(mt),T=fe),m=B,S=!1}function Ht(B,et){B.side===Ee?it(i.CULL_FACE):dt(i.CULL_FACE);let ft=B.side===xn;et&&(ft=!ft),At(ft),B.blending===Qs&&B.transparent===!1?_t(Ir):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let wt=B.stencilWrite;a.setTest(wt),wt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),me(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function he(B){B!==qf?(dt(i.CULL_FACE),B!==I&&(B===u0?i.cullFace(i.BACK):B===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),I=B}function kt(B){B!==P&&(G&&i.lineWidth(B),P=B)}function me(B,et,ft){B?(dt(i.POLYGON_OFFSET_FILL),(N!==et||z!==ft)&&(N=et,z=ft,o.getReversed()&&(et=-et,ft=-ft),i.polygonOffset(et,ft))):it(i.POLYGON_OFFSET_FILL)}function Me(B){B?dt(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Le(B){B===void 0&&(B=i.TEXTURE0+k-1),q!==B&&(i.activeTexture(B),q=B)}function X(B,et,ft){ft===void 0&&(q===null?ft=i.TEXTURE0+k-1:ft=q);let wt=Q[ft];wt===void 0&&(wt={type:void 0,texture:void 0},Q[ft]=wt),(wt.type!==B||wt.texture!==et)&&(q!==ft&&(i.activeTexture(ft),q=ft),i.bindTexture(B,et||xt[B]),wt.type=B,wt.texture=et)}function Ze(){let B=Q[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(B){ae("WebGLState:",B)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(B){ae("WebGLState:",B)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(B){ae("WebGLState:",B)}}function $e(){try{i.texSubImage3D(...arguments)}catch(B){ae("WebGLState:",B)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ae("WebGLState:",B)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ae("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){ae("WebGLState:",B)}}function R(){try{i.texStorage3D(...arguments)}catch(B){ae("WebGLState:",B)}}function J(){try{i.texImage2D(...arguments)}catch(B){ae("WebGLState:",B)}}function gt(){try{i.texImage3D(...arguments)}catch(B){ae("WebGLState:",B)}}function ct(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Pt(B,et){d[B]!==et&&(i.pixelStorei(B,et),d[B]=et)}function It(B){U.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),U.copy(B))}function nt(B){$.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function st(B,et){let ft=l.get(et);ft===void 0&&(ft=new WeakMap,l.set(et,ft));let wt=ft.get(B);wt===void 0&&(wt=i.getUniformBlockIndex(et,B.name),i.uniformBlockBinding(et,wt,wt),ft.set(B,wt))}function Rt(B,et,ft){let Dt=l.get(et).get(B);c[Dt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,ft),c[Dt]=ft)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,Q={},u={},c={},f=new WeakMap,p=[],y=null,g=!1,m=null,x=null,b=null,M=null,E=null,w=null,v=null,_=new Tt(0,0,0),T=0,S=!1,C=null,I=null,P=null,N=null,z=null,U.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:it,bindFramebuffer:Lt,getBoundFramebuffer:Et,drawBuffers:Vt,useProgram:le,setBlending:_t,setMaterial:Ht,setFlipSided:At,setCullFace:he,setLineWidth:kt,setPolygonOffset:me,setScissorTest:Me,activeTexture:Le,bindTexture:X,unbindTexture:Ze,compressedTexImage2D:xe,compressedTexImage3D:ze,texImage2D:J,texImage3D:gt,pixelStorei:Pt,getParameter:ct,updateUBOMapping:st,uniformBlockBinding:Rt,texStorage2D:D,texStorage3D:R,texSubImage2D:Ct,texSubImage3D:$e,compressedTexSubImage2D:Qt,compressedTexSubImage3D:re,scissor:It,viewport:nt,reset:Ut}}function KM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return g?new OffscreenCanvas(D,R):wa("canvas")}function x(D,R,J){let gt=1,ct=re(D);if((ct.width>J||ct.height>J)&&(gt=J/Math.max(ct.width,ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pt=Math.floor(gt*ct.width),It=Math.floor(gt*ct.height);u===void 0&&(u=m(Pt,It));let nt=R?m(Pt,It):u;return nt.width=Pt,nt.height=It,nt.getContext("2d").drawImage(D,0,0,Pt,It),ne("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Pt+"x"+It+")."),nt}else return"data"in D&&ne("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function b(D){return D.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,R,J,gt,ct,Pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let It;gt&&(It=t.get("EXT_texture_norm16"),It||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=R;if(R===i.RED&&(J===i.FLOAT&&(nt=i.R32F),J===i.HALF_FLOAT&&(nt=i.R16F),J===i.UNSIGNED_BYTE&&(nt=i.R8),J===i.UNSIGNED_SHORT&&It&&(nt=It.R16_EXT),J===i.SHORT&&It&&(nt=It.R16_SNORM_EXT)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.R8UI),J===i.UNSIGNED_SHORT&&(nt=i.R16UI),J===i.UNSIGNED_INT&&(nt=i.R32UI),J===i.BYTE&&(nt=i.R8I),J===i.SHORT&&(nt=i.R16I),J===i.INT&&(nt=i.R32I)),R===i.RG&&(J===i.FLOAT&&(nt=i.RG32F),J===i.HALF_FLOAT&&(nt=i.RG16F),J===i.UNSIGNED_BYTE&&(nt=i.RG8),J===i.UNSIGNED_SHORT&&It&&(nt=It.RG16_EXT),J===i.SHORT&&It&&(nt=It.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RG8UI),J===i.UNSIGNED_SHORT&&(nt=i.RG16UI),J===i.UNSIGNED_INT&&(nt=i.RG32UI),J===i.BYTE&&(nt=i.RG8I),J===i.SHORT&&(nt=i.RG16I),J===i.INT&&(nt=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),J===i.UNSIGNED_INT&&(nt=i.RGB32UI),J===i.BYTE&&(nt=i.RGB8I),J===i.SHORT&&(nt=i.RGB16I),J===i.INT&&(nt=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),J===i.UNSIGNED_INT&&(nt=i.RGBA32UI),J===i.BYTE&&(nt=i.RGBA8I),J===i.SHORT&&(nt=i.RGBA16I),J===i.INT&&(nt=i.RGBA32I)),R===i.RGB&&(J===i.UNSIGNED_SHORT&&It&&(nt=It.RGB16_EXT),J===i.SHORT&&It&&(nt=It.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),R===i.RGBA){let st=Pt?Sa:Ce.getTransfer(ct);J===i.FLOAT&&(nt=i.RGBA32F),J===i.HALF_FLOAT&&(nt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(nt=st===ke?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&It&&(nt=It.RGBA16_EXT),J===i.SHORT&&It&&(nt=It.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(D,R){let J;return D?R===null||R===fi||R===Nr?J=i.DEPTH24_STENCIL8:R===vn?J=i.DEPTH32F_STENCIL8:R===Do&&(J=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fi||R===Nr?J=i.DEPTH_COMPONENT24:R===vn?J=i.DEPTH_COMPONENT32F:R===Do&&(J=i.DEPTH_COMPONENT16),J}function _(D,R){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==ln?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=new WeakRef(D);n.get(D).__ref=R,p.add(R),y.register(D,R,R)}function S(D){let R=n.get(D).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function C(D){P(D.target)}function I(D){N(D.target)}function P(D){D.removeEventListener("dispose",C),S(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function N(D){D.removeEventListener("dispose",I),S(D),W(D)}function z(){for(let D of p){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):P(R))}p.clear(),d.clear()}function k(D){let R=n.get(D);if(R.__webglInit===void 0)return;let J=D.source,gt=f.get(J);if(gt){let ct=gt[R.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(D),Object.keys(gt).length===0&&f.delete(J)}n.remove(D)}function G(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let J=D.source,gt=f.get(J);delete gt[R.__cacheKey],o.memory.textures--}function W(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&P(J),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let Pt=0;Pt<R.__webglFramebuffer[ct].length;Pt++)i.deleteFramebuffer(R.__webglFramebuffer[ct][Pt]);else i.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)i.deleteFramebuffer(R.__webglFramebuffer[ct]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let gt=D.textures;for(let ct=0,Pt=gt.length;ct<Pt;ct++){let It=n.get(gt[ct]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(gt[ct])}n.remove(D)}let H=0;function q(){H=0}function Q(){return H}function ut(D){H=D}function bt(){let D=H;return D>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function U(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function $(D,R){let J=n.get(D);if(D.isVideoTexture&&$e(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let gt=D.image;if(gt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(J,D,R);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function rt(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){_t(J,D,R);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function xt(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){_t(J,D,R);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function dt(D,R){let J=n.get(D);if(D.version>0&&J.__version!==D.version){Ht(J,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}let it={[Jn]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[dc]:i.MIRRORED_REPEAT},Lt={[en]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[w0]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[fp]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Et={[xp]:i.NEVER,[D0]:i.ALWAYS,[vp]:i.LESS,[I0]:i.LEQUAL,[yp]:i.EQUAL,[L0]:i.GEQUAL,[_p]:i.GREATER,[Mp]:i.NOTEQUAL};function Vt(D,R){let J=R.magFilter,gt=R.minFilter;if(R.type===vn&&R.format!==Qi&&R.format!==rs&&t.has("OES_texture_float_linear")===!1&&((J!==en||gt!==en&&gt!==Gc)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=en,gt=gt!==en&&gt!==ln&&R.mipmaps.length>0?Gc:en),i.texParameteri(D,i.TEXTURE_WRAP_S,it[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,it[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,it[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Lt[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Lt[gt]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==w0&&R.minFilter!==jn||R.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function le(D,R){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",C),T(R));let gt=R.source,ct=f.get(gt);ct===void 0&&(ct={},f.set(gt,ct));let Pt=U(R);if(Pt!==D.__cacheKey){ct[Pt]===void 0&&(ct[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[Pt].usedTimes++;let It=ct[D.__cacheKey];It!==void 0&&(ct[D.__cacheKey].usedTimes--,It.usedTimes===0&&G(R)),D.__cacheKey=Pt,D.__webglTexture=ct[Pt].texture}return J}function lt(D,R,J){return Math.floor(Math.floor(D/J)/R)}function St(D,R,J,gt){let Pt=D.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,J,gt,R.data);else{Pt.sort((Ut,B)=>Ut.start-B.start);let It=0;for(let Ut=1;Ut<Pt.length;Ut++){let B=Pt[It],et=Pt[Ut],ft=B.start+B.count,wt=lt(et.start,R.width,4),Dt=lt(B.start,R.width,4);et.start<=ft+1&&wt===Dt&&lt(et.start+et.count-1,R.width,4)===wt?B.count=Math.max(B.count,et.start+et.count-B.start):(++It,Pt[It]=et)}Pt.length=It+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ut=0,B=Pt.length;Ut<B;Ut++){let et=Pt[Ut],ft=Math.floor(et.start/4),wt=Math.ceil(et.count/4),Dt=ft%R.width,Ft=Math.floor(ft/R.width),te=wt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Ft,te,mt,J,gt,R.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function _t(D,R,J){let gt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=i.TEXTURE_3D);let ct=le(D,R),Pt=R.source;e.bindTexture(gt,D.__webglTexture,i.TEXTURE0+J);let It=n.get(Pt);if(Pt.version!==It.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let mt=Ce.getPrimaries(Ce.workingColorSpace),fe=R.colorSpace===Cs?null:Ce.getPrimaries(R.colorSpace),Zt=R.colorSpace===Cs||mt===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=x(R.image,!1,s.maxTextureSize);st=Qt(R,st);let Rt=r.convert(R.format,R.colorSpace),Ut=r.convert(R.type),B=w(R.internalFormat,Rt,Ut,R.normalized,R.colorSpace,R.isVideoTexture);Vt(gt,R);let et,ft=R.mipmaps,wt=R.isVideoTexture!==!0,Dt=It.__version===void 0||ct===!0,Ft=Pt.dataReady,te=_(R,st);if(R.isDepthTexture)B=v(R.format===rs,R.type),Dt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,B,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,B,st.width,st.height,0,Rt,Ut,null));else if(R.isDataTexture)if(ft.length>0){wt&&Dt&&e.texStorage2D(i.TEXTURE_2D,te,B,ft[0].width,ft[0].height);for(let mt=0,fe=ft.length;mt<fe;mt++)et=ft[mt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,Rt,Ut,et.data):e.texImage2D(i.TEXTURE_2D,mt,B,et.width,et.height,0,Rt,Ut,et.data);R.generateMipmaps=!1}else wt?(Dt&&e.texStorage2D(i.TEXTURE_2D,te,B,st.width,st.height),Ft&&St(R,st,Rt,Ut)):e.texImage2D(i.TEXTURE_2D,0,B,st.width,st.height,0,Rt,Ut,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){wt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,B,ft[0].width,ft[0].height,st.depth);for(let mt=0,fe=ft.length;mt<fe;mt++)if(et=ft[mt],R.format!==yn)if(Rt!==null)if(wt){if(Ft)if(R.layerUpdates.size>0){let Zt=G0(et.width,et.height,R.format,R.type);for(let Bt of R.layerUpdates){let pe=et.data.subarray(Bt*Zt/et.data.BYTES_PER_ELEMENT,(Bt+1)*Zt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Bt,et.width,et.height,1,Rt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,st.depth,Rt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,B,et.width,et.height,st.depth,0,et.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,st.depth,Rt,Ut,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,B,et.width,et.height,st.depth,0,Rt,Ut,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{wt&&Dt&&e.texStorage2D(i.TEXTURE_2D,te,B,ft[0].width,ft[0].height);for(let mt=0,fe=ft.length;mt<fe;mt++)et=ft[mt],R.format!==yn?Rt!==null?wt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,Rt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,B,et.width,et.height,0,et.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,Rt,Ut,et.data):e.texImage2D(i.TEXTURE_2D,mt,B,et.width,et.height,0,Rt,Ut,et.data)}else if(R.isDataArrayTexture)if(wt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,B,st.width,st.height,st.depth),Ft)if(R.layerUpdates.size>0){let mt=G0(st.width,st.height,R.format,R.type);for(let fe of R.layerUpdates){let Zt=st.data.subarray(fe*mt/st.data.BYTES_PER_ELEMENT,(fe+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,st.width,st.height,1,Rt,Ut,Zt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Rt,Ut,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,st.width,st.height,st.depth,0,Rt,Ut,st.data);else if(R.isData3DTexture)wt?(Dt&&e.texStorage3D(i.TEXTURE_3D,te,B,st.width,st.height,st.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Rt,Ut,st.data)):e.texImage3D(i.TEXTURE_3D,0,B,st.width,st.height,st.depth,0,Rt,Ut,st.data);else if(R.isFramebufferTexture){if(Dt)if(wt)e.texStorage2D(i.TEXTURE_2D,te,B,st.width,st.height);else{let mt=st.width,fe=st.height;for(let Zt=0;Zt<te;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,B,mt,fe,0,Rt,Ut,null),mt>>=1,fe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==mt){mt.appendChild(st),d.add(R),mt.onpaint=pe=>{let Je=pe.changedElements;for(let Dn of d)Je.includes(Dn.image)&&(Dn.needsUpdate=!0)},mt.requestPaint();return}let fe;try{fe=mt.getElementImageDefaultSize(st)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;mt.requestPaint();return}let Zt=Math.ceil(fe.width),Bt=Math.ceil(fe.height);if(Zt===0||Bt===0)return;(Dt||D.__width!==Zt||D.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Zt,D.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Zt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(wt&&Dt){let mt=re(ft[0]);e.texStorage2D(i.TEXTURE_2D,te,B,mt.width,mt.height)}for(let mt=0,fe=ft.length;mt<fe;mt++)et=ft[mt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Rt,Ut,et):e.texImage2D(i.TEXTURE_2D,mt,B,Rt,Ut,et);R.generateMipmaps=!1}else if(wt){if(Dt){let mt=re(st);e.texStorage2D(i.TEXTURE_2D,te,B,mt.width,mt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Ut,st)}else e.texImage2D(i.TEXTURE_2D,0,B,Rt,Ut,st);b(R)&&R.mipmapsAutoUpdate===!0&&M(gt),It.__version=Pt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ht(D,R,J){if(R.image.length!==6)return;let gt=le(D,R),ct=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let Pt=n.get(ct);if(ct.version!==Pt.__version||gt===!0){e.activeTexture(i.TEXTURE0+J);let It=Ce.getPrimaries(Ce.workingColorSpace),nt=R.colorSpace===Cs?null:Ce.getPrimaries(R.colorSpace),st=R.colorSpace===Cs||It===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ut=R.image[0]&&R.image[0].isDataTexture,B=[];for(let Bt=0;Bt<6;Bt++)!Rt&&!Ut?B[Bt]=x(R.image[Bt],!0,s.maxCubemapSize):B[Bt]=Ut?R.image[Bt].image:R.image[Bt],B[Bt]=Qt(R,B[Bt]);let et=B[0],ft=r.convert(R.format,R.colorSpace),wt=r.convert(R.type),Dt=w(R.internalFormat,ft,wt,R.normalized,R.colorSpace),Ft=R.isVideoTexture!==!0,te=Pt.__version===void 0||gt===!0,mt=ct.dataReady,fe=_(R,et);Vt(i.TEXTURE_CUBE_MAP,R);let Zt;if(R.isDepthTexture){if(Dt=v(R.format===rs,R.type),te)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,et.width,et.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,et.width,et.height,0,ft,wt,null)}else if(Rt){Ft&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Dt,et.width,et.height);for(let Bt=0;Bt<6;Bt++){Zt=B[Bt].mipmaps;for(let pe=0;pe<Zt.length;pe++){let Je=Zt[pe];R.format!==yn?ft!==null?Ft?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe,0,0,Je.width,Je.height,ft,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe,Dt,Je.width,Je.height,0,Je.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe,0,0,Je.width,Je.height,ft,wt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe,Dt,Je.width,Je.height,0,ft,wt,Je.data)}}}else{if(Zt=R.mipmaps,Ft&&te){Zt.length>0&&fe++;let Bt=re(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Dt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ut){Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,B[Bt].width,B[Bt].height,ft,wt,B[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,B[Bt].width,B[Bt].height,0,ft,wt,B[Bt].data);for(let pe=0;pe<Zt.length;pe++){let Dn=Zt[pe].image[Bt].image;Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe+1,0,0,Dn.width,Dn.height,ft,wt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe+1,Dt,Dn.width,Dn.height,0,ft,wt,Dn.data)}}else{Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ft,wt,B[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,ft,wt,B[Bt]);for(let pe=0;pe<Zt.length;pe++){let Je=Zt[pe];Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe+1,0,0,ft,wt,Je.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,pe+1,Dt,ft,wt,Je.image[Bt])}}}b(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pt.__version=ct.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function At(D,R,J,gt,ct,Pt){let It=r.convert(J.format,J.colorSpace),nt=r.convert(J.type),st=w(J.internalFormat,It,nt,J.normalized,J.colorSpace),Rt=n.get(R),Ut=n.get(J);if(Ut.__renderTarget=R,!Rt.__hasExternalTextures){let B=Math.max(1,R.width>>Pt),et=Math.max(1,R.height>>Pt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Pt,st,B,et,R.depth,0,It,nt,null):e.texImage2D(ct,Pt,st,B,et,0,It,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ct,Ut.__webglTexture,0,ze(R)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ct,Ut.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let gt=R.depthTexture,ct=gt&&gt.isDepthTexture?gt.type:null,Pt=v(R.stencilBuffer,ct),It=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(R),Pt,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(R),Pt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,D)}else{let gt=R.textures;for(let ct=0;ct<gt.length;ct++){let Pt=gt[ct],It=r.convert(Pt.format,Pt.colorSpace),nt=r.convert(Pt.type),st=w(Pt.internalFormat,It,nt,Pt.normalized,Pt.colorSpace);Ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(R),st,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(D,R,J){let gt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(R.depthTexture);ct.__renderTarget=R;let Pt=gt?R.depthTexture.image[0]:R.depthTexture.image;(!ct.__webglTexture||Pt.width!==R.width||Pt.height!==R.height)&&(Pt.width=R.width,Pt.height=R.height,R.depthTexture.needsUpdate=!0),gt?dt(R.depthTexture,0):$(R.depthTexture,0);let It=ct.__webglTexture,nt=ze(R),st=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Rt=R.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Qi)Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,st,It,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,st,It,0);else if(R.depthTexture.format===rs)Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,st,It,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,st,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(D){let R=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let gt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){let ct=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",ct)};gt.addEventListener("dispose",ct),R.__depthDisposeCallback=ct}R.__boundDepthTexture=gt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let gt=0;gt<6;gt++)kt(R.__webglFramebuffer[gt],D,gt);else D.texture.mipmaps.length>0?kt(R.__webglFramebuffer[0],D,0):kt(R.__webglFramebuffer,D,0);else if(J){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=i.createRenderbuffer(),he(R.__webglDepthbuffer[gt],D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),he(R.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,R,J){let gt=n.get(D);R!==void 0&&At(gt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&me(D)}function Le(D){let R=D.texture,J=n.get(D),gt=n.get(R);D.addEventListener("dispose",I),T(D);let ct=D.textures,Pt=D.isWebGLCubeRenderTarget===!0,It=ct.length>1;if(It||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=R.version,o.memory.textures++),Pt){J.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0){J.__webglFramebuffer[nt]=[];for(let st=0;st<R.mipmaps.length;st++)J.__webglFramebuffer[nt][st]=i.createFramebuffer()}else J.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)J.__webglFramebuffer[nt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(It)for(let nt=0,st=ct.length;nt<st;nt++){let Rt=n.get(ct[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ct(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let nt=0;nt<ct.length;nt++){let st=ct[nt];J.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[nt]);let Rt=r.convert(st.format,st.colorSpace),Ut=r.convert(st.type),B=w(st.internalFormat,Rt,Ut,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),et=ze(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,J.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),he(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)At(J.__webglFramebuffer[nt][st],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else At(J.__webglFramebuffer[nt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(It){for(let nt=0,st=ct.length;nt<st;nt++){let Rt=ct[nt],Ut=n.get(Rt),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ut.__webglTexture),Vt(B,Rt),At(J.__webglFramebuffer,D,Rt,i.COLOR_ATTACHMENT0+nt,B,0),b(Rt)&&M(B)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,gt.__webglTexture),Vt(nt,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)At(J.__webglFramebuffer[st],D,R,i.COLOR_ATTACHMENT0,nt,st);else At(J.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,nt,0);b(R)?M(nt):R.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&me(D)}function X(D){let R=D.textures;for(let J=0,gt=R.length;J<gt;J++){let ct=R[J];if(b(ct)&&ct.mipmapsAutoUpdate===!0){let Pt=E(D),It=n.get(ct).__webglTexture;e.bindTexture(Pt,It),M(Pt),e.unbindTexture()}}}let Ze=[];function xe(D){if(D.samples>0){if(Ct(D)===!1){let R=D.textures,J=D.width,gt=D.height,ct=i.COLOR_BUFFER_BIT,Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(D),nt=R.length>1;if(nt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let Ut=n.get(R[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,J,gt,0,0,J,gt,ct,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+Rt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ze.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let Ut=n.get(R[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ze(D){return Math.min(s.maxSamples,D.samples)}function Ct(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $e(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Qt(D,R){let J=D.colorSpace,gt=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==yr&&J!==Cs&&(Ce.getTransfer(J)===ke?(gt!==yn||ct!==On)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",J)),R}function re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ut,this.setTexture2D=$,this.setTexture2DArray=rt,this.setTexture3D=xt,this.setTextureCube=dt,this.rebindTextures=Me,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ct,this.dispose=z}function jM(i,t){function e(n,s=Cs){let r,o=Ce.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===A0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===R0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===E0)return i.BYTE;if(n===T0)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===C0)return i.ALPHA;if(n===P0)return i.RGB;if(n===yn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===No)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===er)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===$a||n===Ja)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===Jc||n===Kc||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===th||n===eh||n===nh||n===ih||n===Ka||n===sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===th)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nh)return r.COMPRESSED_R11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yh||n===_h||n===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yh)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Sh||n===ja||n===wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:QM,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new id,m={},x=e.getContextAttributes(),b=null,M=null,E=[],w=[],v=new at,_=null,T=null,S=new mn;S.viewport=new Ne;let C=new mn;C.viewport=new Ne;let I=[S,C],P=new Hc,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let $=E[U];return $===void 0&&($=new bo,E[U]=$),$.getTargetRaySpace()},this.getControllerGrip=function(U){let $=E[U];return $===void 0&&($=new bo,E[U]=$),$.getGripSpace()},this.getHand=function(U){let $=E[U];return $===void 0&&($=new bo,E[U]=$),$.getHandSpace()};function k(U){let $=w.indexOf(U.inputSource);if($===-1)return;let rt=E[$];rt!==void 0&&(rt.update(U.inputSource,U.frame,l||o),rt.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let U=0;U<E.length;U++){let $=w[U];$!==null&&(w[U]=null,E[U].disconnect($))}N=null,z=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),T!==null){let U=T.camera;U.fov=T.fov,U.zoom=T.zoom,U.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,xt=null,dt=null;x.depth&&(dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?rs:Qi,xt=x.stencil?Nr:fi);let it={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(it),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ge(u.textureWidth,u.textureHeight,{format:yn,type:On,depthTexture:new Bi(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ge(f.framebufferWidth,f.framebufferHeight,{format:yn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(U){for(let $=0;$<U.removed.length;$++){let rt=U.removed[$],xt=w.indexOf(rt);xt>=0&&(w[xt]=null,E[xt].disconnect(rt))}for(let $=0;$<U.added.length;$++){let rt=U.added[$],xt=w.indexOf(rt);if(xt===-1){for(let it=0;it<E.length;it++)if(it>=w.length){w.push(rt),xt=it;break}else if(w[it]===null){w[it]=rt,xt=it;break}if(xt===-1)break}let dt=E[xt];dt&&dt.connect(rt)}}function H(U,$){$===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices($.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let $=U.near,rt=U.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),P.near=C.near=S.near=$,P.far=C.far=S.far=rt,(N!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,z=P.far),P.layers.mask=U.layers.mask|6,S.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let xt=U.parent,dt=P.cameras;H(P,xt);for(let it=0;it<dt.length;it++)H(dt[it],xt);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&U.isPerspectiveCamera&&(T={camera:U,fov:U.fov,zoom:U.zoom}),q(U,P,xt)};function q(U,$,rt){rt===null?U.matrix.copy($.matrixWorld):(U.matrix.copy(rt.matrixWorld),U.matrix.invert(),U.matrix.multiply($.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy($.projectionMatrix),U.projectionMatrixInverse.copy($.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=_r*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(U){return m[U]};let Q=null;function ut(U,$){if(h=$.getViewerPose(l||o),p=$,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,xt=!0);for(let Et=0;Et<rt.length;Et++){let Vt=rt[Et],le=null;if(f!==null)le=f.getViewport(Vt);else{let St=d.getViewSubImage(u,Vt);le=St.viewport,Et===0&&(t.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(M))}let lt=I[Et];lt===void 0&&(lt=new mn,lt.layers.enable(Et),lt.viewport=new Ne,I[Et]=lt),lt.matrix.fromArray(Vt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Vt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(le.x,le.y,le.width,le.height),Et===0&&(P.matrix.copy(lt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xt===!0&&P.cameras.push(lt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Et=d.getDepthInformation(rt[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,s.renderState)}if(dt&&dt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<rt.length;Et++){let Vt=rt[Et].camera;if(Vt){let le=m[Vt];le||(le=new Ia,m[Vt]=le);let lt=d.getCameraImage(Vt);le.sourceTexture=lt}}}}for(let rt=0;rt<E.length;rt++){let xt=w[rt],dt=E[rt];xt!==null&&dt!==void 0&&dt.update(xt,$,l||o)}Q&&Q(U,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let bt=new im;bt.setAnimationLoop(ut),this.setAnimationLoop=function(U){Q=U},this.dispose=function(){}}},eb=new ue,fm=new de;fm.set(-1,0,0,0,1,0,0,0,1);function nb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,z0(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ib(i,t,e,n){let s={},r={};function o(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,b){let M=s[x.id];M===void 0&&(p(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(x,E);let w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let b=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,v=M.length;w<v;w++){let _=M[w];if(Array.isArray(_))for(let T=0,S=_.length;T<S;T++)h(_[T],w,T,E);else h(_,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,E){if(u(x,b,M,E)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let _=0;for(let T=0;T<v.length;T++){let S=v[T],C=y(S,!0);d(S,x.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function u(x,b,M,E){let w=x.value,v=b+"_"+M;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let _=E[v],T=!1;for(let S=0;S<w.length;S++)f(w[S],_,S)===!0&&(T=!0);return T}return f(w,E,v)}function f(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let E=b[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let b=x.uniforms,M=0,E=16;for(let v=0,_=b.length;v<_;v++){let T=Array.isArray(b[v])?b[v]:[b[v]];for(let S=0,C=T.length;S<C;S++){let I=T[S],P=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(b[v])||Array.isArray(I.value),z=M;for(let G=0,W=P.length;G<W;G++){let H=P[G],q=y(H,N),Q=M%E,ut=Q%q.boundary,bt=Q+ut;M+=ut,bt!==0&&E-bt<q.storage&&(M+=E-bt),G===0&&(z=M),M+=q.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let w=M%E;return w>0&&(M+=E-w),x.__size=M,x.__cache={},this}function y(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function rb(){return as===null&&(as=new hi(sb,16,16,er,Ye),as.name="DFG_LUT",as.minFilter=ln,as.magFilter=ln,as.wrapS=Ki,as.wrapT=Ki,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Ph=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,g=new Set([Zc,Yc,qc]),m=new Set([On,fi,Do,Nr,Wc,Xc]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,v=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,I=null,P=null,N=null,z=null;this._outputColorSpace=qe;let k=0,G=0,W=null,H=-1,q=null,Q=new Ne,ut=new Ne,bt=null,U=new Tt(0),$=0,rt=e.width,xt=e.height,dt=1,it=null,Lt=null,Et=new Ne(0,0,rt,xt),Vt=new Ne(0,0,rt,xt),le=!1,lt=new Ys,St=new xc,_t=!1,Ht=!1,At=new ue,he=new L,kt=new Ne,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Le(){return W===null?dt:1}let X=n;function Ze(A,O){return e.getContext(A,O)}let xe,ze,Ct,$e,Qt,re,D,R,J,gt,ct,Pt,It,nt,st,Rt,Ut,B,et,ft,wt,Dt,Ft;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),X===null){let O="webgl2";if(X=Ze(O,A),X===null)throw Ze(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ae("WebGLRenderer: "+A.message),A}function te(){xe=new g_(X),xe.init(),wt=new jM(X,xe),ze=new r_(X,xe,t,wt),Ct=new JM(X,xe),ze.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),P=X.createFramebuffer(),N=X.createFramebuffer(),z=X.createFramebuffer(),$e=new y_(X),Qt=new UM,re=new KM(X,xe,Ct,Qt,ze,wt,$e),D=new m_(S),R=new vv(X),Dt=new i_(X,R),J=new x_(X,R,$e,Dt),gt=new M_(X,J,R,Dt,$e),B=new __(X,ze,re),st=new o_(Qt),ct=new FM(S,D,xe,ze,Dt,st),Pt=new nb(S,Qt),It=new OM,nt=new WM(xe),Ut=new n_(S,D,Ct,gt,p,c),Rt=new $M(S,gt,ze),Ft=new ib(X,$e,ze,Ct),et=new s_(X,xe,$e),ft=new v_(X,xe,$e),$e.programs=ct.programs,S.capabilities=ze,S.extensions=xe,S.properties=Qt,S.renderLists=It,S.shadowMap=Rt,S.state=Ct,S.info=$e}y!==On&&(T=new S_(y,e.width,e.height,a,s,r));let mt=new sd(S,X);this.xr=mt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A===void 0||A===dt||(dt=A,this.setSize(rt,xt,!1))},this.getSize=function(A){return A.set(rt,xt)},this.setSize=function(A,O,tt=!0){if(mt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=A,xt=O,e.width=Math.floor(A*dt),e.height=Math.floor(O*dt),tt===!0&&(e.style.width=A+"px",e.style.height=O+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(rt*dt,xt*dt).floor()},this.setDrawingBufferSize=function(A,O,tt){rt=A,xt=O,dt=tt,e.width=Math.floor(A*tt),e.height=Math.floor(O*tt),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===On){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,O,tt,Z){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,O,tt,Z),Ct.viewport(Q.copy(Et).multiplyScalar(Le()).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,O,tt,Z){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,O,tt,Z),Ct.scissor(ut.copy(Vt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){Ct.setScissorTest(le=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,tt=!0){let Z=0;if(A){let K=!1;if(W!==null){let ot=W.texture.format;K=g.has(ot)}if(K){let ot=W.texture.type,yt=m.has(ot),pt=Ut.getClearColor(),vt=Ut.getClearAlpha(),Wt=pt.r,ee=pt.g,we=pt.b;yt?(x[0]=Wt,x[1]=ee,x[2]=we,x[3]=vt,X.clearBufferuiv(X.COLOR,0,x)):(b[0]=Wt,b[1]=ee,b[2]=we,b[3]=vt,X.clearBufferiv(X.COLOR,0,b))}else Z|=X.COLOR_BUFFER_BIT}O&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),T!==null&&T.dispose(),Ut.dispose(),It.dispose(),nt.dispose(),re.dispose(),Qt.dispose(),D.dispose(),gt.dispose(),J.dispose(),Dt.dispose(),Ft.dispose(),ct.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",la),mt.removeEventListener("sessionend",Sl),Yi.stop()};function fe(A){A.preventDefault(),F0("WebGLRenderer: Context Lost."),C=!0}function Zt(){F0("WebGLRenderer: Context Restored."),C=!1;let A=$e.autoReset,O=Rt.enabled,tt=Rt.autoUpdate,Z=Rt.needsUpdate,K=Rt.type;te(),$e.autoReset=A,Rt.enabled=O,Rt.autoUpdate=tt,Rt.needsUpdate=Z,Rt.type=K}function Bt(A){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){let O=A.target;O.removeEventListener("dispose",pe),Je(O)}function Je(A){Dn(A),Qt.remove(A)}function Dn(A){let O=Qt.get(A).programs;O!==void 0&&(O.forEach(function(tt){ct.releaseProgram(tt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,tt,Z,K,ot){O===null&&(O=me);let yt=K.isMesh&&K.matrixWorld.determinantAffine()<0,pt=oe(A,O,tt,Z,K);Ct.setMaterial(Z,yt);let vt=tt.index,Wt=1;if(Z.wireframe===!0){if(vt=J.getWireframeAttribute(tt),vt===void 0)return;Wt=2}let ee=tt.drawRange,we=tt.attributes.position,Jt=ee.start*Wt,Te=(ee.start+ee.count)*Wt;ot!==null&&(Jt=Math.max(Jt,ot.start*Wt),Te=Math.min(Te,(ot.start+ot.count)*Wt)),vt!==null?(Jt=Math.max(Jt,0),Te=Math.min(Te,vt.count)):we!=null&&(Jt=Math.max(Jt,0),Te=Math.min(Te,we.count));let on=Te-Jt;if(on<0||on===1/0)return;Dt.setup(K,Z,pt,tt,vt);let Ke,Xe=et;if(vt!==null&&(Ke=R.get(vt),Xe=ft,Xe.setIndex(Ke)),K.isMesh)Z.wireframe===!0?(Ct.setLineWidth(Z.wireframeLinewidth*Le()),Xe.setMode(X.LINES)):Xe.setMode(X.TRIANGLES);else if(K.isLine){let Nn=Z.linewidth;Nn===void 0&&(Nn=1),Ct.setLineWidth(Nn*Le()),K.isLineSegments?Xe.setMode(X.LINES):K.isLineLoop?Xe.setMode(X.LINE_LOOP):Xe.setMode(X.LINE_STRIP)}else K.isPoints?Xe.setMode(X.POINTS):K.isSprite&&Xe.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Nn=K._multiDrawStarts,Yt=K._multiDrawCounts,Vn=K._multiDrawCount,He=vt?R.get(vt).bytesPerElement:1,dr=Qt.get(Z).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)dr.setValue(X,"_gl_DrawID",Fn),Xe.render(Nn[Fn]/He,Yt[Fn])}else if(K.isInstancedMesh)Xe.renderInstances(Jt,on,K.count);else if(tt.isInstancedBufferGeometry){let Nn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Yt=Math.min(tt.instanceCount,Nn);Xe.renderInstances(Jt,on,Yt)}else Xe.render(Jt,on)};function Ml(A,O,tt,Z){I!==null&&A.isNodeMaterial&&I.setObject(Z,A),_t===!0&&st.setState(A,tt,!1),A.transparent===!0&&A.side===Ee&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,F(A,O,Z),A.side=ss,A.needsUpdate=!0,F(A,O,Z),A.side=Ee):F(A,O,Z)}this.compile=function(A,O,tt=null){tt===null&&(tt=A),I!==null&&I.renderStart(A,O,tt),w=nt.get(tt),w.init(O),_.push(w),tt.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),A!==tt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ht=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Ht),_t===!0&&st.setGlobalState(this.clippingPlanes,O),I!==null&&Rt.render(w.state.shadowsArray,tt,O);let Z=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ot=K.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let pt=ot[yt];Ml(pt,tt,O,K),Z.add(pt)}else Ml(ot,tt,O,K),Z.add(ot)}),w=_.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(A,O,tt=null){let Z=this.compile(A,O,tt);return new Promise(K=>{function ot(){if(Z.forEach(function(yt){let vt=Qt.get(yt).currentProgram;(vt===void 0||vt.isReady())&&Z.delete(yt)}),Z.size===0){K(A);return}setTimeout(ot,10)}xe.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let jr=null;function bl(A){jr&&jr(A)}function la(){Yi.stop()}function Sl(){Yi.start()}let Yi=new im;Yi.setAnimationLoop(bl),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(A){jr=A,mt.setAnimationLoop(A),A===null?Yi.stop():Yi.start()},mt.addEventListener("sessionstart",la),mt.addEventListener("sessionend",Sl),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,O);let tt=mt.enabled===!0&&mt.isPresenting===!0,Z=T!==null&&(W===null||tt)&&T.begin(S,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,O,W),w=nt.get(A,_.length),w.init(O),w.state.textureUnits=re.getTextureUnits(),_.push(w),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?St.setFromArrayCamera(O):lt.setFromProjectionMatrix(At,_i,O.reversedDepth),Ht=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Ht),E=It.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let yt=S.xr.getDepthSensingMesh();yt!==null&&Qr(yt,O,-1/0,S.sortObjects)}Qr(A,O,0,S.sortObjects),E.finish(),I!==null&&I.updateLights(w.state.lightsArray),S.sortObjects===!0&&E.sort(it,Lt),Me=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Me&&Ut.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),_t===!0&&st.beginShadows();let K=w.state.shadowsArray;if(Rt.render(K,A,O),_t===!0&&st.endShadows(),(Z&&T.hasRenderPass())===!1){let yt=E.opaque,pt=E.transmissive;if(w.setupLights(),O.isArrayCamera){let vt=O.cameras;if(pt.length>0)for(let Wt=0,ee=vt.length;Wt<ee;Wt++){let we=vt[Wt];to(yt,pt,A,we)}Me&&Ut.render(A);for(let Wt=0,ee=vt.length;Wt<ee;Wt++){let we=vt[Wt];Hs(E,A,we,we.viewport)}}else pt.length>0&&to(yt,pt,A,O),Me&&Ut.render(A),Hs(E,A,O)}W!==null&&G===0&&(re.updateMultisampleRenderTarget(W),re.updateRenderTargetMipmap(W)),Z&&T.end(S),A.isScene===!0&&A.onAfterRender(S,A,O),Dt.resetDefaultState(),H=-1,q=null,_.pop(),_.length>0?(w=_[_.length-1],re.setTextureUnits(w.state.textureUnits),_t===!0&&st.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function Qr(A,O,tt,Z){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let yt=O.isArrayCamera?St:lt;if(!A.frustumCulled||A.intersectsFrustum(yt)){Z&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(At);let pt=gt.update(A),vt=A.material;vt.visible&&E.push(A,pt,vt,tt,kt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let yt=O.isArrayCamera?St:lt;if(!A.frustumCulled||A.intersectsFrustum(yt)){let pt=gt.update(A),vt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),kt.copy(pt.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(At)),Array.isArray(vt)){let Wt=pt.groups;for(let ee=0,we=Wt.length;ee<we;ee++){let Jt=Wt[ee],Te=vt[Jt.materialIndex];Te&&Te.visible&&E.push(A,pt,Te,tt,kt.z,Jt,O)}}else vt.visible&&E.push(A,pt,vt,tt,kt.z,null,O)}}}let ot=A.children;for(let yt=0,pt=ot.length;yt<pt;yt++)Qr(ot[yt],O,tt,Z)}function Hs(A,O,tt,Z){let{opaque:K,transmissive:ot,transparent:yt}=A;w.setupLightsView(tt),_t===!0&&st.setGlobalState(S.clippingPlanes,tt),Z&&Ct.viewport(Q.copy(Z)),K.length>0&&ks(K,O,tt),ot.length>0&&ks(ot,O,tt),yt.length>0&&ks(yt,O,tt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function to(A,O,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Jt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Ge(1,1,{generateMipmaps:!0,type:Jt?Ye:On,minFilter:jn,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let ot=w.state.transmissionRenderTarget[Z.id],yt=Z.viewport||Q;ot.setSize(yt.z*S.transmissionResolutionScale,yt.w*S.transmissionResolutionScale);let pt=S.getRenderTarget(),vt=S.getActiveCubeFace(),Wt=S.getActiveMipmapLevel();S.setRenderTarget(ot),S.getClearColor(U),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),Me&&Ut.render(tt);let ee=S.toneMapping;S.toneMapping=wi;let we=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),_t===!0&&st.setGlobalState(S.clippingPlanes,Z),ks(A,tt,Z),re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Te=0,on=O.length;Te<on;Te++){let Ke=O[Te],{object:Xe,geometry:Nn,material:Yt,group:Vn}=Ke;if(Yt.side===Ee&&Xe.layers.test(Z.layers)){let He=Yt.side;Yt.side=xn,Yt.needsUpdate=!0,ca(Xe,tt,Z,Nn,Yt,Vn),Yt.side=He,Yt.needsUpdate=!0,Jt=!0}}Jt===!0&&(re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot))}S.setRenderTarget(pt,vt,Wt),S.setClearColor(U,$),we!==void 0&&(Z.viewport=we),S.toneMapping=ee}function ks(A,O,tt){let Z=O.isScene===!0?O.overrideMaterial:null;for(let K=0,ot=A.length;K<ot;K++){let yt=A[K],{object:pt,geometry:vt,group:Wt}=yt,ee=yt.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),pt.layers.test(tt.layers)&&ca(pt,O,tt,vt,ee,Wt)}}function ca(A,O,tt,Z,K,ot){I!==null&&K.isNodeMaterial&&I.setObject(A,K),A.onBeforeRender(S,O,tt,Z,K,ot),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(S,O,tt,Z,A,ot),K.transparent===!0&&K.side===Ee&&K.forceSinglePass===!1?(K.side=xn,K.needsUpdate=!0,S.renderBufferDirect(tt,O,Z,K,A,ot),K.side=ss,K.needsUpdate=!0,S.renderBufferDirect(tt,O,Z,K,A,ot),K.side=Ee):S.renderBufferDirect(tt,O,Z,K,A,ot),A.onAfterRender(S,O,tt,Z,K,ot)}function eo(A){let O=0;for(let tt of A)tt.texture!==null&&O++;return O}function F(A,O,tt){O.isScene!==!0&&(O=me);let Z=Qt.get(A),K=w.state.lights,ot=w.state.shadowsArray,yt=K.state.version,pt=ct.getParameters(A,K.state,ot,O,tt,w.state.lightProbeGridArray),vt=ct.getProgramCacheKey(pt),Wt=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=D.get(A.envMap||Z.environment,ee),Z.envMapRotation=Z.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",pe),Wt=new Map,Z.programs=Wt,Z.programVariants=new Map);let we=Wt.get(vt);if(we!==void 0){if(Z.currentProgram===we&&Z.lightsStateVersion===yt)return Nt(A,pt),we}else pt.uniforms=ct.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,tt,pt),A.onBeforeCompile(pt,S),we=ct.acquireProgram(pt,vt),Wt.set(vt,we),Z.uniforms=pt.uniforms;let Jt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=st.uniform),Nt(A,pt),Z.needsLights=Ae(A),Z.lightsStateVersion=yt,Z.needsLights&&(Jt.ambientLightColor.value=K.state.ambient,Jt.sunLights.value=K.state.sun,Jt.sunLightShadows.value=K.state.sunShadow,Jt.directionalLights.value=K.state.directional,Jt.directionalLightShadows.value=K.state.directionalShadow,Jt.spotLights.value=K.state.spot,Jt.spotLightShadows.value=K.state.spotShadow,Jt.rectAreaLights.value=K.state.rectArea,Jt.ltc_1.value=K.state.rectAreaLTC1,Jt.ltc_2.value=K.state.rectAreaLTC2,Jt.pointLights.value=K.state.point,Jt.pointLightShadows.value=K.state.pointShadow,Jt.hemisphereLights.value=K.state.hemi,Jt.sunShadowMatrix.value=K.state.sunShadowMatrix,Jt.sunShadowCascade.value=K.state.sunShadowCascade,Jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Jt.spotLightMatrix.value=K.state.spotLightMatrix,Jt.spotLightMap.value=K.state.spotLightMap,Jt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=eo(w.state.lightProbeGridArray),Z.currentProgram=we,Z.uniformsList=null,we}function V(A,O,tt,Z,K){let ot=Qt.get(A),yt=ot.currentProgram.id+","+Z+","+K,pt=ot.programVariants.get(yt);return pt===void 0?(pt=F(A,O,tt),ot.programVariants.set(yt,pt)):(ot.currentProgram=pt,ot.uniformsList=null,ot.outputColorSpace=Z,ot.toneMapping=K),pt}function ht(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Fo.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Nt(A,O){let tt=Qt.get(A);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function oe(A,O,tt,Z,K){O.isScene!==!0&&(O=me),re.resetTextureUnits();let ot=O.fog,yt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,pt=W===null?S.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ce.workingColorSpace,vt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Wt=D.get(Z.envMap||yt,vt),ee=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,we=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Jt=!!tt.morphAttributes.position,Te=!!tt.morphAttributes.normal,on=!!tt.morphAttributes.color,Ke=wi;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ke=S.toneMapping);let Xe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Nn=Xe!==void 0?Xe.length:0,Yt=Qt.get(Z),Vn=w.state.lights;if(_t===!0&&(Ht===!0||A!==q)){let Qe=A===q&&Z.id===H;st.setState(Z,A,Qe)}let He=!1,dr=!1;Z.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Vn.state.version||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Wt||Z.fog===!0&&Yt.fog!==ot||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==st.numPlanes||Yt.numIntersection!==st.numIntersection)||Yt.vertexAlphas!==ee||Yt.vertexTangents!==we||Yt.morphTargets!==Jt||Yt.morphNormals!==Te||Yt.morphColors!==on||Yt.morphTargetsCount!==Nn||Yt.numLightProbeGrids!==eo(w.state.lightProbeGridArray)?He=!0:(Yt.outputColorSpace!==pt||Yt.toneMapping!==Ke)&&(dr=!0):(He=!0,Yt.__version=Z.version);let Fn=Yt.currentProgram;(He===!0||dr===!0)&&(Fn=dr===!0?V(Z,O,K,pt,Ke):F(Z,O,K),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,Fn,Yt));let wl=!1,Gs=!1,fr=!1,Ue=Fn.getUniforms(),En=Yt.uniforms;if(Ct.useProgram(Fn.program)&&(wl=!0,Gs=!0,fr=!0),Z.id!==H&&(H=Z.id,Gs=!0),wl||q!==A){Ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ue.setValue(X,"projectionMatrix",A.projectionMatrix),Ue.setValue(X,"viewMatrix",A.matrixWorldInverse);let pn=Ue.map.cameraPosition;pn!==void 0&&pn.setValue(X,he.setFromMatrixPosition(A.matrixWorld)),ze.logarithmicDepthBuffer&&Ue.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ue.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Gs=!0,fr=!0)}if(Yt.needsLights&&(Vn.state.sunShadowMap.length>0&&Ue.setValue(X,"sunShadowMap",Vn.state.sunShadowMap,re),Vn.state.directionalShadowMap.length>0&&Ue.setValue(X,"directionalShadowMap",Vn.state.directionalShadowMap,re),Vn.state.spotShadowMap.length>0&&Ue.setValue(X,"spotShadowMap",Vn.state.spotShadowMap,re),Vn.state.pointShadowMap.length>0&&Ue.setValue(X,"pointShadowMap",Vn.state.pointShadowMap,re)),K.isSkinnedMesh){Ue.setOptional(X,K,"bindMatrix"),Ue.setOptional(X,K,"bindMatrixInverse");let Qe=K.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ue.setValue(X,"boneTexture",Qe.boneTexture,re))}K.isBatchedMesh&&(Ue.setOptional(X,K,"batchingTexture"),Ue.setValue(X,"batchingTexture",K._matricesTexture,re),Ue.setOptional(X,K,"batchingIdTexture"),Ue.setValue(X,"batchingIdTexture",K._indirectTexture,re),Ue.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&Ue.setValue(X,"batchingColorTexture",K._colorsTexture,re));let Ii=tt.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&B.update(K,tt,Fn),(Gs||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Ue.setValue(X,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(En.envMapIntensity.value=O.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=rb()),Gs){if(Ue.setValue(X,"toneMappingExposure",S.toneMappingExposure),Yt.needsLights&&Gt(En,fr),ot&&Z.fog===!0&&Pt.refreshFogUniforms(En,ot),Pt.refreshMaterialUniforms(En,Z,dt,xt,w.state.transmissionRenderTarget[A.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Qe=M,pn=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Qe.textures[pn]=Zi.texture,Qe.min[pn]=Zi.boundingBox.min,Qe.max[pn]=Zi.boundingBox.max,Qe.resolution[pn]=Zi.resolution,Qe.intensity[pn]=Zi.intensity,pn++);for(let Zi in Qe)Qe[Zi].length=pn;En.probesSH.value=Qe.textures,En.probesMin.value=Qe.min,En.probesMax.value=Qe.max,En.probesResolution.value=Qe.resolution,En.probesIntensity.value=Qe.intensity}Fo.upload(X,ht(Yt),En,re)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fo.upload(X,ht(Yt),En,re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ue.setValue(X,"center",K.center),Ue.setValue(X,"modelViewMatrix",K.modelViewMatrix),Ue.setValue(X,"normalMatrix",K.normalMatrix),Ue.setValue(X,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Qe=Z.uniformsGroups;for(let pn=0,Zi=Qe.length;pn<Zi;pn++){let sf=Qe[pn];Ft.update(sf,Fn),Ft.bind(sf,Fn)}}return Fn}function Gt(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ae(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,O,tt){let Z=Qt.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Qt.get(A.texture).__webglTexture=O,Qt.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let tt=Qt.get(A);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,tt=0){W=A,k=O,G=tt;let Z=null,K=!1,ot=!1;if(A){let pt=Qt.get(A);if(pt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(X.FRAMEBUFFER,pt.__webglFramebuffer),Q.copy(A.viewport),ut.copy(A.scissor),bt=A.scissorTest,Ct.viewport(Q),Ct.scissor(ut),Ct.setScissorTest(bt),H=-1;return}else if(pt.__webglFramebuffer===void 0)re.setupRenderTarget(A);else if(pt.__hasExternalTextures)re.rebindTextures(A,Qt.get(A.texture).__webglTexture,Qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(pt.__boundDepthTexture!==ee){if(ee!==null&&Qt.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(A)}}let vt=A.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ot=!0);let Wt=Qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?Z=Wt[O][tt]:Z=Wt[O],K=!0):A.samples>0&&re.useMultisampledRTT(A)===!1?Z=Qt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?Z=Wt[tt]:Z=Wt,Q.copy(A.viewport),ut.copy(A.scissor),bt=A.scissorTest}else Q.copy(Et).multiplyScalar(dt).round(),ut.copy(Vt).multiplyScalar(dt).round(),bt=le;if(tt!==0&&(Z=P),Ct.bindFramebuffer(X.FRAMEBUFFER,Z)&&Ct.drawBuffers(A,Z),Ct.viewport(Q),Ct.scissor(ut),Ct.setScissorTest(bt),K){let pt=Qt.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,tt)}else if(ot){let pt=O;for(let vt=0;vt<A.textures.length;vt++){let Wt=Qt.get(A.textures[vt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+vt,Wt.__webglTexture,tt,pt)}}else if(A!==null&&tt!==0){let pt=Qt.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,pt.__webglTexture,tt)}H=-1};function Kt(A){let O=Qt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ze.textureFormatReadable(A.format),O.__typeReadable=ze.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,tt,Z,K,ot,yt,pt=0){if(!(A&&A.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Wt=Ct.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,vt);try{let ee=A.textures[pt],we=ee.format,Jt=ee.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+pt);let Te=Kt(ee);if(Te.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Z&&tt>=0&&tt<=A.height-K&&X.readPixels(O,tt,Z,K,wt.convert(we),wt.convert(Jt),ot)}finally{Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,O,tt,Z,K,ot,yt,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(O>=0&&O<=A.width-Z&&tt>=0&&tt<=A.height-K){let Wt=Ct.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,vt);let ee=A.textures[pt],we=ee.format,Jt=ee.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+pt);let Te=Kt(ee);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.bufferData(X.PIXEL_PACK_BUFFER,ot.byteLength,X.STREAM_READ),X.readPixels(O,tt,Z,K,wt.convert(we),wt.convert(Jt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Wt);let Ke=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ep(X,Ke,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ot),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(on),X.deleteSync(Ke),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,tt=0){let Z=Math.pow(2,-tt),K=Math.floor(A.image.width*Z),ot=Math.floor(A.image.height*Z),yt=O!==null?O.x:0,pt=O!==null?O.y:0;re.setTexture2D(A,0),Ct.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,yt,pt,K,ot),Ct.unbindTexture()},this.copyTextureToTexture=function(A,O,tt=null,Z=null,K=0,ot=0){let yt,pt,vt,Wt,ee,we,Jt,Te,on,Ke=A.isCompressedTexture?A.mipmaps[ot]:A.image;if(tt!==null)yt=tt.max.x-tt.min.x,pt=tt.max.y-tt.min.y,vt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,ee=tt.min.y,we=tt.isBox3?tt.min.z:0;else{let Ue=Math.pow(2,-K);yt=Math.floor(A.width*Ue),pt=Math.floor(A.height*Ue),A.isDataArrayTexture?vt=Ke.depth:A.isData3DTexture?vt=Math.floor(Ke.depth*Ue):vt=1,Wt=0,ee=0,we=0}Z!==null?(Jt=Z.x,Te=Z.y,on=Z.z):(Jt=0,Te=0,on=0);let Xe=wt.convert(O.format),Nn=wt.convert(O.type),Yt;O.isData3DTexture?(re.setTexture3D(O,0),Yt=X.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(re.setTexture2DArray(O,0),Yt=X.TEXTURE_2D_ARRAY):(re.setTexture2D(O,0),Yt=X.TEXTURE_2D),Ct.activeTexture(X.TEXTURE0),Ct.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,O.flipY),Ct.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ct.pixelStorei(X.UNPACK_ALIGNMENT,O.unpackAlignment);let Vn=Ct.getParameter(X.UNPACK_ROW_LENGTH),He=Ct.getParameter(X.UNPACK_IMAGE_HEIGHT),dr=Ct.getParameter(X.UNPACK_SKIP_PIXELS),Fn=Ct.getParameter(X.UNPACK_SKIP_ROWS),wl=Ct.getParameter(X.UNPACK_SKIP_IMAGES);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Ke.width),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke.height),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,Wt),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,ee),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,we);let Gs=A.isDataArrayTexture||A.isData3DTexture,fr=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Ue=Qt.get(A),En=Qt.get(O),Ii=Qt.get(Ue.__renderTarget),Qe=Qt.get(En.__renderTarget);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let pn=0;pn<vt;pn++)Gs&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get(A).__webglTexture,K,we+pn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get(O).__webglTexture,ot,on+pn)),X.blitFramebuffer(Wt,ee,Wt+yt,ee+pt,Jt,Te,Jt+yt,Te+pt,X.DEPTH_BUFFER_BIT,X.NEAREST);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Qt.has(A)){let Ue=Qt.get(A),En=Qt.get(O);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,N),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,z);for(let Ii=0;Ii<vt;Ii++)Gs?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.__webglTexture,K,we+Ii):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ue.__webglTexture,K),fr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,En.__webglTexture,ot,on+Ii):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,En.__webglTexture,ot),K!==0?X.blitFramebuffer(Wt,ee,Wt+yt,ee+pt,Jt,Te,Jt+yt,Te+pt,X.COLOR_BUFFER_BIT,X.NEAREST):fr?X.copyTexSubImage3D(Yt,ot,Jt,Te,on+Ii,Wt,ee,yt,pt):X.copyTexSubImage2D(Yt,ot,Jt,Te,Wt,ee,yt,pt);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else fr?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Yt,ot,Jt,Te,on,yt,pt,vt,Xe,Nn,Ke.data):O.isCompressedArrayTexture?X.compressedTexSubImage3D(Yt,ot,Jt,Te,on,Ke.width,Ke.height,vt,Xe,Ke.data):X.texSubImage3D(Yt,ot,Jt,Te,on,yt,pt,vt,Xe,Nn,Ke):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ot,Jt,Te,yt,pt,Xe,Nn,Ke.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ot,Jt,Te,Ke.width,Ke.height,Xe,Ke.data):X.texSubImage2D(X.TEXTURE_2D,ot,Jt,Te,yt,pt,Xe,Nn,Ke);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Vn),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,He),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,dr),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,Fn),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,wl),ot===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&X.generateMipmap(Yt),Ct.unbindTexture()},this.initRenderTarget=function(A){Qt.get(A).__webglFramebuffer===void 0&&re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){k=0,G=0,W=null,Ct.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Dh=class extends se{constructor(t,e={}){super(t),this.isWater=!0;let n=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,o=e.clipBias!==void 0?e.clipBias:0,a=e.alpha!==void 0?e.alpha:1,c=e.time!==void 0?e.time:0,l=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new L(.70707,.70707,0),d=new Tt(e.sunColor!==void 0?e.sunColor:16777215),u=new Tt(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new L(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,y=e.side!==void 0?e.side:ss,g=e.fog!==void 0?e.fog:!1,m=new li,x=new L,b=new L,M=new L,E=new ue,w=new L(0,0,-1),v=new Ne,_=new L,T=new L,S=new Ne,C=new ue,I=new mn,P=new Ge(s,r,{type:Ye}),N={name:"MirrorShader",uniforms:os.merge([Ot.fog,Ot.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new ue},sunColor:{value:new Tt(8355711)},sunDirection:{value:new L(.70707,.70707,0)},eye:{value:new L},waterColor:{value:new Tt(5592405)}}]),vertexShader:`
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
				}`},z=new Fe({name:N.name,uniforms:os.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,transparent:a<1,lights:!0,side:y,fog:g});z.uniforms.mirrorSampler.value=P.texture,z.uniforms.textureMatrix.value=C,z.uniforms.alpha.value=a,z.uniforms.time.value=c,z.uniforms.normalSampler.value=l,z.uniforms.sunColor.value=d,z.uniforms.waterColor.value=u,z.uniforms.sunDirection.value=h,z.uniforms.distortionScale.value=p,z.uniforms.eye.value=f,n.material=z,n.onBeforeRender=function(k,G,W){if(b.setFromMatrixPosition(n.matrixWorld),M.setFromMatrixPosition(W.matrixWorld),E.extractRotation(n.matrixWorld),x.set(0,0,1),x.applyMatrix4(E),_.subVectors(b,M),_.dot(x)>0)return;_.reflect(x).negate(),_.add(b),E.extractRotation(W.matrixWorld),w.set(0,0,-1),w.applyMatrix4(E),w.add(M),T.subVectors(b,w),T.reflect(x).negate(),T.add(b),I.position.copy(_),I.up.set(0,1,0),I.up.applyMatrix4(E),I.up.reflect(x),I.lookAt(T),I.far=W.far,I.updateMatrixWorld(),I.projectionMatrix.copy(W.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(I.projectionMatrix),C.multiply(I.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(x,b),m.applyMatrix4(I.matrixWorldInverse),v.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let H=I.projectionMatrix;S.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],S.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],S.z=-1,S.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(S)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-o,H.elements[14]=v.w,f.setFromMatrixPosition(W.matrixWorld);let q=k.getRenderTarget(),Q=k.xr.enabled,ut=k.shadowMap.autoUpdate;n.visible=!1,k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(P),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(G,I),n.visible=!0,k.xr.enabled=Q,k.shadowMap.autoUpdate=ut,k.setRenderTarget(q);let bt=W.viewport;bt!==void 0&&k.state.viewport(bt)},this.dispose=()=>{super.dispose(),P.dispose(),n.material.dispose()}}};var kr={};Hg(kr,{R:()=>Ln,ROAD_W:()=>an,Rp:()=>zr,SEG:()=>Or,autumn:()=>Ps,clamp:()=>pm,drive:()=>Hi,groveNoise:()=>sl,hash:()=>je,height:()=>Hn,info:()=>hd,lake:()=>vm,lakesNear:()=>Is,lerp:()=>ir,mount:()=>hs,place:()=>ym,placesNear:()=>Yn,regionName:()=>Hr,roadGrade:()=>cd,roadH:()=>cs,smooth:()=>_e,snowLine:()=>ud,treeDensity:()=>Go,treeLine:()=>sr});var ob=.5*(Math.sqrt(3)-1),nl=(3-Math.sqrt(3))/6,zo=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]),pi=new Uint8Array(512),Nh=new Uint8Array(512);function ab(i){let t=i*2654435761>>>0,e=()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,o=n[s];n[s]=n[r],n[r]=o}for(let s=0;s<512;s++)pi[s]=n[s&255],Nh[s]=pi[s]&7}ab(7);function ge(i,t){let e=(i+t)*ob,n=Math.floor(i+e),s=Math.floor(t+e),r=(n+s)*nl,o=i-n+r,a=t-s+r,c=o>a?1:0,l=1-c,h=o-c+nl,d=a-l+nl,u=o-1+2*nl,f=a-1+2*nl,p=n&255,y=s&255,g=0,m,x;return m=.5-o*o-a*a,m>0&&(x=Nh[p+pi[y]]*2,m*=m,g+=m*m*(zo[x]*o+zo[x+1]*a)),m=.5-h*h-d*d,m>0&&(x=Nh[p+c+pi[y+l]]*2,m*=m,g+=m*m*(zo[x]*h+zo[x+1]*d)),m=.5-u*u-f*f,m>0&&(x=Nh[p+1+pi[y+1]]*2,m*=m,g+=m*m*(zo[x]*u+zo[x+1]*f)),70*g}function Fh(i,t,e=5,n=2.03,s=.5){let r=1,o=1,a=0,c=0;for(let l=0;l<e;l++)a+=r*ge(i*o+l*17.3,t*o-l*9.1),c+=r,r*=s,o*=n;return a/c}function rd(i,t,e=6){let n=.5,s=1,r=0,o=1,a=0;for(let c=0;c<e;c++){let l=ge(i*s+c*31.7,t*s+c*7.7),h=1.09-Math.sqrt(l*l+.0081);h*=h,h*=o,o=Math.min(1,h*2),r+=h*n,a+=n,n*=.5,s*=2.1}return r/a}var nr=(i,t=0)=>ge(i,t*13.37+.5),_e=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ir=(i,t,e)=>i+(t-i)*e,pm=(i,t,e)=>Math.min(e,Math.max(t,i));function je(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function nn(i){let t=i*2654435761+1>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Ho=[0,0,0],il=new Float32Array(256);{let i=99991;for(let t=0;t<256;t++)i=Math.imul(i^i>>>13,1274126177)>>>0,il[t]=(i&65535)/65535,i+=7919*(t+1)}function lb(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=e&255,a=n&255,c=s*s*s*(s*(s*6-15)+10),l=r*r*r*(r*(r*6-15)+10),h=30*s*s*(s*(s-2)+1),d=30*r*r*(r*(r-2)+1),u=o+1&255,f=a+1&255,p=il[pi[o+pi[a]]],y=il[pi[u+pi[a]]],g=il[pi[o+pi[f]]],m=il[pi[u+pi[f]]],x=y-p,b=g-p,M=p-y-g+m;Ho[0]=p+x*c+b*l+M*c*l,Ho[1]=h*(x+M*l),Ho[2]=d*(b+M*c)}function mm(i,t,e=8){let n=0,s=1,r=0,o=0,a=0;for(let c=0;c<e;c++){lb(i,t),r+=Ho[1]*.62,o+=Ho[2]*.62,n+=s*Ho[0]/(1+r*r+o*o),a+=s,s*=.5;let l=(i*.8-t*.6)*2.02;t=(i*.6+t*.8)*2.02,i=l}return n/a*1.38}var an=7.4,Or=650,hs=i=>_e(-.45,.55,nr(i/7e3,1)),Ps=i=>_e(.1,.6,nr(i/3100+40,9)),cb=i=>.18+.82*_e(.15,.8,hs(i));function Ln(i){return 190*nr(i/2300,2)+cb(i)*(34*Math.sin(i/150)+15*Math.sin(i/73+2)+4*nr(i/140,3))}var zr=i=>Ln(i+.5)-Ln(i-.5);function cs(i){let t=hs(i);return 30+45*nr(i/3200,3)+t*(110+35*nr(i/1600,4))+3*nr(i/300,5)}var cd=i=>cs(i+1)-cs(i-1),ld=900,od=new Map,gm=["Raven","Silver","Loon","Mirror","Cedar","Kestrel","Glass","Moose","Hollow","Fern","Granite","Otter","Echo","Quiet","Bluebell","Larch","Amber","Heron","Willow","Frost"];function vm(i){if(od.has(i))return od.get(i);let t=nn(i*7919+13),e=null;if(t()<.62&&i!==0){let n=i*ld+150+t()*600,s=55+t()*110,r=t()<.5?-1:1,o=s+55+t()*80;for(let c=0;c<8;c++){let l=Ln(n)+r*o,h=1e9;for(let d=-s-80;d<=s+80;d+=10)h=Math.min(h,Math.hypot(Ln(n+d)-l,d));if(h>s+50)break;o+=25}let a=1e9;for(let c=-s-170;c<=s+170;c+=10)a=Math.min(a,cs(n+c));e={k:i,zc:n,xc:Ln(n)+r*o,rad:s,side:r,level:a-1.6-t()*2,name:gm[(i*7+3&2147483647)%gm.length]+" Lake",id:"L"+i}}return od.set(i,e),e}function Is(i,t){let e=[];for(let n=Math.floor((i-t)/ld)-1;n<=Math.floor((i+t)/ld)+1;n++){let s=vm(n);s&&Math.abs(s.zc-i)<t+s.rad&&e.push(s)}return e}var ad=new Map,ko=["Cedar","Juniper","Larch","Aspen","Granite","Silver","Raven","Elk","Wolf","Bear","Owl","Fern","Moss","Cinder","Frost","Amber","Echo","Lone","Bighorn","Marmot","Thistle","Copper","Wren","Spruce"],xm=["Bend","Ridge","Point","Overlook","Meadow","Basin","Narrows","Gap","Flats","Bluff","Knoll","Hollow"];function ym(i){if(ad.has(i))return ad.get(i);let t=nn(i*104729+7),e=null,n=(i%4+4)%4,s=i*Or+325,r,o=t()<.5?-1:1;if(n===0)r="outpost",o=1;else if(n===2)r="camp",s+=(t()-.5)*200;else{r="view",s+=(t()-.5)*220;let f=Is(s,300).find(p=>Math.abs(p.zc-s)<300);f&&(s=f.zc,o=f.side)}i===0&&(s=260);let a=zr(s),c=Math.hypot(a,1),l=1/c,h=-a/c,d=an/2+(r==="outpost"?15:10),u=r==="outpost"?ko[(i*5+11&2147483647)%ko.length]+" Outpost":ko[(i*13+5&2147483647)%ko.length]+" "+(r==="camp"?"Camp":xm[(i*3+1&2147483647)%xm.length]);return e={k:i,id:"P"+i,type:r,side:o,z:s+h*o*d,x:Ln(s)+l*o*d,rz:s,y:cs(s),name:u,yaw:Math.atan2(a,1),nx:l*o,nz:h*o,ob:Math.atan2(l*o,h*o),outpostIndex:r==="outpost"?i/4:null},ad.set(i,e),e}function Yn(i,t){let e=[];for(let n=Math.floor((i-t)/Or)-1;n<=Math.floor((i+t)/Or)+1;n++){let s=ym(n);Math.abs(s.rz-i)<t&&e.push(s)}return e}var hd={d:0,side:0,zr:0,base:0,lake:null,m:0,slopeHint:0};function Hn(i,t,e=hd){let n=t;for(let x=0;x<2;x++){let b=zr(n),M=i-Ln(n);n=n+(M*b+(t-n))/(1+b*b)}let s=i-Ln(n),r=Math.hypot(s,t-n),o=cs(n),a=hs(t),c=i+130*ge(i/900+5,t/900),l=t+130*ge(i/900,t/900-9),h=Fh(i/420,t/420,3)*30+Fh(i/95,t/95,4)*6,d=_e(25,750,r)*(30+130*a),u=rd(c/1250+3,l/1250,e.far?3:5),f=mm(c/760,l/760,e.far?5:8)*.62+u*.55,p=rd(c/2600,l/2600,3),y=f*(.35+.95*p)*(90+640*a)*_e(45,900,r),g=o+h*_e(14,170,r)+d+y,m=ir(o-.3,g,_e(an/2+2,an/2+36,r));e.lake=null;for(let x of Is(t,260)){let b=Math.hypot(i-x.xc,t-x.zc)+16*ge(i/55,t/55);if(b<x.rad+130){let M=b<x.rad?x.level+.4-9*(1-(b/x.rad)**2):x.level+.4+(b-x.rad)*.05;m=ir(M,m,_e(x.rad-2,x.rad+130,b)),b>=x.rad&&(m=Math.max(m,x.level+.25)),r<45&&(m=ir(o-.3,m,_e(an/2+2,an/2+34,r))),b<x.rad+30&&(e.lake=x)}}for(let x of Yn(t,60)){let b=Math.hypot(i-x.x,t-x.z);b<34&&(m=ir(m,x.y-.2,1-_e(16,34,b)))}return r<24&&(m=ir(o-.3,m,_e(an/2+1.7,an/2+15,r))),e.d=r,e.side=Math.sign(s),e.zr=n,e.base=o,e.m=a,m}function Hi(i,t,e=hd){let n=Hn(i,t,e);return e.d<an/2+1.6?ir(e.base+.06,Math.max(n,e.base-.22),_e(an/2,an/2+1.6,e.d)):n}function Go(i,t){return _e(-.32,.02,Fh(i/300,t/300,3)+.1)*(.35+.65*_e(-.55,.1,ge(i/48,t/48)))}var sl=(i,t)=>ge(i/170+31,t/170-12)*.75+ge(i/38,t/38+4)*.25,ud=(i,t)=>430+60*ge(i/260,t/260)+25*ge(i/60,t/60),sr=(i,t)=>345+40*ge(i/190,t/190)+14*ge(i/45,t/45);function Hr(i){let t=hs(i),e=Ps(i),n=Math.floor(i/3e3),s=ko[(n*17+3&2147483647)%ko.length];return t>.7?s+" High Pass":t>.35?s+" Foothills":s+(e>.5?" Aspen Valley":" Pine Flats")}function Gi(i,t,e){let n=nn(e),s=new Float32Array(t*t);for(let o=0;o<s.length;o++)s[o]=n();let r=new Float32Array(i*i);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let c=a/i*t,l=o/i*t,h=Math.floor(c),d=Math.floor(l),u=c-h,f=l-d;u=u*u*(3-2*u),f=f*f*(3-2*f);let p=s[d%t*t+h%t],y=s[d%t*t+(h+1)%t],g=s[(d+1)%t*t+h%t],m=s[(d+1)%t*t+(h+1)%t];r[o*i+a]=p+(y-p)*u+(g+(m-g)*u-(p+(y-p)*u))*f}return r}function ki(i,t,e,n,s=.5){let r=new Float32Array(i*i),o=1,a=0;for(let c=0;c<e;c++){let l=Gi(i,t<<c,n+c*101);for(let h=0;h<r.length;h++)r[h]+=l[h]*o;a+=o,o*=s}for(let c=0;c<r.length;c++)r[c]/=a;return r}function dd(i,t,e){let n=nn(e),s=[];for(let d=0;d<t;d++)s.push([n()*i,n()*i]);let r=new Float32Array(i*i),o=new Float32Array(i*i),a=Math.max(1,Math.floor(Math.sqrt(t/2))),c=i/a,l=Array.from({length:a*a},()=>[]);for(let d of s)l[Math.min(a-1,d[1]/c|0)*a+Math.min(a-1,d[0]/c|0)].push(d);let h=a<5?null:2;for(let d=0;d<i;d++)for(let u=0;u<i;u++){let f=1e9,p=1e9,y=u/c|0,g=d/c|0,m=x=>{let b=Math.abs(u-x[0]),M=Math.abs(d-x[1]);b=Math.min(b,i-b),M=Math.min(M,i-M);let E=b*b+M*M;E<f?(p=f,f=E):E<p&&(p=E)};if(h===null)for(let x of s)m(x);else for(let x=-h;x<=h;x++)for(let b=-h;b<=h;b++)for(let M of l[(g+x+a)%a*a+(y+b+a)%a])m(M);r[d*i+u]=Math.sqrt(f),o[d*i+u]=Math.sqrt(p)}return{f1:r,f2:o}}function us(i,t,e){let n=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let o=i[s*t+(r-1+t)%t],a=i[s*t+(r+1)%t],c=i[(s-1+t)%t*t+r],l=i[(s+1)%t*t+r],h=(o-a)*e,d=(c-l)*e,u=1,f=Math.hypot(h,d,u);h/=f,d/=f,u/=f;let p=(s*t+r)*4;n[p]=(h*.5+.5)*255,n[p+1]=(d*.5+.5)*255,n[p+2]=(u*.5+.5)*255,n[p+3]=255}return n}function sn(i,t,e,n=8){let s=new hi(i,t,t,yn);return s.wrapS=s.wrapT=Jn,s.generateMipmaps=!0,s.minFilter=jn,s.magFilter=ln,s.anisotropy=n,e&&(s.colorSpace=qe),s.needsUpdate=!0,s}var Ls=(i,t)=>{let e=new Uint8Array(t*t*4);for(let n=0;n<t*t;n++){let s=Math.max(0,Math.min(255,i[n]*255));e[n*4]=e[n*4+1]=e[n*4+2]=s,e[n*4+3]=255}return e};function _m(i=512){let t=ki(i,4,5,11),e=Gi(i,128,12),n=Gi(i,256,13),s=dd(i,14,14),r=ki(i,3,3,15),o=new Float32Array(i*i),a=new Uint8Array(i*i*4),c=new Float32Array(i*i),l=new Float32Array(i*i);for(let h=0;h<i*i;h++){let d=Math.max(0,1-(s.f2[h]-s.f1[h])/1.1)*(t[h]>.62?1:0),u=n[h]>.78?(n[h]-.78)*1.6:0,f=Math.max(0,Math.min(1,(r[h]-.56)/.14));o[h]=e[h]*.5+n[h]*.5+u-d*1.5;let p=.13+t[h]*.06+n[h]*.05+u*.25-d*.07-f*.04;a[h*4]=p*255,a[h*4+1]=p*252,a[h*4+2]=p*246,a[h*4+3]=255,c[h]=.8+e[h]*.15-f*.05-u*.1,l[h]=1-d*.7-(1-n[h])*.15}return{map:sn(a,i,!0),normalMap:sn(us(o,i,2.2),i),roughnessMap:sn(Ls(c,i),i),aoMap:sn(Ls(l,i),i)}}function Mm(i=512){let t=ki(i,16,5,21),e=Gi(i,192,22),n=dd(i,120,23),s=new Float32Array(i*i),r=new Float32Array(i*i),o=new Float32Array(i*i);for(let a=0;a<i*i;a++){let c=Math.max(0,1-n.f1[a]/5);s[a]=t[a]*.7+e[a]*.3+c*.4,r[a]=.93+e[a]*.07-c*.06,o[a]=.75+s[a]*.25}return{normalMap:sn(us(s,i,2),i),roughnessMap:sn(Ls(r,i),i),aoMap:sn(Ls(o,i),i)}}function hb(i,t){let e=nn(t),n=new Float32Array(i*i);for(let s=0;s<i*i/34;s++){let r=(2+Math.pow(e(),3)*9)*i/512,o=e()*i,a=e()*i,c=e()*3.14,l=.6+e()*.4,h=.35+e()*.65,d=Math.cos(c),u=Math.sin(c),f=Math.ceil(r);for(let p=-f;p<=f;p++)for(let y=-f;y<=f;y++){let g=(y*d+p*u)/r,m=(-y*u+p*d)/(r*l),x=g*g*g*g+m*m*m*m+g*g*m*m;if(x>1)continue;let b=(((a|0)+p)%i+i)%i*i+(((o|0)+y)%i+i)%i;n[b]=h*(.55+.45*Math.sqrt(1-x))}}return n}function bm(i=512){let t=h=>{let d=Float32Array.from(h).sort(),u=d[d.length*.02|0],f=d[d.length*.98|0];return h.map(p=>Math.max(0,Math.min(1,(p-u)/(f-u))))},e=ki(i,64,3,201,.75),n=ki(i,8,6,202,.55),s=ki(i,3,4,204),r=hb(i,203),o=t(e),a=t(n),c=t(s),l=new Uint8Array(i*i*4);for(let h=0;h<i*i;h++)l[h*4]=o[h]*255,l[h*4+1]=a[h]*255,l[h*4+2]=r[h]*255,l[h*4+3]=c[h]*255;return sn(l,i)}function Sm(i=256){let t=ki(i,5,7,31,.6),e=dd(i,26,32),n=Gi(i,96,33),s=new Float32Array(i*i),r=new Uint8Array(i*i*4),o=new Float32Array(i*i),a=new Float32Array(i*i);for(let c=0;c<i*i;c++){let l=Math.max(0,1-(e.f2[c]-e.f1[c])/2.5)*(t[c]>.5?1:.25);s[c]=t[c]*1.3+n[c]*.25-l*.12;let h=.26+t[c]*.24-l*.03,d=n[c]>.78?.08:0;r[c*4]=(h+d*.6)*255,r[c*4+1]=(h*.97+d)*255,r[c*4+2]=h*.92*255,r[c*4+3]=255,o[c]=.75+n[c]*.2,a[c]=1-l*.3}return{map:sn(r,i,!0),normalMap:sn(us(s,i,4),i),roughnessMap:sn(Ls(o,i),i),aoMap:sn(Ls(a,i),i)}}function wm(i=256){let t=new Float32Array(i*i),e=ki(i,8,4,41),n=Gi(i,32,42),s=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=r*i+o,c=n[(r>>3)%i*i+o];t[a]=Math.pow(Math.abs(Math.sin(o/i*Math.PI*14+c*6)),.5)*.7+e[a]*.4;let l=.28+t[a]*.2;s[a*4]=l*255,s[a*4+1]=l*210,s[a*4+2]=l*170,s[a*4+3]=255}return{map:sn(s,i,!0),normalMap:sn(us(t,i,5),i)}}function Uh(i=256){let t=Gi(i,64,51),e=Gi(i,24,52),n=new Float32Array(i*i);for(let s=0;s<i*i;s++)n[s]=t[s]*.7+e[s]*.3;return sn(us(n,i,.6),i)}function Em(i=256){let t=new Float32Array(i*i),e=Gi(i,64,61),n=new Float32Array(i*i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=s*i+r,a=r%32/32,c=s/i,l=Math.floor(r/32)%2*.5,h=(c*4+l)%1,d=a<.18||h<.12||Math.abs(c-.5)<.04?0:1;t[o]=d*.8+e[o]*.2,n[o]=.55+d*.45}return{normalMap:sn(us(t,i,6),i),aoMap:sn(Ls(n,i),i)}}function Tm(i=256){let t=new Uint8Array(i*i*4),e=new Float32Array(i*i),n=new Float32Array(i*i),s=Gi(i,128,71);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=r*i+o,c=o%32,l=r%32,h=c<2||l<2,d=c%8===4,u=h?.75:d?.55:.05+s[a]*.05;t[a*4]=u*180,t[a*4+1]=u*200,t[a*4+2]=(h?.75:u+.12)*255,t[a*4+3]=255,e[a]=h?0:1,n[a]=h?.6:.15+s[a]*.1}return{map:sn(t,i,!0),normalMap:sn(us(e,i,1.5),i),roughnessMap:sn(Ls(n,i),i)}}function Am(i=256){let t=ki(i,8,5,81,.55);return sn(us(t,i,9),i)}function Bh(i=128){let t=new Float32Array(i*i);for(let e=0;e<i;e++)for(let n=0;n<i;n++)t[e*i+n]=Math.sin(n*1.6)*Math.sin(e*1.6)*.5+.5;return sn(us(t,i,1.2),i)}function Rm(i=64,t=2){let e=new Uint8Array(i*i*4);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=Math.hypot(r-i/2+.5,s-i/2+.5)/(i/2),a=Math.max(0,1-o),c=(s*i+r)*4;e[c]=e[c+1]=e[c+2]=255,e[c+3]=Math.pow(a,t)*255}let n=new hi(e,i,i,yn);return n.needsUpdate=!0,n.generateMipmaps=!0,n.minFilter=jn,n}function Cm(i=128){let t=new Uint8Array(i*i*4);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/i-.5)*2,o=(n/i-.5)*2,a=Math.pow(Math.pow(Math.abs(r),4)+Math.pow(Math.abs(o),4),.25),c=Math.max(0,1-a),l=(n*i+s)*4;t[l]=t[l+1]=t[l+2]=0,t[l+3]=Math.min(255,Math.pow(c,.8)*330)}let e=new hi(t,i,i,yn);return e.needsUpdate=!0,e}function Pm(i=512){let t=ki(i,4,4,301),e=Gi(i,64,302),n=ki(i,3,3,303),s=new Float32Array(i*i),r=new Uint8Array(i*i*4),o=new Float32Array(i*i);for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=a*i+c,h=t[a*2%i*i+(c>>1)%i]*60,d=.5+.5*Math.sin(a*10/i*Math.PI*2+h*.35+5*n[a*i+(c>>2)%i]),u=e[a*8%i*i+(c>>2)%i],f=e[a*4%i*i+(c>>3)%i],p=.7+d*.16+(f-.5)*.22-Math.max(0,u-.72)*.75;s[l]=p,o[l]=.62-d*.1+(u-.5)*.12,r[l*4]=Math.min(255,p*255),r[l*4+1]=Math.min(255,Math.pow(p,1.22)*250),r[l*4+2]=Math.min(255,Math.pow(p,1.6)*240),r[l*4+3]=255}return{map:sn(r,i,!0),normalMap:sn(us(s,i,1.4),i),roughnessMap:sn(Ls(o,i),i)}}function rl(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Xn(s);return n&&(r.colorSpace=qe),r.wrapS=r.wrapT=Jn,r.anisotropy=8,r}function Im(){return rl(512,1024,(i,t,e)=>{i.fillStyle="#b7a78a",i.fillRect(0,0,t,e);let n=["#7c2f1c","#22252a","#c2612e","#51604c","#8a6a3c"],s=26,r=0;for(;s<e-30;){let o=r%4,a=n[r%5],c=[70,16,96,26][o];if(i.fillStyle=a,o===0)for(let l=-20;l<t;l+=64)i.beginPath(),i.moveTo(l,s+35),i.lineTo(l+32,s),i.lineTo(l+64,s+35),i.lineTo(l+32,s+70),i.fill(),i.save(),i.fillStyle="#d8c9ab",i.beginPath(),i.moveTo(l+18,s+35),i.lineTo(l+32,s+20),i.lineTo(l+46,s+35),i.lineTo(l+32,s+50),i.fill(),i.restore();else if(o===2){i.fillRect(0,s,t,c),i.fillStyle="#d8c9ab";for(let l=8;l<t;l+=48)i.fillRect(l+12,s+14,8,68),i.fillRect(l,s+30,32,8),i.fillRect(l,s+58,32,8)}else i.fillRect(0,s,t,c);s+=c+14,r++}for(let o=0;o<26e3;o++)i.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,245,225"},${Math.random()*.13})`,i.fillRect(Math.random()*t,Math.random()*e,5,1.5)})}function pd(i,t,e,n,s){let r=new Uint8Array(t*e*4);for(let f=0;f<e;f++)r.set(i.subarray((e-1-f)*t*4,(e-f)*t*4),f*t*4);for(let f=0;f<r.length;f+=4)r[f+3]<12&&(r[f]=s[0],r[f+1]=s[1],r[f+2]=s[2]);let o=(f,p)=>{let y=0;for(let g=3;g<f.length;g+=4)f[g]*p>n*255&&y++;return y/(f.length/4)},a=o(r,1),c=[{data:r,width:t,height:e}],l=r,h=t,d=e;for(;h>1||d>1;){let f=Math.max(1,h>>1),p=Math.max(1,d>>1),y=new Uint8Array(f*p*4);for(let b=0;b<p;b++)for(let M=0;M<f;M++){let E=0,w=0,v=0,_=0,T=0;for(let C=0;C<2;C++)for(let I=0;I<2;I++){let P=(Math.min(d-1,b*2+C)*h+Math.min(h-1,M*2+I))*4,N=l[P+3]+1;E+=l[P]*N,w+=l[P+1]*N,v+=l[P+2]*N,_+=l[P+3],T+=N}let S=(b*f+M)*4;y[S]=E/T,y[S+1]=w/T,y[S+2]=v/T,y[S+3]=_/4}let g=new Uint8Array(y),m=.2,x=6;for(let b=0;b<12;b++){let M=(m+x)/2;o(y,M)<a?m=M:x=M}for(let b=3;b<g.length;b+=4)g[b]=Math.min(255,y[b]*x);c.push({data:g,width:f,height:p}),l=y,h=f,d=p}let u=new hi(r,t,e,yn);return u.mipmaps=c,u.generateMipmaps=!1,u.minFilter=jn,u.magFilter=ln,u.colorSpace=qe,u.anisotropy=4,u.needsUpdate=!0,u}function md(i,t){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.lineCap="round",n}var Oh=i=>`rgb(${i[0]|0},${i[1]|0},${i[2]|0})`,Lm=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function ub(i=512){let t=md(i,i),e=nn(17),n=i/2,s=[34,54,26],r=[60,88,38],o=[104,128,52],a=[84,64,46],c=(h,d,u,f,p,y)=>{let g=Math.hypot(u-h,f-d),m=(u-h)/g,x=(f-d)/g,b=g/1.7;for(let M=0;M<b;M++){let E=M/b,w=h+m*g*E,v=d+x*g*E;for(let _ of[-1,1]){let T=Math.atan2(x,m)+_*(.75+e()*.35),S=p*(.7+e()*.45)*(1-E*.35);t.strokeStyle=Oh(Lm(Lm(s,r,e()),o,Math.max(0,y+E*.55-.35+e()*.15))),t.lineWidth=1.5+e()*.7,t.beginPath(),t.moveTo(w,v),t.lineTo(w+Math.cos(T)*S,v+Math.sin(T)*S),t.stroke()}}},l=[];for(let h=i-26,d=1;h>46;h-=11+e()*5,d=-d){let u=1-h/i,f=Math.sin(Math.min(1,u*1.7+.18)*Math.PI*.5)*Math.pow(1-u,.72),p=i*.52*f*(.78+e()*.3),y=-Math.PI/2+d*(1.05-u*.35+(e()-.5)*.16);l.push([n,h,n+Math.cos(y)*p,h+Math.sin(y)*p+p*.1,u])}for(let[h,d,u,f,p]of l){t.strokeStyle=Oh(a),t.lineWidth=2.2,t.beginPath(),t.moveTo(h,d),t.lineTo(u,f),t.stroke();let y=Math.hypot(u-h,f-d);if(y>60)for(let g=.35;g<.9;g+=.2)for(let m of[-1,1]){let x=Math.atan2(f-d,u-h)+m*.7,b=y*.22*(1.15-g),M=h+(u-h)*g,E=d+(f-d)*g;c(M,E,M+Math.cos(x)*b,E+Math.sin(x)*b,11,.45+p*.2)}c(h,d,u,f,13,.15+p*.2)}return t.strokeStyle=Oh(a),t.lineWidth=5,t.beginPath(),t.moveTo(n,i),t.lineTo(n,60),t.stroke(),c(n,i*.8,n,26,13,.2),pd(t.getImageData(0,0,i,i).data,i,i,.4,[58,76,40])}function Dm(i=512,t=23,e=330,n=17){let s=md(i,i),r=nn(t),o=i/2;s.strokeStyle="rgb(92,80,62)";let a=[];for(let c=0;c<15;c++){let l=r()*6.283,h=i*(.2+r()*.24);s.lineWidth=2.4,s.beginPath(),s.moveTo(o,o);let d=o+Math.cos(l)*h,u=o+Math.sin(l)*h;s.quadraticCurveTo(o+Math.cos(l+.4)*h*.5,o+Math.sin(l+.4)*h*.5,d,u),s.stroke(),a.push([d,u],[o+Math.cos(l)*h*.55,o+Math.sin(l)*h*.55])}for(let c=0;c<e;c++){let l=a[r()*a.length|0],h=Math.pow(r(),.7)*i*.16,d=r()*6.283,u=l[0]+Math.cos(d)*h,f=l[1]+Math.sin(d)*h;if(Math.hypot(u-o,f-o)>i*.47)continue;let p=n*(.6+r()*.6),y=.5+.5*(c/e)*(.7+r()*.5);s.save(),s.translate(u,f),s.rotate(r()*6.283),s.scale(1,.55+r()*.45),s.fillStyle=Oh([205*y,205*y,200*y]),s.beginPath(),s.moveTo(p*.75,0),s.quadraticCurveTo(p*.35,p*.75,-p*.5,p*.25),s.quadraticCurveTo(-p*.6,0,-p*.5,-p*.25),s.quadraticCurveTo(p*.35,-p*.75,p*.75,0),s.fill(),s.strokeStyle=`rgba(255,255,240,${.25*y})`,s.lineWidth=1,s.beginPath(),s.moveTo(-p*.5,0),s.lineTo(p*.7,0),s.stroke(),s.restore()}return pd(s.getImageData(0,0,i,i).data,i,i,.4,[150,150,145])}var Vo=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),this.c.push(r[0],r[1],r[2]),this.p.length/3-1}geo(){let t=new ce;return t.setAttribute("position",new zt(this.p,3)),t.setAttribute("normal",new zt(this.n,3)),t.setAttribute("uv",new zt(this.u,2)),t.setAttribute("color",new zt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},hn=(i,t,e)=>new L(i,t,e);function Nm(i,t,e,n,s,r,o=1){let a=new Vo,c=6;for(let l=0;l<=c;l++){let h=l/c,d=h*i,u=t+(e-t)*Math.pow(h,.8)+(l===0?t*.45:0),f=Math.sin(h*2.4)*s;for(let p=0;p<=n;p++){let y=p/n*6.2832,g=hn(Math.cos(y),.05,Math.sin(y));a.v(hn(f+g.x*u,d-.25,g.z*u),g,p/n*1,d*.22*o,r(h))}}for(let l=0;l<c;l++)for(let h=0;h<n;h++){let d=l*(n+1)+h;a.i.push(d,d+n+1,d+1,d+1,d+n+1,d+n+2)}return a.geo()}function gd(i,t){let e=nn(i*97+5),n=new Vo,s=12.5,r=.82+e()*.4,o=t?.85:.4,a=t?5:7,c=1.1+e()*1.2,l=0;for(let d=c;d<s-.35;d+=o*(1-d/s*.45)){let u=(d-c)/(s-c),f=(2.55*Math.pow(1-u,.78)*r+.28)*(t?1.12:1);l+=1.1+e();let p=u>.85?4:a;for(let y=0;y<p;y++){if(e()<.07&&u<.8)continue;let g=l+y/p*6.2832+(e()-.5)*.5,m=f*(.72+e()*.42),x=Math.min(m*(t?1:.82),1.9)*.5+.1,b=hn(Math.cos(g),0,Math.sin(g)),M=hn(-b.z,0,b.x),E=-.3+u*.95+(e()-.5)*.18,w=d+(e()-.5)*o*.6,v=t?1:2,_=[],T=.85+e()*.3;for(let S=0;S<=v;S++){let C=S/v,I=m*C,P=w+Math.sin(E)*I-.16*m*C*C+(C>.6?.05*m:0);for(let N of[-1,0,1]){let z=b.clone().multiplyScalar(I*Math.cos(E)).addScaledVector(M,N*x);z.y=P-Math.abs(N)*x*.38;let k=hn(z.x*.55/Math.max(f,.6),.62+u*.2,z.z*.55/Math.max(f,.6)).addScaledVector(M,N*.28).normalize(),G=Math.min(1,C*.8+Math.abs(N)*.25),W=(.34+.66*G)*(.68+.32*u)*T;_.push(n.v(z,k,.5+N*.5,C,[W,W,W*.98]))}}for(let S=0;S<v;S++)for(let C=0;C<2;C++){let I=S*3+C;n.i.push(_[I],_[I+1],_[I+3],_[I+1],_[I+4],_[I+3])}}}for(let d=0;d<3;d++){let u=d*1.047,f=hn(Math.cos(u),0,Math.sin(u)),p=hn(0,1,0),y=[1,1,1],g=.24,m=n.v(hn(-f.x*g,s-1,-f.z*g),p,.2,.3,y),x=n.v(hn(f.x*g,s-1,f.z*g),p,.8,.3,y),b=n.v(hn(-f.x*g,s+.45,-f.z*g),p,.2,1,y),M=n.v(hn(f.x*g,s+.45,f.z*g),p,.8,1,y);n.i.push(m,x,b,x,M,b)}let h=Nm(s-.4,.23,.03,t?5:9,.05,d=>{let u=.75-d*.35;return[u*.62,u*.66,u*.7]});return{fol:n.geo(),trunk:h,H:s+.5,R:3.1}}function Fm(i,t){let e=nn(i*131+9),n=new Vo,s=10.5,r=3.4,o=t?34:110,a=[];for(let l=0;l<7;l++){let h=l/6,d=e()*6.28;a.push([Math.cos(d)*.75*(1-h*.5),r+.9+h*5.4,Math.sin(d)*.75*(1-h*.5),1.55-Math.abs(h-.35)*.95])}for(let l=0;l<o;l++){let h=a[l%7],d=hn(e()-.5,e()-.42,e()-.5).normalize(),u=h[3]*(.55+.45*Math.sqrt(e())),f=hn(h[0]+d.x*u,h[1]+d.y*u*.95,h[2]+d.z*u),p=(t?1.25:.72)*(.75+e()*.5),y=hn(e()-.5,(e()-.5)*.7,e()-.5).normalize(),g=hn(e()-.5,e()+.3,e()-.5).cross(y).normalize(),m=hn(f.x,(f.y-6.3)*.55,f.z).normalize(),x=hn(m.x*.8,m.y*.7+.42,m.z*.8).normalize(),b=(.42+.58*Math.min(1,u/h[3]))*(.72+.28*(f.y-r)/6)*(.85+e()*.3),M=[b,b,b],E=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([w,v])=>n.v(f.clone().addScaledVector(y,w*p).addScaledVector(g,v*p),x,w*.5+.5,v*.5+.5,M));n.i.push(E[0],E[1],E[2],E[1],E[3],E[2])}let c=Nm(s-1.2,.15,.03,t?5:8,.16,l=>[1,1,1],1.4);return{fol:n.geo(),trunk:c,H:s,R:2.7}}function Um(i){let t=nn(i*53+3),e=new Vo;for(let n=0;n<22;n++){let s=t()*6.28,r=Math.sqrt(t())*.65,o=hn(Math.cos(s)*r,.18+t()*.6*(1-r*.7),Math.sin(s)*r),a=.3+t()*.16,c=hn(Math.cos(s*3.1),(t()-.5)*.5,Math.sin(s*3.1)).normalize(),l=hn((t()-.5)*.8,1,(t()-.5)*.8).cross(c).cross(c).negate().normalize(),h=hn(o.x,.7,o.z).normalize(),d=(.4+.6*Math.min(1,o.y/.7))*(.85+t()*.3),u=[d,d,d],f=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([p,y])=>e.v(o.clone().addScaledVector(c,p*a).addScaledVector(l,y*a),h,p*.5+.5,y*.5+.5,u));e.i.push(f[0],f[1],f[2],f[1],f[3],f[2])}return e.geo()}function db(i=256){let t=md(i,i),e=nn(77);t.fillStyle="rgb(196,192,176)",t.fillRect(0,0,i,i);for(let s=0;s<2600;s++){let r=170+e()*50;t.fillStyle=`rgba(${r},${r-4},${r-20},.35)`,t.fillRect(e()*i,e()*i,10+e()*30,1+e()*2)}for(let s=0;s<46;s++){t.fillStyle=`rgba(38,34,30,${.5+e()*.45})`;let r=e()*i,o=e()*i;t.beginPath(),t.ellipse(r,o,5+e()*22,1+e()*2.6,(e()-.5)*.2,0,7),t.fill()}let n=new Xn(t.canvas);return n.wrapS=n.wrapT=Jn,n.colorSpace=qe,n.anisotropy=4,n}var Bm=i=>({frond:ub(i),leaf:Dm(i),shrub:Dm(i>>1,41,260,11),aspenBark:db()});function Om(i,t,e,n){let a=new bs,c=e.R,l=e.H;for(let[m,x,b]of t)a.add(new se(m,new cn({map:x,vertexColors:!0,alphaTest:.35,side:Ee})));let h=new zi(-c,c,l,-.3,.1,40);h.position.set(0,0,20);let d=new Ge(256*2,512*2,{type:vn}),u=new Tt;i.getClearColor(u);let f=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(d),i.clear(),i.render(a,h);let p=new Float32Array(256*2*512*2*4);i.readRenderTargetPixels(d,0,0,256*2,512*2,p),i.setRenderTarget(null),i.setClearColor(u,f),d.dispose();let y=new Uint8Array(256*512*4),g=m=>Math.min(255,255*(m<.0031308?m*12.92:1.055*Math.pow(m,1/2.4)-.055));for(let m=0;m<512;m++)for(let x=0;x<256;x++){let b=0,M=0,E=0,w=0;for(let _=0;_<2;_++)for(let T=0;T<2;T++){let S=((m*2+_)*256*2+x*2+T)*4;p[S+3]>.01&&(b+=p[S],M+=p[S+1],E+=p[S+2],w++)}let v=((511-m)*256+x)*4;w&&(y[v]=g(b/w),y[v+1]=g(M/w),y[v+2]=g(E/w),y[v+3]=w/4*255)}return pd(y,256,512,.4,n)}var xd=`
vec3 grassAlbedo( float n1, float n2, float dry, float forest ) {
  vec3 g = mix( vec3( 0.036, 0.066, 0.010 ), vec3( 0.088, 0.120, 0.022 ), clamp( n1 * 0.9 + n2 * 0.5 - 0.2, 0.0, 1.0 ) );
  g = mix( g, vec3( 0.185, 0.140, 0.062 ), clamp( dry * ( 0.45 + n2 * 1.1 ), 0.0, 0.92 ) );
  return mix( g, vec3( 0.045, 0.058, 0.018 ), forest * 0.6 );
}`;function vd(i,t,e,n,s,r,o,a){let c=sr(i,t),l=ud(i,t),h=Go(i,t),d=an/2,u=1-_e(c-60,c+5,e),f=h*u*_e(d+3,d+12,n.d),p=Math.min(1,Math.max(0,.04+.5*ge(i/170,t/170)+.22*ge(i/31,t/31)+Ps(t)*.3+_e(c-90,c+30,e)*.35)),y=n.d<d+5?1-_e(d+1.3,d+3.6+ge(i/5,t/5)*.9,n.d):0,g=0;for(let m of Yn(t,40)){let x=Math.hypot(m.x-i,m.z-t);x<22&&(y=Math.max(y,1-_e(11,19+ge(i/7,t/7)*3,x)))}n.lake&&(g=1-_e(.25,1.5,e-n.lake.level)),r[a*4]=f,r[a*4+1]=p,r[a*4+2]=y,r[a*4+3]=g,o[a*4]=(e-l)/100,o[a*4+2]=(e-c)/100,o[a*4+3]=f*(1-_e(.75,1,s))}var Qn=256,zh=class{constructor(t,e,n){this.data=new Float32Array(Qn*Qn*4),this.tex=new hi(this.data,Qn,Qn,yn,vn),this.tex.wrapS=this.tex.wrapT=Jn,this.tex.minFilter=this.tex.magFilter=en,this.tex.needsUpdate=!0,this.cx=null,this.cz=null,this.I={},this.meshes=[];let s=[[36,e.grass*.36,.36,.01,6],[96,e.grass*.34,.46,.018,7],[214,e.grass*.3,.6,.04,8]];s.push([70,e.grass*.06,.34,.006,0]),s.forEach(([r,o,a,c,l],h)=>{let d=new Wa,u=[],f=[],p=[],y=[],g=[.17,.34,.62,0][h],m=h===3;if(m)for(let v=0;v<4;v++){let _=v*1.7+.4,T=.05+v*.05,S=Math.cos(_)*T,C=Math.sin(_)*T,I=a*(.7+je(v,77)*.6),P=u.length/3;u.push(S-.004,0,C,S+.004,0,C,S,I,C),f.push(0,1,0,0,1,0,0,1,0),p.push(.5,0,.5,0,.5,.6),y.push(P,P+1,P+2);let N=u.length/3,z=Math.cos(_*3)*.4,k=Math.sin(_*3)*.4;u.push(S,I+.004,C),f.push(z,1,k),p.push(3,1);for(let G=0;G<7;G++){let W=G/7*6.283,H=.021;u.push(S+Math.cos(W)*H,I+(Math.cos(W)*z+Math.sin(W)*k)*-H+.006,C+Math.sin(W)*H),f.push(z,1,k),p.push(2,1),y.push(N,N+1+G,N+1+(G+1)%7)}}for(let v=0;v<l;v++){let _=je(v,h*7+1)*6.283,T=Math.sqrt(je(v,h*7+2))*g,S=Math.cos(_)*T,C=Math.sin(_)*T,I=je(v,h*7+3)*6.283,P=a*(.55+je(v,h*7+4)*.75),N=P*(.2+je(v,h*7+5)*.65),z=c*(.8+je(v,9)*.5),k=u.length/3,G=Math.cos(I),W=Math.sin(I);for(let[q,Q]of h===0?[[0,1],[.4,.85],[.75,.5],[1,0]]:[[0,1],[.55,.75],[1,0]]){let ut=P*(q-.12*q*q),bt=N*q*q;for(let U of Q?[-1,1]:[0])u.push(S+G*z*Q*U-W*bt,ut,C+W*z*Q*U+G*bt),f.push(-W*.35+G*U*.25,1,G*.35+W*U*.25),p.push(je(v,6),q)}let H=h===0?3:2;for(let q=0;q<H;q++){let Q=k+q*2;q<H-1?y.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2):y.push(Q,Q+1,Q+2)}}d.setAttribute("position",new zt(u,3)),d.setAttribute("normal",new zt(f,3)),d.setAttribute("uv",new zt(p,2)),d.setIndex(y);let x=Math.round(o),b=new Float32Array(x*4);for(let v=0;v<x;v++)b[v*4]=je(v,h+40),b[v*4+1]=je(v,h+50),b[v*4+2]=je(v,h+60),b[v*4+3]=je(v,h+70);d.setAttribute("aO",new Ui(b,4)),d.instanceCount=x;let M=h===0||m?0:s[h-1][0]*.5,E=new Xt({roughness:.75,side:Ee,envMapIntensity:1});E.name="grass"+h,E.defines={USE_UV:""},E.onBeforeCompile=v=>{v.uniforms.tH={value:this.tex},v.uniforms.tG={value:n},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
          attribute vec4 aO; uniform sampler2D tH; uniform sampler2D tG; uniform float uTime; uniform float uWind; varying vec4 vGr; ${xd}
          vec4 hAt( ivec2 c ) { return texelFetch( tH, ( c % ${Qn} + ${Qn} ) % ${Qn}, 0 ); }`).replace("#include <begin_vertex>",`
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
 objectNormal = normalize( vec3( objectNormal.x, 1.1, objectNormal.z ) );`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vGr;`).replace("#include <color_fragment>","diffuseColor.rgb = vGr.rgb;").replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Gr(E,14213216,.55,0);let w=new se(d,E);w.frustumCulled=!1,w.receiveShadow=!0,t.add(w),this.meshes.push(w)})}sample(t,e){let n=(t%Qn+Qn)%Qn,s=(e%Qn+Qn)%Qn,r=(s*Qn+n)*4,o=this.I,a=Hn(t,e,o),c=an/2,l=sr(t,e),h=Go(t,e)*(1-_e(l-60,l+5,a)),d=_e(c+1.7,c+4.2+ge(t/5,e/5)*.9,o.d)*(1-h*.55)*(1-_e(l-20,l+60,a));o.lake&&(d*=_e(.35,1.3,a-o.lake.level));for(let f of Yn(e,40))d*=_e(12,19,Math.hypot(f.x-t,f.z-e));let u=Math.min(1,Math.max(0,.04+.5*ge(t/170,e/170)+.22*ge(t/31,e/31)+Ps(e)*.3+_e(l-90,l+30,a)*.35));this.data[r]=a,this.data[r+1]=d,this.data[r+2]=u,this.data[r+3]=h}update(t){let n=Math.floor(t.x/4)*4,s=Math.floor(t.z/4)*4;if(n===this.cx&&s===this.cz)return;let r=112,o=n-r,a=n+r,c=s-r,l=s+r,h=this.cx===null||Math.abs(n-this.cx)>=r||Math.abs(s-this.cz)>=r;for(let d=c;d<l;d++)for(let u=o;u<a;u++){if(!h&&u>=this.cx-r&&u<this.cx+r&&d>=this.cz-r&&d<this.cz+r){u=this.cx+r-1;continue}this.sample(u,d)}this.cx=n,this.cz=s,this.tex.needsUpdate=!0}},Hh=class{constructor(t,e,n){this.scene=t,this.mat=e,this.inner=n,this.mesh=null,this.gen=null,this.at=null}*build(t,e){let r=this.inner,o=401*84,a=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*4),h=new Float32Array(o*4),d=new Float32Array(o),u={};for(let m=0;m<84;m++){let x=r*Math.pow(9200/r,m/83);for(let b=0;b<=400;b++){let M=m*401+b,E=b/400*6.283185,w=t+Math.cos(E)*x,v=e+Math.sin(E)*x;a[M*3]=w-t,a[M*3+2]=v-e,u.far=x>2200;let _=b===400?d[M-400]:Hn(w,v,u);d[M]=_,a[M*3+1]=_-(m<6?(6-m)*4:0)-Math.max(0,x-6500)*.02,u.lake=null,vd(w,v,_,u,0,l,h,M),h[M*4+1]=1}yield}let f=[];for(let m=0;m<83;m++)for(let x=0;x<400;x++){let b=m*401+x,M=b+400+1;f.push(b,b+1,M,b+1,M+1,M)}let p=new ce;p.setAttribute("position",new Se(a,3)),p.setAttribute("aA",new Se(l,4)),p.setAttribute("aG",new Se(h,4)),p.setIndex(f),yield,p.computeVertexNormals(),yield;let y=p.attributes.normal;for(let m=0;m<o;m++)h[m*4+3]*=1-_e(.4,.62,1-y.getY(m));for(let m=0;m<84;m++){let x=m*401,b=x+400;y.setXYZ(b,y.getX(x),y.getY(x),y.getZ(x))}let g=new se(p,this.mat);g.position.set(t,0,e),g.frustumCulled=!1,g.receiveShadow=!1,this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose()),this.mesh=g,this.scene.add(g)}update(t,e){!this.gen&&(!this.at||Math.hypot(t.x-this.at.x,t.z-this.at.z)>150)&&(this.at={x:Math.round(t.x/50)*50,z:Math.round(t.z/50)*50},this.gen=this.build(this.at.x,this.at.z));let n=performance.now();for(;this.gen&&performance.now()-n<e;)this.gen.next().done&&(this.gen=null);return this.gen||!this.mesh?1:0}};var Ve={uTime:{value:0},uWind:{value:1},uSunDir:{value:new L(0,1,0)},uSunCol:{value:new Tt(1,1,1)},uSSS:{value:1},uWet:{value:0},uMapN:{value:1},uMapR:{value:1},uMapA:{value:1},uTreeFar:{value:800},uForest:{value:new Ne(0,0,100,800)}},kh={normal:[],rough:[],ao:[]};function Ds(i){return i.normalMap&&kh.normal.push([i,i.normalMap]),i.roughnessMap&&kh.rough.push([i,i.roughnessMap]),i.aoMap&&kh.ao.push([i,i.aoMap]),i}function ol(i,t){Ve[{normal:"uMapN",rough:"uMapR",ao:"uMapA"}[i]].value=t?1:0;for(let[e,n]of kh[i])e[i==="normal"?"normalMap":i==="rough"?"roughnessMap":"aoMap"]=t?n:null,e.needsUpdate=!0}var fb=ie.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \]([^;]*);/,(i,t)=>`{ float _sh = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]${t}; directLight.color *= _sh; if ( UNROLLED_LOOP_INDEX == 0 ) sssShadow = _sh; }`);function Gr(i,t,e=1,n=0){let s=i.onBeforeCompile;return i.onBeforeCompile=r=>{Object.assign(r.uniforms,Ve),r.uniforms.uSSSCol={value:new Tt(t)},r.uniforms.uSSSk={value:e},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSSSCol; uniform float uSSS; uniform float uSSSk;`).replace("#include <lights_fragment_begin>",`float sssShadow = 1.0;
`+fb).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        }`)),s&&s(r)},i.customProgramCacheKey=()=>"sss"+n+e+i.name,i}function Hm(i){let t=i.aniso,e=_m(i.tex),n=Mm(i.tex),s=Sm(256),r=wm(256);for(let S of[e,n,s,r])for(let C in S)S[C].anisotropy=t;let o=new Xt({color:16777215,roughness:1});o.name="terrain";let a=bm(i.tex);a.anisotropy=t,o.onBeforeCompile=S=>{Object.assign(S.uniforms,Ve,{tG:{value:a},tGN:{value:n.normalMap},tRN:{value:s.normalMap},tR:{value:s.map}}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aA; attribute vec4 aG; varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vA = aA; vG = aG; vWP = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vWN = normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;
      uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tRN; uniform sampler2D tR; uniform float uMapN; uniform float uMapR; uniform float uMapA; uniform float uWet; uniform float uTreeFar;
      ${xd}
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
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gAO; reflectedLight.directDiffuse *= mix( 1.0, gAO, 0.35 ); reflectedLight.indirectSpecular *= 0.35 * gAO; reflectedLight.directSpecular *= 0.6;")};let c=Ds(new Xt({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,aoMap:e.aoMap,roughness:1,normalScale:new at(.2,.2)}));c.onBeforeCompile=S=>{S.uniforms.uWet=Ve.uWet,S.uniforms.tG={value:a},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad; varying vec2 vRoad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix( roughnessFactor, 0.12 + roughnessFactor * 0.15, uWet );`)};let l=Bm(i.name==="low"?256:512),h=ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"),d=(S,C,I,P,N,z="")=>{let k=new Xt({map:S,vertexColors:!0,alphaTest:.4,side:Ee,roughness:.72});return k.name=C,k.alphaToCoverage=i.msaa>0,k.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <normal_fragment_begin>",h)},Gr(k,I,P,N)},u=d(l.frond,"needle",12111968,.55,.004),f=d(l.leaf,"leaf",16769136,1.2,.012),p=d(l.shrub,"shrub",13164640,.9,.03),y=new Xt({map:l.aspenBark,roughness:.85,vertexColors:!0}),g=(S,C)=>{let I=new Xt({map:S,alphaTest:.4,side:Ee,roughness:.9});return I.name="bb"+(C?1:0),I.alphaToCoverage=i.msaa>0,I.onBeforeCompile=P=>{Object.assign(P.uniforms,Ve);let N="vec3 bip = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz; float bfd = distance( bip.xz, uForest.xy ), bon = step( uForest.z, bfd ) * step( bfd, uForest.w ); vec2 bdd = normalize( cameraPosition.xz - bip.xz + 1e-3 ); vec3 brt = vec3( bdd.y, 0.0, -bdd.x ) * ( fract( bip.x * 3.7 ) > 0.5 ? 1.0 : -1.0 );";P.vertexShader=P.vertexShader.replace("#include <beginnormal_vertex>",N+" vec3 objectNormal = normalize( brt * ( uv.x - 0.5 ) * 2.6 + vec3( bdd.x, 0.0, bdd.y ) * 0.55 + vec3( 0.0, 0.35 + uv.y * 0.6, 0.0 ) );").replace("#include <begin_vertex>","vec3 transformed = ( brt * position.x + vec3( 0.0, position.y, 0.0 ) ) * bon;").replace("#include <common>",`#include <common>
uniform vec4 uForest;`),P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",h).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.3; reflectedLight.directDiffuse *= 0.8;`)},I},m=Ds(new Xt({map:r.map,normalMap:r.normalMap,roughness:.95,vertexColors:!0})),x=new Xt({color:16777215,roughness:.9,vertexColors:!0});x.name="rock",x.onBeforeCompile=S=>{Object.assign(S.uniforms,Ve,{tG:{value:a},tRN:{value:s.normalMap},tR:{value:s.map}}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      mat4 rm = modelMatrix;
      #ifdef USE_INSTANCING
        rm = modelMatrix * instanceMatrix;
      #endif
      vWP = ( rm * vec4( position, 1.0 ) ).xyz; vWN = mat3( rm ) * normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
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
      }`).replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vColor.r; reflectedLight.indirectSpecular *= 0.4 * vColor.r;")};let b=new Xt({color:662046,roughness:.04,metalness:0,envMapIntensity:1.2}),M=new Xt({color:7031347,roughness:.85,map:r.map,normalMap:r.normalMap}),E=new Xt({color:9080208,roughness:.35,metalness:.9}),w=new Xt({color:2369322,roughness:.5,metalness:.6}),v=new Xt({color:15328991,roughness:.6}),_=new Xt({color:16734751,roughness:.5}),T=new Xt({color:1118481,emissive:16767392,emissiveIntensity:3});return{terrain:o,road:c,needle:u,leafCard:f,shrub:p,aspenBark:y,billboard:g,ft:l,packed:a,uTreeFar:Ve.uTreeFar,bark:m,rock:x,lakeFar:b,wood:M,metal:E,darkMetal:w,whitePaint:v,orange:_,glow:T,tex:{asphalt:e,ground:n,rock:s,bark:r}}}function Gh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ce;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=km(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][u]);let p=km(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function km(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?vn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Se(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);a.setComponent(u+d,p,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Wm=new Float64Array(1),Gm=new Int32Array(Wm.buffer);function Vh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,c=Math.pow(10,Math.log10(1/t)),l=a*c,h=new Float64Array(r*s),d=0;for(let w of n){let v=w.itemSize;for(let _=0;_<r;_++)for(let T=0;T<v;T++){let S=Math.trunc(w.getComponent(_,T)*c+l)+0;h[_*s+d+T]=S===S?S:.5}d+=v}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(o),x=0;for(let w=0;w<o;w++){let v=e?e.getX(w):w,_=y[v];if(_===4294967295){let T=v*s,S=-2128831035;for(let I=0;I<s;I++)Wm[0]=h[T+I],S^=Gm[0]^Gm[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let C=S&f;for(;;){let I=p[C];if(I===4294967295){g[x]=v,_=x++,p[C]=v;break}let P=I*s,N=!0;for(let z=0;z<s;z++)if(h[P+z]!==h[T+z]){N=!1;break}if(N){_=y[I];break}C=C+1&f}y[v]=_}m[w]=_}let b=g.subarray(0,x),M=new Map,E=i.clone();for(let w in i.attributes)E.setAttribute(w,Vm(i.attributes[w],b,M));for(let w in i.morphAttributes)E.morphAttributes[w]=i.morphAttributes[w].map(v=>Vm(v,b,M));return E.setIndex(x>65535?new br(m.buffer,1):new Mr(m,1)),E}function Vm(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[t[l]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function pb(i,t){let e=i.attributes.position,n=new Float32Array(e.count*3),s=new Tt;for(let r=0;r<e.count;r++)t(e.getX(r),e.getY(r),e.getZ(r),s),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b;return i.setAttribute("color",new Se(n,3)),i}function al(i){let t=nn(Math.round(i*100)+3),e=[];for(let o=0;o<13;o++){let a=new L(t()*2-1,t()*1.6-.6,t()*2-1).normalize();e.push([a,.62+t()*.3])}let n=new Er(1,5);n.deleteAttribute("uv"),n.deleteAttribute("normal"),n=Vh(n,1e-4);let s=n.attributes.position,r=new L;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o).normalize();let a=0;for(let[l,h]of e){let d=r.dot(l);d>.05&&(a+=Math.pow(d/h,14))}a=Math.pow(a+1,-1/14),a*=1+ge(r.x*2.4+i,r.z*2.4+r.y*2)*.05+ge(r.x*7-i,r.y*7+r.z*5)*.018;let c=r.y*a*.78;c<-.3&&(c=-.3+(c+.3)*.2),s.setXYZ(o,r.x*a*1.1,c,r.z*a)}return n.computeVertexNormals(),n.setAttribute("uv",new zt(new Float32Array(s.count*2),2)),pb(n,(o,a,c,l)=>{let h=.35+.65*Math.min(1,Math.max(0,(a+.22)/.55));l.setRGB(h,h,h)}),n}function Cn(i,t,e,n,s,r,o,a=0){let c=new se(new Pe(i,t,e),n);return c.position.set(s,r,o),c.rotation.y=a,c.castShadow=c.receiveShadow=!0,c}function Wo(i,t,e,n,s,r,o=10){let a=new se(new Be(i,i,t,o),e);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,a}function _d(i,t,e,n=3.2){let s=document.createElement("canvas");s.width=512,s.height=160;let r=s.getContext("2d");r.fillStyle="#1b1c1d",r.fillRect(0,0,512,160),r.fillStyle="#ff5a1f",r.fillRect(0,0,14,160),r.fillStyle="#ecebe6",r.font="300 58px Inter, Helvetica, Arial, sans-serif",r.fillText(i,36,78),r.fillStyle="#9a9a96",r.font='500 28px "IBM Plex Mono", monospace',r.fillText(t,38,128);let o=new Xn(s);o.colorSpace=qe,o.anisotropy=8;let a=new jt,c=new se(new Ie(n,n*160/512),new Xt({map:o,roughness:.6,emissive:16777215,emissiveMap:o,emissiveIntensity:.012}));return c.position.set(0,1.9,.06),a.add(c),a.add(Cn(n+.1,n*160/512+.1,.1,e.darkMetal,0,1.9,0)),a.add(Wo(.05,1.9,e.darkMetal,-n/2+.2,.95,-.02,6),Wo(.05,1.9,e.darkMetal,n/2-.2,.95,-.02,6)),a}function Xm(i,t){let e=new jt;e.add(Cn(9,.35,6,t.whitePaint,0,4.4,0)),e.add(Cn(9.05,.12,6.05,t.orange,0,4.18,0));for(let l of[-3.6,3.6])for(let h of[-2.2,2.2])e.add(Wo(.14,4.2,t.metal,l,2.1,h,8));let n=new se(new Ie(7,.25),t.glow);n.rotation.x=Math.PI/2,n.position.set(0,4.2,0),e.add(n);for(let l of[-1.6,1.6])e.add(Cn(.7,1.6,.5,t.whitePaint,l,.8,0)),e.add(Cn(.72,.3,.52,t.orange,l,1.45,0));e.add(Cn(9,.15,6,t.darkMetal,0,.07,0));let s=new Xt({color:5595242,roughness:.7,metalness:.2});e.add(Cn(8,4,7,s,0,2,-9));let r=Cn(8.6,.25,8.2,t.darkMetal,0,4.4,-9);r.rotation.x=.12,e.add(r),e.add(Cn(4.2,3.2,.1,new Xt({color:2829616,roughness:.5,metalness:.5}),0,1.6,-5.45));let o=new se(new Ie(1.4,.9),t.glow);o.position.set(3,2.4,-5.44),e.add(o);let a=_d(i.name.toUpperCase(),"FUEL \xB7 GARAGE \xB7 JOBS",t,4);a.position.set(-6,0,3),a.rotation.y=-.4,e.add(a);let c=new Cr(16765600,0,26,1.6);return c.position.set(0,3.8,0),e.add(c),e.userData.night=[c],e.userData.lamps=[n,o],e}var yd=null;function Md(i){let t=new jt,e=nn(12);yd||(yd=[al(3),al(11),al(19)]);for(let n=0;n<10;n++){let s=n/10*6.283+e()*.15,r=new se(yd[n%3],i.rock);r.scale.setScalar(.2+e()*.07),r.rotation.y=e()*6,r.position.set(Math.cos(s)*.72,.05,Math.sin(s)*.72),r.castShadow=r.receiveShadow=!0,t.add(r)}for(let n=0;n<4;n++){let s=new se(new Be(.045,.055,.75,7),i.wood);s.rotation.set(1.05,n*1.57+.3,0,"YXZ"),s.position.set(Math.sin(n*1.57+.3)*.16,.18,Math.cos(n*1.57+.3)*.16),s.castShadow=!0,t.add(s)}return t}function qm(i,t){let e=new jt,n=Md(t);n.position.set(0,.2,-3),e.add(n),e.userData.ring=n,e.add(Cn(2,.08,.8,t.wood,4,.8,-3),Cn(2,.06,.3,t.wood,4,.48,-3.6),Cn(2,.06,.3,t.wood,4,.48,-2.4));for(let r of[3.2,4.8])e.add(Cn(.08,.8,1.4,t.wood,r,.4,-3));let s=_d(i.name.toUpperCase(),"CAMPSITE \xB7 E TO CAMP",t,3.2);s.position.set(-2,0,3.5),s.rotation.y=-.3,e.add(s);for(let r=0;r<6;r++){let o=Wo(.12,1.2,t.wood,-3+r%3*.26,.12+Math.floor(r/3)*.23,-4,7);o.rotation.x=Math.PI/2,e.add(o)}return e}function Ym(i,t){let e=new jt,n=_d(i.name.toUpperCase(),"SCENIC VIEW \xB7 E PHOTO",t,3.2);n.position.set(0,0,3.5),e.add(n),e.add(Cn(1.8,.07,.45,t.wood,0,.5,-4),Cn(1.8,.4,.06,t.wood,0,.8,-3.78));for(let o of[-.8,.8])e.add(Cn(.07,.5,.45,t.darkMetal,o,.25,-4));for(let o=-6;o<=6;o+=2)e.add(Wo(.05,1,t.darkMetal,o,.5,-7.5,6));let s=Cn(12.2,.07,.07,t.darkMetal,0,1,-7.5);e.add(s),e.add(Wo(.06,1.1,t.darkMetal,2.5,.55,-6.5,6));let r=Cn(.3,.25,.5,t.orange,2.5,1.2,-6.5);return e.add(r),e}var Zn=200,Wh=class{constructor(t,e,n,s,r){this.scene=t,this.Q=r,this.cells=new Map,this.last=new L(1e9,0,0),this.dirty=!0,this.shadows=!0;let o=[gd,gd,Fm];this.kinds=o.map((a,c)=>{let l=a(c+1,0),h=a(c+1,1),d=c===2,u=d?n.leafCard:n.needle,f=d?n.aspenBark:n.bark,p=Om(e,[[l.fol,d?s.leaf:s.frond],[l.trunk,f.map]],l,d?[130,130,120]:[40,52,30]),y=(w,v,_,T)=>{let S=new Ss(w,v,_);return S.count=0,S.frustumCulled=!1,S.castShadow=T,S.receiveShadow=!0,S.instanceColor=new Ui(new Float32Array(_*3),3),t.add(S),S},g=(w,v,_,T)=>{let S=new Ss(v,_,1);return S.instanceMatrix=w.instanceMatrix,S.count=0,S.frustumCulled=!1,S.castShadow=T,S.receiveShadow=!0,t.add(S),S},m=r.treeHi,x=r.treeLo,b=y(l.fol,u,m,!0),M=y(h.fol,u,x,!0),E=new Ie(l.R*2,l.H+.3);return E.translate(0,(l.H-.3)/2,0),{sets:[b,M],extra:[g(b,l.trunk,f,!0),g(M,h.trunk,f,!0)],bbG:E,bbM:n.billboard(p,d)}})}buildCell(t,e){let n=t*Zn,s=e*Zn,r=this.Q.treeStep,o=t*73856093^e*19349663,a=[],c={},l=0;for(let u=s;u<s+Zn;u+=r)for(let f=n;f<n+Zn;f+=r){l++;let p=je(o+l,1),y=je(o+l,2),g=je(o+l,3),m=f+p*r,x=u+y*r,b=Go(m,x);if(g>b)continue;let M=Hn(m,x,c);if(c.d<an/2+5.5+p*4||c.lake&&M<c.lake.level+1.3)continue;let E=sr(m,x),w=1-_e(E-60,E+5,M);if(g>b*w)continue;let v=Hn(m+2.5,x,{})-M,_=Hn(m,x+2.5,{})-M;if(Math.hypot(v,_)/2.5>.95-g*.35||Yn(x,50).some(Q=>Math.hypot(Q.x-m,Q.z-x)<23))continue;let S=je(o+l,4),C=je(o+l,5),I=S<.24?.35+C*.3:1,P=_e(.15,.55,sl(m,x)),N=C<P*(.85-hs(x)*.45)*(.4+.6*w),z=(.72+S*.62)*I*(.55+.45*w),k=z*(.88+y*.3),G=Ps(x),W=Math.min(1,Math.max(0,G*1.25+(p-.5)*.55)),H,q=.8+C*.42;if(N){let Q=[.23,.34,.075],ut=[.86,.5,.075],bt=[.72,.24,.045],U=Math.max(0,W-.82)*2.5;H=Q.map(($,rt)=>{let xt=$+(ut[rt]-$)*W;return(xt+(bt[rt]-xt)*U)*q})}else H=[q*(.95+p*.18),q,q*(.82+y*.3)];a.push({x:m,y:M-.12,z:x,s:z,sy:k,a:p*6.283,k:N?2:y<.5?0:1,c:H,r:.32*z})}a.bb=[];let h=n+Zn/2,d=s+Zn/2;for(let u=0;u<3;u++){let f=a.filter(M=>M.k===u);if(!f.length)continue;let p=this.kinds[u],y=new Ss(p.bbG,p.bbM,f.length),g=y.instanceMatrix.array,m=new Float32Array(f.length*3),x=1e9,b=-1e9;f.forEach((M,E)=>{let w=E*16;g[w]=g[w+10]=M.s,g[w+5]=M.sy,g[w+12]=M.x-h,g[w+13]=M.y,g[w+14]=M.z-d,g[w+15]=1,m.set(M.c,E*3),x=Math.min(x,M.y),b=Math.max(b,M.y+16)}),y.instanceColor=new Ui(m,3),y.position.set(h,0,d),y.boundingSphere=new Mi(new L(0,(x+b)/2,0),Math.hypot(Zn*.72,(b-x)/2+3)),this.scene.add(y),a.bb.push(y)}return a}update(t,e){let n=this.Q,s=Math.ceil(n.treeFar/Zn),r=Math.floor(t.x/Zn),o=Math.floor(t.z/Zn),a=performance.now();if(this.lcx!==r||this.lcz!==o||!this.jobs){this.lcx=r,this.lcz=o,this.jobs=[];for(let l=-s;l<=s;l++)for(let h=-s;h<=s;h++){let d=r+h+","+(o+l);this.cells.has(d)||this.jobs.push([h*h+l*l,d,r+h,o+l])}this.jobs.sort((l,h)=>h[0]-l[0]);for(let l of this.cells.keys()){let[h,d]=l.split(",").map(Number);if(Math.abs(h-r)>s+1||Math.abs(d-o)>s+1){for(let u of this.cells.get(l).bb)this.scene.remove(u),u.dispose();this.cells.delete(l)}}}for(;this.jobs.length&&performance.now()-a<e;){let l=this.jobs.pop();this.cells.set(l[1],this.buildCell(l[2],l[3])),this.dirty=!0}let c=performance.now();return(t.distanceTo(this.last)>7||this.dirty&&c-(this.lastT||0)>400)&&(this.lastT=c,this.last.copy(t),this.dirty=!1,this.sort(t)),this.jobs.length}sort(t){let e=this.Q,n=this.kinds.map(()=>[0,0]),s=e.lod0**2,r=e.lod1**2;Ve.uForest.value.set(t.x,t.z,e.lod1,e.treeFar);let o=[...this.cells.entries()].map(([a,c])=>{let[l,h]=a.split(",").map(Number);return[Math.hypot((l+.5)*Zn-t.x,(h+.5)*Zn-t.z),c]}).filter(a=>a[0]<e.lod1+Zn*.72).sort((a,c)=>a[0]-c[0]);for(let[,a]of o)for(let c of a){let l=c.x-t.x,h=c.z-t.z,d=l*l+h*h;if(d>=r)continue;let u=d<s?0:1,f=this.kinds[c.k],p=n[c.k];for(;u<1&&p[u]>=f.sets[u].instanceMatrix.count;)u++;let y=f.sets[u],g=p[u];if(g>=y.instanceMatrix.count)continue;p[u]++;let m=y.instanceMatrix.array,x=g*16,b=Math.cos(c.a)*c.s,M=Math.sin(c.a)*c.s;m[x]=b,m[x+1]=0,m[x+2]=-M,m[x+8]=M,m[x+9]=0,m[x+10]=b,m[x+3]=0,m[x+4]=0,m[x+5]=c.sy,m[x+6]=0,m[x+7]=0,m[x+11]=0,m[x+12]=c.x,m[x+13]=c.y,m[x+14]=c.z,m[x+15]=1;let E=y.instanceColor.array;E[g*3]=c.c[0],E[g*3+1]=c.c[1],E[g*3+2]=c.c[2]}this.kinds.forEach((a,c)=>a.sets.forEach((l,h)=>{l.count=n[c][h],a.extra[h]&&(a.extra[h].count=n[c][h]);for(let d of[l.instanceMatrix,l.instanceColor])d.clearUpdateRanges(),d.addUpdateRange(0,n[c][h]*d.itemSize),d.needsUpdate=!0;l.visible=n[c][h]>0,a.extra[h]&&(a.extra[h].visible=l.visible)})),this.total=n}near(t,e,n){let s=Math.floor(t/Zn),r=Math.floor(e/Zn);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=this.cells.get(s+a+","+(r+o));if(c)for(let l of c){let h=l.x-t,d=l.z-e;h*h+d*d<36&&n(l.x,l.z,l.r)}}}};var ti=200,Xh=class{constructor(t,e,n,s){this.scene=t,this.mats=e,this.Q=n,this.chunks=new Map,this.roads=new Map,this.details=new Map,this.placeObjs=new Map,this.lakeObjs=new Map,this.queue=[],this.center=new L,this.geo={rocks:[0,1,2,3].map(r=>al(r*7.1+1)),bush:[1,2].map(Um)},this.forest=new Wh(t,s,e,e.ft,n),this.grass=new zh(t,n,e.packed),this.horizon=new Hh(t,e.terrain,(n.ring+.05)*ti),e.uTreeFar.value=n.treeFar,this.group=new jt,t.add(this.group),this.tmpI={}}lodFor(t){return t<=1?this.Q.seg:t<=3?50:34}buildTerrain(...t){let e=this.genTerrain(...t),n;do n=e.next();while(!n.done);return n.value}*genTerrain(t,e,n){let s=ti/n,r=n+1,o=t*ti,a=e*ti,c=n+5,l=new Float32Array(c*c),h={},d=new Float32Array(c*c),u=new Array(c*c);for(let S=0;S<c;S++){S&7||(yield);for(let C=0;C<c;C++){let I=o+(C-2)*s,P=a+(S-2)*s,N=S*c+C;l[N]=Hn(I,P,h),d[N]=h.d,u[N]=h.lake}}let f=4*r,p=r*r+f,y=new Float32Array(p*3),g=new Float32Array(p*3),m=new Float32Array(p*4),x=new Float32Array(p*4),b=new L,M={d:0,lake:null};for(let S=0;S<r;S++){S&7||(yield);for(let C=0;C<r;C++){let I=(S+2)*c+(C+2),P=S*r+C,N=o+C*s,z=a+S*s,k=l[I],G=d[I];b.set(l[I-1]-l[I+1],2*s,l[I-c]-l[I+c]).normalize();let W=1-b.y;M.d=G,M.lake=u[I],vd(N,z,k,M,W,m,x,P);let H=(l[I-2]+l[I+2]+l[I-2*c]+l[I+2*c])*.25;x[P*4+1]=Math.max(.45,Math.min(1.1,1+(k-H)*.12/s))*(1-m[P*4]*.4),y[P*3]=C*s,y[P*3+1]=k,y[P*3+2]=S*s,g[P*3]=b.x,g[P*3+1]=b.y,g[P*3+2]=b.z}}yield;let E=[];for(let S=0;S<n;S++)for(let C=0;C<n;C++){let I=S*r+C,P=I+1,N=I+r,z=N+1;E.push(I,N,P,P,N,z)}let w=[[...Array(r).keys()].map(S=>S),[...Array(r).keys()].map(S=>(r-1)*r+S),[...Array(r).keys()].map(S=>S*r),[...Array(r).keys()].map(S=>S*r+r-1)],v=r*r;w.forEach((S,C)=>{let I=v;for(let P of S)y.set([y[P*3],y[P*3+1]-6,y[P*3+2]],v*3),g.set(g.subarray(P*3,P*3+3),v*3),m.set(m.subarray(P*4,P*4+4),v*4),x.set(x.subarray(P*4,P*4+4),v*4),v++;for(let P=0;P<S.length-1;P++){let N=S[P],z=S[P+1],k=I+P,G=I+P+1;E.push(N,z,k,z,G,k,N,k,z,z,k,G)}});let _=new ce;_.setAttribute("position",new Se(y,3)),_.setAttribute("normal",new Se(g,3)),_.setAttribute("aA",new Se(m,4)),_.setAttribute("aG",new Se(x,4)),_.setIndex(E),_.computeBoundingSphere();let T=new se(_,this.mats.terrain);return T.position.set(o,0,a),T.receiveShadow=!0,T.castShadow=n>=60||n===this.Q.seg,T}buildRoad(t,e){let n=t*ti,s=Math.round(ti/e)+1,r=an,o=[-r/2-1.6,-r/2,r/2,r/2+1.6],a=[-.21,0,1,1.21],c=[-.22,.06,.06,-.22],l=[],h=[],d=[],u=[],f=[],p=Ln(n);for(let m=0;m<s;m++){let x=n+m*e,b=Ln(x),M=cs(x),E=zr(x),w=Math.hypot(E,1),v=1/w,_=-E/w,T=cd(x)/2;for(let S=0;S<4;S++){l.push(b+v*o[S]-p,M+c[S],x+_*o[S]-n);let C=new L(0,1,-T).normalize();u.push(C.x,C.y,C.z),h.push(o[S]/3.5,x/3.5),d.push(a[S],x)}}for(let m=0;m<s-1;m++)for(let x=0;x<3;x++){let b=m*4+x,M=b+1,E=b+4,w=E+1;f.push(b,E,M,M,E,w)}let y=new ce;y.setAttribute("position",new zt(l,3)),y.setAttribute("normal",new zt(u,3)),y.setAttribute("uv",new zt(h,2)),y.setAttribute("aRoad",new zt(d,2)),y.setIndex(f),y.computeBoundingSphere();let g=new se(y,this.mats.road);return g.position.set(p,0,n),g.receiveShadow=!0,g.renderOrder=1,g.material.polygonOffset=!0,g.material.polygonOffsetFactor=-2,g.material.polygonOffsetUnits=-2,g}buildDetail(t,e){let n=t*ti,s=e*ti,r={},o=t*73856093^e*19349663^20979,a=[[],[],[],[]],c=[[],[]],l=[[],[]],h=[],d=5.5,u=new ue,f=new Kn,p=new ci,y=new L,g=new L,m=0;for(let E=s;E<s+ti;E+=d)for(let w=n;w<n+ti;w+=d){m++;let v=je(o+m,3);if(v<.62)continue;let _=je(o+m,1),T=je(o+m,2),S=je(o+m,4),C=w+_*d,I=E+T*d,P=Hn(C,I,r);if(r.d<an/2+4.2||r.lake&&P<r.lake.level-.5||Yn(I,50).some(k=>Math.hypot(k.x-C,k.z-I)<21))continue;let N=sr(C,I),z=sl(C*2.3+90,I*2.3);if(v>.955-_e(N-60,N+60,P)*.12-(z>.45?.05:0)){let k=.16+Math.pow(S,4)*2.1;p.set((_-.5)*.5,T*6.28,(S-.5)*.5),f.setFromEuler(p),y.set(k*(.8+_*.6),k*(.75+T*.4),k*(.8+T*.5)),g.set(C-n,P-.08*k,I-s),a[m&3].push(u.compose(g,f,y).clone()),k>.8&&h.push(C,I,k*.85)}else if(P<N&&!(r.lake&&P<r.lake.level+.7)&&z>.05-(v-.62)){let k=.55+S*1;p.set(0,_*6.28,0),f.setFromEuler(p),y.set(k*1.1,k*(.7+T*.5),k*1.1),g.set(C-n,P-.06,I-s),c[m&1].push(u.compose(g,f,y).clone());let G=.75+T*.5,W=Math.min(1,Ps(I)*S*1.6);l[m&1].push([(.13+.42*W)*G,(.185+.02*W)*G,.05*G])}}let x=new jt,b=new Tt;x.position.set(n,0,s);let M=(E,w,v,_)=>{if(!v.length)return;let T=new Ss(E,w,v.length);v.forEach((S,C)=>{T.setMatrixAt(C,S),_&&T.setColorAt(C,b.setRGB(..._[C]))}),T.castShadow=T.receiveShadow=!0,T.computeBoundingSphere(),x.add(T)};return a.forEach((E,w)=>M(this.geo.rocks[w],this.mats.rock,E)),c.forEach((E,w)=>M(this.geo.bush[w],this.mats.shrub,E,l[w])),x.userData.obst=new Float32Array(h),x}update(t,e=6){let n=Math.floor(t.x/ti),s=Math.floor(t.z/ti),r=this.Q.ring,o=this.Q.detailRing,a=new Map;for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++){let p=Math.max(Math.abs(f),Math.abs(u));p>r||a.set(n+f+","+(s+u),{cx:n+f,cz:s+u,seg:this.lodFor(p),ring:p})}let c=performance.now(),l=[];for(let[u,f]of a){let p=this.chunks.get(u);(!p||p.seg!==f.seg)&&l.push(["t",u,f])}for(let u=-r;u<=r;u++){let f=s+u,p=Math.abs(u)<=1?1.25:Math.abs(u)<=3?4:10,y=this.roads.get(f);(!y||y.step!==p)&&l.push(["r",f,p])}for(let u=-o;u<=o;u++)for(let f=-o;f<=o;f++){let p=n+f+","+(s+u);this.details.has(p)||l.push(["d",p,{cx:n+f,cz:s+u,ring:Math.max(Math.abs(f),Math.abs(u))}])}l.sort((u,f)=>(u[0]==="r"?Math.abs(u[1]-s)-1.5:u[2].ring)-(f[0]==="r"?Math.abs(f[1]-s)-1.5:f[2].ring));for(let u of l){if(performance.now()-c>e)break;if(u[0]==="t"){let f=u[1]+":"+u[2].seg;(!this.cur||this.cur.id!==f)&&(this.cur={id:f,g:this.genTerrain(u[2].cx,u[2].cz,u[2].seg)});let p;do p=this.cur.g.next();while(!p.done&&performance.now()-c<e);if(!p.done)break;this.cur=null;let y=this.chunks.get(u[1]),g=p.value;this.group.add(g),y&&(this.group.remove(y.mesh),y.mesh.geometry.dispose()),this.chunks.set(u[1],{mesh:g,seg:u[2].seg})}else if(u[0]==="r"){let f=this.roads.get(u[1]),p=this.buildRoad(u[1],u[2]);this.group.add(p),f&&(this.group.remove(f.mesh),f.mesh.geometry.dispose()),this.roads.set(u[1],{mesh:p,step:u[2]})}else{let f=this.buildDetail(u[2].cx,u[2].cz);this.group.add(f),this.details.set(u[1],f)}}for(let[u,f]of this.chunks)a.has(u)||(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.chunks.delete(u));for(let[u,f]of this.roads)Math.abs(u-s)>r&&(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.roads.delete(u));for(let[u,f]of this.details){let[p,y]=u.split(",").map(Number);Math.max(Math.abs(p-n),Math.abs(y-s))>o+1&&(this.group.remove(f),f.traverse(g=>g.isInstancedMesh&&g.dispose()),this.details.delete(u))}let h=Math.max(0,e-(performance.now()-c)),d=this.forest.update(t,Math.max(1.5,h))+this.horizon.update(t,l.length?1:Math.max(1.5,h*.5));this.grass.update(t);for(let u of Yn(t.z,1400))if(!this.placeObjs.has(u.id)){let f=u.type==="outpost"?Xm(u,this.mats):u.type==="camp"?qm(u,this.mats):Ym(u,this.mats);f.position.set(u.x,u.y-.2,u.z),f.rotation.y=Math.atan2(-u.nx,-u.nz),f.userData.place=u,this.scene.add(f),this.placeObjs.set(u.id,f)}for(let[u,f]of this.placeObjs)Math.abs(f.userData.place.rz-t.z)>1700&&(this.scene.remove(f),this.placeObjs.delete(u));for(let u of Is(t.z,1500))if(!this.lakeObjs.has(u.id)){let f=new se(new Oi(u.rad+80,64).rotateX(-Math.PI/2),this.mats.lakeFar);f.position.set(u.xc,u.level,u.zc),f.userData.lake=u,this.scene.add(f),this.lakeObjs.set(u.id,f)}for(let[u,f]of this.lakeObjs)Math.abs(f.userData.lake.zc-t.z)>1700&&(this.scene.remove(f),f.geometry.dispose(),this.lakeObjs.delete(u));return l.length+d}obstaclesNear(t,e,n){this.forest.near(t,e,n);let s=Math.floor(t/ti),r=Math.floor(e/ti);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=this.details.get(s+a+","+(r+o));if(!c)continue;let l=c.userData.obst;for(let h=0;h<l.length;h+=3){let d=l[h]-t,u=l[h+1]-e;d*d+u*u<36&&n(l[h],l[h+1],l[h+2])}}}nightLights(t){for(let e of this.placeObjs.values())e.userData.night&&e.userData.night.forEach(n=>n.intensity=t?18:0)}};var ll=new L;function Ei(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ll.copy(t),ll[n]=0,ll.normalize();let l=.5*o/(o+a),h=1-ll.angleTo(i)/c;return Math.sign(ll[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Xo=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new L,g=.5/o;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:y.set(1,0,0),f[x+0]=Ei(y,l,"z","y",r,n),f[x+1]=1-Ei(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[x+0]=1-Ei(y,l,"z","y",r,n),f[x+1]=1-Ei(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[x+0]=1-Ei(y,l,"x","z",r,t),f[x+1]=Ei(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[x+0]=1-Ei(y,l,"x","z",r,t),f[x+1]=1-Ei(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[x+0]=1-Ei(y,l,"x","y",r,t),f[x+1]=1-Ei(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[x+0]=Ei(y,l,"x","y",r,t),f[x+1]=1-Ei(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Yh=[[1.7,.44],[-1.75,.44]],wd=.545,Ns=[[-2.8,2.585],[-2.55,2.655],[-1.4,2.7],[.3,2.69],[.86,2.63],[1.1,2.5],[1.78,1.565],[1.93,1.475],[2.4,1.395],[2.72,1.31],[2.93,1.17]];function gb(i){for(let t=1;t<Ns.length;t++)if(i<=Ns[t][0]){let e=Ns[t-1],n=Ns[t],s=Ns[Math.max(0,t-2)],r=Ns[Math.min(Ns.length-1,t+1)],o=Math.max(0,(i-e[0])/(n[0]-e[0])),a=n[0]-e[0],c=(n[1]-s[1])/Math.max(.01,n[0]-s[0])*a*.6,l=(r[1]-e[1])/Math.max(.01,r[0]-e[0])*a*.6,h=o*o,d=h*o;return(2*d-3*h+1)*e[1]+(d-2*h+o)*c+(-2*d+3*h)*n[1]+(d-h)*l}return Ns[Ns.length-1][1]}var Vi=(i,t,e,n,s,r,o)=>{let a=Math.abs(i-(e+s)/2)-(s-e)/2+o,c=Math.abs(t-(n+r)/2)-(r-n)/2+o;return Math.hypot(Math.max(a,0),Math.max(c,0))+Math.min(Math.max(a,c),0)-o},Fs=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Zm(){let t=new Pe(2,2,2,22,60,190);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=Vh(t,1e-5),n=e.attributes.position,s=.44,r=[.985,1.1,2.83],o=.155,a=l=>Math.sign(l)*(1-Math.pow(1-Math.abs(l),1.35));for(let l=0;l<n.count;l++){let h=[a(n.getX(l))*r[0],n.getY(l)*r[1],n.getZ(l)*r[2]],d=h.map((v,_)=>Math.max(-(r[_]-o),Math.min(r[_]-o,v))),u=h.map((v,_)=>v-d[_]),f=Math.hypot(...u)||1,[p,y,g]=d.map((v,_)=>v+u[_]/f*o);g+=.07;let m=(y/r[1]+1)/2,x=gb(g),b=s+m*(x-s),M=Math.sign(p),E=Fs(.8,.97,Math.abs(p));p*=1-.105*Math.pow(Math.max(0,(b-1.34)/1.35),1.45),p*=1-.03*Math.pow(Math.max(0,(.95-b)/.5),2),p*=1-.105*Math.pow(_e(1.95,3,g),1.5);let w=Math.min(...Yh.map(v=>Math.hypot(g-v[0],b-v[1])));p-=M*E*.013*Fs(.015,-.03,Vi(g,b,-2.45,.76,1.04,1.2,.08))*Fs(.74,.86,w),p+=M*E*.034*Fs(.8,.585,w)*Fs(.4,.7,b),g>2.4&&(g+=.085*(1-(p/.99)**2)*_e(2.4,2.9,g)-.06*_e(.95,1.35,b)*_e(2.5,2.9,g)),g<-2.4&&(g-=.03*(1-(p/.99)**2)-.05*_e(1.4,2.6,b)),g>1.85&&m>.6?n.setXYZ(l,p,b+.022*Fs(.62,.5,Math.abs(p))*Fs(1.88,2.1,g)*Fs(2.95,2.6,g)*Fs(.85,1,m),g):n.setXYZ(l,p,b,g)}e.computeVertexNormals();let c=new Float32Array(n.count*2);for(let l=0;l<n.count;l++)c[l*2]=(n.getZ(l)+n.getX(l))*.8,c[l*2+1]=n.getY(l)*.8;return e.setAttribute("uv",new Se(c,2)),e.setAttribute("op",n.clone()),e.setAttribute("on",e.attributes.normal.clone()),e}function Vr(i,t){let e=i.attributes.op,n=i.index.array,s=[];for(let o=0;o<n.length;o+=3){let[a,c,l]=[n[o],n[o+1],n[o+2]];t((e.getX(a)+e.getX(c)+e.getX(l))/3,(e.getY(a)+e.getY(c)+e.getY(l))/3,(e.getZ(a)+e.getZ(c)+e.getZ(l))/3)&&s.push(a,c,l)}let r=new ce;for(let o in i.attributes)r.setAttribute(o,i.attributes[o]);return r.setIndex(s),r}function qo(i,t){let e=new ce;for(let r in i.attributes)e.setAttribute(r,i.attributes[r]);let n=i.attributes.position.clone(),s=i.attributes.normal;for(let r=0;r<n.count;r++)n.setXYZ(r,n.getX(r)-s.getX(r)*t,n.getY(r)-s.getY(r)*t,n.getZ(r)-s.getZ(r)*t);return e.setAttribute("position",n),e.setIndex(i.index),e}var xb=(i,t,e)=>(i-e)*.836+(t-1.5)*.549,Ti={cab:(i,t)=>Math.max(Vi(i,t,.54,1.5,1.8,2.35,.09),xb(i,t,1.705)),mid:(i,t)=>Vi(i,t,-.78,1.52,.34,2.33,.1),rear:(i,t)=>Vi(i,t,-2.36,1.52,-1.02,2.33,.1),door:(i,t)=>Vi(i,t,-.9,.56,.42,2.44,.09),screen:(i,t)=>Vi(i,t,-.84,1.62,.84,2.45,.1),back:(i,t)=>Vi(i,t,.1,1.52,.77,2.28,.08),lamp:(i,t)=>Math.max(Vi(i,t,.49,.905,.835,1.125,.055),0),grille:(i,t)=>Vi(i,t,-.445,.905,.445,1.125,.05),intake:(i,t)=>Vi(i,t,-.5,.52,.5,.68,.04)};Ti.lamp=(i,t)=>Vi(i,t,.49,.905,.835,1.125,.055);var $m=`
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
}`,bd=new L,Sd=new L,qh=class{constructor(t){let e=this.S=90,n=this.y0=.4,s=this.k=e/2.4,r=this.P=t.attributes.position.array,o=this.ix=t.index.array;this.N=t.attributes.normal.array,this.b=Array.from({length:e},()=>[]);for(let a=0;a<o.length;a+=3){let c=r[o[a]*3+1],l=r[o[a+1]*3+1],h=r[o[a+2]*3+1],d=Math.max(0,(Math.min(c,l,h)-n)*s|0),u=Math.min(e-1,(Math.max(c,l,h)-n)*s|0);for(let f=d;f<=u;f++)this.b[f].push(a)}}side(t,e){return this.hit(bd.set(3,e,t),Sd.set(-1,0,0))}front(t,e){return this.hit(bd.set(t,e,5),Sd.set(0,0,-1))}back(t,e){return this.hit(bd.set(t,e,-5),Sd.set(0,0,1))}hit(t,e){let{P:n,N:s,ix:r}=this,o=this.b[Math.max(0,Math.min(this.S-1,(t.y-this.y0)*this.k|0))],a=1e9,c=-1,l=0,h=0;for(let g of o){let m=r[g]*3,x=r[g+1]*3,b=r[g+2]*3,M=n[m],E=n[m+1],w=n[m+2],v=n[x]-M,_=n[x+1]-E,T=n[x+2]-w,S=n[b]-M,C=n[b+1]-E,I=n[b+2]-w,P=-e.z*C,N=e.z*S-e.x*I,z=e.x*C,k=v*P+_*N+T*z;if(Math.abs(k)<1e-12)continue;let G=t.x-M,W=t.y-E,H=t.z-w,q=(G*P+W*N+H*z)/k;if(q<-1e-6||q>1.000001)continue;let Q=W*T-H*_,ut=H*v-G*T,bt=G*_-W*v,U=(e.x*Q+e.z*bt)/k;if(U<-1e-6||q+U>1.000001)continue;let $=(S*Q+C*ut+I*bt)/k;$>0&&$<a&&(a=$,c=g,l=q,h=U)}if(c<0)return null;let d=r[c]*3,u=r[c+1]*3,f=r[c+2]*3,p=1-l-h,y=new L(s[d]*p+s[u]*l+s[f]*h,s[d+1]*p+s[u+1]*l+s[f+1]*h,s[d+2]*p+s[u+2]*l+s[f+2]*h).normalize();return y.dot(e)>0&&y.negate(),{p:new L(t.x+e.x*a,t.y,t.z+e.z*a),n:y}}};function Zh(i,t,e,n=96,s=0){let r=[];for(let l=0;l<360;l++){let h=l/360*Math.PI*2,d=Math.cos(h),u=Math.sin(h),f=0,p=2.5;for(let y=0;y<26;y++){let g=(f+p)/2;i(t+d*g,e+u*g)<s?f=g:p=g}r.push([t+d*f,e+u*f])}let o=[0];for(let l=1;l<=360;l++)o.push(o[l-1]+Math.hypot(r[l%360][0]-r[l-1][0],r[l%360][1]-r[l-1][1]));let a=[],c=0;for(let l=0;l<n;l++){let h=l/n*o[360];for(;o[c+1]<h;)c++;let d=(h-o[c])/Math.max(1e-9,o[c+1]-o[c]),u=r[c],f=r[(c+1)%360];a.push([u[0]+(f[0]-u[0])*d,u[1]+(f[1]-u[1])*d])}return a}function ei(i,t,e=!0){let n=i.length,s=t.length,r=[],o=[],a=new L,c=new L,l=new L;for(let d=0;d<n;d++){let u=i[e?(d+n-1)%n:Math.max(0,d-1)].p,f=i[e?(d+1)%n:Math.min(n-1,d+1)].p,p=i[d];a.subVectors(f,u).normalize(),c.crossVectors(a,p.n).normalize();for(let[y,g]of t)l.copy(p.p).addScaledVector(c,y).addScaledVector(p.n,g),r.push(l.x,l.y,l.z)}for(let d=0;d<(e?n:n-1);d++)for(let u=0;u<s;u++){let f=d*s+u,p=d*s+(u+1)%s,y=(d+1)%n*s+u,g=(d+1)%n*s+(u+1)%s;o.push(f,p,y,y,p,g)}let h=new ce;return h.setAttribute("position",new zt(r,3)),h.setIndex(o),h.computeVertexNormals(),h}function Wr(i){let t=i.clone(),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++)e.setX(s,-e.getX(s)),n&&n.setX(s,-n.getX(s));if(t.index){let s=t.index.array;for(let r=0;r<s.length;r+=3){let o=s[r];s[r]=s[r+1],s[r+1]=o}}else for(let s in t.attributes){let r=t.attributes[s],o=r.itemSize,a=r.array;for(let c=0;c<r.count;c+=3)for(let l=0;l<o;l++){let h=a[c*o+l];a[c*o+l]=a[(c+1)*o+l],a[(c+1)*o+l]=h}}return t}var gi={uVanInv:{value:new ue},uLamp:{value:0},uDoorO:{value:0},uWoodC:{value:1},uDash:{value:0}},$h=i=>`vec3( ${i.map(t=>t.toFixed(3)).join(", ")} )`;function cl(i,t,e,n,s={}){return{id:i,u:t,glsl:`
uniform float uLamp; uniform float uDoorO; varying vec3 vCP; uniform mat4 uVanInv;
float win( vec3 p, vec3 n, vec3 c, vec3 w, float a ) { vec3 L = c - p; float d2 = dot( L, L ), d = sqrt( d2 ); L /= d; return a * max( dot( n, L ) * 0.85 + 0.15, 0.0 ) * max( -dot( w, L ) * 0.9 + 0.1, 0.0 ) / ( 3.1416 * d2 + a ); }
float daylight( vec3 p, vec3 n ) { float e = 0.0; ${e.map(r=>typeof r=="string"?r:`e += win( p, n, ${$h(r[0])}, ${$h(r[1])}, ${r[2].toFixed(3)} );`).join(`
`)} return min( e * ${(s.gain??1.35).toFixed(2)} + ${(s.base??.07).toFixed(3)}, 1.0 ); }
float lampAt( vec3 p, vec3 n ) { float e = 0.0; vec3 L; float d2; ${n.map(r=>`L = ${$h(r)} - p; d2 = dot( L, L ); e += ( max( dot( n, L ) / sqrt( d2 ), 0.0 ) * 0.8 + 0.16 ) / ( d2 + 0.25 );`).join(" ")} return e * ${(1/n.length).toFixed(3)}; }
const vec3 LAMPC = ${$h(s.col||[1,.72,.42])};`}}var jm=cl("van",gi,[[[0,2.02,1.46],[0,-.55,-.83],1.5],[[.93,1.92,1.1],[-1,0,0],.75],[[-.93,1.92,1.1],[1,0,0],.75],[[.93,1.92,-.22],[-1,0,0],.85],"e += win( p, n, vec3( -0.93, mix( 1.92, 1.5, uDoorO ), -0.23 ), vec3( 1.0, 0.0, 0.0 ), mix( 0.85, 2.4, uDoorO ) );",[[.92,1.92,-1.69],[-1,0,0],.95],"e += win( p, n, vec3( -0.92, 1.92, -1.69 ), vec3( 1.0, 0.0, 0.0 ), 0.95 * ( 1.0 - uDoorO * 0.6 ) );",[[0,1.9,-2.8],[0,0,1],1]],[0,1,2,3].map(i=>[0,2.55,.25-i*.85]));function Zo(i,t,e=jm){let n=t||(()=>{});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCP; uniform mat4 uVanInv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCP = ( uVanInv * modelMatrix * vec4( position, 1.0 ) ).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+e.glsl).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      {
        vec3 cn = normalize( mat3( uVanInv ) * inverseTransformDirection( normal, viewMatrix ) );
        float e = daylight( vCP, cn ), l = lampAt( vCP, cn ) * uLamp;
        vec3 idc = max( diffuseColor.rgb, vec3( 0.004 ) ), ir = reflectedLight.indirectDiffuse / idc; reflectedLight.indirectDiffuse = diffuseColor.rgb * mix( vec3( dot( ir, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.06, 1.0, 0.90 ), ir, 0.35 ) * e; reflectedLight.indirectSpecular = mix( vec3( dot( reflectedLight.indirectSpecular, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.04, 1.0, 0.93 ), reflectedLight.indirectSpecular, 0.25 ) * e * 0.8;
        reflectedLight.directDiffuse += diffuseColor.rgb * LAMPC * l;
        reflectedLight.indirectSpecular += LAMPC * l * 0.03 * ( 1.0 - roughnessFactor );
      }`),n(s)},i.customProgramCacheKey=()=>"cabin"+e.id+(t?t.toString().length:0),i}var Ed=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBP; varying vec3 vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBP = position; vBN = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBP; varying vec3 vBN;`).replace("#include <color_fragment>",`#include <color_fragment>
    { float q = ( abs( vBN.y ) > 0.7 ? vBP.x : vBP.y ) / 0.112, id = floor( q ), f = abs( fract( q ) - 0.5 ) * 2.0, a = fwidth( q ) * 2.0; diffuseColor.rgb *= ( 0.84 + 0.3 * fract( id * 0.618 + 0.3 ) ) * ( 1.0 - 0.85 * smoothstep( 0.94 - a, 0.97 + a, f ) ); }`)},Yo=L,vb=new ue,TE=new Kn,Jm=new ci,AE=new Yo(1,1,1),un=class{constructor(t){this.m=t,this.g={},this.n=0}add(t,e,n=0,s=0,r=0,o={}){var p;let a=e.index?e.toNonIndexed():e.clone();a.clearGroups(),o.rot&&(Jm.set(...o.rot),a.applyMatrix4(vb.makeRotationFromEuler(Jm))),a.translate(n,s,r);let c=a.attributes.position.count,l=a.attributes.position,h=a.attributes.normal,d=++this.n*.618%1;if(!o.uv){let y=new Float32Array(c*2),g=o.grain||"z",m=o.scale||1;for(let x=0;x<c;x++){let b=[l.getX(x),l.getY(x),l.getZ(x)],M=[Math.abs(h.getX(x)),Math.abs(h.getY(x)),Math.abs(h.getZ(x))],E=M[0]>M[1]&&M[0]>M[2]?0:M[1]>M[2]?1:2,w=[0,1,2].filter(S=>S!==E),v="xyz".indexOf(g),_=w.includes(v)?v:w[0],T=w.find(S=>S!==_);y[x*2]=b[_]*m+d*7.3,y[x*2+1]=b[T]*m+d*3.1}a.setAttribute("uv",new Se(y,2))}let u=new Tt(o.c??16777215);o.vary&&u.multiplyScalar(1+(d-.5)*o.vary);let f=new Float32Array(c*3);for(let y=0;y<c;y++)f[y*3]=u.r,f[y*3+1]=u.g,f[y*3+2]=u.b;a.setAttribute("color",new Se(f,3));for(let y of Object.keys(a.attributes))["position","normal","uv","color"].includes(y)||a.deleteAttribute(y);return((p=this.g)[t]||(p[t]=[])).push(a),this}box(t,e,n,s,r,o,a,c={}){let l=Math.min(c.r??.008,Math.min(e,n,s)*.49);return this.add(t,new Xo(e,n,s,c.s??1,l),r,o,a,c)}cyl(t,e,n,s,r,o,a,c={}){return this.add(t,new Be(e,n,s,c.seg??20),r,o,a,c)}lathe(t,e,n,s,r,o={}){return this.add(t,new Zs(e.map(a=>new at(a[0],a[1])),o.seg??28),n,s,r,o)}tube(t,e,n,s={}){return this.add(t,new Ar(new Ts(e.map(r=>new Yo(...r))),s.n??24,n,s.seg??8),0,0,0,s)}pad(t,e,n,s,r,o,a,c={}){let l=c.n??12,h=new Pe(2,2,2,l,6,l),d=h.attributes.position,u=c.e??5,f=c.puff??.25,p=(this.n+1)*3.7;for(let g=0;g<d.count;g++){let m=[d.getX(g),d.getY(g),d.getZ(g)],x=Math.pow(Math.pow(Math.abs(m[0]),u)+Math.pow(Math.abs(m[1]),u)+Math.pow(Math.abs(m[2]),u),1/u);m=m.map(E=>E/x);let b=1+f*(1-m[0]*m[0])*(1-m[2]*m[2]),M=(c.wr??0)*(ge(m[0]*3+p,m[2]*3+m[1])+.5*ge(m[0]*8+p,m[2]*7));d.setXYZ(g,m[0]*e/2,m[1]*n/2*b+M,m[2]*s/2)}h.deleteAttribute("uv");let y=yb(h);return this.add(t,y,r,o,a,c)}build(t=!0){let e=new jt;for(let n in this.g){let s=new se(Gh(this.g[n]),this.m[n]);s.castShadow=t&&!["glow","red","print","screen","gauge"].includes(n),s.receiveShadow=!0,e.add(s)}return e}};function yb(i){let t=i.attributes.position,e=new Map,n=new Int32Array(t.count),s=[];for(let h=0;h<t.count;h++){let d=Math.round(t.getX(h)*1e4)+","+Math.round(t.getY(h)*1e4)+","+Math.round(t.getZ(h)*1e4);e.has(d)||(e.set(d,s.length),s.push(new Yo)),n[h]=e.get(d)}let r=i.index.array,o=new Yo,a=new Yo,c=new Yo;for(let h=0;h<r.length;h+=3){o.fromBufferAttribute(t,r[h]),a.fromBufferAttribute(t,r[h+1]).sub(o),c.fromBufferAttribute(t,r[h+2]).sub(o),a.cross(c);for(let d=0;d<3;d++)s[n[r[h+d]]].add(a)}let l=new Float32Array(t.count*3);s.forEach(h=>h.normalize());for(let h=0;h<t.count;h++)s[n[h]].toArray(l,h*3);return i.setAttribute("normal",new Se(l,3)),i}function Xr(i,t,e,n,s){let r=new Ie(i,t,e,n).rotateX(-Math.PI/2),o=r.attributes.position;for(let a=0;a<o.count;a++){let[c,l,h]=s(o.getX(a),o.getZ(a));o.setXYZ(a,c,l,h)}return r.computeVertexNormals(),r}function Kh(i,t,e,n,s=0){let r=new Ie(1,1,e*14,14),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)+.5,l=o.getY(a)+.5,h=s?1-s*Math.exp(-(((l-.42)/.2)**2)):1;o.setXYZ(a,Math.sin(c*e*6.283+Math.sin(l*3)*.4)*n*(.5+.5*(1-l))*h,(l-1)*t,c*h*i)}return r.computeVertexNormals(),r}function _b(){let i=new Xt({color:16777215,roughness:.03,metalness:1});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`vec3 mr = inverseTransformDirection( reflect( -normalize( vViewPosition ), normal ), viewMatrix ); float az = atan( mr.x, mr.z ), tl = 0.12 + 0.05 * sin( az * 7.0 ) + 0.035 * abs( sin( az * 41.0 ) ) + 0.02 * sin( az * 97.0 );
    vec3 amb = ambientLightColor + irradiance * 0.25; float f = smoothstep( tl + 0.01, tl - 0.01, mr.y ), g = smoothstep( -0.005, -0.03, mr.y );
    outgoingLight = mix( outgoingLight, mix( vec3( 0.035, 0.05, 0.026 ), vec3( 0.16, 0.155, 0.145 ), g ) * amb, f );
    #include <opaque_fragment>`)},i}var Jh=null,Qh=()=>(Jh||(Jh={wood:Pm(),peel:Uh(),weave:Bh(),rug:Im()},Jh.weave.repeat.set(9,9)),Jh);function $o(i=jm){let{wood:t,peel:e,weave:n,rug:s}=Qh(),r=(c,l)=>Zo(Ds(new Xt({vertexColors:!0,...c})),l,i),o=c=>new at(c,c),a={wood:r({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:o(.5)}),lac:r({roughness:.42,normalMap:e,normalScale:o(.05)}),cloth:r({roughness:.96,normalMap:n,normalScale:o(.1),side:Ee}),plastic:r({roughness:.66,normalMap:e,normalScale:o(.14)}),rubber:r({roughness:.9}),metal:r({roughness:.3,metalness:1}),leaf:r({roughness:.6,side:Ee}),gloss:r({roughness:.08}),rug:r({map:s,roughness:1,normalMap:n,normalScale:o(.25)}),glow:new cn({color:16777215}),gauge:new Xt({roughness:.4}),screen:new Xt({color:328965,roughness:.15}),mirror:_b()};return a.boards=r({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:o(.4)},Ed),a.woodTex=t,a}var rr=14266492,mi=13611655,Ri=9067062,Ai=1513498;var ds=13159118,jh=12760991,qr=6958874,Km=7307112,Jo=15328472,qt=.7,Yr=(i,t,e,n)=>{i.lathe("lac",[[0,0],[.05,0],[.055,.02],[.035,.035],[0,.035]],t,e,n,{c:3360570}),i.cyl("glow",.028,.028,.075,t,e+.075,n),i.lathe("lac",[[.036,.115],[.05,.12],[.03,.15],[0,.155]],t,e,n,{c:3360570});for(let s=0;s<4;s++)i.cyl("metal",.0025,.0025,.09,t+Math.cos(s*1.571)*.04,e+.075,n+Math.sin(s*1.571)*.04,{c:8947848,seg:6});i.add("metal",new gn(.045,.0025,6,24,Math.PI),t,e+.14,n,{c:10066329})},hl=(i,t,e,n,s=1,r=16,o=0)=>{i.lathe("lac",[[0,0],[.045*s,0],[.062*s,.1*s],[.055*s,.1*s],[.05*s,.085*s],[0,.085*s]],t,e,n,{c:Jo});for(let a=0;a<r;a++){let c=a*2.4,l=(.1+a%5*.022)*s,h=o?.6+a%4*.5:.1+a%4*.12,d=new Ie(.05*s,l,4,6),u=d.attributes.position;for(let f=0;f<u.count;f++){let p=u.getY(f)/l+.5,y=u.getX(f);u.setXYZ(f,y*Math.sin(Math.PI*Math.min(1,p*.9+.08)),p*l*(1-h*p),p*l*(.55+h*.5)+Math.abs(y)*.3)}d.computeVertexNormals(),i.add("leaf",d,t+Math.sin(c)*.015,e+.085*s+a%3*.02,n+Math.cos(c)*.015,{rot:[0,c,0],c:[5209919,4156728,6984784][a%3]})}};function Qm(i){let t=()=>new un(i),e={},n=t();{let _=new In;_.moveTo(1.8,1.555),_.lineTo(1.4,1.535),_.quadraticCurveTo(1.265,1.525,1.255,1.455),_.lineTo(1.27,1.36),_.lineTo(1.8,1.36),_.closePath();let T=new In;T.moveTo(1.8,1.365),T.lineTo(1.285,1.365),T.quadraticCurveTo(1.25,1.355,1.26,1.3),T.lineTo(1.34,1.1),T.quadraticCurveTo(1.37,1.04,1.44,1.03),T.lineTo(1.8,1),T.closePath();let S=(C,I)=>new is(C,{depth:I,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8}).translate(0,0,-I/2).rotateY(-Math.PI/2);n.add("plastic",S(_,1.8),0,0,0,{c:2105892,scale:3}),n.add("plastic",S(T,1.78),0,0,0,{c:4868678,scale:3}),n.box("wood",.62,.052,.02,-.53,1.425,1.262,{c:rr,grain:"x",r:.006,rot:[-.12,0,0]}),n.box("plastic",.52,.2,.03,-.53,1.21,1.29,{c:4408128,r:.014,rot:[.36,0,0],scale:3}),n.box("rubber",.1,.018,.02,-.53,1.285,1.258,{c:Ai}),n.pad("plastic",.44,.12,.26,.42,1.565,1.43,{c:1776670,e:6,puff:.15,rot:[.06,0,0]}),n.box("plastic",.42,.21,.05,.42,1.515,1.282,{c:1184532,r:.02,s:2,rot:[.42,0,0]}),n.box("plastic",.27,.42,.08,.02,1.32,1.27,{c:1645084,r:.02,s:2,rot:[.08,0,0]});for(let C of[-.055,.095]){n.box("plastic",.115,.062,.02,C,1.475,1.222,{c:723724,r:.008});for(let I=0;I<4;I++)n.box("plastic",.105,.004,.022,C,1.453+I*.0145,1.216,{c:3816253,r:.001,rot:[.4,0,0]})}for(let C of[-.8,.79]){n.add("plastic",new gn(.042,.007,8,24),C,1.45,1.245,{c:5000527});for(let I=-2;I<3;I++)n.box("plastic",.07,.004,.02,C,1.45+I*.014,1.248,{c:3421498,r:.001})}for(let C of[-.065,.02,.105])n.add("metal",new Be(.019,.022,.026,24).rotateX(Math.PI/2),C,1.2,1.218,{c:10132381}),n.box("lac",.003,.014,.003,C,1.21,1.204,{c:16734751,r:.001});n.box("plastic",.3,.3,.42,0,qt+.15,1.24,{c:2763565,r:.05,s:3}),n.add("rubber",new Sr(.06,.11,20,3),.03,qt+.35,1.14,{c:Ai}),n.cyl("metal",.007,.008,.22,.03,qt+.46,1.12,{c:ds,rot:[-.15,0,0]}),n.add("gloss",new An(.027,20,14),.03,qt+.58,1.1,{c:1710619}),n.box("plastic",.03,.035,.26,-.11,qt+.36,1.02,{c:Ai,r:.012,s:2,rot:[.25,0,0]});for(let C of[-.44,.44])n.box("rubber",.52,.012,.6,C,qt+.012,.98,{c:1315860,r:.005});for(let[C,I]of[[.62,.05],[.46,.05],[.32,.11]])n.box("rubber",.07,I,.014,C,qt+.17,1.42,{c:1776411,r:.006,rot:[.5,0,0]});for(let C of[-1,1])n.box("plastic",.34,.36,.85,C*.8,qt+.16,1.62,{c:2763565,r:.05,s:2});n.box("rubber",1.8,.75,.04,0,qt+.38,1.8,{c:1710618}),n.box("rubber",1.86,.03,1.6,0,qt-.015,1.06,{c:2500138})}let s=(_,T)=>{n.box("plastic",.4,.26,.42,_,qt+.13,T,{c:1842463,r:.02,s:2}),n.pad("cloth",.36,.15,.5,_,qt+.36,T+.02,{c:10721928,e:6,puff:.22,wr:.003});for(let P of[-1,1])n.pad("cloth",.115,.185,.51,_+P*.215,qt+.365,T+.02,{c:2960427,e:4,puff:.3});let I=(P,N,z,k,G,W,H,q=6)=>{let ut=Math.cos(-.2),bt=Math.sin(-.2);n.pad("cloth",P,z,N,_+k,qt+.4+G*ut+W*bt*-1,T-.25+G*bt+W*ut,{c:H,e:q,puff:.25,wr:.002,rot:[Math.PI/2+-.2,0,0]})};I(.33,.62,.13,0,.33,0,10721928);for(let P of[-1,1])I(.105,.6,.19,P*.205,.33,.01,2960427,4);I(.3,.09,.15,0,.665,0,2960427),I(.27,.17,.1,0,.8,.015,10721928,4);for(let P of[-1,1])n.cyl("metal",.006,.006,.12,_+P*.06,qt+1.09,T-.385,{c:ds,rot:[-.2,0,0]});n.pad("plastic",.045,.05,.3,_+(_>0?-1:1)*.285,qt+.6,T-.04,{c:2763307,e:5}),n.box("rubber",.045,.002,.5,_+(_>0?1:-1)*.1,qt+.8,T-.21,{c:1118481,rot:[-1.35,0,.35],r:.001}),n.box("plastic",.03,.09,.05,_+(_>0?-1:1)*.25,qt+.42,T-.12,{c:Ai,r:.01}),n.box("lac",.022,.012,.03,_+(_>0?-1:1)*.25,qt+.468,T-.12,{c:11743258,r:.004})};s(.43,.56),s(-.43,.56);for(let _ of[-1,1])n.pad("plastic",.09,.07,.5,_*.885,1.33,.9,{c:2763565,e:5}),n.pad("cloth",.05,.24,.72,_*.925,1.18,.95,{c:9406326,e:8,puff:0}),n.box("plastic",.07,.16,.6,_*.9,.88,.95,{c:2303014,r:.03,s:2}),n.box("metal",.012,.022,.11,_*.895,1.43,1.05,{c:ds,r:.006}),n.pad("cloth",.46,.03,.16,_*.4,2.475,.99,{c:12170148,e:5,puff:0,rot:[.5,0,0]}),n.tube("plastic",[[_*.8,2.3,1.1],[_*.77,2.25,1.14],[_*.78,2.08,1.26],[_*.82,2.02,1.32]],.011,{c:2763565});n.pad("plastic",.27,.075,.035,0,2.3,1.18,{c:Ai,e:6,puff:0}),n.add("mirror",new Ie(.235,.055).rotateY(Math.PI),0,2.3,1.16),n.cyl("plastic",.008,.008,.12,0,2.36,1.215,{c:Ai,rot:[.5,0,0]});{let _=Xr(.34,.22,24,4,(T,S)=>[T,Math.abs((T+.17)/.0567%2-1)*.012+.004,S]);n.add("cloth",_,-.5,1.575,1.55,{c:13620920,rot:[.11,.25,0]}),n.box("lac",.1,.001,.004,-.47,1.593,1.53,{c:qr,rot:[.1,.8,0]}),n.lathe("lac",[[0,0],[.03,0],[.038,.055],[.033,.055],[.03,.045],[0,.045]],-.14,1.575,1.56,{c:13068860}),n.add("leaf",new Es(.021,.055,6,14),-.14,1.66,1.56,{c:5077573});for(let T of[-1,1])n.add("leaf",new Es(.011,.025,5,10),-.14+T*.028,1.665,1.56,{c:5077573,rot:[0,0,-T*.3]});n.lathe("lac",[[0,0],[.029,0],[.039,.1],[.04,.105],[.036,.107],[.03,.09],[0,.09]],.09,qt+.31,1.3,{c:15196886}),n.box("gloss",.076,.15,.009,.215,1.6,1.24,{c:657931,r:.004,rot:[-.2,.25,0]})}e.cab=n.build();let r=t();for(let _=0;_<11;_++)for(let T=0;T<3;T++){let S=-.85+_*.17,C=_%3*.41,I=Math.max(-2.7,-2.7+T*1.22-C),P=Math.min(.32,-2.7+(T+1)*1.22-C+(T===2?2:0));P-I>.05&&r.box("wood",.168,.02,P-I-.003,S,qt,(I+P)/2,{c:12159580,vary:.35,r:.002,grain:"z"})}r.box("metal",1.84,.012,.05,0,qt+.012,.33,{c:9079693,r:.004}),r.box("metal",.05,.012,1.3,-.925,qt+.012,-.24,{c:9079693,r:.004});let o=(_,T,S,C=.88,I=2.4,P=.862)=>{let N=Kh(S,C,4,.013,.12);r.add("cloth",N,_*P,I,T,{c:jh,scale:1})};for(let _ of[-1,1])o(_,-2.42,.22),o(_,-1.2,.24),r.cyl("metal",.007,.007,1.6,_*.855,2.405,-1.7,{c:Ai,rot:[Math.PI/2,0,0],seg:8});o(1,-.86,.2),o(1,.24,.2),r.cyl("metal",.007,.007,1.36,.855,2.405,-.22,{c:Ai,rot:[Math.PI/2,0,0],seg:8});for(let _ of[-1,1])r.add("cloth",Kh(.17,.84,4,.018,.1).rotateY(Math.PI/2),_*.78-.085,2.36,-2.675,{c:jh});r.cyl("metal",.007,.007,1.7,0,2.365,-2.675,{c:Ai,rot:[0,0,Math.PI/2],seg:8}),r.box("plastic",.44,.035,.44,0,2.615,-.55,{c:15000024,r:.012});for(let _=0;_<5;_++)r.box("plastic",.34-_*.05,.008,.34-_*.05,0,2.596-_%2*.003,-.55,{c:_%2?14210508:5592666,r:.003});for(let[_,T]of[[-.45,.1],[.45,.1],[-.45,-1.1],[.45,-1.1],[-.4,-2.2],[.4,-2.2]])r.add("metal",new gn(.036,.006,8,24).rotateX(Math.PI/2),_,2.603,T,{c:2763306}),r.cyl("glow",.032,.032,.006,_,2.606,T);e.base=r.build();let a=t();a.box("wood",1.82,.03,1.38,0,1.08,-1.97,{c:mi,grain:"x",r:.004});for(let _ of[-.86,0,.86])a.box("wood",.045,.38,.07,_,.88,-1.32,{c:mi,grain:"y"});a.box("wood",1.82,.09,.028,0,1.03,-1.3,{c:mi,grain:"x"}),a.pad("cloth",1.78,.1,1.28,0,1.15,-1.99,{c:599e4,e:14,puff:.02,n:20}),a.pad("cloth",1.32,.11,.72,-.18,1.235,-1.86,{c:8206876,e:6,puff:.25,wr:.022,n:34}),a.pad("cloth",.44,.13,.52,.62,1.255,-1.9,{c:14077886,e:3.2,puff:.35,wr:.012,n:16});let c=(_,T,S,C,I=0)=>{a.box("plastic",.4,.03,.3,_,T+.015,S,{c:C,rot:[0,I,0]});for(let[P,N,z,k]of[[0,.145,.4,.014],[0,-.145,.4,.014],[.193,0,.014,.3],[-.193,0,.014,.3]])for(let G of[.07,.14,.21,.255])a.box("plastic",z,G>.25?.03:.045,k,_+P,T+G,S+N,{c:C,r:.004})};c(-.42,qt+.01,-1.5,4152691),c(.42,qt+.01,-1.5,9190178),a.pad("cloth",.34,.16,.24,-.42,qt+.19,-1.5,{c:7172949,wr:.012,e:3}),a.pad("cloth",.32,.12,.22,.42,qt+.2,-1.5,{c:12102544,wr:.012,e:3}),a.box("lac",.42,.34,.62,.66,qt+.18,-.72,{c:14277334,r:.03,s:3}),a.box("lac",.44,.07,.64,.66,qt+.385,-.72,{c:3959942,r:.025,s:3}),a.box("metal",.02,.05,.05,.435,qt+.34,-.72,{c:ds});for(let _=0;_<5;_++)a.box("wood",.42,.09,.016,.68,qt+.06+_*.105,-.24,{c:13081190,vary:.3,grain:"x"}),a.box("wood",.42,.09,.016,.68,qt+.06+_*.105,.2,{c:13081190,vary:.3,grain:"x"}),a.box("wood",.016,.09,.44,.475,qt+.06+_*.105,-.02,{c:13081190,vary:.3,grain:"z"});a.box("wood",.46,.022,.5,.68,qt+.545,-.02,{c:mi,grain:"z"}),a.box("lac",.3,.07,.36,.68,qt+.6,-.02,{c:4481084,r:.012});for(let _ of[-.12,.09])a.add("metal",new gn(.05,.005,6,24).rotateX(Math.PI/2),.68,qt+.645,_-.005,{c:2894892}),a.box("metal",.16,.006,.006,.68,qt+.65,_,{c:2894892}),a.box("metal",.006,.006,.16,.68,qt+.65,_,{c:2894892});a.lathe("metal",[[0,0],[.075,0],[.08,.01],[.08,.1],[.076,.1],[.074,.012],[0,.012]],.68,qt+.654,.09,{c:11119534}),a.cyl("metal",.006,.006,.16,.55,qt+.735,.09,{c:2236962,rot:[0,0,Math.PI/2]}),a.box("plastic",.17,.4,.3,.8,qt+.21,-1.12,{c:12175826,r:.03,s:3}),a.cyl("plastic",.025,.025,.04,.8,qt+.43,-1.04,{c:2314362}),Yr(a,.76,1.17,-1.42),e.bare=a.build();let l=t();{let P=.43000000000000005,N=1.49;l.box("wood",.5,.03,1.4,.68,qt+.09,(-1.2+.2)/2,{c:mi}),l.box("rubber",.5-.07,.08,1.4,.68+.03,qt+.05,(-1.2+.2)/2,{c:1381653}),l.box("wood",.5,N-qt-.1,.018,.68,(N+qt+.1)/2,.2-.009,{c:mi,grain:"y"}),l.box("wood",.5,N-qt-.1,.018,.68,(N+qt+.1)/2,-1.2+.009,{c:mi,grain:"y"}),l.box("wood",.02,N-qt-.12,1.4-.03,P+.03,(N+qt+.08)/2,(-1.2+.2)/2,{c:7164470});let z=(it,Lt,Et,Vt,le=Km)=>{l.box("lac",.02,Vt-.006,Lt-.006,P+.008,Et+Vt/2,it,{c:le,r:.003});for(let[lt,St,_t,Ht]of[[0,Vt/2-.03,Lt-.006,.054],[0,-Vt/2+.03,Lt-.006,.054],[Lt/2-.03,0,.054,Vt-.006],[-Lt/2+.03,0,.054,Vt-.006]])l.box("lac",.012,Ht,_t,P-.006,Et+Vt/2+St,it+lt,{c:le,r:.002})},k=(it,Lt)=>{l.add("metal",new Be(.006,.006,.02,10).rotateZ(Math.PI/2),P-.018,Lt,it,{c:11570510}),l.add("metal",new An(.013,14,10),P-.03,Lt,it,{c:11570510})};z(-.03,.44,qt+.1,.66),k(-.2,qt+.66);for(let[it,Lt]of[[qt+.1,.27],[qt+.37,.21],[qt+.58,.18]])z(-.96,.46,it,Lt),k(-.96,it+Lt/2);l.box("gloss",.03,.64,.45,P+.004,qt+.43,-.49,{c:1118740,r:.008}),l.box("metal",.02,.02,.36,P-.022,qt+.7,-.49,{c:9408916,r:.008});for(let it=0;it<5;it++)l.box("rubber",.004,.004,.36,P-.012,qt+.135+it*.012,-.49,{c:0,r:.001});let G=(it,Lt,Et,Vt)=>l.box("wood",it,.035,Lt,Et,N+.005,Vt,{c:13212258,grain:"z",r:.005}),W=.52,H=.84,q=-.24,Q=.1,ut=P-.02,bt=.945;G(bt-ut,q- -1.2+.01,(ut+bt)/2,(-1.2+q)/2-.005),G(bt-ut,.2-Q+.01,(ut+bt)/2,(.2+Q)/2+.005),G(W-ut,Q-q,(ut+W)/2,(q+Q)/2),G(bt-H,Q-q,(bt+H)/2,(q+Q)/2);let U=[(W+H)/2,(q+Q)/2],$=H-W,rt=Q-q;l.box("metal",$,.008,rt,U[0],N-.15,U[1],{c:12566980});for(let it of[-1,1])l.box("metal",.008,.18,rt,U[0]+it*$/2,N-.062,U[1],{c:12566980}),l.box("metal",$,.18,.008,U[0],N-.062,U[1]+it*rt/2,{c:12566980}),l.box("metal",.016,.005,rt+.03,U[0]+it*($/2+.004),N+.025,U[1],{c:13619668}),l.box("metal",$+.03,.005,.016,U[0],N+.025,U[1]+it*(rt/2+.004),{c:13619668});l.cyl("metal",.022,.022,.004,U[0],N-.144,U[1],{c:5593180}),l.cyl("metal",.022,.024,.03,.885,N+.035,U[1],{c:1908256}),l.tube("metal",[[.885,N+.03,U[1]],[.885,N+.22,U[1]],[.86,N+.29,U[1]],[.8,N+.31,U[1]],[.75,N+.28,U[1]],[.742,N+.23,U[1]]],.0095,{c:1908256,n:40}),l.cyl("metal",.004,.005,.06,.875,N+.06,U[1]-.045,{c:1908256,rot:[-.9,0,0]}),l.box("gloss",.34,.012,.46,.67,N+.03,-.66,{c:723724,r:.005});for(let it of[-.78,-.54]){l.cyl("metal",.03,.036,.014,.68,N+.043,it,{c:3816253});for(let Lt=0;Lt<4;Lt++){let Et=Lt*Math.PI/2+.785;l.box("metal",.075,.008,.008,.68+Math.cos(Et)*.06,N+.06,it-Math.sin(Et)*.06,{c:1842205,rot:[0,Et,0]})}l.add("metal",new gn(.095,.004,6,32).rotateX(Math.PI/2),.68,N+.056,it,{c:1842205}),l.add("metal",new Be(.014,.016,.018,18),.53,N+.044,it,{c:11580085})}let xt=N+.066;l.lathe("lac",[[0,0],[.078,0],[.09,.012],[.09,.05],[.072,.1],[.045,.125],[.04,.13],[.02,.138],[0,.14]],.68,xt,-.78,{c:10239772}),l.add("metal",new An(.011,12,8),.68,xt+.15,-.78,{c:2763306}),l.tube("lac",[[.62,xt+.05,-.78],[.575,xt+.075,-.78],[.56,xt+.115,-.78]],.011,{c:10239772,n:12}),l.tube("wood",[[.615,xt+.09,-.78],[.62,xt+.19,-.78],[.68,xt+.215,-.78],[.74,xt+.19,-.78],[.745,xt+.09,-.78]],.007,{c:Ri}),l.box("wood",.024,.24,.32,.905,N+.145,-1.02,{c:Ri,r:.01,rot:[0,0,.12],grain:"z"}),l.box("wood",.24,.02,.17,.6,N+.033,-1.07,{c:14728588,r:.008,grain:"x"}),l.pad("cloth",.19,.075,.095,.6,N+.078,-1.07,{c:11565118,e:2.6,puff:.3,wr:.004});let dt=(it,Lt,Et,Vt=0)=>{l.lathe("lac",[[0,0],[.035,0],[.04,.006],[.041,.085],[.037,.086],[.035,.01],[0,.01]],it,N+.024,Lt,{c:Et}),l.add("lac",new gn(.024,.0055,8,18,Math.PI).rotateZ(-Math.PI/2).rotateY(Vt),it+Math.cos(Vt)*.04,N+.068,Lt-Math.sin(Vt)*.04,{c:Et})};dt(.82,-.3,Jo,2.4),dt(.46,-.33,4020326,1.2),l.cyl("gloss",.026,.028,.13,.86,N+.09,-.42,{c:4872732}),l.cyl("gloss",.01,.016,.05,.86,N+.175,-.42,{c:4872732}),l.cyl("lac",.03,.03,.09,.9,N+.07,-.51,{c:14210248}),l.cyl("wood",.031,.031,.018,.9,N+.124,-.51,{c:rr}),l.add("cloth",Xr(.24,.34,14,14,(it,Lt)=>[Math.sin(it*34)*.006-.01,-Lt,it]),P-.035,qt+.52,-.5,{c:13616818});for(let[it,Lt,Et]of[[-2.55,-1.4,1],[-1.38,.2,1],[-2.55,-1,-1]]){let Vt=Lt-it>1.3?3:2,le=Lt-it;l.box("wood",.26,.018,le,Et*.735,2.385,(it+Lt)/2,{c:mi});for(let lt=0;lt<Vt;lt++){let St=le/Vt,_t=it+St*(lt+.5);l.box("lac",.018,.17,St-.006,Et*.605,2.478,_t,{c:Km,r:.003,rot:[0,0,Et*0]}),l.box("metal",.012,.012,.1,Et*.588,2.42,_t,{c:11570510,r:.004})}}for(let[it,Lt]of[[-.59,1.5],[-1.97,1.05]])l.box("glow",.012,.005,Lt,.66,2.373,it)}hl(l,.875,1.515,.13,.85);{let S=1.4300000000000002,C=1.2;l.box("wood",1.84,.03,S,0,C-.015,(-1.27+-2.7)/2,{c:mi,grain:"x"}),l.box("wood",1.84,C-qt-.02,.02,0,(C+qt)/2,-1.27-.02,{c:7164470});for(let P of[-.455,.455])for(let[N,z]of[[qt+.03,.22],[qt+.255,.22]])l.box("wood",.89,z-.006,.02,P,N+z/2,-1.27,{c:mi,grain:"x",r:.004,vary:.12}),l.box("rubber",.16,.022,.006,P,N+z-.035,-1.27+.009,{c:1182984,r:.01,s:2});l.pad("cloth",1.8,.17,S-.05,0,C+.085,(-1.27+-2.7)/2,{c:13223096,e:14,puff:.02,n:20});let I=(P,N,z,k,G,W,H,q)=>Xr(P,N,64,70,(Q,ut)=>{let bt=Q,U=Q+q,$=ut+N/2,rt=k+$,xt=Math.max(0,rt-G),dt=W*(ge(U*2.2+H,rt*2.6)+.55*ge(U*5.5,rt*4.2+H)+.25*ge(U*13+H,rt*9)),it=Math.min(1,(P/2-Math.abs(bt))/.06,$/.05),Lt=Math.sqrt(Math.max(0,it))*.035;if(xt<=0)return[bt,z+Lt+dt,rt];let Et=.05,Vt=Math.min(xt/Et,Math.PI/2),le=Math.max(0,xt-Et*Math.PI/2);return[bt*(1+le*.02),z+Lt-Et+Et*Math.cos(Vt)-le,G+Et*Math.sin(Vt)+Lt*.6+(dt*1.2+Math.sin(U*26+H)*.008)*Math.min(1,le*5+.3)]});l.add("cloth",I(1.46,1.5,C+.182,-2.7+.02,-1.27+.012,.011,3,-.16),-.16,0,0,{c:12564390}),l.add("cloth",I(.6,1.52,C+.196,-2.7+.02,-1.27+.026,.011,3,-.5),-.5,0,0,{c:qr});for(let P of[-2.36,-1.72])l.pad("cloth",.4,.16,.6,.67,C+.26,P,{c:12893873,e:3,puff:.45,wr:.012,n:18,rot:[0,0,.28]});l.pad("cloth",.36,.14,.36,.48,C+.29,-2.1,{c:6254424,e:3.2,puff:.5,wr:.008,rot:[0,.2,.6]}),l.pad("cloth",.34,.13,.34,.5,C+.28,-1.62,{c:12618302,e:3.2,puff:.5,wr:.008,rot:[0,-.3,.55]}),l.box("lac",.13,.022,.19,-.74,C+.245,-2.35,{c:3099228,rot:[0,.4,0]}),l.box("lac",.125,.02,.18,-.735,C+.266,-2.35,{c:12166010,rot:[0,.2,0]})}Yr(l,-.8,1.4,-2.55);{let _=new Ie(.62,1.55,24,40).rotateX(-Math.PI/2),T=_.attributes.position;for(let S=0;S<T.count;S++)T.setY(S,.006+.004*Math.max(0,ge(T.getX(S)*4,T.getZ(S)*3)));_.computeVertexNormals(),l.add("rug",_,-.13,qt+.01,-.44,{uv:!0,c:16777215})}{for(let _ of[-1,1]){let T=[];for(let S=0;S<=28;S++){let C=S/28;T.push([_*.575,2.4-Math.abs(Math.sin(C*Math.PI*4))*.045,.15-C*2.7])}l.tube("rubber",T,.0022,{c:2236962,n:110,seg:4});for(let S=1;S<28;S+=1){let C=T[S];l.add("glow",new An(.0075,8,6),C[0],C[1]-.008,C[2])}}l.lathe("cloth",[[.175,.004],[.17,0],[.085,.004],[.08,.02],[.072,.09],[.05,.11],[0,.112]],-.6,1.425,-2.38,{c:11111004,rot:[.05,0,-.06]})}e.full=l.build();let h=t(),d=.19;h.add("plastic",new gn(d,.0145,14,64),0,0,0,{c:1447447,scale:6}),h.pad("plastic",.13,.05,.115,0,-.005,.02,{c:1842463,e:4,puff:.3,rot:[Math.PI/2,0,0]});for(let _ of[Math.PI+.12,-.12,-Math.PI/2])h.box("metal",d-.05,.026,.008,Math.cos(_)*(d+.035)/2,Math.sin(_)*(d+.035)/2,.008,{c:5987680,r:.004,rot:[0,0,_]});h.add("lac",new Be(.014,.014,.004,24).rotateX(Math.PI/2),0,0,-.014,{c:16734751});let u=new jt,f=h.build();u.add(f),u.position.set(.42,1.43,1.05),u.rotation.x=.46,e.spin=f;let p=t();p.cyl("plastic",.035,.05,.26,0,0,.14,{c:1776670,rot:[Math.PI/2,0,0]});for(let _ of[-1,1])p.box("plastic",.13,.014,.014,_*.1,0,.065,{c:Ai,r:.006,rot:[0,-_*.1,_*.15]});u.add(p.build()),e.wheel=u;let y=rl(512,256,(_,T,S)=>{_.fillStyle="#0b0c0d",_.fillRect(0,0,T,S);let C=(I,P,N,z,k,G,W)=>{_.strokeStyle="#d9d7cf",_.fillStyle="#d9d7cf",_.textAlign="center",_.textBaseline="middle",_.font=`500 ${N*.19|0}px "IBM Plex Mono", monospace`;for(let H=0;H<=z*2;H++){let q=Math.PI*(.75+1.5*H/(z*2)),Q=Math.cos(q),ut=Math.sin(q),bt=H%2===0;_.strokeStyle=W&&H/2>=W?"#ff5a1f":"#d9d7cf",_.lineWidth=bt?3:1.5,_.beginPath(),_.moveTo(I+Q*N*.94,P+ut*N*.94),_.lineTo(I+Q*N*(bt?.8:.86),P+ut*N*(bt?.8:.86)),_.stroke(),bt&&_.fillText(String(H/2*G),I+Q*N*.63,P+ut*N*.63)}_.font=`400 ${N*.13|0}px "IBM Plex Mono", monospace`,_.fillStyle="#8f8d86",_.fillText(k,I,P+N*.42)};C(142,128,112,8,"km/h",20),C(370,128,112,6,"x1000 rpm",1,5)});i.gauge.map=y,i.gauge.emissiveMap=y,i.gauge.emissive.set(16777215),i.gauge.emissiveIntensity=.15;let g=new jt,m=new se(new Ie(.35,.155).rotateY(Math.PI),i.gauge);g.add(m),g.position.set(.42,1.527,1.257),g.rotation.x=.42,e.gauges=g;let x=_=>{let T=new se(new Pe(.052,.0032,.002).translate(.021,0,0),new cn({color:16734751})),S=new jt;return S.add(T),S.position.set(_,0,-.004),S.rotation.y=Math.PI,g.add(S),T};e.nSpeed=x(.0778),e.nRev=x(-.0778);let b=document.createElement("canvas");b.width=256,b.height=112,e.radio={c:b,t:new Xn(b),s:""},e.radio.t.colorSpace=qe,i.screen.emissiveMap=e.radio.t,i.screen.emissive.set(16777215),i.screen.emissiveIntensity=1;let M=new se(new Ie(.21,.092).rotateY(Math.PI),i.screen);M.position.set(.02,1.335,1.2275),M.rotation.x=.08,e.screen=M;let E=new jt,w=t();w.cyl("rubber",.001,.001,.09,0,-.045,0,{c:2236962,seg:4});let v=new In;v.moveTo(0,.035);for(let[_,T]of[[.016,.012],[.009,.012],[.024,-.012],[.012,-.012],[.03,-.036],[.005,-.036],[.005,-.048],[-.005,-.048],[-.005,-.036],[-.03,-.036],[-.012,-.012],[-.024,-.012],[-.009,.012],[-.016,.012]])v.lineTo(_,T);return w.add("wood",new is(v,{depth:.004,bevelEnabled:!1}),0,-.125,0,{c:rr}),E.add(w.build(!1)),E.position.set(0,2.265,1.18),e.tag=E,e}var ig=[{id:"loft",name:"Pop-up loft",cost:680,needs:"rack",desc:"A bedroom on the roof. Folds flat to drive, lifts up when you camp. You always wake up fully rested."},{id:"annex",name:"Canvas side room",cost:360,needs:"awning",desc:"Walls, a floor and chairs under the awning, joined to the sliding door. Resting by the fire counts double."},{id:"green",name:"Greenhouse",cost:780,tail:1,desc:"A glass garden on wheels, towed behind the van. Grows $35 of food every night."},{id:"sauna",name:"Sauna",cost:880,tail:1,desc:"Cedar walls, hot stones and a big back window. An hour in it gives you back 30% rest."},{id:"dark",name:"Photo darkroom",cost:820,tail:1,desc:"Develop your own prints: lookout photos pay 35% more. Your album hangs on the line inside."}],Us=2.85,Cd=[0,.5,-3.06],ul=i=>new at(i,i),NE=new ue,Ko=(i,t,e,n,s)=>{let r=new As;return r.moveTo(i+s,t),r.lineTo(e-s,t),r.quadraticCurveTo(e,t,e,t+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(i+s,n),r.quadraticCurveTo(i,n,i,n-s),r.lineTo(i,t+s),r.quadraticCurveTo(i,t,i+s,t),r};function tg(i=.1){let t=new bi({color:0,roughness:.02,metalness:0,transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0,blending:Io,blendSrc:Lo,blendDst:Dr});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float back = gl_FrontFacing ? 0.0 : 1.0, fr = 0.04 + 0.96 * pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 5.0 );
    outgoingLight *= mix( 0.9, 0.2, back ); gl_FragColor = vec4( outgoingLight, clamp( mix( ${i.toFixed(2)}, 1.0, fr * mix( 1.0, 0.3, back ) ), 0.0, 1.0 ) );`)},t.customProgramCacheKey=()=>"roomGlass"+i,t}var sg=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTP = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTP;
float foldH( vec3 p ) { float a = p.x + p.z, w = sin( p.y * 1.7 + a * 1.3 ) * 1.4; return 0.011 * sin( a * 3.1 + p.y * 1.9 + w ) + 0.006 * sin( a * 5.3 - p.y * 4.1 + w * 1.7 ) + 0.0022 * sin( a * 15.0 + p.y * 3.0 + 3.0 * sin( p.y * 2.6 + a ) ); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float fh = foldH( vTP ); vec3 dx = dFdx( - vViewPosition ), dy = dFdy( - vViewPosition ), r1 = cross( dy, normal ), r2 = cross( normal, dx ); float dt = dot( dx, r1 ); normal = normalize( abs( dt ) * normal - sign( dt ) * ( dFdx( fh ) * r1 + dFdy( fh ) * r2 ) ); }`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= 1.0 + 3.5 * foldH( vTP * 0.8 + 3.0 ); if ( vTP.x < -1.0 ) diffuseColor.rgb *= mix( vec3( 0.50, 0.42, 0.33 ), vec3( 1.0 ), smoothstep( -0.15, 0.55, vTP.y + 6.0 * foldH( vTP * 1.7 ) ) );`)},Mb=i=>{let t=i.onBeforeCompile;i.onBeforeCompile=n=>{t(n),sg(n)};let e=i.customProgramCacheKey;return i.customProgramCacheKey=()=>(e?e.call(i):"")+"folds",i},rg=i=>Zo(new Xt({vertexColors:!0,roughness:.95,normalMap:Qh().weave,normalScale:ul(.2),side:Ee}),sg,i),dl=(i,t,e)=>{let n=Ko(...t).getPoints(6).map(o=>e(o.x,o.y));i.tube("canvas",[...n,n[0],n[1]].map(o=>[o.x,o.y,o.z]),.01,{c:8748390,n:90,seg:6});let s=new Tr(new In(Ko(...t).getPoints(6)),6),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=e(r.getX(o),r.getY(o));r.setXYZ(o,a.x,a.y,a.z)}s.computeVertexNormals(),i.add("net",s,0,0,0,{})};function og(i){let{wood:t,peel:e,weave:n}=Qh(),s=(o,a,c)=>{let l=Ds(new Xt({vertexColors:!0,...o}));return a&&(l.onBeforeCompile=a,l.customProgramCacheKey=()=>"out"+c),l},r=new bi({color:16777215,roughness:.5,clearcoat:1,clearcoatRoughness:.05,vertexColors:!0});return r.onBeforeCompile=o=>{Object.assign(o.uniforms,{uUp:i.uUp,uLo:i.uLo,uStripe:i.uStripe}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRP = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRP; uniform vec3 uUp; uniform vec3 uLo; uniform vec3 uStripe;`).replace("#include <color_fragment>","float y = vRP.y, aa = fwidth( y ); vec3 pc = mix( uLo, uUp, smoothstep( 1.315 - aa, 1.315 + aa, y ) ); pc = mix( pc, uStripe, max( 1.0 - smoothstep( 0.03 - aa, 0.03 + aa, abs( y - 1.315 ) ), 1.0 - smoothstep( 0.008 - aa, 0.008 + aa, abs( y - 1.252 ) ) ) ); diffuseColor.rgb *= pc;")},r.customProgramCacheKey=()=>"roomPaint",{clad:s({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1.1,normalScale:ul(.6)},Ed,"clad"),wood:s({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1}),paint:r,lac:s({roughness:.4,normalMap:e,normalScale:ul(.05)}),plastic:s({roughness:.72,normalMap:e,normalScale:ul(.2)}),metal:s({roughness:.34,metalness:1}),rubber:s({roughness:.9}),canvas:Mb(Gr(s({roughness:.95,normalMap:n,normalScale:ul(.2),side:Ee}),16767136,1)),net:new Xt({color:789774,roughness:1,transparent:!0,opacity:.34,side:Ee,depthWrite:!1}),glass:tg(.1),smoke:tg(.3)}}var tu=(i,t,e,n,s,r,o,a,c)=>{let l=nn(c*977+3);for(let h=0;h<o;h++){let d=l()*6.283,u=Math.pow(l(),.7),f=r*(.25+.75*Math.sin(Math.PI*Math.min(1,u*.85+.12)))*l(),p=(.055+l()*.05)*(r/.14),y=new Ie(p*.62,p,2,3),g=y.attributes.position;for(let x=0;x<g.count;x++){let b=g.getY(x)/p+.5;g.setXYZ(x,g.getX(x)*Math.sin(Math.PI*Math.min(1,b*.9+.1)),b*p*.35-b*b*p*.35,b*p+0)}y.rotateX(-.2-l()*.7),y.computeVertexNormals();let m=new Tt(a).multiplyScalar(.7+l()*.6);i.add("leaf",y,t+Math.sin(d)*f,e+u*s,n+Math.cos(d)*f,{rot:[0,d,0],c:m})}for(let h=0;h<3;h++)i.cyl("leaf",.003,.005,s*.9,t+(l()-.5)*r*.5,e+s*.45,n+(l()-.5)*r*.5,{c:4872748,seg:5})},eg=(i,t,e,n,s,r)=>{let o=(u,f,p)=>{let y=Math.cos(s),g=Math.sin(s);return[t+u*y+p*g,e+f,n-u*g+p*y]},a=(u,f,p=.014,y="wood",g=Ri)=>i.tube(y,[o(...u),o(...f)],p,{c:g,n:2,seg:8});for(let u of[-1,1])a([u*.27,0,.28],[u*.27,.92,-.26]),a([u*.27,0,-.26],[u*.27,.52,.27]),a([u*.28,.56,-.12],[u*.28,.56,.26],.018);a([-.27,.4,.24],[.27,.4,.24]),a([-.27,.92,-.26],[.27,.92,-.26]),a([-.27,.32,-.12],[.27,.32,-.12]);let c=new Ie(.52,1,8,24),l=c.attributes.position,h=[[.24,.41],[.06,.33],[-.1,.36],[-.18,.6],[-.26,.92]],d=new Ts(h.map(u=>new L(0,u[1],u[0])));for(let u=0;u<l.count;u++){let f=l.getY(u)+.5,p=d.getPoint(f),y=.03*(1-(l.getX(u)/.26)**2)*Math.sin(f*3.14),g=o(l.getX(u),p.y-y,p.z-y*.3);l.setXYZ(u,...g)}c.computeVertexNormals(),i.add("cloth",c,0,0,0,{c:r})},ng=(i,t,e,n,s)=>{i.lathe("lac",[[0,0],[.035,0],[.04,.006],[.041,.085],[.037,.086],[.035,.01],[0,.01]],t,e,n,{c:s}),i.add("lac",new gn(.024,.0055,8,18,Math.PI).rotateZ(-Math.PI/2),t+.04,e+.044,n,{c:s})},Pd=(i,t,e=.16)=>{let n=new Ts(t.map(o=>new L(...o))),s=n.getLength(),r=Math.round(s/e);i.tube("rubber",t,.0022,{c:2236962,n:90,seg:4});for(let o=1;o<r;o++){let a=n.getPointAt(o/r);i.add("glow",new An(.0085,8,6),a.x,a.y-.01,a.z)}},ni=.9,De=.62,xi=-1.62,Wi=1.52;function bb(i,t,e=2.5){let n=[],s=(c,l,h,d,u,f)=>{for(let p=0;p<=f;p++){let y=d+(u-d)*p/f;n.push([c+Math.cos(y)*h,l+Math.sin(y)*h])}};((c,l,h,d)=>{for(let u=0;u<d;u++)n.push([c,l+(h-l)*u/d])})(Wi,.52,e-i,26),s(Wi-i,e-i,i,0,Math.PI/2,10);let o=Wi-i,a=xi+t;for(let c=1;c<30;c++)n.push([o+(a-o)*c/30,e+.05*Math.sin(Math.PI*c/30)]);s(xi+t,e-t,t,Math.PI/2,Math.PI,10);for(let c=1;c<=26;c++)n.push([xi,e-t+(.52-e+t)*c/26]);return n}function Td(i,t,e,n,s,r,o){let a=[],c=[],l=[];for(let d=t;d<=e;d++){let u=i[Math.max(0,d-1)],f=i[Math.min(i.length-1,d+1)],p=Math.hypot(f[0]-u[0],f[1]-u[1]),y=(f[1]-u[1])/p,g=-(f[0]-u[0])/p,m=o?-1:1;for(let x of[n,s])a.push(x,i[d][1]+g*r,i[d][0]+y*r),c.push(0,g*m,y*m);if(d>t){let x=(d-t)*2;o?l.push(x-2,x,x-1,x-1,x,x+1):l.push(x-2,x-1,x,x-1,x+1,x)}}let h=new ce;return h.setAttribute("position",new zt(a,3)),h.setAttribute("normal",new zt(c,3)),h.setIndex(l),h}var Ad=(i,t)=>{let e=[];return i.forEach((n,s)=>{t(n[0],n[1])&&e.push(s)}),[e[0],e[e.length-1]]},Rd=[.36,.6,1.06,2.28],Sb={green:{rf:.35,rr:.35,ext:"clad",extC:8016438,int:"boards",inC:13219738,frame:1513755,side:[[-1.5,1.18,-.62,2.3],[-.56,1.18,.28,2.3]],other:[[-1.5,1.18,-.62,2.3],[-.56,1.18,.4,2.3],[.46,1.18,1.36,2.3]],front:[1.18,2.12],back:[1.18,2.12],roof:[-1.15,1],glassDoor:1},sauna:{rf:.55,rr:.55,ext:"clad",extC:2892059,int:"boards",inC:14529928,frame:1052946,side:[[-.3,1.4,.12,2]],other:[],back:[1.28,1.93],glassDoor:1},dark:{rf:.4,rr:.4,ext:"paint",extC:16777215,int:"lac",inC:10133660,frame:1316118,side:[],other:[[-.95,1.62,.35,2.16]]}},wb={green:{w:[[[.88,1.74,-.05],[-1,0,0],2.9],[[-.88,1.74,-.1],[1,0,0],2.4],[[0,2.5,-.1],[0,-1,0],2.9],[[0,1.65,1.5],[0,0,-1],1.3],[[0,1.65,-1.6],[0,0,1],1.3]],l:[[0,2.35,.6],[0,2.35,-.7]],o:{base:.14,gain:1.5}},sauna:{w:[[[0,1.6,-1.6],[0,0,1],.9],[[-.88,1.4,.71],[1,0,0],1.1],[[-.88,1.7,-.09],[1,0,0],.25]],l:[[.55,1.1,.72],[-.2,1.1,-1.35],[.3,2.3,-.4]],o:{base:.06,col:[1,.6,.3]}},dark:{w:[[[.88,1.9,-.3],[-1,0,0],.7],"e += uDoorO * win( p, n, vec3( -0.9, 1.45, 0.7 ), vec3( 1.0, 0.0, 0.0 ), 1.2 );"],l:[[.2,2.3,.4],[.2,2.3,-.9]],o:{base:.16,gain:1.9,col:[1,.36,.2]}}};function ag(i,t,e,n){let s=Sb[i],r=wb[i],o={uVanInv:{value:new ue},uLamp:{value:0},uDoorO:{value:0}},a=cl(i,o,r.w,r.l,r.o),c=$o(a),l=bb(s.rf,s.rr),h=l.length-1,d=new jt,u=new un(e),f=Object.assign(new un(c),{room:a}),p=new un(e),y=U=>{let $=new In;l.forEach((rt,xt)=>xt?$.lineTo(rt[0],rt[1]):$.moveTo(rt[0],rt[1])),$.closePath();for(let rt of U)$.holes.push(Ko(rt[0],rt[1],rt[2],rt[3],rt[4]??.04));return $},g=(U,$,rt)=>new is(y(U),{depth:rt,bevelEnabled:!1,curveSegments:6}).rotateY(-Math.PI/2).translate($+rt,0,0),m=[...s.side,Rd],x=s.other;u.add(s.ext,g(x,ni-.025,.025),0,0,0,{c:s.extC}),u.add(s.ext,g(m,-ni,.025),0,0,0,{c:s.extC}),f.add(s.int,g(x,ni-.05,.024),0,0,0,{c:s.inC}),f.add(s.int,g(m,-ni+.026,.024),0,0,0,{c:s.inC});let b=[];s.front&&b.push(Ad(l,(U,$)=>U>Wi-.001&&$>=s.front[0]&&$<=s.front[1])),s.roof&&b.push(Ad(l,(U,$)=>$>2.49&&U<=s.roof[1]&&U>=s.roof[0])),s.back&&b.push(Ad(l,(U,$)=>U<xi+.001&&$>=s.back[0]&&$<=s.back[1])),b.sort((U,$)=>U[0]-$[0]);let M=ni,E=.76,w=0,v=(U,$,rt,xt)=>{u.add(s.ext,Td(l,U,$,rt,xt,0,!1),0,0,0,{c:s.extC,grain:"x"}),f.add(s.int,Td(l,U,$,rt*.965,xt*.965,-.048,!0),0,0,0,{c:s.inC,grain:"x"})},_=(U,$,rt,xt,dt,it,Lt)=>u.box("metal",xt,dt,it,U,$,rt,{c:s.frame,r:.006,rot:Lt});for(let[U,$]of b){v(w,U,-M,M),v(U,$,-M,-E),v(U,$,E,M),w=$,p.add("glass",Td(l,U,$,-E,E,-.012,!1));for(let xt of[U,$])_(0,l[xt][1],l[xt][0],E*2+.05,.05,.05);let rt=Math.max(2,Math.round(($-U)/5));for(let xt of[-E,...i==="green"?[0]:[],E])for(let dt=0;dt<rt;dt++){let it=l[Math.round(U+($-U)*dt/rt)],Lt=l[Math.round(U+($-U)*(dt+1)/rt)],Et=Math.hypot(Lt[0]-it[0],Lt[1]-it[1]);_(xt,(it[1]+Lt[1])/2,(it[0]+Lt[0])/2,.036,.05,Et+.01,[-Math.atan2(Lt[1]-it[1],Lt[0]-it[0]),0,0])}}v(w,h,-M,M);let T=(U,$,rt)=>{let[xt,dt,it,Lt]=U,Et=$*(ni-.024);for(let Vt of[dt,Lt])_(Et,Vt,(xt+it)/2,.062,.032,it-xt+.03);for(let Vt of[xt,it])_(Et,(dt+Lt)/2,Vt,.062,Lt-dt+.03,.032);rt&&_(Et,dt+(Lt-dt)*.68,(xt+it)/2,.04,.02,it-xt)},S=(U,$,rt="glass")=>p.add(rt,new Ie(U[2]-U[0],U[3]-U[1]).rotateY($*Math.PI/2),$*(ni-.02),(U[1]+U[3])/2,(U[0]+U[2])/2);s.side.forEach(U=>{T(U,-1,i==="green"),S(U,-1)}),x.forEach(U=>{T(U,1,i==="green"),S(U,1,i==="dark"?"smoke":"glass")}),T(Rd,-1);for(let U of[-1,1])u.tube("metal",l.filter(($,rt)=>rt%2===0||rt===h).map($=>[U*ni,$[1],$[0]]),.017,{c:s.frame,n:150,seg:6});f.box("boards",ni*2-.06,.03,Wi-xi-.06,0,De-.015,(xi+Wi)/2,{c:i==="sauna"?12160867:i==="dark"?6968902:10126440}),u.box("rubber",ni*2,.06,Wi-xi,0,.53,(xi+Wi)/2,{c:1315860});for(let U of[-1,1]){u.box("metal",.06,.1,Wi-xi,U*.62,.45,(xi+Wi)/2,{c:2369064}),u.tube("metal",[[U*.62,.45,Wi-.1],[0,.47,Us-.12]],.035,{c:2369064,n:2});let $=new Be(.44,.44,.24,28,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);u.add("plastic",$,U*1.02,.38,0,{c:1710877}),u.add("plastic",Eb($),U*1.02,.38,0,{c:1052946}),u.box("lac",.1,.19,.03,U*.8,.78,xi-.018,{c:1315860,r:.01}),u.box("lac",.07,.04,.02,U*.8,.78,xi-.034,{c:11028490,r:.006}),u.box("lac",.03,.03,.05,U*(ni+.004),.75,1.25,{c:11028490,r:.006})}u.box("metal",.09,.08,.26,0,.49,Us-.08,{c:3816511,r:.02}),u.cyl("metal",.022,.022,.62,.16,.55,2.35,{c:9079951}),u.cyl("rubber",.08,.08,.05,.16,.24,2.35,{c:1381653,rot:[0,0,Math.PI/2]}),u.cyl("metal",.03,.03,1.9,0,.36,0,{c:1842463,rot:[0,0,Math.PI/2]}),u.box("plastic",.62,.3,.36,0,.68,1.84,{c:1842463,r:.03,s:2}),u.box("metal",.1,.03,.02,0,.74,2.025,{c:ds}),u.tube("rubber",[[-.05,.52,1.7],[-.1,.4,2.3],[-.06,.44,2.95]],.009,{c:789516}),u.box("metal",.26,.025,.56,-ni-.15,.36,.71,{c:5593180,r:.006});for(let U of[.47,.95])u.box("metal",.03,.18,.03,-ni-.06,.45,U,{c:2763822});let C=[];for(let U of[-1,1])for(let $ of[.83,.72]){let rt=new se(new Pe(.075,.045,.02).translate(U*.8,$,xi-.034),n);C.push(rt)}let I=new jt,P=new un(e),N=new un(e),[z,k,G,W]=Rd,H=G-z-.012,q=W-k-.012;if(I.position.set(-ni+.004,k+.006,G-.006),s.glassDoor){for(let U of[.045,H-.045])P.box("wood",.034,q,.09,0,q/2,-U,{c:i==="sauna"?Ri:2763822,grain:"y"});for(let[U,$]of[[.05,.1],[q-.045,.09],...i==="green"?[[.62,.05]]:[]])P.box("wood",.034,$,H,0,U,-H/2,{c:i==="sauna"?Ri:2763822});N.add("smoke",new Ie(H-.17,q-.18).rotateY(-Math.PI/2),0,q/2,-H/2)}else P.add("paint",new Pe(.03,q,H).translate(0,q/2+k+.006,-H/2),0,0,0,{c:16777215});s.glassDoor?P.tube("wood",[[-.05,.62,-H+.06],[-.05,1.02,-H+.06]],.014,{c:rr,n:2}):P.box("metal",.03,.03,.12,-.03,.72,-H+.09,{c:ds});let Q=P.build();if(!s.glassDoor){let U=Q.children.find($=>$.material===e.paint);U&&(U.position.y=-k-.006)}if(I.add(Q),s.glassDoor){let U=N.build(!1);U.children.forEach($=>{$.renderOrder=3,$.userData.glass=1}),I.add(U)}d.add(I),i==="dark"&&(c.red=new cn({color:16722448})),Tb[i](f,u,c,s);let ut=p.build(!1);ut.children.forEach(U=>{U.renderOrder=3,U.receiveShadow=!1,U.userData.glass=1}),d.add(u.build(),f.build(),ut,...C);let bt=[-1,1].map(U=>{let $=t.mkWheel(.42);return $.scale.setScalar(.86),$.position.set(U*1.02,.36,0),$.userData.face.rotation.y=U<0?Math.PI:0,d.add($),$});return d.traverse(U=>{U.layers.enable(1),U.userData.glass&&U.layers.disable(1)}),{id:i,G:d,u:o,m:c,door:I,wheels:bt,chimney:i==="sauna"?[.55,3.05,1.02]:null,prints:c.prints,open:0}}function Eb(i){let t=i.clone(),e=t.index.array;for(let s=0;s<e.length;s+=3){let r=e[s];e[s]=e[s+1],e[s+1]=r}let n=t.attributes.normal;for(let s=0;s<n.count;s++)n.setXYZ(s,-n.getX(s),-n.getY(s),-n.getZ(s));return t}var Tb={green(i,t,e){let r=(h,d,u,f,p=.5)=>{i.box("boards",u,p,f,h,De+p/2,d,{c:10119748,r:.006}),i.box("wood",u+.03,.03,.05,h,De+p+.005,d+f/2,{c:8148020,grain:"x"}),i.box("wood",u+.03,.03,.05,h,De+p+.005,d-f/2,{c:8148020,grain:"x"});for(let m of[-1,1])i.box("wood",.05,.03,f,h+m*u/2,De+p+.005,d,{c:8148020});let y=new Ie(u-.02,f-.02,14,26).rotateX(-Math.PI/2),g=y.attributes.position;for(let m=0;m<g.count;m++)g.setY(m,.014*ge(g.getX(m)*16,g.getZ(m)*16));return y.computeVertexNormals(),i.add("rubber",y,h,De+p+.006,d,{c:2759698}),De+p+.01},o=r(.62,.02,.44,2.9),a=r(-.24,-1.34,1.24,.44);for(let h=0;h<4;h++){let d=-1.15+h*.36,u=.66;i.cyl("wood",.008,.008,.95,u,o+.46,d,{c:13215344,seg:6}),tu(i,u,o+.04,d,.82,.15,62,4156716,h+1);let f=nn(h+40);for(let p=0;p<9;p++)i.add("gloss",new An(.018+f()*.009,12,9),u-.02-f()*.12,o+.16+f()*.55,d+(f()-.5)*.22,{c:f()<.72?11739662:13208092})}let c=(h,d,u,f)=>{for(let p=0;p<15;p++){let y=p*2.4,g=new Ie(.09*u,.12*u,5,4),m=g.attributes.position,x=.35+p/15;for(let b=0;b<m.count;b++){let M=m.getY(b)/(.12*u)+.5,E=m.getX(b);m.setXYZ(b,E*Math.sin(Math.PI*Math.min(1,M*.7+.2)),M*.1*u*(1.5-x)+Math.sin(E*90+M*5)*.006*u,M*.1*u*x)}g.computeVertexNormals(),i.add("leaf",g,h,o+.004,d,{rot:[0,y,0],c:f,vary:.4})}};for(let h=0;h<4;h++)for(let d of[.53,.71])c(d,.32+h*.21,1.05,(h+(d>.6?1:0))%3===0?7154484:8365628);tu(i,.62,o,1.24,.24,.15,60,7311186,21);for(let h=0;h<4;h++)tu(i,-.74+h*.29,a,-1.36,[.34,.5,.28,.62][h],.14,60,[5537850,4024885,8822858,5077564][h],31+h);{let h=nn(5);for(let d=0;d<16;d++)i.add("leaf",new An(.014,8,6),-.74+(h()-.5)*.24,a+.24+h()*.14,-1.36+(h()-.5)*.24,{c:[14262302,12999290,15130832][d%3]})}for(let[h,d]of[[-.42,-.62],[.3,-.78],[-.36,.22]])i.cyl("rubber",.0015,.0015,.34,h,2.3,d,{c:2763306,seg:4}),hl(i,h,2.02,d,1,26,1);let l=6123363;i.pad("cloth",.56,.17,.52,-.46,De+.33,1.12,{c:l,e:4,wr:.004}),i.pad("cloth",.56,.6,.15,-.46,De+.62,1.4,{c:l,e:4,wr:.004,rot:[.16,0,0]});for(let h of[-1,1])i.pad("cloth",.11,.34,.54,-.46+h*.31,De+.4,1.14,{c:l,e:4});for(let h of[-.7,-.22])for(let d of[.92,1.34])i.cyl("wood",.018,.012,.18,h,De+.09,d,{c:Ri,seg:10});i.pad("cloth",.34,.13,.32,-.44,De+.52,1.24,{c:11564588,e:3.2,puff:.5,rot:[1.2,0,.1]});{let h=new Ie(.6,1.15,12,20).rotateX(-Math.PI/2);i.add("rug",h,-.24,De+.012,0,{uv:!0})}i.lathe("metal",[[0,0],[.09,0],[.095,.01],[.085,.17],[.06,.19],[.058,.19],[.08,.165],[.088,.012],[0,.012]],-.6,De,-.92,{c:8359044}),i.tube("metal",[[-.53,De+.05,-.92],[-.42,De+.14,-.92],[-.34,De+.23,-.92]],.01,{c:8359044,n:10}),i.tube("metal",[[-.67,De+.06,-.92],[-.76,De+.15,-.92],[-.66,De+.27,-.92],[-.56,De+.19,-.92]],.007,{c:8359044}),Pd(i,[[.8,2.32,1.3],[.4,2.22,.7],[-.7,2.34,.2],[0,2.24,-.4],[.78,2.34,-.9],[0,2.26,-1.3],[-.8,2.32,-1.4]],.17),Yr(i,.44,o+.02,1.36)},sauna(i,t,e){let s=(l,h,d,u=-.84,f=.84)=>{let p=Math.round((d-h)/.105);for(let y=0;y<p;y++)i.box("wood",f-u,.03,.092,(u+f)/2,l,h+.05+y*.105,{c:14464650,grain:"x",vary:.18,r:.006})};s(1.5,-1.56,-1.03),s(1.08,-1.02,-.48);for(let[l,h,d]of[[1.44,-1.05,.09],[1.02,-.5,.09]])i.box("wood",1.68,d,.028,0,l,h,{c:14464650,grain:"x"});for(let l=0;l<3;l++)i.box("wood",1.68,.075,.018,0,1.18+l*.105,-1.06,{c:13082482,grain:"x",vary:.2}),i.box("wood",1.68,.075,.018,0,.72+l*.105,-.52,{c:13082482,grain:"x",vary:.2});for(let l of[-.82,0,.82])i.box("wood",.05,.42,.05,l,De+.2,-.56,{c:14464650,grain:"y"});let r=.55,o=1.02,a=De;for(let l of[-1,1])for(let h of[-1,1])i.cyl("metal",.014,.012,.13,r+l*.16,a+.065,o+h*.16,{c:1315860,seg:8});i.box("metal",.42,.46,.42,r,a+.36,o,{c:1908256,r:.02,s:2}),i.box("metal",.3,.26,.012,r,a+.36,o-.213,{c:1118740,r:.012}),i.box("glow",.22,.17,.006,r,a+.37,o-.221);for(let l=0;l<4;l++)i.box("metal",.006,.17,.008,r-.082+l*.055,a+.37,o-.227,{c:789516,r:.002});let c=nn(9);for(let l=0;l<46;l++){let h=new Er(.045+c()*.022,2),d=h.attributes.position,u=c()*50;for(let p=0;p<d.count;p++){let y=1+ge(d.getX(p)*22+u,d.getY(p)*22+d.getZ(p)*16)*.22;d.setXYZ(p,d.getX(p)*y,d.getY(p)*y*.75,d.getZ(p)*y)}h.computeVertexNormals();let f=Math.floor(l/18);i.add("rubber",h,r+(c()-.5)*(.34-f*.07),a+.62+f*.055,o+(c()-.5)*(.34-f*.07),{rot:[c()*3,c()*3,0],c:4868941,vary:.4})}for(let l of[.6,.68])for(let[h,d,u,f]of[[0,-.21,.44,.012],[0,.21,.44,.012],[-.21,0,.012,.44],[.21,0,.012,.44]])i.box("metal",u,.012,f,r+h,a+l,o+d,{c:2829358,r:.004});i.cyl("metal",.052,.052,1.4,r+.09,1.92,o+.1,{c:2500394}),t.cyl("metal",.055,.055,.62,r+.09,2.74,o+.1,{c:2500394}),t.add("metal",new Sr(.11,.06,20),r+.09,3.1,o+.1,{c:2500394}),t.cyl("metal",.09,.11,.05,r+.09,2.52,o+.1,{c:2500394});for(let l of[.35,.62])i.tube("wood",[[.22,a+l,1.4],[.22,a+l,.7],[.84,a+l,.7]].map(h=>h),.016,{c:Ri,n:24});i.cyl("wood",.018,.018,.7,.245,a+.35,.745,{c:Ri,seg:10});for(let l=0;l<14;l++){let h=l/14*6.283;i.box("wood",.052,.2,.014,.42+Math.sin(h)*.105,1.2,-.76+Math.cos(h)*.105,{c:13212264,rot:[0,h,0],grain:"y",vary:.3,r:.003})}for(let l of[1.14,1.26])i.add("metal",new gn(.114,.004,6,40).rotateX(Math.PI/2),.42,l,-.76,{c:11570510});i.cyl("gloss",.095,.095,.004,.42,1.25,-.76,{c:1054746}),i.tube("wood",[[.44,1.18,-.74],[.36,1.36,-.66],[.28,1.5,-.58]],.008,{c:Ri,n:8});for(let l=0;l<3;l++)i.pad("cloth",.36,.055,.26,-.52,1.545+l*.052,-1.3,{c:[14209216,8228742,14209216][l],e:5,wr:.003});i.add("cloth",Xr(.34,.62,16,14,(l,h)=>[l,-h,Math.sin(l*30)*.01]),-.62,1.2,-.462,{c:jh}),i.cyl("wood",.07,.07,.02,.855,1.95,-.2,{c:Ri,rot:[0,0,Math.PI/2]}),i.cyl("lac",.058,.058,.022,.852,1.95,-.2,{c:Jo,rot:[0,0,Math.PI/2]}),i.box("lac",.004,.045,.005,.838,1.965,-.19,{c:qr,rot:[-.6,0,0],r:.001}),i.box("glow",1.5,.008,.012,0,1.4,-1.075),i.box("glow",1.5,.008,.012,0,.99,-.535),Yr(i,.7,1.52,-1.38),i.pad("cloth",.34,.1,.24,.12,1.57,-1.34,{c:9067062,e:3.4,puff:.4})},dark(i,t,e){i.box("wood",.52,.035,2.55,.6,1.36,-.28,{c:8016436,r:.006});for(let c of[-1.5,-.66,.22,.97])i.box("wood",.48,1.36-De-.02,.022,.61,(1.36+De)/2-.01,c,{c:5913639,grain:"y"});for(let c of[-1.08,-.22,.6])i.box("wood",.46,.02,.82,.61,De+.36,c,{c:5913639});for(let c=0;c<3;c++)for(let l=0;l<2;l++)((c+l)%2||!l)&&i.box("lac",.36,.22,.26,.62,De+.12+l*.36,-1.24+c*.84+l*.2,{c:[3356218,10239772,12169890][(c+l)%3],r:.008});[11024156,14276042,5593180].forEach((c,l)=>{let h=-1.18+l*.44,d=.34,u=.38,f=.57,p=1.36+.018;i.box("plastic",d,.008,u,f,p+.004,h,{c,r:.003});for(let y of[-1,1])i.box("plastic",.01,.055,u,f+y*d/2,p+.028,h,{c,r:.004,rot:[0,0,-y*.16]}),i.box("plastic",d,.055,.01,f,p+.028,h+y*u/2,{c,r:.004,rot:[y*.16,0,0]});i.box("gloss",d-.01,.002,u-.01,f,p+.03,h,{c:[1315344,1842202,1053718][l],r:5e-4})}),i.box("wood",.42,.03,.44,.6,1.36+.035,.36,{c:mi}),i.cyl("metal",.016,.016,.62,.77,1.36+.35,.36,{c:ds}),i.box("metal",.22,.05,.05,.68,1.36+.46,.36,{c:2829616,r:.01}),i.lathe("lac",[[0,.16],[.03,.16],[.075,.11],[.08,.02],[.05,-.04],[.045,-.1],[.03,-.13],[0,-.13]],.57,1.36+.49,.36,{c:1776670}),i.cyl("gloss",.024,.024,.008,.57,1.36+.355,.36,{c:2240580}),i.box("lac",.18,.004,.13,.56,1.36+.054,.36,{c:15263196}),i.box("wood",.17,.022,2.4,.76,2.24,-.3,{c:8016436});let s=nn(77);for(let c=0;c<13;c++){let l=-1.4+c*.17,h=.1+s()*.05,d=.028+s()*.012,u=[4858896,4858896,1911328,13815490][c%4];i.cyl("gloss",d,d,h,.76,2.251+h/2,l,{c:u}),i.cyl("gloss",d*.42,d,.02,.76,2.261+h,l,{c:u}),i.cyl("plastic",d*.5,d*.5,.022,.76,2.28+h,l,{c:1381653}),i.cyl("lac",d+8e-4,d+8e-4,h*.45,.76,2.251+h*.45,l,{c:Jo})}i.box("plastic",.09,.09,.15,.56,1.36+.063,.8,{c:1513498,r:.012,s:2}),i.box("metal",.088,.03,.148,.56,1.36+.118,.8,{c:ds,r:.01}),i.cyl("plastic",.034,.036,.06,.485,1.36+.062,.8,{c:1052946,rot:[0,0,Math.PI/2]}),i.cyl("gloss",.026,.026,.004,.453,1.36+.062,.8,{c:1713984,rot:[0,0,Math.PI/2]}),i.cyl("wood",.17,.16,.035,-.02,De+.5,-.1,{c:rr,seg:32});for(let c=0;c<4;c++){let l=c*1.571+.785;i.tube("metal",[[-.02+Math.cos(l)*.1,De+.49,-.1+Math.sin(l)*.1],[-.02+Math.cos(l)*.17,De,-.1+Math.sin(l)*.17]],.01,{c:1842463,n:2})}i.box("wood",1.12,.34,.48,-.27,De+.17,-1.31,{c:5913639,grain:"x"}),i.pad("cloth",1.12,.12,.5,-.27,De+.4,-1.3,{c:4871520,e:9,puff:.05,n:18}),i.pad("cloth",.4,.36,.13,-.55,De+.62,-1.47,{c:10115626,e:3.4,puff:.4,rot:[-.18,0,0]}),i.pad("cloth",.36,.34,.12,-.12,De+.6,-1.47,{c:12169372,e:3.4,puff:.4,rot:[-.18,.1,0]});{let c=new Ie(.62,1.15).rotateX(-Math.PI/2);i.add("rug",c,-.25,De+.012,.12,{uv:!0})}for(let[c,l]of[[.2,.4],[.2,-.9]])i.cyl("lac",.045,.075,.09,c,2.45,l,{c:1513498}),i.cyl("red",.066,.066,.012,c,2.4,l);i.add("cloth",Kh(.26,.72,5,.014,.1),.835,2.2,-.96,{c:1710878}),i.cyl("metal",.007,.007,1.4,.835,2.21,-.3,{c:Ai,rot:[Math.PI/2,0,0],seg:8});let r=document.createElement("canvas");r.width=1024,r.height=768;let o=new Xn(r);o.colorSpace=qe,o.anisotropy=8,e.prints={cv:r,tx:o},e.print=Zo(new Xt({map:o,roughness:.35,side:Ee,vertexColors:!0}),null,i.room);let a=(c,l,h,d,u)=>{let y=new Ie(.27,.19,8,6),g=y.attributes.position,m=y.attributes.uv;for(let x=0;x<g.count;x++)g.setZ(x,.02*(g.getY(x)/.19-.5)**2*Math.cos(g.getX(x)*9)),m.setXY(x,(c%3+.015+m.getX(x)*.97)/3,1-(Math.floor(c/3)+1-.015-m.getY(x)*.97)/4);y.computeVertexNormals(),y.rotateY(u),i.add("print",y,l,h-.19/2,d,{uv:!0});for(let x of[-1,1])i.box("wood",.012,.045,.014,l+Math.cos(u)*x*.09,h,d-Math.sin(u)*x*.09,{c:rr,r:.002,rot:[0,u,0]})};i.tube("rubber",[[-.84,2.14,-1.4],[0,2.09,-1.42],[.82,2.14,-1.4]],.002,{c:10066329,seg:4});for(let c=0;c<5;c++)a(c,-.66+c*.31,2.105-.02*(1-Math.abs(c-2)/2),-1.415,0);i.tube("rubber",[[-.6,1.93,-1.5],[.1,1.86,-1.52],[.82,1.93,-1.5]],.002,{c:10066329,seg:4});for(let c=0;c<4;c++)a(5+c,-.52+c*.32,1.865,-1.515,0);for(let c=0;c<3;c++)a(9+c,-.838,2.05-c%2*.05,-1.05+c*.36,Math.PI/2)}};function Id(i,t){let e=i.cv.getContext("2d"),n=1024/3,s=192,r=(o,a)=>{let c=o%3*n,l=Math.floor(o/3)*s;e.save(),e.beginPath(),e.rect(c,l,n,s),e.clip(),e.translate(c,l),e.fillStyle="#f1eee6",e.fillRect(0,0,n,s),e.beginPath(),e.rect(9,9,n-18,s-18),e.clip(),a(),e.restore(),i.tx.needsUpdate=!0};for(let o=0;o<12;o++){let a=nn(o*31+7),c=[["#f0b070","#5a4a58","#1c2420"],["#a9c4d8","#5f7f8e","#22342a"],["#23304a","#141c2c","#090d12"],["#d8d4c8","#8a8f90","#33393a"]][o%4];if(r(o,()=>{let l=e.createLinearGradient(0,0,0,s);l.addColorStop(0,c[1]),l.addColorStop(.7,c[0]),e.fillStyle=l,e.fillRect(0,0,n,s);for(let h=0;h<3;h++){e.fillStyle=h===2?c[2]:c[1],e.globalAlpha=.5+h*.25,e.beginPath(),e.moveTo(0,s);let d=a()*9;for(let u=0;u<=n;u+=6)e.lineTo(u,s*(.42+h*.17)-(h<2?34-h*8:12)*ge(u*(.012+h*.02)+d,h*5+o));e.lineTo(n,s),e.fill()}e.globalAlpha=1}),t&&t.length&&o<Math.max(t.length,0)){let l=new Image;l.onload=()=>r(o,()=>e.drawImage(l,0,0,n,s)),l.src=t[o]}}i.tx.needsUpdate=!0}function lg(i){let t={uVanInv:gi.uVanInv,uLamp:gi.uLamp,uDoorO:{value:0}},e=cl("loft",t,[[[0,3.42,-.55],[0,0,-1],1.1],[[.78,3.42,-1.6],[-1,0,0],.8],[[-.78,3.42,-1.6],[1,0,0],.8],[[0,3.42,-2.68],[0,0,1],.7]],[[0,3.8,-1.1],[0,3.8,-2.1]],{base:.24,gain:1.4}),n=$o(e);n.tent=rg(e);let s=new jt,r=-2.73,o=-.52,a=(r+o)/2,c=o-r,l=1.62,h=2.865,d=14868438,u=new un(i);u.box("lac",l,.05,c,0,h,a,{c:d,r:.02,s:2}),u.box("rubber",l+.012,.018,c+.012,0,h+.03,a,{c:1381653,r:.006});for(let W of[-1,1])for(let H of[r+.3,o-.3])u.box("metal",.02,.06,.05,W*(l/2+.006),h+.03,H,{c:9408916});s.add(u.build());let f=new jt,p=new un(i),y=new un(n);p.box("lac",l,.2,c,0,.12,a,{c:d,r:.045,s:3});for(let W=-2;W<=2;W++)p.box("lac",.1,.012,c-.35,W*.28,.222,a,{c:d,r:.006});f.add(p.build()),y.box("boards",l-.08,.012,c-.08,0,.012,a,{c:mi}),Pd(y,[[-.72,-.01,r+.12],[-.74,-.05,a],[-.7,-.01,o-.1],[0,-.05,o-.08],[.7,-.01,o-.1],[.74,-.05,a],[.72,-.01,r+.12]],.15);for(let W of[-1.1,-2.1])y.cyl("glow",.045,.045,.008,0,.002,W);f.add(y.build()),s.add(f);let g=1,m=new jt,x=new un(i),b=new un(n),M=(W,H)=>{let q=new In;q.moveTo(-W/2,0),q.lineTo(W/2,0),q.lineTo(W/2,g),q.lineTo(-W/2,g),q.closePath();for(let Q of H)q.holes.push(Ko(...Q));return new Tr(q,8)},E=(W,H,q,Q)=>{x.add("canvas",W.clone().rotateY(Q).translate(H,0,q),0,0,0,{c:11117967});let ut=new L(Math.sin(Q),0,Math.cos(Q));b.add("tent",W.clone().rotateY(Q).translate(H-ut.x*.006,0,q-ut.z*.006),0,0,0,{c:12762536})},w=M(c-.08,[[-.62,.3,.62,.8,.08]]);E(w,l/2-.045,a,Math.PI/2),E(w,-l/2+.045,a,-Math.PI/2),E(M(l-.09,[[-.6,.16,.6,.86,.08]]),0,o-.045,0),E(M(l-.09,[[-.52,.32,.52,.82,.08]]),0,r+.045,Math.PI);{let W=(Q,ut)=>(bt,U)=>new L(Q,U,a-ut*bt),H=(Q,ut)=>(bt,U)=>new L(ut*bt,U,Q);for(let Q of[-1,1])dl(x,[-.62,.3,.62,.8,.08],W(Q*(l/2-.045+.004),Q));dl(x,[-.6,.16,.6,.86,.08],H(o-.045+.004,1)),dl(x,[-.52,.32,.52,.82,.08],H(r+.045-.004,-1));for(let Q of[-1,1])for(let ut of[r+.045,o-.045])x.box("canvas",.05,g,.05,Q*(l/2-.05),g/2,ut,{c:8748390,r:.02})}m.add(x.build(),b.build(!1)),m.position.y=h+.03,s.add(m);let v=new jt,_=new un(i),T=(W,H,q,Q,ut)=>{let bt=new Ie(W,.52,10,4).rotateX(-Math.PI/2+.42).translate(0,-.1,.24),U=bt.attributes.position;for(let $=0;$<U.count;$++)U.setY($,U.getY($)-.02*(1-(U.getX($)/W*2)**2));bt.computeVertexNormals(),bt.rotateY(ut).translate(H,q,Q),_.add("canvas",bt,0,0,0,{c:11117967});for(let $ of[-1,1]){let rt=new L($*W*.48,-.46,.01),xt=new L($*W*.48,-.2,.47),dt=new L(0,1,0);rt.applyAxisAngle(dt,ut),xt.applyAxisAngle(dt,ut),_.tube("metal",[[rt.x+H,rt.y+q,rt.z+Q],[xt.x+H,xt.y+q,xt.z+Q]],.007,{c:ds,n:2,seg:6})}};T(1.26,0,3.8,o-.04,0),T(1.3,-l/2+.04,3.75,a,-Math.PI/2),T(1.3,l/2-.04,3.75,a,Math.PI/2),v.add(_.build()),s.add(v);let S=new jt,C=new un(n),I=h+.05;C.pad("cloth",1.46,.11,2.02,0,I+.045,a,{c:12894129,e:14,puff:.02,n:20});let P=Xr(1.42,1.34,50,46,(W,H)=>[W,.05*Math.min(1,(.71-Math.abs(W))/.05+.1)+.014*(ge(W*2.4,H*2.6)+.5*ge(W*6,H*5)),H]);C.add("cloth",P,0,I+.1,a+.36,{c:5596764}),C.add("cloth",Xr(1.44,.42,50,16,(W,H)=>[W,.088+.012*(ge(W*2.4,H*2.6+4)+.5*ge(W*6,H*5)),H]),0,I+.1,a+.8,{c:qr});for(let W of[-.36,.36])C.pad("cloth",.6,.16,.4,W,I+.17,r+.32,{c:13288630,e:3,puff:.45,wr:.01,n:18});C.box("lac",.13,.022,.19,.6,I+.115,o-.18,{c:3099228,rot:[0,.4,0]}),Yr(C,-.63,I+.1,o-.18),S.add(C.build()),s.add(S);let N=new jt,z=new un(i),k=[1.62,0,-1],G=[.86,3.02,-1];for(let W of[-.2,.2])z.tube("metal",[[k[0],k[1],k[2]+W],[G[0],G[1],G[2]+W]],.018,{c:10856619,n:2});for(let W=1;W<10;W++){let H=W/10;z.box("wood",.06,.022,.4,k[0]+(G[0]-k[0])*H,3.02*H,-1,{c:rr})}return N.add(z.build()),s.add(N),{G:s,lid:f,walls:m,flaps:v,inn:S,lad:N,m:n,base:h+.035,H:g,open:0}}function cg(i){let t={uVanInv:gi.uVanInv,uLamp:gi.uLamp,uDoorO:{value:0}},e=cl("annex",t,[[[-3.6,1.2,-.1],[1,0,0],2.6],[[-2.3,1.5,-2.5],[0,0,1],1],[[-2.3,1.5,.5],[0,0,-1],1]],[[-2.3,2.15,-1],[-3.2,1.9,-1]],{base:.26,gain:1.4}),n=$o(e);n.tent=rg(e);let s=new jt,r=-3.62,o=-1.02,a=-2.52,c=.52,l=2.5,h=2.19,d=-.95,u=new jt,f=new un(i),p=new un(n),y=12104089,g=(_,T)=>{let S=new Tr(_,8);T(S),f.add("canvas",S.clone(),0,0,0,{c:y}),S.computeBoundingBox();let C=S.boundingBox.getCenter(new L),I=new L(-2.3-C.x,0,-1-C.z);Math.abs(I.x)>Math.abs(I.z)?I.z=0:I.x=0,I.normalize().multiplyScalar(.007),p.add("tent",S.clone().translate(I.x,0,I.z),0,0,0,{c:13222830})},m=_=>{let T=new In;return T.moveTo(r,d),T.lineTo(o,d),T.lineTo(o,l+.01),T.quadraticCurveTo((r+o)/2,(l+h)/2-.085,r,h-.005),T.closePath(),_.forEach(S=>T.holes.push(Ko(...S))),T};g(m([[-3.3,1,-2.45,1.78,.08],[-2.2,1,-1.35,1.9,.08]]),_=>_.translate(0,0,a)),g(m([[-3.3,1,-2.45,1.78,.08],[-2.2,1,-1.35,1.9,.08]]),_=>_.translate(0,0,c));{let _=new In;_.moveTo(a,d),_.lineTo(-.95,d),_.lineTo(-.95,1.8),_.quadraticCurveTo(-.95,2,-.75,2),_.lineTo(.05,2),_.quadraticCurveTo(.25,2,.25,1.8),_.lineTo(.25,d),_.lineTo(c,d),_.lineTo(c,h-.02),_.lineTo(a,h-.02),_.closePath(),_.holes.push(Ko(-2.25,1,-1.25,1.75,.08)),g(_,T=>T.rotateY(-Math.PI/2).translate(r,0,0))}f.add("canvas",new Be(.055,.055,1.24,14).rotateX(Math.PI/2),r-.05,2.06,-.35,{c:10130300});for(let _ of[-.75,.05])f.add("canvas",new gn(.058,.008,6,20),r-.05,2.06,_,{c:qr});f.tube("canvas",[[r,0,-.95],[r,1.6,-.95],[r,1.97,-.86],[r,2,-.35],[r,1.97,.16],[r,1.6,.25],[r,0,.25]],.012,{c:qr,n:60});for(let[_,T]of[[a,-.005],[c,.005]]){for(let S of[[-3.3,1,-2.45,1.78,.08],[-2.2,1,-1.35,1.9,.08]])dl(f,S,(C,I)=>new L(C,I,_+T));for(let S of[-2.325,o-.03]){let C=l-.05+(S-o)/(r-o)*(h-l)-(S>-2?0:.085);f.box("canvas",.045,C-d,.006,S,(C+d)/2,_+T,{c:9801077,r:.002})}f.box("canvas",o-r,.1,.008,(r+o)/2,.16,_+T,{c:8748390,r:.003})}dl(f,[-2.25,1,-1.25,1.75,.08],(_,T)=>new L(r-.005,T,_));for(let[_,T]of[[a,-.97],[.27,c]])f.box("canvas",.008,.1,T-_,r-.005,.16,(_+T)/2,{c:8748390,r:.003});for(let _ of[a,c])f.box("canvas",.055,h-d,.055,r+.01,(h+d)/2-.02,_,{c:8748390,r:.022});u.add(f.build(),p.build(!1)),s.add(u);let x=new un(n),b=.13;for(let _=0;_<18;_++)x.box("wood",2.44,.026,.158,-2.32,b,a+.13+_*.1645,{c:11897952,grain:"x",vary:.3,r:.003});for(let _ of[-3.4,-2.3,-1.2])x.box("wood",.07,.5,2.9,_,b-.265,-1,{c:5914665});{let _=new Ie(1.35,2.1,30,40).rotateX(-Math.PI/2),T=_.attributes.position;for(let S=0;S<T.count;S++)T.setY(S,.004*Math.max(0,ge(T.getX(S)*4,T.getZ(S)*3)));_.computeVertexNormals(),x.add("rug",_,-2.35,b+.016,-1.05,{uv:!0})}let M=b+.013;eg(x,-2.95,M,-1.95,.55,7307112),eg(x,-1.72,M,-2.02,-.45,10246704),x.pad("cloth",.62,.2,.62,-3.12,M+.1,-.88-.45,{c:11564588,e:4,puff:.3}),x.pad("cloth",.34,.12,.34,-1.72,M+.5,-2.05,{c:13221800,e:3.2,puff:.5,rot:[.5,-.4,0]});for(let _ of[.05,.14,.23,.32]){for(let T of[-.24,.24])x.box("wood",.62,.07,.014,-2.32,M+_,-1.12+T,{c:13081190,grain:"x",vary:.3});for(let T of[-.31,.31])x.box("wood",.014,.07,.48,-2.32+T,M+_,-1.12,{c:13081190,vary:.3})}x.box("wood",.7,.024,.56,-2.32,M+.372,-1.12,{c:11566926,grain:"x"});let E=M+.385;x.box("wood",.28,.012,.28,-2.36,E+.006,-1.1,{c:Ri,rot:[0,.2,0]});for(let _=0;_<8;_++)for(let T=0;T<8;T++)if((_+T)%2){let S=(_-3.5)*.031,C=(T-3.5)*.031;x.box("lac",.03,.002,.03,-2.36+S*.98+C*.199,E+.0125,-1.1-S*.199+C*.98,{c:14733230,r:4e-4,rot:[0,.2,0]})}let w=nn(12);for(let _=0;_<12;_++)x.lathe("lac",[[0,0],[.01,0],[.008,.006],[.004,.02],[.008,.03],[0,.036]],-2.36+(Math.floor(w()*8)-3.5)*.031,E+.014,-1.1+(Math.floor(w()*8)-3.5)*.031,{c:_%2?1841688:15260866,seg:12});ng(x,-2.1,E,-1.28,10239772),ng(x,-2.1,E,-.95,Jo),Yr(x,-2.55,E,-.95+.02),hl(x,-1.42,M,.2,1.7,22),tu(x,-1.42,M+.2,.2,.4,.15,60,4879928,71),hl(x,-3.3,M,-2.22,1.3,22),Pd(x,[[-1.1,2.36,-2.42],[-2.2,2.16,-2.4],[-3.4,2.06,-2.36],[-3.48,1.99,-1],[-3.4,2.06,.36],[-2.2,2.16,.4],[-1.1,2.36,.42]],.19);let v=x.build();{let _=new un(i);_.box("wood",.03,.62,1.24,-3.575,b-.29,-.35,{c:9069632,r:.004}),_.box("wood",.3,.03,.95,-3.76,b-.09,-.35,{c:11042130,r:.005});for(let T of[-.74,.04])_.box("wood",.26,.4,.05,-3.75,b-.3,T,{c:7162928,r:.004});v.add(_.build())}return s.add(v),{G:s,walls:u,ins:v,m:n,open:0}}var fl={sage:{name:"Sage & cream",up:15262675,lo:8228722,stripe:16734751,cost:0},rust:{name:"Rust & bone",up:15459542,lo:10635814,stripe:2763306,cost:120},sky:{name:"Sky & white",up:15921644,lo:7314360,stripe:16734751,cost:120},mustard:{name:"Mustard",up:14197306,lo:14197306,stripe:1907997,cost:150},forest:{name:"Forest green",up:3099190,lo:3099190,stripe:15262675,cost:150},graph:{name:"Graphite & orange",up:3816511,lo:2303014,stripe:16734751,cost:220},te:{name:"Studio grey",up:13224390,lo:9277068,stripe:16734751,cost:220}},iu=[{id:"rack",name:"Roof rack",cost:180,desc:"Steel rack on the roof. Needed for panels, the roof box and the light bar."},{id:"awning",name:"Side awning",cost:220,desc:"Roll-out shade. Camping rests you fully and the camp gets string lights."},{id:"tank",name:"Long range tank",cost:300,desc:"Fuel tank goes from 70 L to 110 L, plus two jerry cans on the back."},{id:"tires",name:"All-terrain tyres",cost:340,desc:"Bigger knobbly tyres. Much faster and steadier off the road."},{id:"lights",name:"Roof light bar",cost:260,desc:"A wide bright bar for night driving.",needs:"rack"},{id:"camera",name:"Better camera",cost:320,desc:"Lookout photos sell for 60% more."},{id:"solar",name:"Solar panels",cost:420,desc:"Two panels on the rack. With the water tank you can wild camp anywhere.",needs:"rack"},{id:"water",name:"Water tank + pump",cost:260,desc:"Fresh water on board. With solar you can wild camp anywhere."},{id:"box",name:"Roof box",cost:160,desc:"More storage: delivery jobs pay 25% more.",needs:"rack"},{id:"lift",name:"Lift kit",cost:480,desc:"Raises the van. Off-road speed goes up again.",needs:"tires"},{id:"bull",name:"Bull bar",cost:200,desc:"Steel front bar. Bumps into trees and rocks barely slow you down."},{id:"engine",name:"Engine rebuild",cost:650,desc:"Top speed 105 \u2192 135 km/h and quicker pulls up hills."},{id:"bed",name:"Bed + kitchen",cost:520,desc:"Timber ceiling, cupboards, sink, stove, fridge and a proper bed. Dinner in the van saves +$25 each night."}],Ld=i=>new Tt(i);function eu(i,t){let e=ei(i,t,!0),n=t.length,s=i.length,r=[];for(let o=0;o<s;o++)for(let a=0;a<n-1;a++){let c=o*n+a,l=c+1,h=(o+1)%s*n+a,d=h+1;r.push(c,l,h,h,l,d)}return e.setIndex(r),e.computeVertexNormals(),e}function $t(i,t,e=!0){let n=new se(i,t);return n.castShadow=e,n.receiveShadow=!0,n}var kn=(i,t,e,n=.03,s=3)=>new Xo(i,t,e,s,n),nu=class{constructor(t,e){this.scene=t,this.mats=e,this.root=new jt,t.add(this.root),this.body=new jt,this.root.add(this.body),this.ups={},this.paint="sage",this.x=0,this.z=0,this.yaw=0,this.v=0,this.steer=0,this.y=0,this.vy=0,this.pitch=0,this.roll=0,this.lean=0,this.dive=0,this.wheelRot=0,this.onRoad=!0,this.inWater=!1,this.bump=0,this.headlights=!1,this.braking=!1,this.camped=!1,this.build()}get stats(){let t=this.ups,e=t.tail?1:0;return{vmax:(t.engine?135:105)/3.6*(1-e*.08),accel:(t.engine?4.4:3.3)*(1-e*.16),off:t.lift?.86:t.tires?.7:.42,tank:t.tank?110:70,rad:t.tires?.47:.42,lift:t.lift?.14:0}}build(){let t=this.body,e=Zm(),n=new qh(e);this.packed=this.mats.packed;let s=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 op; attribute vec3 on; varying vec3 vLP; varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = op; vLN = on;`)},r=`varying vec3 vLP; varying vec3 vLN; uniform float uPart; ${$m}`,o=`regions( vLP, normalize( vLN ) ); if ( rArch < ${wd} || rGlass < 0.0 || rLamp < 0.0 || rGrl < 0.0 || ( uPart > 0.5 ? rDoor > 0.0 : rDoor < 0.0 ) ) discard;`,a=(F,V,ht)=>(F.onBeforeCompile=Nt=>{Nt.uniforms.uPart={value:V},s(Nt),Nt.fragmentShader=Nt.fragmentShader.replace("#include <common>",`#include <common>
`+r).replace("#include <clipping_planes_fragment>",o)},F.customProgramCacheKey=()=>ht,F),c=[0,1].map(F=>a(new Ao({side:Ee}),F,"vanDepth")),l=[0,1].map(F=>{let V=a(new cn({color:16777215,side:Ee}),F,"vanMask");return V.allowOverride=!1,V});this.paintU={uUp:{value:Ld(15262675)},uLo:{value:Ld(8228722)},uStripe:{value:Ld(16734751)},uTailI:{value:0},uTurn:{value:0}};let h=Uh(),d=Em(),u=Tm(),f=Bh(),p=F=>{let V=new bi({color:16777215,roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.035,clearcoatNormalMap:h,clearcoatNormalScale:new at(.018,.018)});return V.onBeforeCompile=ht=>{Object.assign(ht.uniforms,this.paintU,{tG:{value:this.packed},uWet:Ve.uWet,uPart:{value:F}}),s(ht),ht.fragmentShader=ht.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 uUp; uniform vec3 uLo; uniform vec3 uStripe; uniform sampler2D tG; uniform float uWet; uniform float uTailI; float bRub = 0.0, bGap = 0.0, bDirt = 0.0, bLens = 0.0; vec3 bGlow = vec3( 0.0 ); ${r}`).replace("#include <color_fragment>",`#include <color_fragment>
          {
            vec3 p = vLP, n = normalize( vLN ); float sx = abs( p.x ); vec2 s = p.zy; ${o}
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
totalEmissiveRadiance += bGlow;`).replace("#include <lights_physical_fragment>",ie.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = clearcoat * ( 1.0 - max( bRub, bGap ) ) * ( 1.0 - bDirt * 0.9 );")),ht.uniforms.uFwd=this.fwdU,ht.fragmentShader=ht.fragmentShader.replace("uniform vec3 uUp;","uniform vec3 uUp; uniform vec3 uFwd;")},V.customProgramCacheKey=()=>"vanPaint",V};this.fwdU={value:new L(0,0,1)};let y=[p(0),p(1)];this.paintMat=y[0];let g=F=>(V,ht,Nt)=>V<-.5&&Nt>-.9-F&&Nt<.42+F&&ht>.5,m=this.door=new jt;t.add(m),this.skins=[];let x=(F,V,ht,Nt,oe)=>{let Gt=new se(V,ht);return Gt.castShadow=oe,Gt.receiveShadow=!0,oe&&(Gt.customDepthMaterial=c[Nt]),F.add(Gt),this.skins.push([Gt,ht,l[Nt]]),Gt},b=Vr(e,(F,V)=>V>.445);x(t,b,y[0],0,!0);let M=Vr(e,g(.08));x(m,M,y[1],1,!0),this.cm=$o();let E=F=>Zo(new Xt({color:16777215,roughness:.85,side:xn}),V=>{V.uniforms.uPart={value:F},V.uniforms.tW={value:this.cm.woodTex.map},V.uniforms.uWoodC=gi.uWoodC,s(V),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tW; uniform float uWoodC; ${r}`).replace("#include <color_fragment>",`#include <color_fragment>
        { ${o} vec3 p = vLP; float up = smoothstep( 0.5, 0.75, vLN.y );
          vec3 c = vec3( 0.66, 0.63, 0.57 ); // cream panels
          if ( p.z > 0.44 ) c = up > 0.5 ? vec3( 0.55, 0.53, 0.48 ) : p.y < 1.45 ? vec3( 0.045, 0.047, 0.05 ) : vec3( 0.20, 0.20, 0.195 );
          else if ( up > 0.5 && p.y > 2.3 ) { // slatted timber ceiling
            float k = p.x / 0.092, id = floor( k ), f = abs( fract( k ) - 0.5 ) * 2.0; vec3 w = texture2D( tW, vec2( p.z * 0.45 + id * 0.37, p.x * 0.9 + id * 0.21 ) ).rgb * vec3( 0.80, 0.53, 0.31 ) * ( 0.85 + 0.3 * fract( id * 0.618 ) );
            c = mix( c, mix( w, vec3( 0.03, 0.018, 0.01 ), smoothstep( 0.93, 0.965, f ) ), uWoodC );
          } else if ( p.y < 1.47 ) { float k = p.y / 0.13, id = floor( k ), f = abs( fract( k ) - 0.5 ) * 2.0; vec3 w = texture2D( tW, vec2( ( p.z + p.x ) * 0.45 + id * 0.37, p.y * 0.8 + id * 0.21 ) ).rgb * vec3( 0.86, 0.66, 0.44 ); c = mix( vec3( 0.50, 0.47, 0.42 ), mix( w, vec3( 0.05, 0.03, 0.02 ), smoothstep( 0.95, 0.975, f ) ), uWoodC ); }
          c = mix( c, vec3( 0.02 ), fil( rGlass - 0.03 ) ); c = mix( c, vec3( 0.02 ), fil( abs( rDoor ) - 0.02 ) );
          diffuseColor.rgb = c; }`)}),w=[E(0),E(1)];w.forEach(F=>F.customProgramCacheKey=()=>"vanLining");let v=qo(Vr(e,(F,V,ht)=>ht<1.98&&V>.6),.045);x(t,v,w[0],0,!1),x(m,qo(M,.045),w[1],1,!1);let _=F=>{let V=new bi({color:0,roughness:.02,metalness:0,transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0,blending:Io,blendSrc:Lo,blendDst:Dr,envMapIntensity:1});return V.onBeforeCompile=ht=>{ht.uniforms.uPart={value:F},s(ht),ht.fragmentShader=ht.fragmentShader.replace("#include <common>",`#include <common>
`+r).replace("#include <clipping_planes_fragment>","regions( vLP, normalize( vLN ) ); if ( min( rGlass, rLamp ) > 0.006 || ( uPart > 0.5 ? rDoor > 0.0 : rDoor < 0.0 ) ) discard;").replace("#include <opaque_fragment>",`float back = gl_FrontFacing ? 0.0 : 1.0; float fr = 0.04 + 0.96 * pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 5.0 );
          float tint = rLamp < 0.02 ? 0.02 : mix( 0.10, 0.36, rTint ); outgoingLight *= mix( 1.0, 0.22, back );
          gl_FragColor = vec4( outgoingLight, clamp( mix( tint, 1.0, fr * mix( 1.0, 0.3, back ) ), 0.0, 1.0 ) );`)},V.customProgramCacheKey=()=>"vanGlass",V},T=qo(Vr(e,(F,V,ht)=>V>1.38&&V<2.55&&ht<1.95||ht>2.55&&V>.82&&V<1.22&&Math.abs(F)>.42),.01);this.glass=[[t,T,0],[m,qo(Vr(e,(F,V,ht)=>g(.05)(F,V,ht)&&V>1.4),.01),1]].map(([F,V,ht])=>{let Nt=new se(V,_(ht));return Nt.renderOrder=3,F.add(Nt),Nt});let S=new Xt({color:1776670,roughness:.72,normalMap:h,normalScale:new at(.3,.3)}),C=new Xt({color:855310,roughness:.6,side:Ee}),I=new Xt({color:1513498,roughness:.78,side:Ee}),P=new Xt({color:328966,roughness:.9,side:Ee}),N=new Xt({color:14342874,roughness:.12,metalness:1,side:Ee}),z=new Xt({color:10461861,roughness:.35,metalness:1}),k=new cn({color:131586,side:Ee}),G=new Xt({color:11028490,roughness:.2});this.headMat=new Xt({color:13948632,emissive:16773848,emissiveIntensity:0,roughness:.12,metalness:1,side:Ee}),this.drlMat=new Xt({color:14672870,emissive:16054271,emissiveIntensity:.6,roughness:.3});let W=[[-.02,-.006],[-.019,.005],[-.006,.009],[.012,.007],[.019,.001],[.019,-.006]],H=(F,V,ht,Nt,oe)=>Zh(F,V,ht,Nt,oe).map(Gt=>n.side(Gt[0],Gt[1])).filter(Boolean),q=(F,V,ht,Nt,oe)=>Zh(F,V,ht,Nt,oe).map(Gt=>n.front(Gt[0],Gt[1])).filter(Boolean),Q=(F,V,ht,Nt)=>Zh(F,V,ht,Nt).map(oe=>n.back(oe[0],oe[1])).filter(Boolean),ut=[[0,.002],[0,-.046]],bt=F=>eu(F,ut),U=[],$=[],rt=[],xt=[],dt=(F,V)=>{F.push(V,Wr(V))};for(let[F,V,ht,Nt]of[[Ti.cab,1,1.9,0],[Ti.rear,-1.7,1.9,0],[Ti.mid,-.2,1.9,1]]){let oe=H(F,V,ht,90),Gt=ei(oe,W),Ae=bt(oe);Nt?(U.push(Gt),rt.push(Ae),$.push(Wr(Gt)),xt.push(Wr(Ae))):(dt(U,Gt),dt(rt,Ae))}{let F=q(Ti.screen,0,2,120);U.push(ei(F,W)),rt.push(bt(F));let V=Q(Ti.back,.45,1.9,80);dt(U,ei(V,W)),dt(rt,bt(V))}{let F=H(Ti.door,-.24,1.5,120,.004);rt.push(Wr(eu(F,[[0,0],[0,-.04]])));let V=H(Ti.door,-.24,1.5,120,-.004);xt.push(Wr(eu(V,[[0,0],[0,-.04]])))}let it=F=>Gh(F.map(V=>{let ht=V.index?V.toNonIndexed():V.clone();for(let Nt of Object.keys(ht.attributes))["position","normal"].includes(Nt)||ht.deleteAttribute(Nt);return ht}));t.add($t(it(U),C,!1)),t.add($t(it(rt),P,!1)),m.add($t(it($),C,!1)),m.add($t(it(xt),P,!1));let Lt=[],Et=[];for(let[F,V]of Yh){let ht=[];for(let Nt=0;Nt<=44;Nt++){let oe=(.02+.96*Nt/44)*Math.PI,Gt=n.side(F+Math.cos(oe)*.566,V+Math.sin(oe)*.566);Gt&&ht.push(Gt)}dt(Lt,ei(ht,[[-.03,-.03],[-.03,.01],[-.016,.017],[.016,.014],[.03,.003],[.03,-.03]],!1))}let Vt=(F,V,ht,Nt,oe=70)=>{let Gt=[];for(let Ae=0;Ae<=oe;Ae++){let Kt=ht+(Nt-ht)*Ae/oe,A=n.hit(new L(Math.sin(Kt)*3,V,F+Math.cos(Kt)*3),new L(-Math.sin(Kt),0,-Math.cos(Kt)));A&&Yh.every(O=>Math.hypot(A.p.z-O[0],A.p.y-O[1])>.592)&&Gt.push(A)}for(let Ae=0;Ae<6;Ae++)for(let Kt=1;Kt<Gt.length-1;Kt++)Gt[Kt].p.lerp(Gt[Kt-1].p.clone().add(Gt[Kt+1].p).multiplyScalar(.5),.5),Gt[Kt].n.lerp(Gt[Kt-1].n.clone().add(Gt[Kt+1].n),.25).normalize();return Gt},le=a(new Xt({color:1908256,roughness:.7,normalMap:h,normalScale:new at(.1,.1)}),0,"vanBump");{let F=le.onBeforeCompile;le.onBeforeCompile=V=>{F(V),V.fragmentShader=V.fragmentShader.replace("rArch < "+wd,"rArch < 0.60 || vLP.y > ( vLP.z > 0.0 ? 0.795 : 0.70 )")}}let lt=qo(Vr(e,(F,V,ht)=>ht>2.2&&V<.84||ht<-2.25&&V<.74),-.045);{let F=$t(lt,le);t.add(F)}Lt.push(ei(Vt(2,.795,-1.62,1.62),[[-.012,.047],[0,.043],[.01,.03],[.012,-.01],[-.012,-.01]],!1),ei(Vt(-2.05,.7,Math.PI-1.62,Math.PI+1.62),[[-.012,.047],[0,.043],[.01,.03],[.012,-.01],[-.012,-.01]],!1));for(let F of[ei(Vt(2,.795,-1.62,1.62),[[.014,.046],[0,.05],[-.014,.046],[-.014,-.01],[.014,-.01]],!1)])Lt.push(F);Et.push(ei(Vt(2,.485,-.42,.42),[[-.022,.04],[-.018,.053],[.018,.053],[.022,.04]],!1));{let F=[];for(let V=0;V<=50;V++){let ht=n.side(-2.62+V/50*3.5,2.475+.02*Math.min(1,V/6));ht&&F.push(ht)}dt(Lt,ei(F,[[-.012,-.004],[-.014,.014],[.002,.018],[.01,.004],[.01,-.004]],!1))}{let F=[];for(let V=0;V<=30;V++){let ht=n.side(-2.4+V/30*1.42,1.462);ht&&F.push(ht)}Lt.push(Wr(ei(F,[[-.018,-.004],[-.018,.01],[-.004,.012],[.004,.012],[.018,.01],[.018,-.004]],!1)))}let St=(F,V,ht,Nt)=>{Nt.push(eu(F,[[0,.002],[.004,-V]]))},_t=[],Ht=[];{let F=q(Ti.lamp,.66,1.015,70),V=[];St(F,.13,P,V),dt(_t,V[0]),dt(Ht,ei(F,[[-.01,-.004],[-.01,.004],[.004,.006],[.01,.002],[.01,-.004]]))}{let F=q(Ti.grille,0,1.015,90),V=[];St(F,.1,P,V),_t.push(V[0]),Ht.push(ei(F,[[-.02,-.006],[-.018,.01],[0,.013],[.014,.006],[.016,-.006]]))}{let F=q(Ti.intake,0,.6,90).map(ht=>({p:ht.p.clone().addScaledVector(ht.n,.045),n:ht.n})),V=[];St(F,.09,P,V),_t.push(V[0])}t.add($t(it(_t),P,!1)),t.add($t(it(Ht),C,!1));let At=(F,V)=>n.front(F,V)?.p.z??2.95,he=$t(new Pe(1.72,.7,.02),k,!1);he.position.set(0,.86,2.8),t.add(he);let kt=[],me=(F,V,ht,Nt,oe,Gt=0)=>{Gt&&V.rotateY(Gt),V.translate(ht,Nt,oe),F.push(V)},Me=(F,V,ht,Nt,oe)=>{let Gt=new Pe(F,V,ht,24,1,1),Ae=Gt.attributes.position;for(let Kt=0;Kt<Ae.count;Kt++)Ae.setZ(Kt,Ae.getZ(Kt)+At(Ae.getX(Kt),Nt)+oe);return Gt.computeVertexNormals(),Gt.translate(0,Nt,0),Gt};for(let F=0;F<4;F++)kt.push(Me(.89,.018,.05,.942+F*.049,-.035));for(let F=-7;F<=7;F++)me(kt,new Pe(.006,.2,.03),F*.058,1.015,At(F*.058,1.015)-.05);for(let F=0;F<3;F++)kt.push(Me(.98,.014,.03,.56+F*.04,0));Et.push(Me(.89,.007,.008,1.064,-.008),Me(.89,.007,.008,.966,-.008));{let F=$t(kn(.13,.05,.02,.008),new Xt({color:16734751,roughness:.3}),!1);F.position.set(0,1.015,At(0,1.015)+.004),t.add(F)}let Le=[],X=[];for(let F of[-1,1]){for(let[ot,yt]of[[.58,.074],[.742,.072]]){let pt=At(ot,1.03),vt=[];for(let ee=0;ee<=12;ee++){let we=ee/12;vt.push(new at(.026+(yt-.026)*we,.07*we*we))}me(X,new Zs(vt,36).rotateX(Math.PI/2),F*ot,1.03,pt-.1);let Wt=$t(new An(.034,24,14),new bi({color:10465469,roughness:.02,metalness:.9,clearcoat:1}),!1);Wt.scale.z=.7,Wt.position.set(F*ot,1.03,pt-.085),t.add(Wt),me(Et,new gn(.036,.005,10,30),F*ot,1.03,pt-.075),me(Et,new gn(yt,.004,8,40),F*ot,1.03,pt-.032)}let V=new Pe(.3,.012,.012,12,1,1),ht=V.attributes.position;for(let ot=0;ot<ht.count;ot++){let yt=ht.getX(ot)+.66;ht.setXYZ(ot,F*yt,ht.getY(ot)+.928,ht.getZ(ot)+At(yt,.928)-.022)}V.computeVertexNormals(),Le.push(V);let Nt=$t(kn(.055,.028,.02,.008),G,!1);{let ot=n.side(1.12,1.22);if(ot){Nt.rotation.y=Math.PI/2,Nt.position.set(F*(ot.p.x+.002),1.22,1.12+1.05);let yt=n.side(2.17,1.215);yt&&(Nt.position.x=F*(yt.p.x+.002)),t.add(Nt)}}let oe=At(.7,.6)+.045,Gt=new gn(.058,.012,10,30);me(kt,Gt,F*.7,.605,oe+.004,F*.28);let Ae=$t(new Be(.052,.052,.02,26).rotateX(Math.PI/2),this.headMat2||(this.headMat2=new bi({color:12172995,roughness:.15,metalness:.9,clearcoat:1})),!1);Ae.rotation.y=F*.28,Ae.position.set(F*.7,.605,oe),t.add(Ae);for(let ot of[.66,...F<0?[.28]:[]]){let yt=n.side(ot,1.415),pt=new Es(.013,.15,6,12).rotateX(Math.PI/2);pt.translate(F*(yt.p.x+.026),1.415,ot);let vt=new An(.05,20,12).scale(.16,.5,1.5);if(vt.translate(F*(yt.p.x+.001),1.41,ot),ot<.5){let Wt=$t(it([pt,vt]),S,!1);m.add(Wt)}else kt.push(pt,vt)}let Kt=new jt;Kt.position.set(F*1.155,1.83,1.6),Kt.rotation.y=F*.1;let A=new Pe(2,2,2,10,14,6),O=A.attributes.position;for(let ot=0;ot<O.count;ot++){let yt=[O.getX(ot),O.getY(ot),O.getZ(ot)],pt=Math.pow(yt.reduce((vt,Wt)=>vt+Math.pow(Math.abs(Wt),5),0),.2);yt=yt.map(vt=>vt/pt),O.setXYZ(ot,yt[0]*.105,yt[1]*.195,yt[2]<0?yt[2]*.028:yt[2]*.075*(1-.25*yt[1]*yt[1]))}A.computeVertexNormals(),Kt.add($t(A,S));let tt=$t(kn(.175,.24,.006,.02,3),this.cm.mirror,!1);tt.position.set(0,.055,-.029),Kt.add(tt);let Z=$t(kn(.175,.085,.006,.02,3),this.cm.mirror,!1);Z.position.set(0,-.125,-.029),Kt.add(Z);let K=$t(kn(.012,.03,.05,.005),G,!1);K.position.set(F*.102,.02,.02),Kt.add(K),t.add(Kt);for(let ot of[1.7,1.95]){let yt=n.side(1.58-(ot-1.7)*.7,ot),pt=new L(F*((yt?yt.p.x:.9)-.02),ot,1.6-(ot-1.7)*.7),vt=new L(F*1.1,ot,1.62);kt.push(new Ar(new Eo(pt,vt),2,.016,10))}for(let ot of[.95,1.4,2.32]){let yt=n.back(.83,ot);if(yt){let pt=kn(.05,.075,.03,.01);pt.translate(F*.845,ot,yt.p.z-.008),kt.push(pt)}}for(let ot of[1.7,-1.75]){let yt=kn(.25,.28,.014,.006);yt.translate(F*.85,.37,ot-.6),kt.push(yt)}}t.add($t(it(Le),this.drlMat,!1)),t.add($t(it(X),this.headMat,!1));{let F=[];for(let V of[1.7,-1.75]){let ht=[],Nt=[];for(let Gt=0;Gt<=24;Gt++){let Ae=Gt/24*Math.PI,Kt=Math.sin(Ae)*.56,A=Math.cos(Ae)*.56;if(ht.push(.6,Kt,A,.985,Kt,A,.6,0,A),Gt){let O=Gt*3;Nt.push(O-3,O-2,O,O,O-2,O+1,O-3,O,O-1,O-1,O,O+2)}}let oe=new ce;oe.setAttribute("position",new zt(ht,3)),oe.setIndex(Nt),oe.computeVertexNormals(),oe.translate(0,.44,V),dt(F,oe)}t.add($t(it(F),k,!1))}this.wipers=[.1,-.62].map(F=>{let V=new jt,ht=n.front(F,1.7)?.n||new L(0,.55,.83),Nt=n.front(F,1.66)?.p.z??1.72;V.position.set(F,1.6,Nt+.055);let oe=new jt;oe.rotation.x=-Math.atan2(ht.y,ht.z),V.add(oe);let Gt=new jt;oe.add(Gt);let Ae=$t(kn(.012,.34,.012,.004),S,!1);Ae.position.y=.17;let Kt=$t(kn(.012,.6,.018,.004),C,!1);Kt.position.set(.012,.4,-.012),Gt.add(Ae,Kt);let A=$t(new Be(.018,.02,.03,14).rotateX(Math.PI/2),S,!1);return oe.add(A),Gt.rotation.z=-1.42,t.add(V),Gt});let Ze=n.back(0,1.3).p.z;{let F=kn(.05,.17,.035,.014);F.translate(-.075,1.34,Ze-.018),kt.push(F);let V=new Es(.012,.11,6,12);V.translate(-.075,1.34,Ze-.046),Et.push(V)}this.spare=new jt,this.spare.position.set(.44,1.1,Ze-.15),this.spare.rotation.y=Math.PI/2,t.add(this.spare);let xe=document.createElement("canvas");xe.width=256,xe.height=72;{let F=xe.getContext("2d");F.fillStyle="#dcdad2",F.fillRect(0,0,256,72),F.strokeStyle="#33363a",F.lineWidth=3,F.strokeRect(5,5,246,62),F.fillStyle="#23262b",F.font='600 46px "IBM Plex Mono", monospace',F.textAlign="center",F.fillText("SWB\xB7K26",128,52)}let ze=new Xn(xe);ze.colorSpace=qe,ze.anisotropy=8;let Ct=new Xt({map:ze,roughness:.5}),$e=$t(new Ie(.42,.118),Ct,!1);$e.rotation.y=Math.PI,$e.position.set(-.42,.94,Ze-.012),t.add($e);{let F=kn(.46,.15,.014,.01);F.translate(-.42,.94,Ze-.003),kt.push(F)}let Qt=At(0,.72)+.055,re=$t(new Ie(.42,.118),Ct,!1);re.position.set(0,.728,Qt+.009),t.add(re);{let F=kn(.45,.145,.016,.008);F.translate(0,.728,Qt),kt.push(F)}{let F=[new Pe(1.8,.04,2.3).translate(0,.46,-.02),new Pe(1.18,.06,5.4).translate(0,.47,.05),new Pe(.1,.13,5).translate(.45,.4,0),new Pe(.1,.13,5).translate(-.45,.4,0),new Be(.05,.05,1.4,12).rotateZ(Math.PI/2).translate(0,.42,-1.75),new An(.14,16,12).translate(0,.42,-1.75),new Be(.04,.04,1.4,12).rotateZ(Math.PI/2).translate(0,.36,1.7),new Be(.09,.09,.7,14).rotateX(Math.PI/2).translate(-.25,.36,-.6)];t.add($t(it(F),I))}for(let F of[-1,1]){let V=kn(.16,.035,1.95,.014);V.translate(F*1,.41,-.03),kt.push(V);for(let ht of[-.8,0,.8]){let Nt=new Pe(.2,.03,.05);Nt.translate(F*.88,.42,ht),kt.push(Nt)}for(let ht=0;ht<3;ht++){let Nt=new Pe(.012,.006,1.8);Nt.translate(F*(.97+ht*.035),.43,-.03),Et.push(Nt)}}Et.push(new Be(.03,.03,.35,16,1,!0).rotateX(Math.PI/2).translate(-.6,.36,-2.7)),t.add($t(it(kt),S)),t.add($t(it(Lt),I)),t.add($t(it(Et),z,!1));let D=$t(kn(.44,.075,.44,.03),new Xt({color:13618630,roughness:.6}));D.position.set(0,2.735,-.55),t.add(D);let R=this.cab=Qm(this.cm);t.add(R.cab,R.base,R.bare,R.full,R.wheel,R.gauges,R.screen,R.tag),this.lampMat=this.cm.glow,this.doorOpen=0,this.lampOn=0,this.wheels=[];let J=Ds(new Xt({color:1776153,roughness:.95,normalMap:d.normalMap,normalScale:new at(1.6,1.6),aoMap:d.aoMap})),gt=new Xt({color:1907739,roughness:.82,bumpScale:1.6,bumpMap:rl(2048,128,(F,V,ht)=>{F.fillStyle="#555",F.fillRect(0,0,V,ht),F.fillStyle="#666";for(let Nt=0;Nt<256;Nt++)F.fillRect(Nt*8,108,4,16);F.fillStyle="#777",F.fillRect(0,98,V,4),F.fillRect(0,14,V,5),F.font="700 48px Inter, Arial, sans-serif",F.textBaseline="middle",F.fillStyle="#aaa";for(let Nt of[40,1064])F.fillText("SWITCHBACK",Nt,60),F.font="500 30px Inter, Arial, sans-serif",F.fillText("A/T  LT245/75 R17  M+S",Nt+380,62),F.font="700 48px Inter, Arial, sans-serif"},!1)});this.tireMat=J,this.rimMat=new Xt({color:5592666,roughness:.34,metalness:.85});let ct=new Xt({color:2895152,roughness:.5,metalness:.8,side:Ee}),Pt=new Xt({color:9211280,roughness:.3,metalness:1}),It=new In;It.absarc(0,0,.232,0,Math.PI*2);for(let F=0;F<6;F++){let V=F/6*Math.PI*2,ht=(Kt,A)=>[Math.cos(V+A)*Kt,Math.sin(V+A)*Kt],Nt=new As,oe=[ht(.092,-.22),ht(.204,-.375),ht(.204,.375),ht(.092,.22)],Gt=4,Ae=(Kt,A,O)=>[Kt[0]+(A[0]-Kt[0])*O,Kt[1]+(A[1]-Kt[1])*O];for(let Kt=0;Kt<Gt;Kt++){let A=oe[Kt],O=oe[(Kt+1)%Gt],tt=oe[(Kt+2)%Gt],Z=Ae(A,O,.18),K=Ae(A,O,.82),ot=Ae(O,tt,.18);Kt||Nt.moveTo(...Z),Nt.lineTo(...K),Nt.quadraticCurveTo(...O,...ot)}Nt.closePath(),It.holes.push(Nt)}let nt=new is(It,{depth:.022,bevelEnabled:!0,bevelThickness:.012,bevelSize:.009,bevelOffset:-.004,bevelSegments:3,curveSegments:14});{let F=nt.attributes.position;for(let V=0;V<F.count;V++){let ht=Math.hypot(F.getX(V),F.getY(V));F.setZ(V,F.getZ(V)-.028*Math.exp(-(((ht-.1)/.05)**2))+.012*Math.max(0,(ht-.12)/.11))}nt.computeVertexNormals()}nt.rotateY(Math.PI/2);let st=F=>{let V=new jt,ht=.135,Nt=.238,oe=F/.42,Gt=pt=>new Zs(pt.map(vt=>new at(vt[0],vt[1])),64),Ae=Gt([[F*.955,-ht*1],[F*.988,-ht*.86],[F,-ht*.55],[F,0],[F,ht*.55],[F*.988,ht*.86],[F*.955,ht*1]]);{let pt=Ae.attributes.uv;for(let vt=0;vt<pt.count;vt++)pt.setX(vt,pt.getX(vt)*8)}Ae.rotateZ(Math.PI/2),V.add($t(Ae,J));for(let pt of[1,-1]){let vt=Gt([[Nt-.004,.105],[Nt+.008,.124],[Nt+.03,.136],[F*.78,.147],[F*.88,.145],[F*.958,ht*.99]].reverse());vt.rotateZ(-Math.PI/2);let Wt=$t(vt,gt);pt<0&&(Wt.rotation.y=Math.PI),V.add(Wt)}let Kt=Gt([[.225,-.115],[.215,-.06],[.205,.03],[.222,.085],[.232,.118],[.243,.121],[.243,.108]]);Kt.rotateZ(-Math.PI/2);let A=new jt;V.add(A),V.userData.face=A,A.add($t(Kt,ct,!1));let O=$t(nt,this.rimMat,!1);O.position.x=.052,A.add(O);let tt=$t(new Be(.034,.038,.03,28).rotateZ(-Math.PI/2),S,!1);tt.position.x=.066,A.add(tt);let Z=$t(new Be(.012,.012,.004,20).rotateZ(-Math.PI/2),new Xt({color:16734751,roughness:.4}),!1);Z.position.x=.082,A.add(Z);let K=[];for(let pt=0;pt<6;pt++){let vt=(pt+.5)/6*6.283;K.push(new Be(.0095,.0105,.03,6).rotateZ(-Math.PI/2).translate(.064,Math.cos(vt)*.062,Math.sin(vt)*.062))}A.add($t(it(K),z,!1));let ot=$t(new Be(.165,.165,.02,40).rotateZ(Math.PI/2),Pt,!1);ot.position.x=-.02,A.add(ot);let yt=$t(new Be(.215,.215,.004,32).rotateZ(Math.PI/2),k,!1);return yt.position.x=-.06,A.add(yt),V};this.mkWheel=st;{let F=st(.4);F.scale.set(.9,.93,.93),this.spare.add(F)}for(let[F,V]of[[.855,1.7],[-.855,1.7],[.855,-1.75],[-.855,-1.75]]){let ht=new jt;ht.position.set(F,.42,V),this.root.add(ht);let Nt=st(.42);Nt.userData.face.rotation.y=F<0?Math.PI:0,ht.add(Nt),this.wheels.push({piv:ht,w:Nt,x:F,z:V,front:V>0})}let Rt=.985;this.blob=new se(new Ie(2.9,6.4).rotateX(-Math.PI/2),new cn({map:Cm(),transparent:!0,depthWrite:!1,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-4})),this.blob.renderOrder=2,this.scene.add(this.blob),this.spots=[];for(let F of[-.68,.68]){let V=new Co(16773590,0,70,.48,.55,1.4);V.position.set(F,1.02,2.95),V.target.position.set(F*1.6,-.6,22),t.add(V,V.target),this.spots.push(V)}this.barSpot=new Co(15988479,0,120,.75,.6,1.2),this.barSpot.position.set(0,2.95,1),this.barSpot.target.position.set(0,-1,30),t.add(this.barSpot,this.barSpot.target),this.beamMat=new Fe({transparent:!0,depthWrite:!1,blending:Si,side:Ee,uniforms:{uI:{value:0},uTime:Ve.uTime},vertexShader:"varying float vT; varying vec3 vP; void main(){ vT = uv.y; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying float vT; varying vec3 vP; uniform float uI; uniform float uTime;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        void main(){ float a = pow(vT, 3.0) * smoothstep(0.0, 0.25, 1.0 - vT) * uI; gl_FragColor = vec4(vec3(1.0,0.93,0.8)*a*0.05, 1.0); }`}),this.beams=new jt,t.add(this.beams);for(let F of[-.68,.68]){let V=new se(new Be(.1,5.5,22,20,1,!0),this.beamMat);V.geometry.translate(0,-11,0),V.rotation.x=-Math.PI/2+.03,V.position.set(F,1.02,2.95),V.rotation.z=F*.01,this.beams.add(V)}let Ut=this.parts={},B=this.mats.darkMetal,et=(F,V=.025)=>new Be(V,V,F,8),ft=new jt;for(let F of[-.82,.82]){let V=$t(et(4),B);V.rotation.x=Math.PI/2,V.position.set(F,2.82,-.85),ft.add(V)}for(let F=0;F<6;F++){let V=$t(et(1.7),B);V.rotation.z=Math.PI/2,V.position.set(0,2.82,-2.8+F*.78+.05),ft.add(V)}for(let F of[-.82,.82])for(let V of[-2.6,-.9,.9]){let ht=$t(et(.22,.03),B);ht.position.set(F,2.72,V),ft.add(ht)}for(let F of[-.82,-.38]){let V=$t(et(2.1,.022),B);V.position.set(F,1.75,-2.83),ft.add(V)}for(let F=0;F<6;F++){let V=$t(et(.44,.02),B);V.rotation.z=Math.PI/2,V.position.set(-.6,.95+F*.32,-2.83),ft.add(V)}Ut.rack=ft;let wt=new jt,Dt=Ds(new Xt({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,metalness:.4,roughness:1,envMapIntensity:1.4}));for(let F of[-2.15,-1.05]){let V=$t(new Pe(1.62,.04,1.02),[B,B,Dt,B,B,B]);V.position.set(0,2.88,F),wt.add(V)}Ut.solar=wt;let Ft=new jt;{let F=new Pe(2,2,2,20,12,28),V=F.attributes.position;for(let oe=0;oe<V.count;oe++){let Gt=[V.getX(oe),V.getY(oe),V.getZ(oe)],Ae=Math.pow(Gt.reduce((A,O)=>A+Math.abs(O)**7,0),1/7);Gt=Gt.map(A=>A/Ae);let Kt=Gt[2]>.2?1-.45*((Gt[2]-.2)/.8)**2:1;V.setXYZ(oe,Gt[0]*.44*(.9+.1*Kt),Gt[1]>0?Gt[1]*.24*Kt:Gt[1]*.13,Gt[2]*.7)}F.computeVertexNormals();let ht=$t(F,new bi({color:1513498,roughness:.42,clearcoat:.5,clearcoatRoughness:.2}));ht.position.set(0,2.99,.14),Ft.add(ht);let Nt=$t(kn(.89,.012,1.38,.005),S,!1);Nt.position.set(0,2.99,.13),Ft.add(Nt)}Ut.box=Ft;let te=new jt,mt=$t(new Pe(1.5,.12,.12),B);mt.position.set(0,2.95,.98),te.add(mt),this.barMat=new Xt({color:16777215,emissive:15988479,emissiveIntensity:.1,roughness:.1});for(let F=0;F<8;F++){let V=$t(new Oi(.045,12),this.barMat,!1);V.position.set(-.63+F*.18,2.95,1.045),te.add(V)}Ut.lights=te;let fe=Gr(new Xt({color:14273972,roughness:.9,side:Ee,normalMap:f,normalScale:new at(.6,.6)}),16767136,1.4);fe.onBeforeCompile=(F=>V=>{F(V),V.fragmentShader=V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.35,0.12)*0.8, step(0.5, fract(vNormalMapUv.x*0.999)) * 0.0 + step(fract(vNormalMapUv.x/8.0), 0.18));`)})(fe.onBeforeCompile);let Zt=new jt,Bt=$t(new Be(.09,.09,3.2,12).rotateX(Math.PI/2),new Xt({color:2763565,roughness:.4,metalness:.4}));Bt.position.set(-Rt-0,2.5,-1),Zt.add(Bt),Ut.awning=Zt;let pe=new jt,Je=new Ie(2.6,3.1,8,4);Je.rotateX(-Math.PI/2);let Dn=Je.attributes.position,Ml=Je.attributes.uv;for(let F=0;F<Dn.count;F++){let V=Dn.getX(F);Dn.setY(F,-.12*(1.3-V)-.05*Math.sin((V+1.3)/2.6*Math.PI)),Ml.setXY(F,Dn.getZ(F)*8,V)}Je.computeVertexNormals();let jr=$t(Je,fe);jr.position.set(-Rt-1.38,2.52,-1),pe.add(jr);for(let F of[-2.45,.45]){let V=$t(et(2.2,.025),B);V.position.set(-Rt-2.6,1.1,F),pe.add(V)}this.stringLights=[];let bl=new Xt({color:3351040,emissive:16758880,emissiveIntensity:0});for(let F=0;F<12;F++){let V=$t(new An(.035,8,6),bl,!1),ht=F/11;V.position.set(-Rt-2.58,2.18-Math.sin(ht*Math.PI)*.15,-2.45+ht*2.9),pe.add(V)}this.bulbMat=bl,Ut.awningOpen=pe;let la=new jt,Sl=new Xt({color:4151861,roughness:.55});for(let F of[-.62,.62]){let V=$t(new Pe(.2,.5,.36),Sl);V.position.set(F,1.4,-2.98),la.add(V)}Ut.tank=la;let Yi=new jt,Qr=$t(new Be(.11,.11,.9,20).rotateX(Math.PI/2),new Xt({color:2840695,roughness:.5}));Qr.position.set(.72,.36,-.55),Yi.add(Qr),Ut.water=Yi;let Hs=new jt;for(let F of[-.75,.75]){let V=$t(et(.75,.04),B);V.position.set(F,.88,3.08),Hs.add(V)}let to=$t(et(1.6,.04),B);to.rotation.z=Math.PI/2,to.position.set(0,1.24,3.08),Hs.add(to);let ks=$t(et(1.6,.04),B);ks.rotation.z=Math.PI/2,ks.position.set(0,.72,3.12),Hs.add(ks);for(let F of[-.3,.3]){let V=$t(et(.55,.03),B);V.position.set(F,.98,3.1),Hs.add(V)}Ut.bull=Hs;let ca=new jt;for(let F of[-.6,-.42]){let V=$t(new Be(.045,.045,.3,10).rotateX(Math.PI/2),N);V.position.set(F,.45,-2.85),ca.add(V)}Ut.engine=ca;let eo=new jt;{let F=$t(kn(.09,.08,.5,.01),B);F.position.set(0,.42,-2.8),eo.add(F);let V=$t(new An(.03,16,12),N);V.position.set(...Cd),eo.add(V)}Ut.hitch=eo;for(let F in Ut)Ut[F].visible=!1,t.add(Ut[F]);this.body.traverse(F=>F.layers.enable(1));for(let F of this.wheels)F.piv.traverse(V=>V.layers.enable(1));for(let F of this.glass)F.layers.disable(1);this.beams.traverse(F=>F.layers.disable(1)),this.tailLamp=new Xt({color:6949382,emissive:16718346,emissiveIntensity:0,roughness:.25}),this.tail=null,this.axle=null}fitRooms(){let t=this.ups,e=s=>s.traverse(r=>r.layers.enable(1)),n=!1;(t.loft||t.annex||t.tail)&&(this.outM||(this.outM=og(this.paintU))),t.loft&&!this.loft&&(this.loft=lg(this.outM),e(this.loft.G),this.body.add(this.loft.G),n=!0),t.annex&&!this.annex&&(this.annex=cg(this.outM),e(this.annex.G),this.body.add(this.annex.G),n=!0),this.loft&&(this.loft.G.visible=!!t.loft),this.annex&&!t.annex&&(this.annex.G.visible=!1),(this.tail?this.tail.id:void 0)!==(t.tail||void 0)&&(this.tail&&(this.scene.remove(this.tail.G),this.tail.G.traverse(s=>{s.geometry&&s.geometry.dispose()}),this.tail=null),t.tail&&(this.tail=ag(t.tail,this,this.outM,this.tailLamp),this.scene.add(this.tail.G),this.axle=null,this.tail.prints&&Id(this.tail.prints,this.getPrints&&this.getPrints()),n=!0)),this.parts.hitch.visible=!!t.tail,n&&this.onBuild&&this.onBuild()}tow(t){let e=this.tail;if(!e)return;let n=this._h||(this._h=new L);n.set(...Cd),this.body.localToWorld(n);let s=-Math.sin(this.yaw),r=-Math.cos(this.yaw);(!this.axle||Math.hypot(this.axle.x-n.x,this.axle.z-n.z)>Us*2)&&(this.axle={x:n.x+s*Us,z:n.z+r*Us,y:null,roll:0,rot:0});let o=this.axle;t&&this.world&&this.world.obstaclesNear(o.x,o.z,(E,w,v)=>{let _=o.x-E,T=o.z-w,S=Math.hypot(_,T),C=v+.95;S<C&&S>1e-4&&(o.x+=_/S*(C-S),o.z+=T/S*(C-S),this.v*=1-Math.min(.5,t*3))});let a=o.x-n.x,c=o.z-n.z,l=Math.atan2(a*r-c*s,a*s+c*r);this.v<0&&(l*=Math.exp(-t*.9)),l=Math.max(-.8,Math.min(.8,l));let h=Math.cos(l),d=Math.sin(l);a=s*h+r*d,c=r*h-s*d,o.x=n.x+a*Us,o.z=n.z+c*Us;let u=Math.atan2(-a,-c),f=Math.cos(u),p=-Math.sin(u),y=Hi(o.x+f*1.02,o.z+p*1.02),g=Hi(o.x-f*1.02,o.z-p*1.02),m=(y+g)/2,x=Math.atan2(y-g,2.04),b=t?Math.min(1,t*14):1;o.y=o.y===null||!t?m:Math.max(o.y+(m-o.y)*b,m-.1),o.roll+=(x-o.roll)*b,o.rot+=this.v*t/.36;let M=Math.atan2(n.y-(o.y+.49),Us);e.G.position.set(o.x,o.y,o.z),e.G.rotation.set(0,0,0),e.G.rotateY(u),e.G.rotateX(-M),e.G.rotateZ(o.roll);for(let E of e.wheels)E.rotation.x=o.rot;e.G.updateMatrixWorld(!0),e.u.uVanInv.value.copy(e.G.matrixWorld).invert()}applyLook(){let t=fl[this.paint]||fl.sage;this.paintU.uUp.value.set(t.up),this.paintU.uLo.value.set(t.lo),this.paintU.uStripe.value.set(t.stripe);for(let n of["rack","solar","box","lights","awning","tank","water","bull","engine"])this.parts[n].visible=!!this.ups[n];this.parts.awningOpen.visible=!!this.ups.awning&&this.camped,this.parts.awning.visible=!!this.ups.awning&&!this.camped,this.cab.full.visible=!!this.ups.bed,this.cab.bare.visible=!this.ups.bed,gi.uWoodC.value=this.ups.bed?1:0,this.fitRooms();let e=this.stats;for(let n of this.wheels)n.r!==e.rad&&(n.piv.remove(n.w),n.w=this.mkWheel(e.rad),n.piv.add(n.w),n.r=e.rad,n.w.traverse(s=>s.layers.enable(1)),n.w.userData.face.rotation.y=n.x<0?Math.PI:0),n.piv.position.y=e.rad;this.tireMat.normalScale.set(this.ups.tires?3:1.6,this.ups.tires?3:1.6),this.body.position.y=e.lift+(e.rad-.42)}place(t,e,n){this.x=t,this.z=e,this.yaw=n,this.v=0,this.y=Hi(t,e)+0,this.vy=0,this.axle=null}update(t,e,n,s){let r=this.stats,o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=a,l=-o,h={},d=Hi(this.x,this.z,h);this.onRoad=h.d<an/2+.4;let u=h.d<an/2+1.8,f=h.lake;this.inWater=!!(f&&d<f.level-.35);let p=this.wheels.map(Q=>Hi(this.x+o*Q.z+c*Q.x,this.z+a*Q.z+l*Q.x)),y=(p[0]+p[1])/2,g=(p[2]+p[3])/2,m=(p[1]+p[3])/2,x=(p[0]+p[2])/2,b=Math.atan2(y-g,3.45),M=Math.atan2(x-m,1.72),E=e.throttle,w=e.brake;s||(E=0),this.camped&&(E=0,w=1);let v=0,_=this.onRoad?1:u?.85:r.off,T=r.vmax*_;this.v>=-.3?(v+=E*r.accel*Math.max(0,1-(this.v/T)**2),w>0&&this.v>.4?v-=w*9:w>0&&(v-=w*2.4*(this.v>-25/3.6?1:0))):(E>0&&(v+=E*9),w>0&&(v-=w*2.4*(this.v>-25/3.6?1:0))),e.hand&&(v-=Math.sign(this.v)*7);let S=this.onRoad?.12:u?.5:this.ups.tires?.8:1.5;v-=Math.sign(this.v)*(S+42e-5*this.v*this.v),this.v>T&&(v-=(this.v-T)*1.2),v-=9.81*Math.sin(b)*(this.ups.engine?.62:.8),this.inWater&&(v-=this.v*3);let C=this.v+v*t;this.camped&&Math.abs(C)<.3?this.v=0:E===0&&Math.abs(C)<.15&&Math.sign(C)!==Math.sign(this.v)&&(this.v!==0||w===0)?this.v=0:this.v=C,E===0&&w===0&&Math.abs(this.v)<.25&&Math.abs(Math.sin(b))<.12&&(this.v*=.9),this.braking=w>0&&this.v>.3;let I=.6/(1+Math.abs(this.v)*.065);this.steer+=(e.steer*I-this.steer)*Math.min(1,t*5);let P=this.v*Math.tan(this.steer)/3.45;e.hand&&Math.abs(this.v)>6&&(P*=1.5),this.yaw-=P*t;let N=this.x,z=this.z;this.x+=Math.sin(this.yaw)*this.v*t,this.z+=Math.cos(this.yaw)*this.v*t,this.bump=Math.max(0,this.bump-t*3);let k=0;for(let Q of[-1.7,0,1.7]){let ut=this.x+Math.sin(this.yaw)*Q,bt=this.z+Math.cos(this.yaw)*Q;n.obstaclesNear(ut,bt,(U,$,rt)=>{let xt=ut-U,dt=bt-$,it=Math.hypot(xt,dt),Lt=rt+1;it<Lt&&it>1e-4&&(this.x+=xt/it*(Lt-it),this.z+=dt/it*(Lt-it),k=Math.max(k,Math.abs(this.v)))})}k>1.5&&(this.v*=this.ups.bull?.75:-.2,this.bump=Math.min(1,k/10),this.onHit&&this.onHit(k));let G=Hi(this.x,this.z,h);((G-d)/Math.max(.01,Math.hypot(this.x-N,this.z-z))>.9&&!this.onRoad||h.lake&&G<h.lake.level-1.1)&&(this.x=N,this.z=z,this.v*=-.15,this.onHit&&this.onHit(4));let H=this.onRoad?0:(ge(this.x*.9,this.z*.9)*.05+ge(this.x*3,this.z*3)*.02)*Math.min(1,Math.abs(this.v)/6)*(this.ups.lift?.6:1),q=(p[0]+p[1]+p[2]+p[3])/4+H;return this.vy+=((q-this.y)*90-this.vy*14)*t,this.y+=this.vy*t,this.y<q-.15&&(this.y=q-.15,this.vy=0),this.pitch+=(b-this.pitch)*Math.min(1,t*10),this.roll+=(M-this.roll)*Math.min(1,t*10),this.lean+=(-P*this.v*.006-this.lean)*Math.min(1,t*4),this.dive+=(-v*.006-this.dive)*Math.min(1,t*5),this.wheelRot+=this.v*t/r.rad,this.accel=v,this.world=n,this.sync(t),{dist:Math.hypot(this.x-N,this.z-z)}}sync(t=0){this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,0,0),this.root.rotateY(this.yaw),this.root.rotateX(-this.pitch),this.root.rotateZ(this.roll),this.body.rotation.set(this.dive,0,this.lean),this.fwdU.value.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.root.updateMatrixWorld(!0),gi.uVanInv.value.copy(this.body.matrixWorld).invert(),this.tow(t);for(let e of this.wheels)e.piv.rotation.y=e.front?-this.steer:0,e.w.rotation.x=this.wheelRot;this.blob.position.set(this.x,Hi(this.x,this.z)+.04,this.z),this.blob.rotation.set(-this.pitch*0,0,0),this.blob.rotation.y=this.yaw,this.blob.quaternion.copy(this.root.quaternion),this.blob.material.opacity=.8-Math.min(.5,(this.y-Hi(this.x,this.z))*.8)}levelDeck(t){let e=(this.x*20|0)+","+(this.z*20|0)+","+(this.y*50|0);if(t.lv===e)return;t.lv=e,this.root.updateMatrixWorld(!0);let n=new L,s=[],r=0,o=0,a=0;for(let u of[-1,0,1])for(let f of[-1,0,1]){n.set(-2.32+u*1.22,0,-1+f*1.48),t.G.localToWorld(n);let p=Hi(n.x,n.z)-n.y;s.push([u,f,p]),r+=p/9,o+=u*p/6,a+=f*p/6}let c=u=>Math.max(-.16,Math.min(.16,u)),l=c(o/1.22),h=c(a/1.48),d=-1;for(let[u,f,p]of s)d=Math.max(d,p-r-l*u*1.22-h*f*1.48);t.ins.rotation.set(-Math.atan(h),0,Math.atan(l)),t.ins.position.y=r+d-.1+l*2.32+h}animate(t,e){let n=this.cab,s=Math.min(1,t*2.2);this.doorOpen+=Math.sign((e.door?1:0)-this.doorOpen)*Math.min(Math.abs((e.door?1:0)-this.doorOpen),t*.9);let r=this.doorOpen,o=Math.min(1,r*5),a=Math.max(0,(r-.12)/.88),c=a*a*(3-2*a);this.door.position.set(-.085*o*o*(3-2*o),0,-1.3*c),gi.uDoorO.value=c,n.spin.rotation.z=this.steer*5.5,n.nSpeed.rotation.z=-Math.PI*(.75+1.5*Math.min(1,Math.abs(this.v)*3.6/160))+0;let l=Math.abs(this.v)*3.6%34/34;this.rev=(this.rev||0)+((e.engine?.85+(Math.abs(this.v)>1?1.1+l*1.7:0)+e.throttle*.5:0)-(this.rev||0))*Math.min(1,t*5),n.nRev.rotation.z=-Math.PI*(.75+1.5*this.rev/6),this.wipeT=(this.wipeT||0)+t;let h=e.rain>.25?.5-.5*Math.cos(this.wipeT*4.2):0;this.wipe=(this.wipe||0)+(h-(this.wipe||0))*Math.min(1,t*12);for(let m of this.wipers)m.rotation.z=-1.42+this.wipe*1.75;this.swing=this.swing||[0,0,0,0];let d=this.swing,u=(this.accel||0)*.03,f=this.steer*this.v*.03;d[1]+=((-d[0]+u)*60-d[1]*2.2)*t,d[0]+=d[1]*t,d[3]+=((-d[2]+f)*60-d[3]*2.2)*t,d[2]+=d[3]*t,n.tag.rotation.set(d[0],0,d[2]),this.lampOn+=((e.lamp?1:0)-this.lampOn)*s,gi.uLamp.value=this.lampOn*e.lampK,this.lampMat.color.setRGB(.55,.52,.46).multiplyScalar(.4+0).lerp(new Tt(7,4.6,2.4).multiplyScalar(e.lampK),this.lampOn);let p=m=>m*m*(3-2*m),y=(m,x,b)=>m+Math.sign(x-m)*Math.min(Math.abs(x-m),t*b),g=this.lampMat.color;if(this.loft){let m=this.loft;m.open=y(m.open,e.loft?1:0,.45);let x=p(m.open),b=x*m.H;m.lid.position.y=m.base+b,m.walls.scale.y=Math.max(.001,x),m.walls.visible=x>.02,m.inn.visible=x>.25,m.flaps.visible=x>.98,m.lad.visible=m.open>.9&&this.camped,m.m.glow.color.copy(g),this.parts.solar.position.y=this.ups.loft?.235+b:0}else this.parts.solar.position.y=0;if(this.annex&&this.ups.annex){let m=this.annex;m.open=y(m.open,this.camped?1:0,.7);let x=p(m.open);m.G.visible=x>.02,m.walls.scale.y=Math.max(.02,x),m.walls.position.y=2.2*(1-x),m.ins.visible=x>.5,m.ins.visible?this.levelDeck(m):m.lv=null,m.m.glow.color.copy(g)}if(this.tail){let m=this.tail;m.open=y(m.open,e.tailDoor?1:0,.8),m.door.rotation.y=1.75*p(m.open),m.u.uDoorO.value=m.open;let x=m.id==="sauna"&&this.camped?.8:0;m.u.uLamp.value=Math.max(gi.uLamp.value*(m.id==="dark"?.8:1),x,m.id==="dark"&&this.camped?.45:0),m.m.glow.color.copy(g),x&&m.m.glow.color.setRGB(6,2.6,.8),m.m.red&&m.m.red.color.setRGB(1,.1,.04).multiplyScalar(this.lampOn>.3?5:1.5)}if(this.cm.gauge.emissiveIntensity=e.night>.3&&e.engine?.55:.12,this.cm.screen.emissiveIntensity=e.engine?e.night>.3?.5:1.6:0,n.radio.s!==e.clock){n.radio.s=e.clock;let m=n.radio.c.getContext("2d");m.fillStyle="#040404",m.fillRect(0,0,256,112),m.fillStyle="#ff6a2c",m.font='500 54px "IBM Plex Mono", monospace',m.textAlign="center",m.fillText(e.clock,128,58),m.font='400 19px "IBM Plex Mono", monospace',m.fillStyle="#b8471c",m.fillText("FM 98.6 \xB7 SWB",128,94),n.radio.t.needsUpdate=!0}}freshPrints(){this.tail?.prints&&Id(this.tail.prints,this.getPrints&&this.getPrints())}mask(t){for(let[e,n,s]of this.skins)e.material=t?s:n}setLights(t,e){let n=this.headlights;for(let s of this.spots)s.intensity=n?135:0;this.barSpot.intensity=n&&this.ups.lights&&e?380:0,this.headMat.emissiveIntensity=n?16:0,this.barMat.emissiveIntensity=n&&this.ups.lights&&e?40:.1,this.paintU.uTailI.value=this.braking?9:n?2:0,this.tailLamp.emissiveIntensity=this.braking?9:n?2:0,this.drlMat.emissiveIntensity=n?6:this.engineOn&&!this.camped?2.2:.05,this.beamMat.uniforms.uI.value=n?t?1:.25:0,this.beams.visible=n}};var Nd=512,ug=32,hg=new Ne;function Ab(i,t){let e=i.value;Object.defineProperty(i,"value",{get:()=>e,set:n=>{$n(t),e=n}})}var jo=class i extends se{constructor(){let t=i.SkyShader,e=new Fe({name:t.name,uniforms:os.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:xn,depthWrite:!1});super(new Pe(1,1,1),e),Ab(e.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new Ge(Nd,Nd,{type:Ye,format:No,depthBuffer:!1,generateMipmaps:!0,minFilter:jn,magFilter:ln,wrapS:Jn,wrapT:Jn});let n=new ce;n.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new zt([0,2,0,0,2,0],2)),this._noiseMesh=new se(n,new Fe({name:Dd.name,vertexShader:Dd.vertexShader,fragmentShader:Dd.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new zi(-1,1,1,-1,0,1),r=this._noiseTarget,o=this._noiseMesh,a=!0;e.uniforms.noiseMap.value=r.texture,e.onBeforeRender=function(l,h,d){a===!0&&(a=!1,c(l,d)),l.getCurrentViewport(hg),e.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*hg.w),e.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function c(l,h){let d=l.getRenderTarget(),u=l.getActiveCubeFace(),f=l.getActiveMipmapLevel(),p=l.xr.enabled,y=l.shadowMap.autoUpdate;l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,l.setRenderTarget(r),l.render(o,s),l.xr.enabled=p,l.shadowMap.autoUpdate=y,l.setRenderTarget(d,u,f);let g=h.viewport;g!==void 0&&l.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},Dd={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${ug}.0;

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

		}`};jo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Tt(.451084,.681483,1)},mieAlbedo:{value:new Tt(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Tt(.3125,1,.04375)},sunPosition:{value:new L},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new L(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${Nd}.0;
		const float NOISE_CELLS = ${ug}.0;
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

		}`};var fg=.22,su=[[-.12,.002],[0,.03],[.05,.12],[.15,.5],[.24,1.2],[.53,3],[.75,4.2],[1.2,5]],Rb=i=>{for(let t=1;t<su.length;t++)if(i<su[t][0]){let[e,n]=su[t-1],[s,r]=su[t];return n+(r-n)*Math.max(0,(i-e)/(s-e))}return 5};function dg(i,t){let e=i.material;e.uniforms.uSkyK={value:fg},e.uniforms.uGround={value:new Tt},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform float uSkyK; uniform vec3 uGround;
void main() {`).replace("gl_FragColor = vec4( texColor, 1.0 );",`vec3 oc = min( texColor, vec3( 400.0 ) ) * uSkyK; ${t?"oc = mix( oc, uGround, smoothstep( 0.02, -0.06, direction.y ) );":""} gl_FragColor = vec4( oc, 1.0 );`)}var ru=class{constructor(t,e,n){this.r=t,this.scene=e,this.Q=n,this.sky=new jo,this.sky.scale.setScalar(9e3),this.sky.renderOrder=-10,e.add(this.sky),dg(this.sky,!1);let s=this.sky.material.uniforms;s.rayleigh.value=1.4,s.mieCoefficient.value=.0045,s.mieDirectionalG.value=.82,s.cloudCoverage.value=.38,s.cloudDensity.value=.5,s.cloudScale.value=18e-5,this.envScene=new bs,this.envSky=new jo,this.envSky.scale.setScalar(900),this.envScene.add(this.envSky),dg(this.envSky,!0),this.pmrem=new Uo(t),this.envRT=null,this.lastEnv=-1,this.cubeRT=new Br(32,{type:Ye}),this.cubeCam=new js(1,2e3,this.cubeRT),this.envScene.add(this.cubeCam),this.sun=new Va(16777215,3),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(n.shadow,n.shadow);let o=this.ext=n.shadowExt;r.camera.left=-o,r.camera.right=o,r.camera.top=o,r.camera.bottom=-o,r.camera.near=1,r.camera.far=900,r.bias=-4e-4,r.normalBias=.06,r.radius=n.shadowRadius,r.blurSamples=12,e.add(this.sun,this.sun.target),this.hemi=new ka(9414344,2564893,0),e.add(this.hemi),this.sunDir=new L,this.lightDir=new L;let a=4500,c=new Float32Array(a*3),l=new Float32Array(a),h=Math.random;for(let u=0;u<a;u++){let f=new L(h()*2-1,h()*2-1,h()*2-1);u<a*.45&&f.set(h()*2-1,(h()-.5)*.18,h()*2-1).applyAxisAngle(new L(1,.2,.3).normalize(),1.1),f.normalize().multiplyScalar(4e3),c.set([f.x,f.y,f.z],u*3),l[u]=Math.pow(h(),6)*3+.6}let d=new ce;d.setAttribute("position",new Se(c,3)),d.setAttribute("size",new Se(l,1)),this.starMat=new Fe({transparent:!0,depthWrite:!1,blending:Si,uniforms:{uA:{value:0},uTime:Ve.uTime},vertexShader:"attribute float size; varying float vS; uniform float uTime; void main(){ vS = size; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = size * (0.8 + 0.35*sin(uTime*3.0 + position.x)); }",fragmentShader:"uniform float uA; varying float vS; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vec3(0.9,0.95,1.0)*a*uA*vS*0.9, 1.0); }"}),this.stars=new ws(d,this.starMat),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new se(new Oi(70,32),new cn({color:new Tt(2.4,2.35,2.2),transparent:!0,depthWrite:!1,fog:!1})),this.moon.renderOrder=-8,e.add(this.moon),this.fogColor=new Tt,this.sunFog=new Tt,this.night=0,this.golden=0}update(t,e,n,s){let r=(t-5.75)/14.5,o=((t-20.25)%24+24)%24/9.5,a=r>=0&&r<=1?Math.sin(r*Math.PI)*1.05:-Math.sin(Math.min(1,o)*Math.PI)*.55,c=r>=0&&r<=1?r*Math.PI:Math.PI+Math.min(1,o)*Math.PI;this.sunDir.set(Math.cos(c),Math.sin(a),Math.sin(c)*.35+.45).normalize();let l=this.sunDir.y,h=this.sky.material.uniforms,d=this.envSky.material.uniforms,u=.3+s*.55;for(let _ of[h,d])_.sunPosition.value.copy(this.sunDir),_.cloudCoverage.value=u,_.cloudDensity.value=.45+s*.4,_.rayleigh.value=1.2+(1-Math.min(1,Math.abs(l)*3))*1.6,_.mieCoefficient.value=.004+s*.01,_.time.value=Ve.uTime.value;d.showSunDisc.value=0,this.sky.position.copy(e),this.stars.position.copy(e),this.night=Rn.smoothstep(-l,-.02,.16),this.golden=Math.max(0,1-Math.abs(l-.07)/.12)*(1-this.night),this.starMat.uniforms.uA.value=this.night*1.7*(1-s*.8);let f=new L(-this.sunDir.x,Math.abs(this.sunDir.y)*.8+.15,-this.sunDir.z+.3).normalize();this.moon.position.copy(e).addScaledVector(f,3800),this.moon.lookAt(e),this.moon.material.opacity=this.night*(1-s*.7);let p=l>-.06;if(this.lightDir.copy(p?this.sunDir:f),p){let _=1/(Math.max(l,0)+.045),T=Rn.smoothstep(l,-.045,.02),S=Math.exp(-.045*_),C=Math.exp(-.095*_),I=Math.exp(-.2*_),P=S;this.sun.color.setRGB(1,C/P,I/P),this.sun.intensity=17*S*T*(1-s*.93)}else this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.55*(1-s*.7);this.hemi.intensity=this.night*.25,Ve.uSunDir.value.copy(this.lightDir),Ve.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI);let y=this.sun.shadow,g=this.ext*2/y.mapSize.x,m=n.clone().addScaledVector(this.ahead||new L,this.ext*.45);m.x=Math.round(m.x/g)*g,m.z=Math.round(m.z/g)*g,this.sun.position.copy(m).addScaledVector(this.lightDir,400),this.sun.target.position.copy(m),this.sun.target.updateMatrixWorld();let x=Rn.smoothstep(l,-.1,.3),b=Rb(l)*fg*(1-s*.45);this.day=x;let M=this.sun.intensity*Math.max(.02,this.lightDir.y);d.uGround.value.setRGB(.075,.078,.05).multiplyScalar(M/Math.PI*.8).multiply(this.sun.color).add(new Tt(.06,.068,.06).multiplyScalar(b)),this.fogColor.setRGB(.8,.95,1.2).multiplyScalar(b*.9).lerp(new Tt(.012,.016,.03),this.night),this.sunFog.copy(this.sun.color).multiplyScalar(p?this.sun.intensity*.01:.02);let E=this.sun.color.r*.21+this.sun.color.g*.72+this.sun.color.b*.07,w=M*E+Math.PI*b;this.exposure=Rn.lerp(Math.min(5,.56*Math.pow(12/Math.max(w,.02),.78)),1.7,this.night),this.exposure*=1-s*.22,this.av=b;let v=Math.round(t*12)+Math.round(s*10)*1e3;if(v!==this.lastEnv){this.lastEnv=v;let _=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,.02,1,2e3),this.scene.environment=this.envRT.texture,_&&_.dispose(),this.cubeCam.update(this.r,this.envScene)}this.scene.environmentIntensity=this.Q.envOn*(1.35-this.night*.8)}};var ou=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cb=new zi(-1,1,1,-1,0,1),Fd=class extends ce{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},Pb=new Fd,Qo=class{constructor(t){this._mesh=new se(Pb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var au={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class i extends ou{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(r,o,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ge(r,o,{type:Ye,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ge(r,o,{type:Ye,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=pg;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new at(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=os.clone(au.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:au.vertexShader,fragmentShader:au.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new Qo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ta.BlurDirectionX=new at(1,0);ta.BlurDirectionY=new at(0,1);var pl="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ib=`uniform float cNear; uniform float cFar;
  float linDepth(float d){ float z = d * 2.0 - 1.0; return 2.0 * cNear * cFar / (cFar + cNear - z * (cFar - cNear)); }`,lu=class{constructor(t,e){this.r=t,this.Q=e;let n={type:Ye,depthBuffer:!0};this.sceneRT=new Ge(1,1,{...n,samples:e.msaa}),this.sceneRT.depthTexture=new Bi(1,1),this.sceneRT.depthTexture.type=fi,this.a=new Ge(1,1,{type:Ye,depthBuffer:!1}),this.b=new Ge(1,1,{type:Ye,depthBuffer:!1}),this.rays=new Ge(1,1,{type:Ye,depthBuffer:!1}),this.mask=new Ge(1,1,{type:On,depthBuffer:!0}),this.white=new cn({color:16777215}),this.on={fog:!0,rays:!0,blur:!0,bloom:!0,grade:!0,ao:!0},this.prevVP=new ue,this.invVP=new ue,this.first=!0,this.aoRT=new Ge(1,1,{type:Ye,depthBuffer:!1}),this.invP=new ue,this.aoM=new Fe({vertexShader:pl,uniforms:{tD:{value:null},invP:{value:this.invP},p11:{value:1},rad:{value:1.6},k:{value:1},res:{value:new at}},fragmentShader:`varying vec2 vUv; uniform sampler2D tD; uniform mat4 invP; uniform float p11; uniform float rad; uniform float k; uniform vec2 res;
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
      }`}),this.fogM=new Fe({vertexShader:pl,uniforms:{tAO:{value:null},aoOn:{value:1},tSky:{value:null},aoRes:{value:new at},tC:{value:null},tD:{value:null},invVP:{value:this.invVP},camPos:{value:new L},cNear:{value:.1},cFar:{value:1},fogCol:{value:new Tt},sunCol:{value:new Tt},sunDir:{value:new L},dens:{value:6e-4},hFall:{value:.006},h0:{value:0},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tAO; uniform float aoOn; uniform samplerCube tSky; uniform vec2 aoRes; uniform sampler2D tC; uniform sampler2D tD; uniform mat4 invVP; uniform vec3 camPos; uniform vec3 fogCol; uniform vec3 sunCol; uniform vec3 sunDir; uniform float dens; uniform float hFall; uniform float h0; uniform float on; ${Ib}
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
      }`}),this.raysM=new Fe({vertexShader:pl,uniforms:{tC:{value:null},tD:{value:null},sun:{value:new at},amt:{value:0},col:{value:new Tt},aspect:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform vec2 sun; uniform float amt; uniform vec3 col; uniform float aspect;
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
      }`}),this.blurM=new Fe({vertexShader:pl,uniforms:{tC:{value:null},tD:{value:null},tM:{value:null},invVP:{value:this.invVP},prevVP:{value:this.prevVP},k:{value:.5},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform sampler2D tM; uniform mat4 invVP; uniform mat4 prevVP; uniform float k; uniform float on;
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
      }`}),this.gradeM=new Fe({vertexShader:pl,uniforms:{tC:{value:null},tR:{value:null},exposure:{value:1},toneMappingExposure:{value:1},on:{value:1},time:{value:0},drowsy:{value:0},flash:{value:0},lift:{value:new L(0,.01,.025)},gain:{value:new L(1.04,1,.94)},sat:{value:1.08},contrast:{value:1.06},vig:{value:.35},warm:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tR; uniform float exposure; uniform float on; uniform float time; uniform float drowsy; uniform float flash;
      uniform vec3 lift; uniform vec3 gain; uniform float sat; uniform float contrast; uniform float vig; uniform float warm;
      ${ie.tonemapping_pars_fragment}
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
      }`}),this.quad=new Qo,this.bloom=new ta(new at(256,256),.32,.55,1.4),this.setSize(2,2)}setSize(t,e){this.w=t,this.h=e,this.sceneRT.setSize(t,e),this.a.setSize(t,e),this.b.setSize(t,e),this.rays.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoRT.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.fogM.uniforms.aoRes.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoM.uniforms.res.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.mask.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.bloom.setSize(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.quad.render(this.r)}render(t,e,n){let s=this.r;e.updateMatrixWorld();let r=new ue().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);if(this.invVP.copy(r).invert(),this.first&&(this.prevVP.copy(r),this.first=!1),s.setRenderTarget(this.sceneRT),s.clear(),s.render(t,e),this.stats={calls:s.info.render.calls,tris:s.info.render.triangles},this.on.blur){let u=e.layers.mask;e.layers.set(1),t.overrideMaterial=this.white,n.mask&&n.mask(!0);let f=t.background;t.background=null,s.setRenderTarget(this.mask),s.setClearColor(0,1),s.clear(),s.render(t,e),t.overrideMaterial=null,n.mask&&n.mask(!1),t.background=f,e.layers.mask=u}let o=this.sceneRT.depthTexture;if(this.on.ao){this.invP.copy(e.projectionMatrix).invert();let u=this.aoM.uniforms;u.tD.value=o,u.p11.value=e.projectionMatrix.elements[5],this.pass(this.aoM,this.aoRT)}let a=this.fogM.uniforms;a.tAO.value=this.aoRT.texture,a.aoOn.value=this.on.ao?1:0,a.tSky.value=n.skyCube,a.tC.value=this.sceneRT.texture,a.tD.value=o,a.camPos.value.copy(e.position),a.cNear.value=e.near,a.cFar.value=e.far,a.fogCol.value.copy(n.fogCol),a.sunCol.value.copy(n.sunFog),a.sunDir.value.copy(n.sunDir),a.dens.value=n.fogDensity,a.h0.value=n.fogBase,a.on.value=this.on.fog?1:0,this.pass(this.fogM,this.a);let c=this.raysM.uniforms,l=0;if(this.on.rays){let u=n.sunDir.clone().multiplyScalar(5e3).add(e.position).project(e),f=new L;e.getWorldDirection(f),l=Rn.smoothstep(f.dot(n.sunDir),0,.5)*n.raysAmt,c.sun.value.set(u.x*.5+.5,u.y*.5+.5)}c.amt.value=l,c.tC.value=this.sceneRT.texture,c.tD.value=o,c.col.value.copy(n.raysCol),c.aspect.value=this.w/this.h,this.pass(this.raysM,this.rays);let h=this.blurM.uniforms;h.tC.value=this.a.texture,h.tD.value=o,h.tM.value=this.mask.texture,h.k.value=n.shutter,h.on.value=this.on.blur?1:0,this.pass(this.blurM,this.b),this.on.bloom&&(this.bloom.threshold=3.2/n.exposure,this.bloom.strength=.16,this.bloom.render(s,null,this.b,0,!1));let d=this.gradeM.uniforms;d.tC.value=this.b.texture,d.tR.value=this.rays.texture,d.on.value=this.on.grade?1:0,d.exposure.value=n.exposure,d.time.value=n.time,d.drowsy.value=n.drowsy,d.flash.value=n.flash,this.pass(this.gradeM,null),this.prevVP.copy(r)}},ea={film:{lift:[0,.012,.03],gain:[1.04,1,.94],sat:1.3,contrast:1.08,vig:.35,warm:0,name:"Film"},golden:{lift:[.02,.008,0],gain:[1.08,1,.86],sat:1.12,contrast:1.04,vig:.4,warm:.6,name:"Golden"},cool:{lift:[0,.02,.05],gain:[.95,1,1.06],sat:.95,contrast:1.1,vig:.3,warm:0,name:"Cool"},faded:{lift:[.06,.06,.07],gain:[.98,.97,.94],sat:.82,contrast:.92,vig:.25,warm:.15,name:"Faded"},neutral:{lift:[0,0,0],gain:[1,1,1],sat:1,contrast:1,vig:.15,warm:0,name:"Neutral"}};function Ud(i,t){let e=i.gradeM.uniforms;e.lift.value.set(...t.lift),e.gain.value.set(...t.gain),e.sat.value=t.sat,e.contrast.value=t.contrast,e.vig.value=t.vig,e.warm.value=t.warm}var Bd=Rm(64,1.6),Zr=class{constructor(t,e,{additive:n=!1,lit:s=!0,size:r=1}={}){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s=new Float32Array(e),this.c=new Float32Array(e*4),this.grow=new Float32Array(e);let o=new ce;o.setAttribute("position",new Se(this.p,3)),o.setAttribute("size",new Se(this.s,1)),o.setAttribute("col",new Se(this.c,4)),this.mat=new Fe({transparent:!0,depthWrite:!1,blending:n?Si:Qs,uniforms:{map:{value:Bd},light:{value:new Tt(1,1,1)},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 col; varying vec4 vC; uniform float scale; void main(){ vC = col; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / -mv.z; }",fragmentShader:`uniform sampler2D map; uniform vec3 light; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb * ${s?"light":"vec3(1.0)"} * ${n?"t.a * vC.a":"1.0"}, ${n?"1.0":"t.a * vC.a"}); }`}),this.pts=new ws(o,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5,t.add(this.pts),this.g=o,this.base=new Float32Array(e*4),this.drag=1,this.grav=0}emit(t,e,n,s,r,o,a,c,l,h,d,u,f=1){let p=this.i;this.i=(this.i+1)%this.n,this.p.set([t,e,n],p*3),this.v.set([s,r,o],p*3),this.life[p]=a,this.max[p]=a,this.s[p]=c,this.grow[p]=f,this.base.set([l,h,d,u],p*4)}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.c[e*4+3]=0;continue}this.life[e]-=t;let n=1-this.life[e]/this.max[e];this.v[e*3+1]+=this.grav*t;let s=Math.exp(-this.drag*t);this.v[e*3]*=s,this.v[e*3+1]*=s,this.v[e*3+2]*=s,this.p[e*3]+=this.v[e*3]*t,this.p[e*3+1]+=this.v[e*3+1]*t,this.p[e*3+2]+=this.v[e*3+2]*t,this.s[e]*=1+(this.grow[e]-1)*t;let r=Math.min(1,n*6)*(1-n);this.c[e*4]=this.base[e*4],this.c[e*4+1]=this.base[e*4+1],this.c[e*4+2]=this.base[e*4+2],this.c[e*4+3]=this.base[e*4+3]*r}this.g.attributes.position.needsUpdate=this.g.attributes.size.needsUpdate=this.g.attributes.col.needsUpdate=!0}},cu=class{constructor(t){this.scene=t,this.enabled=!0,this.dust=new Zr(t,700,{size:1}),this.dust.drag=1.4,this.dust.grav=.15,this.smoke=new Zr(t,160),this.smoke.drag=.8,this.smoke.grav=.5,this.splash=new Zr(t,300),this.splash.drag=.5,this.splash.grav=-9,this.sparks=new Zr(t,260,{additive:!0,lit:!1}),this.sparks.drag=.6,this.sparks.grav=1.2,this.fire=new Zr(t,200,{additive:!0,lit:!1}),this.fire.drag=1.5,this.fire.grav=2.2;let e=(a,{add:c,size:l})=>{let h=new Float32Array(a*3),d=new Float32Array(a);for(let f=0;f<a;f++)h.set([(Math.random()-.5)*60,Math.random()*14,(Math.random()-.5)*60],f*3),d[f]=Math.random()*100;let u=new ce;return u.setAttribute("position",new Se(h,3)),u.setAttribute("ph",new Se(d,1)),u};this.moteMat=new Fe({transparent:!0,depthWrite:!1,blending:Si,uniforms:{uTime:Ve.uTime,map:{value:Bd},uCam:{value:new L},uA:{value:0},uCol:{value:new Tt},uFire:{value:0},uRain:{value:0},uNear:{value:0}},vertexShader:`attribute float ph; uniform float uTime; uniform vec3 uCam; uniform float uFire; uniform float uNear; varying float vA; varying float vF;
        void main(){
          vec3 p = position; p.x += sin(uTime * 0.3 + ph) * 2.0; p.y += sin(uTime * 0.2 + ph * 1.7) * 1.2; p.z += cos(uTime * 0.25 + ph) * 2.0;
          p.xz = mod(p.xz - uCam.xz + 30.0, 60.0) - 30.0 + uCam.xz; p.y += uCam.y - 4.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          float blink = uFire > 0.5 ? pow(max(0.0, sin(uTime * 1.6 + ph * 3.0)), 6.0) : 1.0;
          vA = blink * smoothstep(60.0, 10.0, -mv.z) * smoothstep(uNear, uNear + 1.0, -mv.z); vF = uFire;
          gl_PointSize = (uFire > 0.5 ? 90.0 : 45.0) / -mv.z;
        }`,fragmentShader:"uniform sampler2D map; uniform float uA; uniform vec3 uCol; varying float vA; varying float vF; void main(){ float a = texture2D(map, gl_PointCoord).a; gl_FragColor = vec4(uCol * a * vA * uA, 1.0); }"}),this.motes=new ws(e(500,{}),this.moteMat),this.motes.frustumCulled=!1,t.add(this.motes),this.flyMat=this.moteMat.clone(),this.flyMat.uniforms.uTime=Ve.uTime,this.flyMat.uniforms.map.value=Bd,this.flyMat.uniforms.uFire.value=1,this.flies=new ws(e(180,{}),this.flyMat),this.flies.frustumCulled=!1,t.add(this.flies);let n=2600,s=new Float32Array(n*6),r=new Float32Array(n*2);for(let a=0;a<n;a++){let c=(Math.random()-.5)*70,l=Math.random()*30,h=(Math.random()-.5)*70;s.set([c,l,h,c,l,h],a*6),r[a*2+1]=1}let o=new ce;o.setAttribute("position",new Se(s,3)),o.setAttribute("e",new Se(r,1)),this.rainMat=new Fe({transparent:!0,depthWrite:!1,uniforms:{uTime:Ve.uTime,uCam:{value:new L},uA:{value:0},uNear:{value:0},uWind:{value:new at(1,.4)}},vertexShader:`attribute float e; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uNear; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y - uTime * 22.0, 30.0) - e * 0.8;
          p.xz += uWind * (30.0 - p.y) * 0.08; p.xz = mod(p.xz - uCam.xz + 35.0, 70.0) - 35.0 + uCam.xz; p.y += uCam.y - 8.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vA = smoothstep(70.0, 5.0, -mv.z) * smoothstep(uNear, uNear + 0.8, -mv.z); }`,fragmentShader:"uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.7,0.75,0.8), 0.28 * vA * uA); }"}),this.rain=new Ra(o,this.rainMat),this.rain.frustumCulled=!1,t.add(this.rain),this.fireLight=new Cr(16751957,0,18,1.7),this.fireLight.castShadow=!1,t.add(this.fireLight),this.firePos=null,this.acc=0}setEnabled(t){this.enabled=t;for(let e of[this.dust,this.smoke,this.splash,this.sparks,this.fire])e.pts.visible=t;this.motes.visible=this.flies.visible=this.rain.visible=t}update(t,e){let{van:n,cam:s,night:r,golden:o,rain:a,sunCol:c,light:l,campfire:h}=e;this.acc+=t;for(let d of[this.dust,this.smoke,this.splash])d.mat.uniforms.light.value.copy(l);if(this.enabled){let d=Math.abs(n.v),u=Math.sin(n.yaw),f=Math.cos(n.yaw);if(!n.onRoad&&d>2&&!n.inWater&&a<.5){let p=Math.min(4,d*.25*t*30);for(let y=0;y<p;y++)for(let g of[-1,1]){let m=n.x-u*1.9+f*g*.9,x=n.z-f*1.9-u*g*.9;this.dust.emit(m,n.y+.2,x,(Math.random()-.5)*2-u*d*.15,Math.random()*1.2+.3,(Math.random()-.5)*2-f*d*.15,1.8+Math.random()*1.5,.9,.62,.55,.45,.45,2.2)}}if(n.inWater&&d>1)for(let p=0;p<6;p++){let y=Math.random()<.5?-1:1;this.splash.emit(n.x+f*y*1,n.y+.3,n.z-u*y*1,f*y*2+(Math.random()-.5)*2,2+Math.random()*3,-u*y*2+(Math.random()-.5)*2,.9,.35,.8,.88,.95,.6,1.2)}if(n.engineOn&&Math.random()<.35+Math.max(0,n.accel)*.1&&this.smoke.emit(n.x-u*2.9-f*.5,n.y+.45,n.z-f*2.9+u*.5,-u*.6,.3,-f*.6,1.4,.25,.55,.55,.56,.18,2.5),e.chimney&&Math.random()<.55&&this.smoke.emit(e.chimney.x,e.chimney.y,e.chimney.z,(Math.random()-.5)*.15+.12,.55+Math.random()*.25,(Math.random()-.5)*.15,3.2,.22,.62,.62,.64,.2,2),h){let[p,y,g]=h;for(let m=0;m<3;m++)this.fire.emit(p+(Math.random()-.5)*.5,y+.15,g+(Math.random()-.5)*.5,(Math.random()-.5)*.3,.8+Math.random()*.8,(Math.random()-.5)*.3,.5+Math.random()*.5,.55,1.6,.55,.12,.8,.5);Math.random()<.25&&this.sparks.emit(p,y+.4,g,(Math.random()-.5)*1.2,2+Math.random()*3,(Math.random()-.5)*1.2,1.5+Math.random()*1.5,.1,3,1.2,.3,1,1),this.fireLight.position.set(p,y+1,g),this.fireLight.intensity=13+Math.sin(this.acc*17)*2.2+Math.sin(this.acc*7.3)*3}else this.fireLight.intensity=0}for(let d of[this.dust,this.smoke,this.splash,this.sparks,this.fire])d.update(t);this.moteMat.uniforms.uCam.value.copy(s.position),this.flyMat.uniforms.uCam.value.copy(s.position),this.rainMat.uniforms.uCam.value.copy(s.position),this.moteMat.uniforms.uA.value=(1-r)*(.25+o*.8)*(1-a),this.moteMat.uniforms.uCol.value.copy(c).multiplyScalar(.35),this.flyMat.uniforms.uA.value=r*(1-a)*e.firefly,this.flyMat.uniforms.uCol.value.setRGB(2.5,3.2,.9),this.rainMat.uniforms.uA.value=a;for(let d of[this.rainMat,this.moteMat,this.flyMat])d.uniforms.uNear.value=e.near||0;this.rain.visible=this.enabled&&a>.02}};var hu=class{constructor(){this.ctx=null,this.on=!0}start(){if(this.ctx){this.ctx.resume();return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=.6,this.master.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),s=0;for(let c=0;c<n.length;c++)s=.97*s+.03*(Math.random()*2-1),n[c]=s*4;let r=()=>{let c=t.createBufferSource();return c.buffer=e,c.loop=!0,c.start(),c};this.eF=t.createBiquadFilter(),this.eF.type="lowpass",this.eF.frequency.value=400,this.eF.Q.value=2,this.eG=t.createGain(),this.eG.gain.value=0,this.eF.connect(this.eG).connect(this.master),this.o1=t.createOscillator(),this.o1.type="sawtooth",this.o2=t.createOscillator(),this.o2.type="sawtooth",this.o3=t.createOscillator(),this.o3.type="sine";let o=t.createGain();o.gain.value=.25;let a=t.createGain();a.gain.value=.6,this.o1.connect(o).connect(this.eF),this.o2.connect(o),this.o3.connect(a).connect(this.eF),this.o1.start(),this.o2.start(),this.o3.start(),this.wF=t.createBiquadFilter(),this.wF.type="bandpass",this.wF.frequency.value=500,this.wF.Q.value=.6,this.wG=t.createGain(),this.wG.gain.value=0,r().connect(this.wF).connect(this.wG).connect(this.master),this.gF=t.createBiquadFilter(),this.gF.type="lowpass",this.gF.frequency.value=250,this.gG=t.createGain(),this.gG.gain.value=0,r().connect(this.gF).connect(this.gG).connect(this.master),this.rF=t.createBiquadFilter(),this.rF.type="highpass",this.rF.frequency.value=2500,this.rG=t.createGain(),this.rG.gain.value=0,r().connect(this.rF).connect(this.rG).connect(this.master),this.t=0,this.nextBird=2,this.nextCricket=0,this.nextCrack=0}chirp(t,e,n,s,r="sine"){let o=this.ctx,a=o.createOscillator(),c=o.createGain(),l=o.currentTime;a.type=r,a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(e,l+n),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(s,l+n*.2),c.gain.exponentialRampToValueAtTime(1e-4,l+n);let h=o.createStereoPanner?o.createStereoPanner():null;h?(h.pan.value=Math.random()*1.6-.8,a.connect(c).connect(h).connect(this.master)):a.connect(c).connect(this.master),a.start(l),a.stop(l+n+.05)}shutter(){this.ctx&&(this.chirp(3e3,800,.05,.3,"square"),setTimeout(()=>this.chirp(2500,600,.06,.25,"square"),90))}thud(t){this.ctx&&this.chirp(120,40,.25,Math.min(.8,t*.1),"sine")}ding(){this.ctx&&(this.chirp(880,880,.35,.15,"triangle"),setTimeout(()=>this.chirp(1320,1320,.5,.12,"triangle"),120))}update(t,e){if(!this.ctx)return;this.master.gain.setTargetAtTime(this.on?.6:0,this.ctx.currentTime,.1);let n=Math.abs(e.v),s=Math.min(5,Math.floor(n/7)),r=e.engineOn?800+(n-s*7)/7*2600*(.6+s*.08)+e.throttle*500:0,o=r/60*1.5,a=this.ctx.currentTime;if(this.o1.frequency.setTargetAtTime(o,a,.05),this.o2.frequency.setTargetAtTime(o*1.007,a,.05),this.o3.frequency.setTargetAtTime(o/2,a,.05),this.eF.frequency.setTargetAtTime(250+e.throttle*900+r*.15,a,.08),this.eG.gain.setTargetAtTime(e.engineOn?(.06+e.throttle*.09)*e.inside:0,a,.1),this.wG.gain.setTargetAtTime(Math.min(.25,n*.006)*(e.onRoad?1:.6),a,.2),this.wF.frequency.setTargetAtTime(300+n*25,a,.2),this.gG.gain.setTargetAtTime(e.onRoad?0:Math.min(.5,n*.03),a,.1),this.rG.gain.setTargetAtTime(e.rain*.12,a,.5),this.t+=t,!e.night&&e.rain<.3&&this.t>this.nextBird){this.nextBird=this.t+1.5+Math.random()*5;let c=2200+Math.random()*1800,l=2+(Math.random()*4|0);for(let h=0;h<l;h++)setTimeout(()=>this.chirp(c,c*(.7+Math.random()*.6),.09+Math.random()*.08,.025),h*130)}if(e.night&&e.rain<.3&&this.t>this.nextCricket){this.nextCricket=this.t+.6+Math.random()*.5;for(let c=0;c<3;c++)setTimeout(()=>this.chirp(4600,4500,.04,.012,"square"),c*55)}e.fire&&this.t>this.nextCrack&&(this.nextCrack=this.t+.05+Math.random()*.4,this.chirp(800+Math.random()*2e3,200,.02,.05*Math.random(),"square"))}};var Lb="1.3.0",Mt=i=>document.getElementById(i),Db={low:{pr:.75,shadow:1024,shadowExt:60,shadowRadius:2,msaa:0,seg:50,ring:3,detailRing:1,treeStep:9,treeHi:40,treeLo:400,treeBB:9e3,lod0:22,lod1:90,treeFar:600,grass:9e3,tex:256,aniso:4,reflect:0},medium:{pr:1,shadow:2048,shadowExt:80,shadowRadius:2.5,msaa:0,seg:66,ring:4,detailRing:1,treeStep:7,treeHi:100,treeLo:900,treeBB:18e3,lod0:34,lod1:125,treeFar:850,grass:26e3,tex:512,aniso:8,reflect:256},high:{pr:1.25,shadow:4096,shadowExt:105,shadowRadius:3,msaa:4,seg:100,ring:5,detailRing:1,treeStep:5.8,treeHi:260,treeLo:1800,treeBB:4e4,lod0:50,lod1:165,treeFar:1050,grass:56e3,tex:512,aniso:8,reflect:512},ultra:{pr:2,shadow:4096,shadowExt:130,shadowRadius:3.5,msaa:4,seg:100,ring:6,detailRing:2,treeStep:5.2,treeHi:700,treeLo:3500,treeBB:7e4,lod0:75,lod1:220,treeFar:1300,grass:1e5,tex:1024,aniso:16,reflect:1024}},Mg=matchMedia("(pointer: coarse)").matches,mg=(()=>{try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return i.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}})(),Nb=/intel|uhd|iris|vega \d+ graphics|radeon\(tm\) graphics|mali|adreno/i.test(mg)&&!/arc/i.test(mg),Jr=localStorage.getItem("sb-quality")||(Mg?"low":Nb?"medium":"high"),Gn={...Db[Jr],name:Jr,envOn:1};Gn.pr=Math.min(Gn.pr,window.devicePixelRatio||1)*1;if(Jr!=="low"){let i="shadowmap_pars_fragment",t=ie[i],e=t.indexOf("float phi = interleavedGradientNoise"),n=t.indexOf(") * 0.2;",e);e>0&&n>e&&(ie[i]=t.slice(0,e)+`shadow = 0.0; for ( int i = 0; i < 5; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 5, 0.4 ) * radius, shadowCoord.z ) );
    shadow *= 0.2; if ( shadow > 0.001 && shadow < 0.999 ) { shadow = 0.0; float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 0.5; for ( int i = 0; i < 16; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 16, phi ) * radius, shadowCoord.z ) ); shadow *= 0.0625; }`+t.slice(n+8))}var ms=Mt("gl"),Pi=new Ph({canvas:ms,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});Pi.setPixelRatio(Gn.pr);Pi.shadowMap.enabled=!0;Pi.shadowMap.type=Pr;Pi.toneMapping=wi;Pi.outputColorSpace=yr;var zs=new bs,Re=new mn(62,1,.3,14e3),Zd=Hm(Gn),Oe=new ru(Pi,zs,Gn),Xi=new Xh(zs,Zd,Gn,Pi),Fb=performance.now(),Y=new nu(zs,Zd),Ub=performance.now()-Fb,qi=new lu(Pi,Gn),bg=new cu(zs),ri=new hu,fn=null;if(Gn.reflect){fn=new Dh(new Oi(1,72),{textureWidth:Gn.reflect,textureHeight:Gn.reflect,waterNormals:Am(),sunDirection:new L,sunColor:16777215,waterColor:797235,distortionScale:1.6,fog:!1,alpha:1}),fn.material.fragmentShader=fn.material.fragmentShader.replace("diffuseLight * 0.3 + scatter","diffuseLight * 0.012 + scatter"),fn.material.uniforms.size.value=5,fn.visible=!1,fn.rotation.x=-Math.PI/2,zs.add(fn);let i=fn.onBeforeRender;fn.onBeforeRender=(...t)=>{let e=Xi.grass.meshes;e.forEach(n=>n.visible=!1),i.apply(fn,t),e.forEach(n=>n.visible=!0)}}var Mu="switchback-save",$d="switchback-album",Sg=()=>({v:1,cash:250,fuel:70,rest:.9,hour:7.4,day:1,ups:{},paint:"sage",paints:["sage"],seen:{},sold:{},job:null,km:0,photos:0,x:Ln(0)+1.8,z:0,yaw:0,weather:0,grade:"film",fx:{}}),j=Sg();try{let i=JSON.parse(localStorage.getItem(Mu));i&&i.v===1&&(j={...Sg(),...i})}catch{}var Jd=!!localStorage.getItem(Mu),Os=[];try{Os=JSON.parse(localStorage.getItem($d))||[]}catch{}function bn(){j.x=Y.x,j.z=Y.z,j.yaw=Y.yaw,j.ups=Y.ups,j.paint=Y.paint;try{localStorage.setItem(Mu,JSON.stringify(j))}catch{}}Y.getPrints=()=>Os.map(i=>i.url).slice(0,12);Y.onBuild=()=>{for(let i of["normal","rough","ao"])j.fx[i]===!1&&ol(i,!1)};Y.ups=j.ups;Y.paint=j.paint;Y.applyLook();Y.place(j.x,j.z,j.yaw);Y.onHit=i=>{ri.thud(i),ps=Math.min(1,i/8)};j.grade&&ea[j.grade]&&Ud(qi,ea[j.grade]);var wg=[["noise","Procedural noise","The whole world: terrain, road, forests, textures",null],["normal","Normal maps","Asphalt, ground, rock, bark, paint, tyres",i=>ol("normal",i)],["rough","Roughness maps","Wet patches, paint lines, solar glass",i=>ol("rough",i)],["ao","Ambient occlusion","Screen-space AO + baked cavity AO + maps + contact shadow",i=>{ol("ao",i),Y.blob.visible=i,qi.on.ao=i}],["hdr","HDR sky lighting","Physical sky with clouds lights the scene",i=>{Gn.envOn=i?1:0}],["shadow","Soft shadows","Filtered sun/moon shadows",i=>{Pi.shadowMap.enabled=i,zs.traverse(t=>t.material&&(t.material.needsUpdate=!0))}],["reflect","Planar reflection","Mirror-camera lake reflections",i=>{qd=i}],["sss","Subsurface scattering","Light through leaves, grass and the awning",i=>{Ve.uSSS.value=i?1:0}],["particles","Particles","Dust, exhaust, splashes, motes, fireflies, rain, fire",i=>bg.setEnabled(i)],["rays","Volumetric light","God rays, height fog, headlight beams",i=>{qi.on.rays=i,qi.on.fog=i,Eg=i}],["blur","Motion blur","Camera motion blur, van stays sharp",i=>{qi.on.blur=i}],["grade","Colour grade","AgX tone map, lift/gain, split tone, vignette, grain",i=>{qi.on.grade=i}],["bloom","Bloom","HDR glow on sun, lamps, fire",i=>{qi.on.bloom=i}]],qd=!!Gn.reflect,Eg=!0;for(let[i,,,t]of wg)t&&j.fx[i]===!1&&t(!1);function Tg(){let i=Mt("fxList");i.innerHTML="";for(let[e,n,s,r]of wg){let o=document.createElement("div");o.className="tog";let a=j.fx[e]!==!1&&!(e==="reflect"&&!Gn.reflect);o.innerHTML=`<div>${n}<small>${s}${e==="reflect"&&!Gn.reflect?" (off on Low)":""}${r?"":" \xB7 always on"}</small></div><div class="switch ${a?"on":""}"></div>`,r&&(o.querySelector(".switch").onclick=c=>{let l=j.fx[e]===!1;j.fx[e]=l,c.target.classList.toggle("on",l),r(l),bn()}),i.appendChild(o)}let t=Mt("gTabs");t.innerHTML="";for(let e in ea){let n=document.createElement("button");n.className="k"+(j.grade===e?" sel":""),n.textContent=ea[e].name,n.onclick=()=>{j.grade=e,Ud(qi,ea[e]),Tg(),bn()},t.appendChild(n)}document.querySelectorAll("#qTabs .k").forEach(e=>{e.classList.toggle("sel",e.dataset.q===Jr),e.onclick=()=>{bn(),localStorage.setItem("sb-quality",e.dataset.q),location.reload()}})}var gl={},cr=null,vi=0,si=0,Kr=0,ia=1,ye=0,ps=0,Od=[0,1,2,5,3],Bb={0:"Chase cam",1:"Far cam",2:"Driver's seat",3:"Cinematic cam",5:"In the back \xB7 V moves you around"},Ag=[{n:"Standing in the back",p:[-.16,2.2,.16],yaw:Math.PI-.16,pitch:.34,walk:!0},{n:"In bed",p:[.02,1.92,-2.4],yaw:.05,pitch:.14},{n:"Sitting in the doorway",p:[-.5,1.72,-.28],yaw:-Math.PI/2,pitch:.12,door:!0}],Ob={green:{n:"In the greenhouse",p:[-.26,2.06,1.3],yaw:Math.PI-.3,pitch:.3},sauna:{n:"In the sauna",p:[-.4,1.98,-1.12],yaw:.34,pitch:.26},dark:{n:"In the darkroom",p:[-.55,2,1.28],yaw:Math.PI-.4,pitch:.2}},wn=Ag;function ra(){let i=[...Ag],t=Y.ups;return t.loft&&(ve||Math.abs(Y.v)<.5)&&i.push({n:"Up in the loft",p:[.12,3.5,-2.22],yaw:.1,pitch:.12,loft:!0}),t.annex&&ve&&i.push({n:"In the side room",p:[-1.45,1.9,.24],yaw:-2.42,pitch:.28}),t.tail&&i.push({...Ob[t.tail],tail:!0}),i}var Sn=0,$r=0;function Kd(i){ve||(ye=Od[(Od.indexOf(ye)+1)%Od.length],Ci=null,wn=ra(),Sn=0,$r=0,vi=si=0,i&&We(Bb[ye]))}function bu(){vi=si=0,$r=0,Ci=null;let i=wn[Sn];wn=ra(),ye===5&&i&&(Sn=Math.max(0,wn.findIndex(t=>t.n===i.n))),ye!==5?(ye=5,Sn=0):Sn<wn.length-1?Sn++:(ye=ve?4:0,Sn=0,vl=!1),We(ye===5?wn[Sn].n+" \xB7 drag to look around":ve?"Back outside":"Chase cam"),Rg()}function Rg(){Mt("cIn").textContent=ye!==5?"Get in the van":Sn<wn.length-1?"Next spot: "+wn[Sn+1].n.toLowerCase():"Step back outside"}var Pn={throttle:0,brake:0,steer:0,hand:!1};addEventListener("keydown",i=>{if(i.repeat){["Tab","Space"].includes(i.code)&&i.preventDefault();return}gl[i.code]=!0,ri.start(),hr&&!xl()&&(i.code==="KeyE"&&Su(),i.code==="KeyC"&&Kd(!0),i.code==="KeyG"&&j.free&&Qd(),i.code==="KeyL"&&(Y.headlights=!Y.headlights,wu=!0),i.code==="KeyP"&&ef(!1),i.code==="KeyH"&&document.body.classList.toggle("hide-ui")),i.code==="KeyV"&&hr&&(!xl()||ve)&&bu(),i.code==="KeyN"&&Pg(),i.code==="Tab"&&(i.preventDefault(),ur("albumS")),i.code==="KeyO"&&ur("setS"),i.code==="F1"&&(i.preventDefault(),ur("helpS")),i.code==="Escape"&&oa(),["Space","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{gl[i.code]=!1});ms.addEventListener("pointerdown",i=>{cr={x:i.clientX,y:i.clientY},ms.setPointerCapture(i.pointerId)});ms.addEventListener("pointermove",i=>{!cr||i.pointerType==="touch"&&ye!==5&&ye!==2||(vi-=(i.clientX-cr.x)*.006,si=Rn.clamp(si+(i.clientY-cr.y)*.004,ye===5?-1.1:-.4,.9),cr={x:i.clientX,y:i.clientY},Kr=2.5)});ms.addEventListener("pointerup",()=>{cr=null});ms.addEventListener("wheel",i=>{ia=Rn.clamp(ia*(1+Math.sign(i.deltaY)*.1),.6,2.2)},{passive:!0});var na={L:0,R:0,G:0,B:0};if(Mg){Mt("touch").style.display="block";for(let[i,t]of[["tL","L"],["tR","R"],["tG","G"],["tB","B"]]){let e=Mt(i);e.addEventListener("pointerdown",n=>{na[t]=1,e.classList.add("down"),ri.start(),n.preventDefault()});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>{na[t]=0,e.classList.remove("down")})}Mt("tE").onclick=()=>Su(),Mt("tC").onclick=()=>Kd(!0)}var gg=[];function zb(){let i=e=>gl[e]?1:0;Pn.throttle=Math.max(i("KeyW"),i("ArrowUp"),na.G),Pn.brake=Math.max(i("KeyS"),i("ArrowDown"),na.B),Pn.steer=Math.max(i("KeyD"),i("ArrowRight"),na.R)-Math.max(i("KeyA"),i("ArrowLeft"),na.L),Pn.hand=!!gl.Space;let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=Math.abs(e.axes[0])>.12?e.axes[0]:0;n&&(Pn.steer=Math.sign(n)*Math.pow(Math.abs(n),1.4)),Pn.throttle=Math.max(Pn.throttle,e.buttons[7]?.value||0),Pn.brake=Math.max(Pn.brake,e.buttons[6]?.value||0),e.buttons[1]?.pressed&&(Pn.hand=!0);let s=e.buttons.map(o=>o.pressed),r=o=>gg[o];s[0]&&!r(0)&&(xl()?oa():Su()),s[3]&&!r(3)&&Kd(!1),s[4]&&!r(4)&&bu(),s[2]&&!r(2)&&(Y.headlights=!Y.headlights,wu=!0),s[9]&&!r(9)&&ur("setS"),s[8]&&!r(8)&&ur("albumS"),Math.abs(e.axes[2])>.2&&(vi-=e.axes[2]*.04,Kr=1.5),gg=s;break}}function We(i,t=3200){let e=document.createElement("div");for(e.className="toast disp",e.innerHTML=i,Mt("toasts").appendChild(e),setTimeout(()=>e.remove(),t);Mt("toasts").children.length>4;)Mt("toasts").firstChild.remove()}var xg=0;function Cg(i,t){Mt("bannerS").textContent=i,Mt("bannerT").textContent=t,Mt("banner").style.opacity=1,clearTimeout(xg),xg=setTimeout(()=>Mt("banner").style.opacity=0,3500)}var xl=()=>!!document.querySelector(".sheet.open");function jd(i){oa(),Mt(i).classList.add("open"),i==="setS"&&Tg(),i==="albumS"&&Gb()}function ur(i){Mt(i).classList.contains("open")?oa():jd(i)}function oa(){for(let i of document.querySelectorAll(".sheet.open"))i.id!=="campS"&&i.classList.remove("open")}document.querySelectorAll("[data-close]").forEach(i=>i.onclick=oa);Mt("bAlbum").onclick=()=>ur("albumS");Mt("bSet").onclick=()=>ur("setS");Mt("bHelp").onclick=Mt("bHelp2").onclick=()=>ur("helpS");function Pg(){ri.on=!ri.on,Mt("bSnd").classList.toggle("orange",!ri.on),Mt("bSnd").textContent=ri.on?"Snd":"Muted"}Mt("bSnd").onclick=Pg;var ii=i=>"$"+Math.round(i).toLocaleString();function aa(i){let t=Math.floor(i)%24,e=Math.floor(i%1*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var pu=null;function Ig(){pu=null;let i=1e9;for(let t of Yn(Y.z,80)){let e=Math.hypot(t.x-Y.x,t.z-Y.z);e<(t.type==="outpost"?26:22)&&e<i&&(i=e,pu=t)}return pu}function Hb(){return j.weather>.5?["rain","in the rain",1.4]:Oe.night>.6?["night","at night",1.7]:Oe.golden>.35?["golden","at golden hour",1.8]:["day","by day",1]}function Su(){if(ve)return;if(j.fuel<=.05&&Math.abs(Y.v)<1){let t=Math.min(90,Math.max(0,j.cash));j.cash-=t,j.fuel=20,We(t?`Fuel truck came by: <b>\u2212${ii(t)}</b> for 20 L`:"Fuel truck driver felt sorry for you: 20 L free"),bn();return}let i=Ig();if(Math.abs(Y.v)>2.5){i&&We("Stop first");return}if(i&&i.type==="outpost")return Ng(i);if(i&&i.type==="view")return ef(!0,i);if(i&&i.type==="camp")return Yd(i);if(Lg())return Yd(null)}var Lg=()=>Y.ups.solar&&Y.ups.water&&!Y.onRoad&&Math.abs(Y.v)<1&&!pu,Dg=null,lr="fuel";function Ng(i){if(Dg=i,jd("shop"),document.querySelectorAll("#shopTabs .k").forEach(t=>t.style.display=""),Mt("shopT").textContent=i.name,Mt("shopSub").textContent="Outpost "+i.outpostIndex+" \xB7 "+Hr(i.rz),j.job&&j.job.to===i.outpostIndex){let t=j.job.pay;j.cash+=t,We(`Delivered ${j.job.what}: <b>+${ii(t)}</b>`),ri.ding(),j.job=null,bn()}lr="fuel",fs()}document.querySelectorAll("#shopTabs .k").forEach(i=>i.onclick=()=>{lr=i.dataset.tab,fs()});var uu=1.55,or=i=>j.free?0:i;function Qd(i="rooms"){if(ve||Math.abs(Y.v)>2.5)return We("Stop first");jd("shop"),Mt("shopT").textContent="Garage",Mt("shopSub").textContent="Free build",document.querySelectorAll("#shopTabs .k").forEach(t=>t.style.display=["fuel","jobs"].includes(t.dataset.tab)?"none":""),lr=i,fs()}function tf(i){j.free=i,Mt("gFree").classList.toggle("sel",i),Mt("gFree").textContent=i?"Free build: on (G opens the garage)":"Free build: off",bn()}function fs(){document.querySelectorAll("#shopTabs .k").forEach(s=>s.classList.toggle("sel",s.dataset.tab===lr)),Mt("shopCash").textContent=ii(j.cash);let i=Mt("shopBody"),t=Y.stats;i.innerHTML="";let e=(s,r,o,a,c,l,h="")=>{let d=document.createElement("div");if(d.className="item"+(l?" own":""),d.innerHTML=`<div><h4>${h}${s}</h4><p>${r}</p></div><div class="row"><span class="cost">${o}</span></div>`,a){let u=document.createElement("button");u.className="k orange",u.textContent=a,u.onclick=c,d.querySelector(".row").appendChild(u),a==="\u2014"&&(u.disabled=!0)}return i.appendChild(d),d},n=document.createElement("div");if(n.className="list",i.appendChild(n),lr==="fuel"){let s=t.tank-j.fuel,r=s*uu;e("Fill the tank",`${j.fuel.toFixed(0)} / ${t.tank} L. Diesel is ${ii(uu)}.55 a litre today.`.replace(".55.55",".55"),ii(r),s>.5?"Fill up":"\u2014",()=>{let o=Math.min(s,j.cash/uu);if(o<=0)return We("Not enough cash");j.fuel+=o,j.cash-=o*uu,We(`Filled ${o.toFixed(0)} L`),bn(),fs()}),e("Coffee + a sandwich","Wakes you up a bit: +20% rest.",ii(9),"Buy",()=>{if(j.cash<9)return We("Not enough cash");j.cash-=9,j.rest=Math.min(1,j.rest+.2),We("That hit the spot"),bn(),fs()}),e("Save the game","The game also saves when you camp and at every outpost.","","Save",()=>{bn(),We("Saved")})}else if(lr==="garage")for(let s of iu){let r=!!Y.ups[s.id],o=s.needs&&!Y.ups[s.needs];e(s.name,s.desc+(o?` Needs: ${iu.find(a=>a.id===s.needs).name}.`:""),r?"":ii(or(s.cost)),r?null:o?"\u2014":"Fit",()=>{if(j.cash<or(s.cost))return We("Not enough cash");j.cash-=or(s.cost),Y.ups[s.id]=!0,Y.applyLook(),ri.ding(),We(`Fitted: <b>${s.name}</b>`),bn(),fs()},r)}else if(lr==="rooms")for(let s of ig){let r=!!Y.ups[s.id],o=s.needs&&!Y.ups[s.needs],a=s.tail&&Y.ups.tail===s.id,c=r&&!s.tail,l=o&&iu.find(d=>d.id===s.needs),h=or(s.cost)+(l?or(l.cost):0);e(s.name,s.desc+(s.tail?" One towed room at a time.":"")+(l&&!r?` The ${l.name.toLowerCase()} it goes on is in the price.`:""),r?a?"hitched":"":ii(h),c?null:r?a?"Unhitch":"Hitch up":s.tail?"Buy":l?"Fit both":"Fit",()=>{if(!r){if(j.cash<h)return We("Not enough cash");j.cash-=h,Y.ups[s.id]=!0,l&&(Y.ups[l.id]=!0),ri.ding(),We(`${s.tail?"Hitched up":"Fitted"}: <b>${s.name}</b>. ${s.tail?"Press V to go inside":"It opens up when you camp"}`)}s.tail&&(a?delete Y.ups.tail:Y.ups.tail=s.id),Y.applyLook(),Y.sync(),bn(),fs()},c)}else if(lr==="paint")for(let s in fl){let r=fl[s],o=j.paints.includes(s),a=Y.paint===s,c=`<span class="sw" style="background:linear-gradient(#${r.up.toString(16).padStart(6,"0")} 50%, #${r.lo.toString(16).padStart(6,"0")} 50%)"></span>`;e(r.name,a?"On the van now.":o?"You own this one.":"Respray in a couple of hours.",o?"":ii(or(r.cost)),a?null:o?"Use":"Spray",()=>{if(!o){if(j.cash<or(r.cost))return We("Not enough cash");j.cash-=or(r.cost),j.paints.push(s),j.hour+=2}Y.paint=s,Y.applyLook(),bn(),fs()},a,c)}else{let s=Dg.outpostIndex,r=["a crate of apples","mail sacks","a guitar amp","bike parts","seed packets","a box of books","fresh bread","a fridge motor","canning jars","a wedding cake","climbing rope","honey jars"];j.job&&e("Current job",`${j.job.what} to outpost ${j.job.to}. Pays ${ii(j.job.pay)}.`,"","Drop it",()=>{j.job=null,bn(),fs()});for(let o=0;o<4;o++){let a=o%2?-1:1,c=o<2?1:2,l=s+a*c,h=r[Math.abs((s*7+o*3+j.day*5)%r.length)],d=c*Or*4/1e3,u=Math.round((55+d*38*(1+(c-1)*.15))*(Y.ups.box?1.25:1));e(`${h[0].toUpperCase()+h.slice(1)} \u2192 Outpost ${l}`,`${d.toFixed(1)} km ${a>0?"north, the way you are going":"south, back the way"}.`,ii(u),j.job?"\u2014":"Take",()=>{j.job={to:l,pay:u,what:h},We(`Job: ${h} to outpost ${l}`),bn(),fs()})}}}async function ef(i,t){ri.shutter(),mu=e=>{let[n,s,r]=Hb(),o=0,a=t?t.name:Hr(Y.z);if(i&&t){let c=t.id+":"+n;if(j.sold[c])We(`Already sold ${t.name} ${s}. Come back at another time of day.`,4200);else{let l=Is(t.rz,300).some(h=>Math.abs(h.zc-t.rz)<300)?25:0;o=Math.round((45+l)*r*(Y.ups.camera?1.6:1)*(Y.ups.tail==="dark"?1.35:1)*(.9+hs(t.rz)*.5)),j.sold[c]=1,j.cash+=o,We(`Sold a photo of ${t.name} ${s}: <b>+${ii(o)}</b>`,4200)}}j.photos++,Os.unshift({url:e,place:a,when:`Day ${j.day} \xB7 ${aa(j.hour)}`,pay:o}),Os=Os.slice(0,30),Y.freshPrints();try{localStorage.setItem($d,JSON.stringify(Os))}catch{Os.pop()}bn()}}var mu=null,du=0;function kb(){let i=document.createElement("canvas");i.width=384,i.height=216;let t=i.getContext("2d"),e=ms.width,n=ms.height,s=16/9,r=e,o=e/s;return o>n&&(o=n,r=n*s),t.drawImage(ms,(e-r)/2,(n-o)/2,r,o,0,0,384,216),i.toDataURL("image/jpeg",.82)}function Gb(){let i=Mt("albumG");i.innerHTML=Os.length?"":'<p style="color:#9a9a96;font:300 14px Inter">No photos yet. Stop at a lookout and press E, or press P anywhere.</p>',Mt("albumSub").textContent=`${j.photos} photos taken \xB7 ${Object.keys(j.sold).length} sold`;for(let t of Os){let e=document.createElement("figure");e.innerHTML=`<img src="${t.url}" alt=""><figcaption>${t.place}<br>${t.when}${t.pay?" \xB7 +$"+t.pay:""}</figcaption>`,i.appendChild(e)}}var ve=null;function Yd(i){ve={p:i,fire:null},Y.v=0,Y.camped=!0,Y.applyLook();{let t=Math.cos(Y.yaw),e=-Math.sin(Y.yaw),n=Math.sin(Y.yaw),s=Math.cos(Y.yaw),r=Y.x-t*4.6+n*.6,o=Y.z-e*4.6+s*.6;ve.fire=[r,Hn(r,o),o]}ve.ring=Vb(ve.fire),nf(i,!1),document.body.classList.add("camping"),Mt("campT").textContent=i?i.name:"Wild camp",Mt("campSub").textContent=i?"Campsite":"Off grid \xB7 solar + water",Mt("campTxt").textContent=(Y.ups.awning?"Awning out, string lights on. ":"")+(Y.ups.bed?"The bed is made and the kettle is on. ":"You sleep on a foam pad in the back. ")+`Rest ${Math.round(j.rest*100)}%.`,Mt("campS").classList.add("open"),ye=4,wn=ra(),Sn=0,Mt("cIn").textContent="Get in the van",Mt("cSauna").style.display=Y.ups.tail==="sauna"?"":"none",wu=!1,bn()}function Vb(i){let t=Md(Zd);return t.position.set(i[0],i[1],i[2]),zs.add(t),t}function nf(i,t){let e=i&&Xi.placeObjs.get(i.id);e?.userData.ring&&(e.userData.ring.visible=t)}function Fg(){ve&&(ve.ring&&zs.remove(ve.ring),nf(ve.p,!0),ve=null,Y.camped=!1,Y.applyLook(),Mt("campS").classList.remove("open"),ye=0,document.body.classList.remove("camping"))}function Ug(i,t){Mt("fade").style.opacity=1,setTimeout(()=>{let e=(i-j.hour%24+24)%24;e<.5&&(e+=24),j.hour+=e,j.day=Math.floor(j.hour/24)+1,j.rest=Math.min(1,Math.max(j.rest,t*(Y.ups.awning||Y.ups.loft?1:.85))),Y.ups.bed&&e>6&&(j.cash+=25,We("Cooked dinner in the van: <b>+$25</b> saved")),Y.ups.tail==="green"&&e>6&&(j.cash+=35,We("Picked tomatoes and salad: <b>+$35</b>")),j.weather=Math.random()<.2?1:0,yl=j.weather,We(`Day ${j.day}. Rest ${Math.round(j.rest*100)}%`),bn(),Mt("campTxt").textContent=`Day ${j.day}, ${aa(j.hour)}. Rest ${Math.round(j.rest*100)}%.`,setTimeout(()=>Mt("fade").style.opacity=0,300)},850)}Mt("cSleep").onclick=()=>Ug(7,1);Mt("cSunset").onclick=()=>Ug(19.4,.75);Mt("cSauna").onclick=()=>{j.hour+=1,j.rest=Math.min(1,j.rest+.3),ye=5,wn=ra(),Sn=wn.findIndex(i=>i.tail),vi=si=0,$r=0,We("An hour in the sauna: <b>+30%</b> rest"),Mt("campTxt").textContent=`${aa(j.hour)}. Rest ${Math.round(j.rest*100)}%.`,Rg()};Mt("cHour").onclick=()=>{j.hour+=1,j.rest=Math.min(1,j.rest+(Y.ups.annex?.16:.08)),Mt("campTxt").textContent=`${aa(j.hour)}. Rest ${Math.round(j.rest*100)}%.`};Mt("cPack").onclick=Fg;Mt("cIn").onclick=bu;var _l=i=>{j.hour=Math.floor(j.hour/24)*24+i};Mt("tDawn").onclick=()=>_l(6.2);Mt("tNoon").onclick=()=>_l(12.5);Mt("tDusk").onclick=()=>_l(19.6);Mt("tNight").onclick=()=>_l(22.5);Mt("tRain").onclick=()=>{yl=yl>.5?0:1};Mt("tHide").onclick=()=>{oa(),document.body.classList.toggle("hide-ui")};Mt("gFree").onclick=()=>{tf(!j.free),j.free&&hr&&!ve&&Qd()};tf(!!j.free);Mt("gSave").onclick=()=>{bn(),We("Saved")};Mt("gNew").onclick=Mt("bNew").onclick=()=>{confirm("Start over with a new van? Your save and album are wiped.")&&(localStorage.removeItem(Mu),localStorage.removeItem($d),location.reload())};var ar=new L,ml=new L,Ci=null,vl=!1;function Wb(i){let t=ye===2?{p:[.42,1.95,.46],yaw:0,pitch:.17}:wn[Sn]||wn[Sn=0],e=new L(...t.p),n=new L;if(ye===2&&(Kr-=i,Kr<0&&!cr&&(vi*=Math.exp(-i*2.5),si*=Math.exp(-i*2.5)),e.x-=Y.lean*.6,e.z+=Rn.clamp(-Y.accel*.004||0,-.03,.03)),t.walk&&Math.abs(Y.v)<.5){let a=Math.cos(t.yaw+vi);$r=Rn.clamp($r+(Pn.throttle-Pn.brake)*(ve?1:0)*i*.9*Math.sign(a),-1.15,.05),e.z+=$r,e.y+=Math.sin($r*9)*.012}let s=t.tail&&Y.tail?Y.tail.G:Y.body;s.localToWorld(e);let r=t.yaw+vi,o=-t.pitch-si;n.set(Math.sin(r)*Math.cos(o),Math.sin(o),Math.cos(r)*Math.cos(o)),n.transformDirection(s.matrixWorld),ar.copy(e),Re.position.copy(e),ps>0&&(Re.position.y+=(Math.random()-.5)*ps*.05,ps=Math.max(0,ps-i*2.5)),ml.copy(e).addScaledVector(n,10),Re.up.set(0,1,0).transformDirection(s.matrixWorld),Re.lookAt(ml),Re.up.set(0,1,0),Re.fov=ye===2?64:66,Re.updateProjectionMatrix(),vl=!1}function Bg(i){let t=window.__sb&&window.__sb.tune.cam;if(t){Re.position.set(...t[0]),Re.lookAt(...t[1]),Re.fov=t[2]||60,Re.near=t[3]||.3,Re.updateProjectionMatrix();return}let e=new L(Math.sin(Y.yaw),0,Math.cos(Y.yaw)),n=new L(Y.x,Y.y,Y.z),s=ye===2||ye===5?.09:.3;if(Re.near!==s&&(Re.near=s),ye===2||ye===5){Wb(i);return}Kr-=i,Kr<0&&!cr&&(vi*=Math.exp(-i*1.5),si*=Math.exp(-i*1.5));let r=new L,o=new L,a=62,c=6;if(ye===4&&ve){let h=Math.cos(Y.yaw),d=-Math.sin(Y.yaw),u=Math.sin(Y.yaw),f=Math.cos(Y.yaw),p=Math.sin(Ve.uTime.value*.05)*3,y=(Y.ups.tail?11.5:9)*ia,g=vi,m=-h*y+u*(5+p),x=-d*y+f*(5+p);r.set(Y.x+m*Math.cos(g)-x*Math.sin(g),Y.y+2.2+si*6,Y.z+m*Math.sin(g)+x*Math.cos(g)),o.set((Y.x+ve.fire[0])/2,Y.y+1.2,(Y.z+ve.fire[2])/2),a=55,c=3}else if(ye===0||ye===1||ye===4){let h=ye===1?1.7:1,d=Y.ups.tail?1.34:1,u=(ye===4?11:9.5)*d*h*ia,f=(d>1?1.15:1)*(ye===4?3.2:3.4)*h*ia,p=Y.yaw+vi+(ye===4?2.2+Ve.uTime.value*.03:0);r.set(Y.x-Math.sin(p)*u*Math.cos(si),Y.y+f+Math.sin(si)*u,Y.z-Math.cos(p)*u*Math.cos(si)),o.copy(n).addScaledVector(e,ye===4?0:3).add(new L(0,1.8,0)),a=60+Math.min(12,Math.abs(Y.v)*.25)}else{if(!Ci||Math.hypot(Ci.x-Y.x,Ci.z-Y.z)>70||(Ci.z-Y.z)*Math.sign(Y.v||1)*Math.cos(Y.yaw)<-45){let h=Y.z+Math.cos(Y.yaw)*(30+Math.random()*30)*Math.sign(Y.v||1),d=Math.random()<.5?-1:1,u=9+Math.random()*18,f=zr(h),p=Math.hypot(f,1),y=Ln(h)+d*u/p,g=h-d*u*f/p;Ci={x:y,z:g,y:Hn(y,g)+1.6+Math.random()*5,fov:35+Math.random()*20}}r.set(Ci.x,Ci.y,Ci.z),o.copy(n).add(new L(0,1.3,0)),a=Ci.fov,c=50}vl||(ar.copy(r),ml.copy(o),vl=!0),ar.lerp(r,1-Math.exp(-i*c)),ml.lerp(o,1-Math.exp(-i*(c+4)));let l=Hn(ar.x,ar.z)+.9;ar.y<l&&(ar.y=l),Re.position.copy(ar),ps>0&&(Re.position.x+=(Math.random()-.5)*ps*.3,Re.position.y+=(Math.random()-.5)*ps*.3,ps=Math.max(0,ps-i*2.5)),Re.lookAt(ml),Re.fov+=(a-Re.fov)*Math.min(1,i*3),Re.updateProjectionMatrix()}var Xb=Mt("map").getContext("2d");function qb(){let e=Xb;e.clearRect(0,0,360,360),e.fillStyle="#0b0c0d",e.fillRect(0,0,360,360),e.save(),e.translate(360/2,360/2+60),e.rotate(Y.yaw+Math.PI),e.scale(-1,1),e.strokeStyle="#1c1d1f",e.lineWidth=1;let n=Y.x%100,s=Y.z%100;for(let r=-8;r<=8;r++)e.beginPath(),e.moveTo((r*100-n)*.28,-800*.28),e.lineTo((r*100-n)*.28,800*.28),e.stroke(),e.beginPath(),e.moveTo(-800*.28,(r*100-s)*.28),e.lineTo(800*.28,(r*100-s)*.28),e.stroke();for(let r of Is(Y.z,900))e.fillStyle="#1d3842",e.beginPath(),e.arc((r.xc-Y.x)*.28,(r.zc-Y.z)*.28,r.rad*.28,0,7),e.fill();e.strokeStyle="#d8d8d4",e.lineWidth=3,e.beginPath();for(let r=Y.z-900;r<Y.z+900;r+=10){let o=(Ln(r)-Y.x)*.28,a=(r-Y.z)*.28;r===Y.z-900?e.moveTo(o,a):e.lineTo(o,a)}e.stroke();for(let r of Yn(Y.z,900)){let o=(r.x-Y.x)*.28,a=(r.z-Y.z)*.28;e.fillStyle=r.type==="outpost"?"#ff5a1f":r.type==="camp"?"#6fbf5a":"#f2d36b",e.beginPath(),r.type==="outpost"?e.rect(o-6,a-6,12,12):e.arc(o,a,5.5,0,7),e.fill()}e.restore(),e.fillStyle="#ff5a1f",e.beginPath(),e.moveTo(360/2,360/2+48),e.lineTo(360/2-9,360/2+70),e.lineTo(360/2+9,360/2+70),e.fill(),e.fillStyle="#8d8d89",e.font="500 18px IBM Plex Mono, monospace",e.fillText("N",360/2-6,24)}var zd=0,gu="",sa=60;function Yb(i){if(zd-=i,zd>0)return;zd=.15,Mt("spd").firstChild.nodeValue=Math.round(Math.abs(Y.v)*3.6);let t=Y.stats;Mt("fuelT").textContent=j.fuel.toFixed(0)+" / "+t.tank+" L",Mt("fuelB").firstChild.style.width=j.fuel/t.tank*100+"%",Mt("fuelB").classList.toggle("low",j.fuel<12),Mt("restT").textContent=Math.round(j.rest*100)+"%",Mt("restB").firstChild.style.width=j.rest*100+"%",Mt("restB").classList.toggle("low",j.rest<.2),Mt("ledL").classList.toggle("on",Y.headlights),Mt("surf").textContent=Y.inWater?"Water":Y.onRoad?"Asphalt":"Off road",Mt("odo").textContent=j.km.toFixed(1)+" km",Mt("clock").textContent=aa(j.hour),Mt("day").textContent="Day "+j.day,Mt("cash").textContent=ii(j.cash),Mt("wx").textContent=j.weather>.5?"Rain":Oe.night>.5?"Clear night":"Clear",Mt("fps").textContent=Math.round(sa)+" fps \xB7 "+Jr;let e=Hr(Y.z);Mt("region").textContent=e,e!==gu&&(gu&&Cg("Entering",e),gu=e);let n=Math.cos(Y.yaw)>=0?1:-1,s=Yn(Y.z+n*1600,1700).filter(c=>(c.rz-Y.z)*n>15).sort((c,l)=>(c.rz-l.rz)*n).slice(0,3),r={outpost:"Outpost",camp:"Camp",view:"Lookout"};if(s[0]&&(Mt("nextName").textContent=s[0].name+" \xB7 "+(Math.abs(s[0].rz-Y.z)/1e3).toFixed(1)+" km"),Mt("nextList").innerHTML=s.slice(1).map(c=>`${r[c.type]} ${(Math.abs(c.rz-Y.z)/1e3).toFixed(1)} km`).join("<br>"),j.job){Mt("job").style.display="block";let c=j.job.to*4*Or+325-Y.z;Mt("job").textContent=`JOB \xB7 ${j.job.what} \u2192 Outpost ${j.job.to} \xB7 ${(Math.abs(c)/1e3).toFixed(1)} km ${c>0?"N":"S"} \xB7 ${ii(j.job.pay)}`}else Mt("job").style.display="none";let o=Ig(),a="";ve?a="":j.fuel<=.05?a=Math.abs(Y.v)<1?"Out of fuel. Call the fuel truck ($90 for 20 L)":"Out of fuel\u2026":o?a=Math.abs(Y.v)>2.5?"Stop to use "+o.name:o.type==="outpost"?"Fuel, garage and jobs":o.type==="camp"?"Make camp here":"Take a photo to sell":Lg()&&(a="Wild camp here"),Mt("prompt").style.display=a?"flex":"none",Mt("pt").textContent=a,qb()}var Hd=0,kd=1,vg=new L(1e9,0,0),hr=!1,vu=performance.now(),yl=j.weather,Gd=0,wu=!1,Vd=0,Wd=0,Bs=1,fu=4,yg=1;function Zb(i){fu-=i,!(fu>0||document.hidden)&&(fu=1.5,sa<42&&Bs>.56?(yg=Bs,Bs=Math.max(.55,Bs*.87),yu()):sa>57&&Bs<1&&Bs*1.1<yg&&(Bs=Math.min(1,Bs*1.08),yu(),fu=4))}function yu(){let i=innerWidth,t=innerHeight;Pi.setSize(i,t,!1),Re.aspect=i/t,Re.updateProjectionMatrix();let e=Gn.pr*Bs;Pi.setPixelRatio(e),Pi.setSize(i,t,!1),qi.setSize(Math.floor(i*e),Math.floor(t*e))}addEventListener("resize",yu);yu();var $b=()=>(window.__sb?.tune.lamp??1)*(ye===5?.75:2.2),_u=!1,xu=1;function Eu(i){_u||requestAnimationFrame(Eu);let t=Math.min(.05,(i-vu)/1e3);vu=i,sa+=(1/Math.max(t,.001)-sa)*.05,Ve.uTime.value+=t,zb();let e=!hr||xl()&&!ve;if(!e||ve){let c=ve?t*2:t;j.hour+=c/60,j.day=Math.floor(j.hour/24)+1,ve||(j.rest=Math.max(0,j.rest-c/60/17)),Gd-=c,Gd<0&&(Gd=25+Math.random()*40,yl=Math.random()<.16?1:0),j.weather+=(yl-j.weather)*Math.min(1,t*.08)}let n=Oe.night;if(wu||(Y.headlights=(n>.35||j.weather>.6)&&!ve),!e&&!ve){let c=Y.update(t,{...Pn,throttle:Pn.throttle*(j.rest<.05?.6:1)},Xi,j.fuel>.05);if(j.km+=c.dist/1e3,j.fuel=Math.max(0,j.fuel-c.dist*125e-6*(.45+Pn.throttle*.9)*(Y.onRoad?1:1.3)-(Y.engineOn?t*4e-4:0)),Y.engineOn=j.fuel>.05,Vd-=t,Vd<0){Vd=1;for(let l of Is(Y.z,200))!j.seen[l.id]&&Math.hypot(l.xc-Y.x,l.zc-Y.z)<l.rad+140&&(j.seen[l.id]=1,j.cash+=30,We(`Found <b>${l.name}</b> \xB7 +$30`),ri.ding());for(let l of Yn(Y.z,60))!j.seen[l.id]&&Math.hypot(l.x-Y.x,l.z-Y.z)<40&&(j.seen[l.id]=1,l.type==="view"&&We(`Lookout: <b>${l.name}</b> \xB7 stop and press E`));j.rest<.15&&Math.random()<.05&&We("You are getting tired. Find a campsite."),j.fuel<8&&Math.random()<.04&&We("Fuel is low")}Wd-=t,Wd<0&&(Wd=20,bn())}else Y.v*=.9,Y.sync();let s=ve||Math.abs(Y.v)<.5,r=Oe.sunDir.y<.07||j.weather>.8;if(Y.animate(t,{door:ve&&j.weather<.5||ye===5&&wn[Sn]?.door&&s,loft:ve||ye===5&&wn[Sn]?.loft&&s,tailDoor:ve,lamp:r&&(ve||ye===5),lampK:$b(),rain:Rn.smoothstep(j.weather,.3,.8),night:n,engine:Y.engineOn&&!ve,throttle:Pn.throttle,clock:aa(j.hour)}),Y.setLights(n,!0),Ve.uWet.value=Rn.smoothstep(j.weather,.3,.9),Ve.uWind.value=1+j.weather*1.5,Bg(t),Re.getWorldDirection(Oe.ahead||(Oe.ahead=new L)),Oe.ahead.y=0,Oe.ahead.normalize(),Oe.update(j.hour%24,Re.position,new L(Y.x,Y.y,Y.z),j.weather),Hd-=t,Hd<0||Re.position.distanceTo(vg)>15?(Hd=.3,vg.copy(Re.position),kd=Xi.update(Re.position,hr?6:30)):kd&&(kd=Xi.update(Re.position,4)),Xi.nightLights(n>.3),ve&&nf(ve.p,!1),ve?Y.bulbMat.emissiveIntensity=Oe.sunDir.y<.07?ye===5?5:10:0:Y.bulbMat.emissiveIntensity=0,fn){let c=null,l=1e9;for(let h of Xi.lakeObjs.values()){let d=h.userData.lake,u=Math.hypot(d.xc-Re.position.x,d.zc-Re.position.z)-d.rad;u<l&&(l=u,c=h)}for(let h of Xi.lakeObjs.values())h.visible=!(qd&&h===c&&l<420);if(c&&qd&&l<420){let h=c.userData.lake;fn.visible=!0,fn.position.set(h.xc,h.level+.02,h.zc),fn.scale.setScalar(h.rad+80),fn.material.uniforms.sunDirection.value.copy(Oe.lightDir),fn.material.uniforms.sunColor.value.copy(Oe.sun.color).multiplyScalar(Oe.sun.intensity/10),fn.material.uniforms.time.value=Ve.uTime.value*.4,fn.material.uniforms.waterColor.value.setRGB(.012,.045,.05).multiplyScalar(Oe.av*1.1+.02),fn.material.uniforms.distortionScale.value=1.2+j.weather*3}else fn.visible=!1}bg.update(t,{van:Y,cam:Re,night:n,golden:Oe.golden,rain:Rn.smoothstep(j.weather,.4,.9),sunCol:Oe.sun.color,light:new Tt(.8,.9,1).multiplyScalar(Oe.av*.6+.03).add(Oe.sun.color.clone().multiplyScalar(Oe.sun.intensity*.09)),chimney:ve&&Y.tail?.chimney?Y.tail.G.localToWorld(new L(...Y.tail.chimney)):null,near:ye===2||ye===5?1.6:0,campfire:ve?ve.fire:null,firefly:1-hs(Y.z)*.6}),ri.update(t,{v:Y.v,throttle:e?0:Pn.throttle,engineOn:Y.engineOn&&!ve,onRoad:Y.onRoad,rain:Rn.smoothstep(j.weather,.4,.9),night:n>.5,inside:ye===2||ye===5?1.4:1,fire:!!ve}),Y.beams.visible=Y.beams.visible&&Eg;let o=Oe.sunDir.y,a=95e-6+j.weather*.0011+Math.max(0,1-Math.abs(j.hour%24-6.7)/1.5)*55e-5+Oe.golden*8e-5;du=Math.max(0,du-t*3);{let c=ye===5?1+(wn[Sn]?.p[1]>3||wn[Sn]?.tail&&Y.ups.tail==="green"?.1:.5)*(1-n):ye===2?1+.35*(1-n):1;xu+=(c-xu)*Math.min(1,t*5)}if(qi.render(zs,Re,{fogCol:Oe.fogColor,sunFog:Oe.sunFog,skyCube:Oe.cubeRT.texture,sunDir:Oe.lightDir,fogDensity:a,fogBase:cs(Y.z)-20,raysAmt:(o>-.05?.05+Oe.golden*.4:.2*n)*(1-j.weather*.85),raysCol:o>-.05?Oe.sun.color.clone().multiplyScalar(.55):new Tt(.3,.35,.5),shutter:Math.min(1,1/60/Math.max(t,1/240))*.55,mask:c=>Y.mask(c),exposure:(window.__sb?.tune.exp??1)*xu*Oe.exposure*(j.rest<.1?.92:1),time:Ve.uTime.value,drowsy:Math.max(0,(.12-j.rest)/.12),flash:du}),mu){let c=mu;mu=null,c(kb()),du=1}hr&&(Yb(t),_u||Zb(t)),hr&&!xl()&&(Xd=sa<24?Xd+t:0,Xd>6&&!_g&&Jr!=="low"&&(_g=!0,We("Running slow on this computer. Try a lower quality in Visuals (O).",6e3)))}var Xd=0,_g=!1;Mt("ver").textContent="v"+Lb;Jd&&(Mt("bNew").style.display="");Bg(.016);Oe.update(j.hour%24,Re.position,new L(Y.x,Y.y,Y.z),j.weather);function Og(){let i=Xi.update(Re.position,40);if(Mt("load").textContent=i>0?`Growing a world\u2026 ${i} pieces left`:"Ready",i>0)return setTimeout(Og,0);Mt("bGo").disabled=!1,Mt("bGo").textContent=Jd?"Continue":"Start driving",requestAnimationFrame(Eu)}Mt("bGo").onclick=()=>{hr=!0,Mt("start").style.display="none",document.body.classList.remove("menu"),ri.start(),Cg(Jd?"Day "+j.day:"Day 1 \xB7 your van, your road",Hr(Y.z)),gu=Hr(Y.z)};Og();window.__sb={vanMs:Ub,S:j,van:Y,atm:Oe,world:Xi,post:qi,cam:Re,Q:Gn,setHour:_l,start:()=>Mt("bGo").click(),spots:()=>(wn=ra()).map(i=>i.n),setCam:(i,t=0)=>{ye=i,wn=ra(),Sn=t,Ci=null,xu=i===5?1.5:i===2?1.35:1,vi=si=0},look:(i,t)=>{vi=i,si=t,Kr=1e9},setZoom:i=>{ia=i},tune:{},inp:Pn,keys:gl,R:Ln,T:kr,openShop:Ng,openGarage:Qd,setFree:tf,inside:bu,interact:Su,startCamp:Yd,endCamp:Fg,takePhoto:ef};window.__sb.snap=(i=1)=>{_u=!0;for(let t=0;t<i;t++)Eu(vu+33);return ms.toDataURL("image/png")};window.__sb.resetCam=()=>{vl=!1};window.__sb.fill=(i=4e3)=>{_u=!0;let t=performance.now();for(Eu(vu+33);performance.now()-t<i&&Xi.update(Re.position,200););return performance.now()-t};
