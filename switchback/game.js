var um=Object.defineProperty;var dm=(i,t)=>{for(var e in t)um(i,e,{get:t[e],enumerable:!0})};var Pd=0,lh=1,Id=2;var Ds=1,Ld=2,vr=3,_i=0,on=1,Le=2,Ns=0,rs=1,$n=2,ch=3,hh=4,Dd=5;var Fs=100,Nd=101,Fd=102,Ud=103,Bd=104,Od=200,zd=201,kd=202,Hd=203,uh=204,dh=205,Gd=206,Vd=207,Wd=208,Xd=209,qd=210,Yd=211,Zd=212,$d=213,Jd=214,Mo=0,bo=1,So=2,or=3,wo=4,Eo=5,To=6,Ao=7,fh=0,Kd=1,jd=2,Jn=0,ph=1,mh=2,gh=3,xh=4,vh=5,_h=6,yh=7;var Mh=300,zi=301,as=302,_a=303,ya=304,Un=1e3,pi=1001,Ro=1002,Pe=1003,tl=1004;var bh=1005;var ke=1006,Qd=1007;var Pn=1008;var mn=1009,Sh=1010,wh=1011,_r=1012,el=1013,zn=1014,nn=1015,Se=1016,nl=1017,il=1018,Us=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Je=1023,mi=1026,yi=1027,yr=1028,sl=1029,os=1030,rl=1031;var al=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,Ea=37490,gl=37491,xl=37808,vl=37809,_l=37810,yl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Fl=36284,Ta=36285,Ul=36286;var ea=2300,Co=2301,_o=2302,jc=2303,Qc=2400,th=2401,eh=2402;var tf=3200;var Bl=0,ef=1,ki="",Ue="srgb",Ts="srgb-linear",na="linear",ge="srgb";var yo=7680;var nf=519,sf=512,rf=513,af=514,Ch=515,of=516,lf=517,Ph=518,Ih=519,cf=35044;var Lh="300 es",Xn=2e3,lr=2001;function fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pm.Float16Array=Float16Array);function mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=ia("canvas");return i.style.display="block",i}var $u={},cr=null;function Dh(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=uf(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=uf(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Cn(...i){let t=i.join(" ");t in $u||($u[t]=!0,zt(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ff={[Mo]:Mo,[So]:To,[wo]:wo,[or]:Eo,[bo]:bo,[To]:So,[Ao]:Ao,[Eo]:or},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,Qr=Math.PI/180,As=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Nh(i,t){return(i%t+t)%t}function gm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xm(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function vm(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function _m(i,t=1){return t-Math.abs(Nh(i,t*2)-t)}function ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sm(i,t){return i+Math.random()*(t-i)}function wm(i){return i*(.5-Math.random())}function Em(i){i!==void 0&&(Ju=i);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tm(i){return i*Qr}function Am(i){return i*As}function Rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wn={DEG2RAD:Qr,RAD2DEG:As,generateUUID:Mr,clamp:ee,euclideanModulo:Nh,mapLinear:gm,inverseLerp:xm,lerp:ta,damp:vm,pingpong:_m,smoothstep:ym,smootherstep:Mm,randInt:bm,randFloat:Sm,randFloatSpread:wm,seededRandom:Em,degToRad:Tm,radToDeg:Am,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:Aa,setQuaternionFromProperEuler:Pm,normalize:mf,denormalize:pf},kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var Et=kh,qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var D=Hh,Cc=new D,Ku=new qn,Gh=class Gh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],w=s[4],M=s[7],T=s[2],y=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*w+l*y,r[6]=a*p+o*M+l*x,r[1]=c*_+h*v+d*T,r[4]=c*g+h*w+d*y,r[7]=c*p+h*M+d*x,r[2]=u*_+f*v+m*T,r[5]=u*g+f*w+m*y,r[8]=u*p+f*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var Xt=Gh,Pc=new Xt,ju=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:na,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var ae=Im();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=ia("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Dm=0,Lc=new D,bn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=ke,a=Pn,o=Je,l=mn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Mr(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Mh;bn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,T=(p+1)/2,y=(h+u)/4,x=(d+_)/4,b=(m+g)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var he=Vh,Io=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xe=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Fm)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),$i.crossVectors(n,Dn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),$i.crossVectors(n,Dn)),$i.normalize(),Ga.crossVectors(Dn,$i),s[0]=$i.x,s[4]=Ga.x,s[8]=Dn.x,s[1]=$i.y,s[5]=Ga.y,s[9]=Dn.y,s[2]=$i.z,s[6]=Ga.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],w=n[7],M=n[11],T=n[15],y=s[0],x=s[4],b=s[8],R=s[12],S=s[1],I=s[5],L=s[9],P=s[13],F=s[2],O=s[6],z=s[10],k=s[14],Y=s[3],V=s[7],K=s[11],nt=s[15];return r[0]=a*y+o*S+l*F+c*Y,r[4]=a*x+o*I+l*O+c*V,r[8]=a*b+o*L+l*z+c*K,r[12]=a*R+o*P+l*k+c*nt,r[1]=h*y+d*S+u*F+f*Y,r[5]=h*x+d*I+u*O+f*V,r[9]=h*b+d*L+u*z+f*K,r[13]=h*R+d*P+u*k+f*nt,r[2]=m*y+_*S+g*F+p*Y,r[6]=m*x+_*I+g*O+p*V,r[10]=m*b+_*L+g*z+p*K,r[14]=m*R+_*P+g*k+p*nt,r[3]=v*y+w*S+M*F+T*Y,r[7]=v*x+w*I+M*O+T*V,r[11]=v*b+w*L+M*z+T*K,r[15]=v*R+w*P+M*k+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=l*f-c*u,w=o*f-c*d,M=o*u-l*d,T=a*f-c*h,y=a*u-l*h,x=a*d-o*h;return e*(_*v-g*w+p*M)-n*(m*v-g*T+p*y)+s*(m*w-_*T+p*x)-r*(m*M-_*y+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,T=n*l-s*o,y=n*c-r*o,x=s*c-r*l,b=h*_-d*m,R=h*g-u*m,S=h*p-f*m,I=d*g-u*_,L=d*p-f*_,P=u*p-f*g,F=v*P-w*L+M*I+T*S-y*R+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*P-l*L+c*I)*O,t[1]=(s*L-n*P-r*I)*O,t[2]=(_*x-g*y+p*T)*O,t[3]=(u*y-d*x-f*T)*O,t[4]=(l*S-a*P-c*R)*O,t[5]=(e*P-s*S+r*R)*O,t[6]=(g*M-m*x-p*w)*O,t[7]=(h*x-u*M+f*w)*O,t[8]=(a*L-o*S+c*b)*O,t[9]=(n*S-e*L-r*b)*O,t[10]=(m*y-_*M+p*v)*O,t[11]=(d*M-h*y-f*v)*O,t[12]=(o*R-a*I-l*b)*O,t[13]=(e*I-n*R+s*b)*O,t[14]=(_*w-m*T-g*v)*O,t[15]=(h*T-d*w+u*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,v=l*c,w=l*h,M=l*d,T=n.x,y=n.y,x=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+M)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(u+p))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(m+w)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Xn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===lr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var te=Qo,Ys=new D,ni=new te,Nm=new D(0,0,0),Fm=new D(1,1,1),$i=new D,Ga=new D,Dn=new D,td=new te,ed=new qn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,nd=new D,Zs=new qn,Ci=new te,Va=new D,qr=new D,Bm=new D,Om=new qn,id=new D(1,0,0),sd=new D(0,1,0),rd=new D(0,0,1),ad={type:"added"},zm={type:"removed"},$s={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Fc=!0,tn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ai,n=new qn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Xt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(qr,Va,this.up):Ci.lookAt(Va,qr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),$s.child=t,this.dispatchEvent($s),$s.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=t}};tn.DEFAULT_UP=new D(0,1,0);var ce=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Nh(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uc(a,r,t+1/3),this.g=Uc(a,r,t),this.b=Uc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ae.workingToColorSpace(fn.copy(this),t),Math.round(ee(fn.r*255,0,255))*65536+Math.round(ee(fn.g*255,0,255))*256+Math.round(ee(fn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ue){ae.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ms),ii.s===0&&(ii.h=Ms.h),Ms.s===0&&(Ms.h=ii.h);let n=ta(ii.h,Ms.h,e),s=ta(ii.s,Ms.s,e),r=ta(ii.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ut;ut.NAMES=gf;var Fi=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new D,Pi=new D,Bc=new D,Ii=new D,Js=new D,Ks=new D,od=new D,Oc=new D,zc=new D,kc=new D,Hc=new he,Gc=new he,Vc=new he,aa=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Pi.subVectors(n,e),Bc.subVectors(t,e);let a=si.dot(si),o=si.dot(Pi),l=si.dot(Bc),c=Pi.dot(Pi),h=Pi.dot(Bc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Pi.subVectors(t,e),si.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),si.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),Ks.subVectors(r,n),Oc.subVectors(t,n);let l=Js.dot(Oc),c=Ks.dot(Oc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=Js.dot(zc),d=Ks.dot(zc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Js,a);kc.subVectors(t,r);let f=Js.dot(kc),m=Ks.dot(kc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ks,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return od.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(od,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),Xa.subVectors(this.max,Yr),js.subVectors(t.a,Yr),Qs.subVectors(t.b,Yr),tr.subVectors(t.c,Yr),!Wc(Hm,js,Qs,tr,Xa)))return!1;Ji.subVectors(Qs,js),Ki.subVectors(tr,Qs),bs.subVectors(js,tr);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-bs.y,bs.x,0];return Wc(e,js,Qs,tr,Xa)?(qa.crossVectors(Ji,Ki),e=[qa.x,qa.y,qa.z],Wc(e,js,Qs,tr,Xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,Wa=new xi,js=new D,Qs=new D,tr=new D,Ji=new D,Ki=new D,bs=new D,Yr=new D,Xa=new D,qa=new D,Ss=new D,Hm=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new D,Ya=new Et,Gm=0,oe=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var Rs=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new xi,Zr=new D,Xc=new D,Yn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Xc)),this.expandByPoint(Zr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Wn=new te,qc=new tn,er=new D,Nn=new xi,$r=new xi,di=new D,Za=new D,$a=new D,le=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?Cs:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Nn.min),$a.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Nn.min,$r.min),$a.addVectors(Nn.max,$r.max),Nn.expandByPoint(Za),Nn.expandByPoint($a)):(Nn.expandByPoint($r.min),Nn.expandByPoint($r.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),di.add(er)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let h=new D,d=new D,u=new D,f=new Et,m=new Et,_=new Et,g=new D,p=new D;function v(R,S,I){c[R]=c[S]=c[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(L),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(L),o[R].add(g),o[S].add(g),o[I].add(g),l[R].add(p),l[S].add(p),l[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,S=w.length;R<S;++R){let I=w[R],L=I.start,P=I.count;for(let F=L,O=Math.min(t.count,L+P);F<O;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new D,T=new D,y=new D,x=new D;function b(R){y.fromBufferAttribute(s,R),x.copy(y);let S=o[R];M.copy(S),M.sub(y.multiplyScalar(y.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,S);let L=T.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,S=n.count;R<S;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new oe(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new D,Xm=new D,qm=new Xt,Fn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ym=0,vi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=rs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new D,Zc=new D,Ja=new D,Ka=new D,dr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zc).addScaledVector(Ja,u),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),T=Math.abs(c),y=Math.abs(h),x,b,R,S,I,L,P,F,O,z,k,Y;if(M>=T&&M>=y?(R=l,L=d,O=m,Y=p,l>=0?(x=c,b=h,S=u,I=f,P=_,F=g,z=v,k=w):(x=h,b=c,S=f,I=u,P=g,F=_,z=w,k=v)):T>=y?(R=c,L=u,O=_,Y=v,c>=0?(x=h,b=l,S=f,I=d,P=g,F=m,z=w,k=p):(x=l,b=h,S=d,I=f,P=m,F=g,z=p,k=w)):(R=h,L=f,O=g,Y=w,h>=0?(x=l,b=c,S=d,I=u,P=m,F=_,z=p,k=v):(x=c,b=l,S=u,I=d,P=_,F=m,z=v,k=p)),R===0)return null;let V=x/R,K=b/R,nt=1/R,yt=S-V*L,Ut=I-K*L,J=P-V*O,ct=F-K*O,St=z-V*Y,It=k-K*Y,xt=St*ct-It*J,Ft=yt*It-Ut*St,ye=J*Ut-ct*yt;if(s){if(xt<0||Ft<0||ye<0)return null}else if((xt<0||Ft<0||ye<0)&&(xt>0||Ft>0||ye>0))return null;let Bt=xt+Ft+ye;if(Bt===0)return null;let fe=nt*(xt*L+Ft*O+ye*Y);return(Bt>0?fe<0:fe>0)?null:this.at(fe/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new te,ws=new dr,ja=new Yn,cd=new D,Qa=new D,to=new D,eo=new D,hd=new D,ud=new D,dd=new D,no=new Et,io=new Et,so=new Et,$c=new he,ro=new he,fd=new D,ao=new D,$t=class extends tn{constructor(t=new le,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&($c.fromBufferAttribute(a[c],e),o?ro.addScaledVector($c,d):ro.addScaledVector($c.sub(n),d))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(ja.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ja,cd)===null||ws.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),ws.copy(t.ray).applyMatrix4(ld),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=w;M<T;M+=3){let y=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=oo(this,p,t,n,c,h,d,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=oo(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=w;M<T;M+=3){let y=M,x=M+1,b=M+2;s=oo(this,p,t,n,c,h,d,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=g,w=g+1,M=g+2;s=oo(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zm(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",c,eo);let h=Zm(i,t,e,n,Qa,to,eo,fd);if(h){let d=new D;aa.getBarycoord(fd,Qa,to,eo,d),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),h.uv=new Et().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),h.uv1=new Et().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),a&&(i.getVertexAttribute("normal",o,hd),i.getVertexAttribute("normal",l,ud),i.getVertexAttribute("normal",c,dd),h.normal=new D().addScaledVector(hd,d.x).addScaledVector(ud,d.y).addScaledVector(dd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};aa.getNormal(Qa,to,eo,u.normal),h.face=u,h.barycoord=d}return h}var Bn=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pe,h=Pe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new te,pd=new te,lo=[],md=new xi,$m=new te,Jr=new $t,Kr=new Yn,Ui=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),md.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Kr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),pd.multiplyMatrices(n,nr),Jr.matrixWorld=pd,Jr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,yr,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Yn,Jm=new Et(.5,.5),co=new D,Qi=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,p-m,T-v).normalize(),s[1].setComponents(c+a,f+h,p+m,T+v).normalize(),s[2].setComponents(c+o,f+d,p+_,T+w).normalize(),s[3].setComponents(c-o,f-d,p-_,T-w).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,p-g,T-M).normalize();else if(s[4].setComponents(c-l,f-u,p-g,T-M).normalize(),e===Xn)s[5].setComponents(c+l,f+u,p+g,T+M).normalize();else if(e===lr)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Jm.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new te,Do=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var No=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new D,Uo=new D,xd=new te,jr=new dr,ho=new Yn,Jc=new D,vd=new D,Bo=class extends tn{constructor(t=new le,e=new No){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Uo);t.setAttribute("lineDistance",new Dt(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;xd.copy(s).invert(),jr.copy(t.ray).applyMatrix4(xd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),w=uo(this,t,jr,l,p,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=uo(this,t,jr,l,_,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){let p=uo(this,t,jr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=uo(this,t,jr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Uo.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,Uo,Jc,vd)>n)return;Jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:vd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new D,yd=new D,oa=class extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_d.fromBufferAttribute(e,s),yd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_d.distanceTo(yd);t.setAttribute("lineDistance",new Dt(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oo=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new te,nh=new dr,fo=new Yn,po=new D,Bi=class extends tn{constructor(t=new le,e=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;Md.copy(s).invert(),nh.copy(t.ray).applyMatrix4(Md);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){let g=c.getX(m);po.fromBufferAttribute(d,g),bd(po,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)po.fromBufferAttribute(d,m),bd(po,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bd(i,t,e,n,s,r,a){let o=nh.distanceSqToPoint(i);if(o<e){let l=new D;nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends bn{constructor(t=[],e=zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oi=class extends bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends bn{constructor(t,e,n=zn,s,r,a,o=Pe,l=Pe,c,h=mi,d=1){if(h!==mi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends li{constructor(t,e=zn,n=zi,s,r,a=Pe,o=Pe,l,c=mi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function m(_,g,p,v,w,M,T,y,x,b,R){let S=M/x,I=T/b,L=M/2,P=T/2,F=y/2,O=x+1,z=b+1,k=0,Y=0,V=new D;for(let K=0;K<z;K++){let nt=K*I-P;for(let yt=0;yt<O;yt++){let Ut=yt*S-L;V[_]=Ut*v,V[g]=nt*w,V[p]=F,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[p]=y>0?1:-1,h.push(V.x,V.y,V.z),d.push(yt/x),d.push(1-K/b),k+=1}}for(let K=0;K<b;K++)for(let nt=0;nt<x;nt++){let yt=u+nt+O*K,Ut=u+nt+O*(K+1),J=u+(nt+1)+O*(K+1),ct=u+(nt+1)+O*K;l.push(yt,Ut,ct),l.push(Ut,J,ct),Y+=6}o.addGroup(f,Y,R),f+=Y,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,_=s+1,g=new D,p=new D;for(let v=0;v<=m;v++){let w=0,M=0,T=0,y=0;if(v<=n){let R=v/n,S=R*Math.PI/2;M=-h-t*Math.cos(S),T=t*Math.sin(S),y=-t*Math.cos(S),w=R*d}else if(v<=n+r){let R=(v-n)/r;M=-h+R*e,T=t,y=0,w=d+R*u}else{let R=(v-n-r)/n,S=R*Math.PI/2;M=h+t*Math.sin(S),T=t*Math.cos(S),y=t*Math.sin(S),w=d+u+R*d}let x=Math.max(0,Math.min(1,w/f)),b=0;v===0?b=-.5/s:v===m&&(b=.5/s);for(let R=0;R<=s;R++){let S=R/s,I=S*Math.PI*2,L=Math.sin(I),P=Math.cos(I);p.x=-T*P,p.y=M,p.z=T*L,o.push(p.x,p.y,p.z),g.set(-T*P,y,T*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+b,x)}if(v>0){let R=(v-1)*_;for(let S=0;S<s;S++){let I=R+S,L=R+S+1,P=v*_+S,F=v*_+S+1;a.push(I,L,P),a.push(L,F,P)}}}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zn=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],g=n/2,p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function v(){let M=new D,T=new D,y=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],S=b/r,I=S*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,F=P*l+o,O=Math.sin(F),z=Math.cos(F);T.x=I*O,T.y=-S*n+g,T.z=I*z,d.push(T.x,T.y,T.z),M.set(O,x,z).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-S),R.push(m++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let S=_[R][b],I=_[R+1][b],L=_[R+1][b+1],P=_[R][b+1];(t>0||R!==0)&&(h.push(S,I,P),y+=3),(e>0||R!==r-1)&&(h.push(I,L,P),y+=3)}c.addGroup(p,y,0),p+=y}function w(M){let T=m,y=new Et,x=new D,b=0,R=M===!0?t:e,S=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let F=L/s*l+o,O=Math.cos(F),z=Math.sin(F);x.x=R*z,x.y=g*S,x.z=R*O,d.push(x.x,x.y,x.z),u.push(0,S,0),y.x=O*.5+.5,y.y=z*.5*S+.5,f.push(y.x,y.y),m++}for(let L=0;L<s;L++){let P=T+L,F=I+L;M===!0?h.push(F,F+1,P):h.push(F+1,F,P),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var da=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new D,M=new D,T=new D;for(let y=0;y<e.length;y+=3)f(e[y+0],w),f(e[y+1],M),f(e[y+2],T),l(w,M,T,v)}function l(v,w,M,T){let y=T+1,x=[];for(let b=0;b<=y;b++){x[b]=[];let R=v.clone().lerp(M,b/y),S=w.clone().lerp(M,b/y),I=y-b;for(let L=0;L<=I;L++)L===0&&b===y?x[b][L]=R:x[b][L]=R.clone().lerp(S,L/I)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){let S=Math.floor(R/2);R%2===0?(u(x[b][S+1]),u(x[b+1][S]),u(x[b][S])):(u(x[b][S+1]),u(x[b+1][S+1]),u(x[b+1][S]))}}function c(v){let w=new D;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new D;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=g(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(M,1-T)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],T=a[v+4],y=Math.max(w,M,T),x=Math.min(w,M,T);y>.9&&x<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function m(){let v=new D,w=new D,M=new D,T=new D,y=new Et,x=new Et,b=new Et;for(let R=0,S=0;R<r.length;R+=9,S+=6){v.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),b.set(a[S+4],a[S+5]),T.copy(v).add(w).add(M).divideScalar(3);let I=g(T);_(y,S+0,v,I),_(x,S+2,w,I),_(b,S+4,M,I)}}function _(v,w,M,T){T<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ps=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fa=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fr=class i extends le{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new Et,f=new D,m=new D,_=new D,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=e;v++){let w=n+v*h*s,M=Math.sin(w),T=Math.cos(w);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*M,d.y=t[y].y,d.z=t[y].x*T,a.push(d.x,d.y,d.z),u.x=v/e,u.y=y/(t.length-1),o.push(u.x,u.y);let x=l[3*y+0]*M,b=l[3*y+1],R=l[3*y+0]*T;c.push(x,b,R)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,T=M,y=M+t.length,x=M+t.length+1,b=M+1;r.push(T,y,b),r.push(x,b,y)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var an=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let w=0;w<c;w++){let M=w*d-r;m.push(M,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,M=v+c*(p+1),T=v+1+c*(p+1),y=v+1+c*p;f.push(w,M,y),f.push(M,T,y)}this.setIndex(f),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pr=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=a+w*o,T=t*Math.cos(M),y=Math.sqrt(t*t-T*T),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,S=s+R*r;d.x=-y*Math.cos(S),d.y=T,d.z=y*Math.sin(S),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(R+x,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],M=h[p][v],T=h[p+1][v],y=h[p+1][v+1];(p!==0||a>0)&&f.push(w,M,y),(p!==n-1||l<Math.PI)&&f.push(M,T,y)}this.setIndex(f),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,m=new D;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(p,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sd(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Mi={clone:Bs,merge:gn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ts=class extends Yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ko=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-n;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=t,l=2*n-e;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,w=(-1-f)*g+(1.5+f)*_+.5*m,M=f*g-f*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+v*a[c+T]+w*a[l+T]+M*a[d+T];return r}},Vo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],p=f*u+m*2,v=d[p],w=d[p+1],M=t*u+m*2,T=h[M],y=h[M+1],x=e0(n,e,v,T,s);r[m]=xf(x,_,w,y,g)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function t0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function e0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=t0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),mo(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;mo(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;mo(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Co;var ns=class extends On{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ea;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="color";var Yo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var Zo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends On{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ea;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ma=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kc=new te,Td=new D,Ad=new D,gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new D,xo=new qn,fi=new D,ga=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,xo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new D,Rd=new Et,Cd=new Et,$e=class extends ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ih=class extends gr{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=As*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},xr=class extends Is{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},sh=class extends gr{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Is{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ci=class extends ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends gr{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var va=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sr=-90,rr=1,ss=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new $e(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new $e(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new $e(sr,rr,t,e);o.layers=this.layers,this.add(o);let l=new $e(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new $e(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jo=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",n0=new RegExp("["+Bh+"]","g"),Oh="[^"+Bh+"]",i0="[^"+Bh.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),r0=/(WCOD+)?/.source.replace("WCOD",i0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),l0=new RegExp("^"+s0+r0+a0+o0+"$"),c0=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],ah=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(t){let e=l0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);c0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=ah;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var Wh=class Wh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wh.prototype.isMatrix2=!0;var oh=Wh;function zh(i,t,e,n){let s=h0(n);switch(e){case Ah:return i*t;case yr:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ea:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ta:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(i){switch(i){case mn:case Sh:return{byteLength:1,components:1};case _r:case wh:case Se:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case zn:case el:case nn:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let _=u[f],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ANISOTROPY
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`uniform sampler2D dfgLUT;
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
}`,gg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:v0,alphahash_pars_fragment:_0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:b0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:E0,batching_pars_vertex:T0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:U0,color_fragment:B0,color_pars_fragment:O0,color_pars_vertex:z0,color_vertex:k0,common:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:J0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cg,envmap_vertex:Q0,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:ag,lights_lambert_pars_fragment:og,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:xg,lights_fragment_end:vg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Sg,map_fragment:wg,map_pars_fragment:Eg,map_particle_fragment:Tg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Pg,morphcolor_vertex:Ig,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:Ug,normal_pars_fragment:Bg,normal_pars_vertex:Og,normal_vertex:zg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Wg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Zg,dithering_fragment:$g,dithering_pars_fragment:Jg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:vx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:bx,depth_vert:Sx,depth_frag:wx,distance_vert:Ex,distance_frag:Tx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:Fx,meshmatcap_frag:Ux,meshnormal_vert:Bx,meshnormal_frag:Ox,meshphong_vert:zx,meshphong_frag:kx,meshphysical_vert:Hx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:$x,sprite_frag:Jx},Os=class extends xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ns});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=ke),new ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ss(1,10,null),this._boxMesh=new $t(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,t,e){return new Os(i,{minFilter:Pn,generateMipmaps:t,type:Se,colorSpace:Ts,depthBuffer:e})}function wr(i,t,e){return new ue({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:on,blending:Ns,depthTest:!1,depthWrite:!1})}function _f(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kx=256,Mf=256,jx=512,Yh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Aa(6/r),16),Kx),o=Math.min(2*a,Mf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Hl(a,!1,!1),n.texture.minFilter=ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Aa(s),Mf),jx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qx(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Si={basic:{uniforms:gn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:gn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:gn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:gn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:gn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ut(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:gn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:gn([_t.points,_t.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:gn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:gn([_t.common,_t.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:gn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:gn([_t.sprite,_t.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:gn([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:gn([_t.lights,_t.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Si.physical={uniforms:gn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Ol={r:0,b:0,g:0},tv=new te,Hf=new Xt;Hf.set(-1,0,0,0,1,0,0,0,1);function ev(i,t,e,n,s,r){let a=new ut(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let x=y.mapping;(x===zi||x===as||x===_a||x===ya)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(T):y=t.get(y)}return y}function g(T){let y=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Yh(i)),x.renderTarget=m.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(T){let y=!1,x=_(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new $t(new en(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Bs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $t(new an(2,2),new ue({name:"BackgroundMaterial",uniforms:Bs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,y){T.getRGB(Ol,Uh(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:p,addToRenderList:v,dispose:M}}function nv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,L,P,F,O){let z=!1,k=d(I,F,P,L);r!==k&&(r=k,c(r.object)),z=f(I,F,P,O),z&&m(I,F,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(I,L,P,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,L,P,F){let O=F.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let k=I.isInstancedMesh===!0?I.id:0,Y=z[k];Y===void 0&&(Y={},z[k]=Y);let V=Y[P.id];V===void 0&&(V={},Y[P.id]=V);let K=V[O];return K===void 0&&(K=u(l()),V[O]=K),K}function u(I){let L=[],P=[],F=[];for(let O=0;O<e;O++)L[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,L,P,F){let O=r.attributes,z=L.attributes,k=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let nt=O[V],yt=z[V];if(yt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),nt===void 0||nt.attribute!==yt||yt&&nt.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function m(I,L,P,F){let O={},z=L.attributes,k=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let nt=z[V];nt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor));let yt={};yt.attribute=nt,nt&&nt.data&&(yt.data=nt.data),O[V]=yt,k++}r.attributes=O,r.attributesNum=k,r.index=F}function _(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function g(I){p(I,0)}function p(I,L){let P=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;P[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),O[I]!==L&&(i.vertexAttribDivisor(I,L),O[I]=L)}function v(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,F=L.length;P<F;P++)L[P]!==I[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function w(I,L,P,F,O,z,k){k===!0?i.vertexAttribIPointer(I,L,P,O,z):i.vertexAttribPointer(I,L,P,F,O,z)}function M(I,L,P,F){_();let O=F.attributes,z=P.getAttributes(),k=L.defaultAttributeValues;for(let Y in z){let V=z[Y];if(V.location>=0){let K=O[Y];if(K===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let nt=K.normalized,yt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let J=Ut.buffer,ct=Ut.type,St=Ut.bytesPerElement,It=ct===i.INT||ct===i.UNSIGNED_INT||K.gpuType===el;if(K.isInterleavedBufferAttribute){let xt=K.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ye=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Bt=0;Bt<V.locationSize;Bt++)p(V.location+Bt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Bt=0;Bt<V.locationSize;Bt++)g(V.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Bt=0;Bt<V.locationSize;Bt++)w(V.location+Bt,yt/V.locationSize,ct,nt,Ft*St,(ye+yt/V.locationSize*Bt)*St,It)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,K.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<V.locationSize;xt++)w(V.location+xt,yt/V.locationSize,ct,nt,yt*St,yt/V.locationSize*xt*St,It)}}else if(k!==void 0){let nt=k[Y];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}v()}function T(){R();for(let I in n){let L=n[I];for(let P in L){let F=L[P];for(let O in F){let z=F[O];for(let k in z)h(z[k].object),delete z[k];delete F[O]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let F=L[P];for(let O in F){let z=F[O];for(let k in z)h(z[k].object),delete z[k];delete F[O]}}delete n[I.id]}function x(I){for(let L in n){let P=n[L];for(let F in P){let O=P[F];if(O[I.id]===void 0)continue;let z=O[I.id];for(let k in z)h(z[k].object),delete z[k];delete O[I.id]}}}function b(I){for(let L in n){let P=n[L],F=I.isInstancedMesh===!0?I.id:0,O=P[F];if(O!==void 0){for(let z in O){let k=O[z];for(let Y in k)h(k[Y].object),delete k[Y];delete O[z]}delete P[F],Object.keys(P).length===0&&delete n[L]}}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function iv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Je&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Se&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mn&&x!==nn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:y}}function rv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,M=p.clippingState||null;l.value=M,M=h(m,u,w,f);for(let T=0;T!==w;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=f;w!==_;++w,M+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var bf=256,av=3,ov=20,Gf=256,Vf=16,lv=3,cv=new D,hv=new ut,Sr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(hv));let g=new ss(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,Aa(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===as?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-av;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=dv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uv(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function dv(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function fv(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function pv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_a||f===ya)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Os(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===_a||f===ya,_=f===zi||f===as;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Sr(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Sr(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===_a?u.mapping=zi:f===ya&&(u.mapping=as),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cn("WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?Cs:Rs,M=new w(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,R=0;b<v;b+=3){let S=x[b+0],I=x[b+1],L=x[b+2];T[R++]=S,T[R++]=I,T[R++]=I,T[R++]=L,T[R++]=L,T[R++]=S}}else{p=g.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,S=x+1,I=x+2;T[b++]=R,T[b++]=S,T[b++]=S,T[b++]=I,T[b++]=I,T[b++]=R}}M.version=p;let y=r.get(m);y&&t.remove(y),r.set(m,M)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function xv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*T*4*d),x=new sa(y,M,T,d);x.type=nn,x.needsUpdate=!0;let b=w*4;for(let S=0;S<d;S++){let I=g[S],L=p[S],P=v[S],F=M*T*4*S;for(let O=0;O<I.count;O++){let z=O*b;f===!0&&(s.fromBufferAttribute(I,O),y[F+z+0]=s.x,y[F+z+1]=s.y,y[F+z+2]=s.z,y[F+z+3]=0),m===!0&&(s.fromBufferAttribute(L,O),y[F+z+4]=s.x,y[F+z+5]=s.y,y[F+z+6]=s.z,y[F+z+7]=0),_===!0&&(s.fromBufferAttribute(P,O),y[F+z+8]=s.x,y[F+z+9]=s.y,y[F+z+10]=s.z,y[F+z+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Et(M,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function yv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mv={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function bv(i,t,e,n,s,r){let a=new xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new le;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,d),f=new ci(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,w=[],M=!1,T=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let b=0;b<w.length;b++){let R=w[b];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){w=y,M=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new xe(x,b,{type:Se,depthBuffer:!1,stencilBuffer:!1}),l=new xe(x,b,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(S=>S.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new li(x,b),r===!0&&(c.format=yi,c.type=Us)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(x,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,x){if(g||y.toneMapping===Jn&&w.length===0)return!1;if(v=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=p,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let R=a,S=o;for(let I=0;I<w.length;I++){let L=w[I];L.enabled!==!1&&(L.render(y,S,R,b),L.needsSwap!==!1&&(R=S,S=S===o?l:o))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,d.defines={},ae.getTransfer(m)===ge&&(d.defines.SRGB_TRANSFER="");let I=Mv[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wf=new bn,Xf=new li(1,1),qf=new ca(1),Yf=new sa,Zf=new Lo,$f=new la,Sf=[],wf=[],Ef=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),je(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),je(e,n)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),je(e,n)}}function Pv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Xf):r=Wf,e.setTexture2D(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zf,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(qf):r=$f,e.setTextureCube(t||r,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function Gv(i){switch(i){case 5126:return Sv;case 35664:return wv;case 35665:return Ev;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Fv;case 36295:return Uv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Vv(i,t){i.uniform1fv(this.addr,t)}function Wv(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Xv(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function qv(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function Yv(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $v(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jv(i,t){i.uniform1iv(this.addr,t)}function Kv(i,t){i.uniform2iv(this.addr,t)}function jv(i,t){i.uniform3iv(this.addr,t)}function Qv(i,t){i.uniform4iv(this.addr,t)}function t_(i,t){i.uniform1uiv(this.addr,t)}function e_(i,t){i.uniform2uiv(this.addr,t)}function n_(i,t){i.uniform3uiv(this.addr,t)}function i_(i,t){i.uniform4uiv(this.addr,t)}function s_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(Xf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function r_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zf,r[a])}function a_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(qf):a=$f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function o_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function l_(i){switch(i){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return $v;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function c_(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(e,c===void 0?new Zh(o,i,t):new $h(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Jh(o),Rf(e,d)),e=d}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);c_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var h_=37297,u_=0;function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pf=new Xt;function f_(i){ae._getMatrix(Pf,ae.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(t),o)}else return r}function p_(i,t){let e=f_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[xh]:"ACESFilmic",[_h]:"AgX",[yh]:"Neutral",[vh]:"Custom"};function g_(i,t){let e=m_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new D;function x_(){ae.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function __(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ca(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(M_,b_)}function b_(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(S_,w_)}function w_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var E_={[Ds]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[as]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R_(e),d=P_(e),u=v_(e),f=__(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(_=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=Kh(a),a=Lf(a,e),a=Df(a,e),o=Kh(o),o=Lf(o,e),o=Df(o,e),a=Nf(a),o=Nf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+a,w=p+g+o,M=Cf(s,s.VERTEX_SHADER,v),T=Cf(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(S){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",F=I.trim(),O=L.trim(),z=P.trim(),k=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let V=If(s,M,"vertex"),K=If(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+V+`
`+K)}else F!==""?zt("WebGLProgram: Program Info Log:",F):(O===""||z==="")&&(Y=!1);Y&&(S.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(T),x=new br(s,m),b=y_(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,h_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var L_=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(i){return i===os||i===Ea||i===Ta}function N_(i,t,e,n,s,r){let a=new ra,o=new jh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,R,S,I,L){let P=S.fog,F=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||O,z),Y=u[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=K!==void 0?K.length:0,yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let Ut,J,ct,St;if(Y){let bt=Si[Y];Ut=bt.vertexShader,J=bt.fragmentShader}else{Ut=x.vertexShader,J=x.fragmentShader;let bt=o.getVertexShaderStage(x),Qt=o.getFragmentShaderStage(x);o.update(x,bt,Qt),ct=bt.id,St=Qt.id}let It=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Bt=!!x.map,fe=!!x.matcap,Me=!!k,Jt=Me&&k.isPMREMTexture===!0,ze=!!x.aoMap,Ee=!!x.lightMap,yn=!!x.bumpMap&&x.wireframe===!1,$=!!x.normalMap,ot=!!x.displacementMap,qt=!!x.emissiveMap,Ne=!!x.metalnessMap,Ve=!!x.roughnessMap,rn=x.anisotropy>0,B=x.clearcoat>0,Ye=x.diffuseRoughness>0,Zt=x.dispersion>0,ie=x.retroreflectivity>0,it=x.iridescence>0,se=x.sheen>0,Ct=x.transmission>0,Ot=rn&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,st=Ye&&!!x.diffuseRoughnessMap,et=it&&!!x.iridescenceMap,ht=it&&!!x.iridescenceThicknessMap,pt=se&&!!x.sheenColorMap,Q=se&&!!x.sheenRoughnessMap,tt=!!x.specularMap,dt=!!x.specularColorMap,Tt=!!x.specularIntensityMap,N=Ct&&!!x.transmissionMap,j=Ct&&!!x.thicknessMap,rt=!!x.gradientMap,lt=!!x.alphaMap,vt=x.alphaTest>0,Mt=!!x.alphaHash,Ht=!!x.extensions,at=Jn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=i.toneMapping);let jt=Jt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Lt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:J,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:fe,envMap:Me,envMapMode:Me&&k.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?jt.length-1:null,envMapSize:Jt?jt[0].width:null,aoMap:ze,lightMap:Ee,bumpMap:yn,normalMap:$,displacementMap:ot,emissiveMap:qt,normalMapObjectSpace:$&&x.normalMapType===ef,normalMapTangentSpace:$&&x.normalMapType===Bl,packedNormalMap:$&&x.normalMapType===Bl&&D_(x.normalMap.format),metalnessMap:Ne,roughnessMap:Ve,anisotropy:rn,anisotropyMap:Ot,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Ye,diffuseRoughnessMap:st,dispersion:Zt,retroreflection:ie,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:se,sheenColorMap:pt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:dt,specularIntensityMap:Tt,transmission:Ct,transmissionMap:N,thicknessMap:j,gradientMap:rt,opaque:x.transparent===!1&&x.blending===rs&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:vt,alphaHash:Mt,combine:x.combine,mapUv:Bt&&f(x.map.channel),aoMapUv:ze&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:yn&&f(x.bumpMap.channel),normalMapUv:$&&f(x.normalMap.channel),displacementMapUv:ot&&f(x.displacementMap.channel),emissiveMapUv:qt&&f(x.emissiveMap.channel),metalnessMapUv:Ne&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:Ot&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:Tt&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:lt&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($||rn),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Bt||lt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&$===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:yt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Le,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],R;if(b){let S=Si[b];R=Mi.clone(S.uniforms)}else R=x.uniforms;return R}function w(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new I_(i,b,x,s),c.push(R),h.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function F_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let w=o(u,f,m,_,g,p);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(u,f,m,_,g,p){let v=o(u,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||U_),n.length>1&&n.sort(f||Uf),s.length>1&&s.sort(f||Uf)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function B_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ut};break;case"SpotLight":e={position:new D,direction:new D,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G_(i){let t=new O_,e=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new te,a=new te;function o(c){let h=0,d=0,u=0,f=0,m=0,_=0,g=0,p=0,v=0,w=0,M=0,T=0,y=0,x=0,b=0,R=0;c.sort(H_);for(let I=0,L=c.length;I<L;I++){let P=c[I],F=P.color,O=P.intensity,z=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===os?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=k;let nt=V.getViewportCount();for(let yt=0;yt<nt;yt++)n.sunShadowMatrix[_+yt]=V.getMatrix(yt),n.sunShadowCascade[_+yt]=V._cascadeData[yt];_+=nt,m++}n.sun[f]=Y,f++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(F).multiplyScalar(O),Y.distance=z,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=V.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=k,x++}v++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(F).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=Y,w++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[M]=Y,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==p||S.spotLength!==v||S.rectAreaLength!==w||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==T||S.numPointShadows!==y||S.numSpotShadows!==x||S.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,S.sunLength=f,S.directionalLength=g,S.pointLength=p,S.spotLength=v,S.rectAreaLength=w,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=T,S.numPointShadows=y,S.numSpotShadows=x,S.numSpotMaps=b,n.version=k_++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new G_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Y_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],zf=new te,Ra=new D,qh=new D;function Z_(i,t,e){let n=new Qi,s=new Et,r=new Et,a=new he,o=new ko,l=new Ho,c={},h=e.maxTextureSize,d={[_i]:on,[on]:_i,[Le]:Le},u=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new le;m.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(y,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Ld&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let R=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ns),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=y.length;F<O;F++){let z=y[F],k=z.shadow;if(k===void 0){zt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vr){if(z.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new xe(s.x,s.y,{format:os,type:Se,minFilter:ke,magFilter:ke,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new li(s.x,s.y,nn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=mi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pe,k.map.depthTexture.magFilter=Pe}else z.isPointLight?(k.map=new Os(s.x),k.map.depthTexture=new ca(s.x,zn)):(k.map=new xe(s.x,s.y),k.map.depthTexture=new li(s.x,s.y,zn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=mi,this.type===Ds?(k.map.depthTexture.compareFunction=V?Ph:Ch,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pe,k.map.depthTexture.magFilter=Pe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,b);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let yt=0;yt<K;yt++){let Ut=k.getCamera(yt);if(z.isPointLight){let J=k.camera,ct=k.matrix,St=z.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),Ra.setFromMatrixPosition(z.matrixWorld),J.position.copy(Ra),qh.copy(J.position),qh.add(q_[yt]),J.up.copy(Y_[yt]),J.lookAt(qh),J.updateMatrixWorld(),ct.makeTranslation(-Ra.x,-Ra.y,-Ra.z),zf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zf,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(yt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(a)}n=k.getFrustum(yt),M(x,b,Ut,z,nt,this.type)}k.isPointLightShadow!==!0&&this.type===vr&&v(k,b),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,S,I)};function v(y,x){let b=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new xe(s.x,s.y,{format:os,type:Se}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function w(y,x,b,R){let S=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)S=I;else if(S=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=S.uuid,P=x.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let O=F[P];O===void 0&&(O=S.clone(),F[P]=O,x.addEventListener("dispose",T)),S=O}if(S.visible=x.visible,S.wireframe=x.wireframe,R===vr?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:d[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=b}return S}function M(y,x,b,R,S,I){if(y.visible===!1)return;if(y.layers.test(S)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===vr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let F=t.update(y),O=y.material;if(Array.isArray(O)){let z=F.groups;for(let k=0,Y=z.length;k<Y;k++){let V=z[k],K=O[V.materialIndex];if(K&&K.visible){let nt=w(y,K,R,I);y.onBeforeShadow(i,y,x,b,F,nt,V),i.renderBufferDirect(b,null,F,nt,y,V),y.onAfterShadow(i,y,x,b,F,nt,V)}}}else if(O.visible){let z=w(y,O,R,I);y.onBeforeShadow(i,y,x,b,F,z,null),i.renderBufferDirect(b,null,F,z,y,null),y.onAfterShadow(i,y,x,b,F,z,null)}}let P=y.children;for(let F=0,O=P.length;F<O;F++)M(P[F],x,b,R,S,I)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],S=y.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function $_(i,t){function e(){let N=!1,j=new he,rt=null,lt=new he(0,0,0,0);return{setMask:function(vt){rt!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){N=vt},setClear:function(vt,Mt,Ht,at,jt){jt===!0&&(vt*=at,Mt*=at,Ht*=at),j.set(vt,Mt,Ht,at),lt.equals(j)===!1&&(i.clearColor(vt,Mt,Ht,at),lt.copy(j))},reset:function(){N=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,rt=null,lt=null,vt=null;return{setReversed:function(Mt){if(j!==Mt){let Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let at=vt;vt=null,this.setClear(at)}},getReversed:function(){return j},setTest:function(Mt){Mt?xt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!N&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(j&&(Mt=ff[Mt]),lt!==Mt){switch(Mt){case Mo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,j&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,rt=null,lt=null,vt=null,j=!1}}}function s(){let N=!1,j=null,rt=null,lt=null,vt=null,Mt=null,Ht=null,at=null,jt=null;return{setTest:function(Lt){N||(Lt?xt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Lt){j!==Lt&&!N&&(i.stencilMask(Lt),j=Lt)},setFunc:function(Lt,bt,Qt){(rt!==Lt||lt!==bt||vt!==Qt)&&(i.stencilFunc(Lt,bt,Qt),rt=Lt,lt=bt,vt=Qt)},setOp:function(Lt,bt,Qt){(Mt!==Lt||Ht!==bt||at!==Qt)&&(i.stencilOp(Lt,bt,Qt),Mt=Lt,Ht=bt,at=Qt)},setLocked:function(Lt){N=Lt},setClear:function(Lt){jt!==Lt&&(i.clearStencil(Lt),jt=Lt)},reset:function(){N=!1,j=null,rt=null,lt=null,vt=null,Mt=null,Ht=null,at=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,w=null,M=null,T=null,y=null,x=null,b=new ut(0,0,0),R=0,S=!1,I=null,L=null,P=null,F=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Y>=2);let K=null,nt={},yt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),J=new he().fromArray(yt),ct=new he().fromArray(Ut);function St(N,j,rt,lt){let vt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<rt;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(j+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Mt}let It={};It[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(or),$(!1),ot(lh),xt(i.CULL_FACE),Ee(Ns);function xt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ye(N,j){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[N]===j?!1:(i.bindFramebuffer(N,j),u[N]=j,!0)}function Bt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function fe(N,j){let rt=m,lt=!1;if(N){rt=f.get(j),rt===void 0&&(rt=[],f.set(j,rt));let vt=N.textures;if(rt.length!==vt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Ht=vt.length;Mt<Ht;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=vt.length,lt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(rt)}function Me(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Jt={[Fs]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};Jt[Ud]=i.MIN,Jt[Bd]=i.MAX;let ze={[Od]:i.ZERO,[zd]:i.ONE,[kd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,j,rt,lt,vt,Mt,Ht,at,jt,Lt){if(N===Ns){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),N!==Dd){if(N!==p||Lt!==S){if((v!==Fs||T!==Fs)&&(i.blendEquation(i.FUNC_ADD),v=Fs,T=Fs),Lt)switch(N){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}w=null,M=null,y=null,x=null,b.set(0,0,0),R=0,p=N,S=Lt}return}vt=vt||j,Mt=Mt||rt,Ht=Ht||lt,(j!==v||vt!==T)&&(i.blendEquationSeparate(Jt[j],Jt[vt]),v=j,T=vt),(rt!==w||lt!==M||Mt!==y||Ht!==x)&&(i.blendFuncSeparate(ze[rt],ze[lt],ze[Mt],ze[Ht]),w=rt,M=lt,y=Mt,x=Ht),(at.equals(b)===!1||jt!==R)&&(i.blendColor(at.r,at.g,at.b,jt),b.copy(at),R=jt),p=N,S=!1}function yn(N,j){N.side===Le?Ft(i.CULL_FACE):xt(i.CULL_FACE);let rt=N.side===on;j&&(rt=!rt),$(rt),N.blending===rs&&N.transparent===!1?Ee(Ns):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let lt=N.stencilWrite;o.setTest(lt),lt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function ot(N){N!==Pd?(xt(i.CULL_FACE),N!==L&&(N===lh?i.cullFace(i.BACK):N===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),L=N}function qt(N){N!==P&&(k&&i.lineWidth(N),P=N)}function Ne(N,j,rt){N?(xt(i.POLYGON_OFFSET_FILL),(F!==j||O!==rt)&&(F=j,O=rt,a.getReversed()&&(j=-j,rt=-rt),i.polygonOffset(j,rt))):Ft(i.POLYGON_OFFSET_FILL)}function Ve(N){N?xt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function rn(N){N===void 0&&(N=i.TEXTURE0+z-1),K!==N&&(i.activeTexture(N),K=N)}function B(N,j,rt){rt===void 0&&(K===null?rt=i.TEXTURE0+z-1:rt=K);let lt=nt[rt];lt===void 0&&(lt={type:void 0,texture:void 0},nt[rt]=lt),(lt.type!==N||lt.texture!==j)&&(K!==rt&&(i.activeTexture(rt),K=rt),i.bindTexture(N,j||It[N]),lt.type=N,lt.texture=j)}function Ye(){let N=nt[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function it(){try{i.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function se(){try{i.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function et(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ht(N,j){d[N]!==j&&(i.pixelStorei(N,j),d[N]=j)}function pt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){ct.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ct.copy(N))}function tt(N,j){let rt=c.get(j);rt===void 0&&(rt=new WeakMap,c.set(j,rt));let lt=rt.get(N);lt===void 0&&(lt=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,lt,lt),rt.set(N,lt))}function dt(N,j,rt){let vt=c.get(j).get(N);l[vt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,rt),l[vt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,nt={},u={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,w=null,M=null,T=null,y=null,x=null,b=new ut(0,0,0),R=0,S=!1,I=null,L=null,P=null,F=null,O=null,J.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ft,bindFramebuffer:ye,getBoundFramebuffer:Bt,drawBuffers:fe,useProgram:Me,setBlending:Ee,setMaterial:yn,setFlipSided:$,setCullFace:ot,setLineWidth:qt,setPolygonOffset:Ne,setScissorTest:Ve,activeTexture:rn,bindTexture:B,unbindTexture:Ye,compressedTexImage2D:Zt,compressedTexImage3D:ie,texImage2D:H,texImage3D:st,pixelStorei:ht,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:E,texSubImage2D:it,texSubImage3D:se,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ot,scissor:pt,viewport:Q,reset:Tt}}function J_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return g?new OffscreenCanvas(C,E):ia("canvas")}function v(C,E,H){let st=1,et=Ot(C);if((et.width>H||et.height>H)&&(st=H/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(st*et.width),pt=Math.floor(st*et.height);u===void 0&&(u=p(ht,pt));let Q=E?p(ht,pt):u;return Q.width=ht,Q.height=pt,Q.getContext("2d").drawImage(C,0,0,ht,pt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+pt+")."),Q}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,H,st,et,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&pt&&(Q=pt.R16_EXT),H===i.SHORT&&pt&&(Q=pt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&pt&&(Q=pt.RG16_EXT),H===i.SHORT&&pt&&(Q=pt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&pt&&(Q=pt.RGB16_EXT),H===i.SHORT&&pt&&(Q=pt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let tt=ht?na:ae.getTransfer(et);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=tt===ge?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pt&&(Q=pt.RGBA16_EXT),H===i.SHORT&&pt&&(Q=pt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,E){let H;return C?E===null||E===zn||E===Us?H=i.DEPTH24_STENCIL8:E===nn?H=i.DEPTH32F_STENCIL8:E===_r&&(H=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zn||E===Us?H=i.DEPTH_COMPONENT24:E===nn?H=i.DEPTH_COMPONENT32F:E===_r&&(H=i.DEPTH_COMPONENT16),H}function b(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==ke?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,m.add(E),_.register(C,E,E)}function S(C){let E=n.get(C).__ref;E!==void 0&&(m.delete(E),_.unregister(E))}function I(C){P(C.target)}function L(C){F(C.target)}function P(C){C.removeEventListener("dispose",I),S(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",L),S(C),Y(C)}function O(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):P(E))}m.clear(),d.clear()}function z(C){let E=n.get(C);if(E.__webglInit===void 0)return;let H=C.source,st=f.get(H);if(st){let et=st[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(C),Object.keys(st).length===0&&f.delete(H)}n.remove(C)}function k(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let H=C.source,st=f.get(H);delete st[E.__cacheKey],a.memory.textures--}function Y(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&P(H),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ht=0;ht<E.__webglFramebuffer[et].length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[et][ht]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=C.textures;for(let et=0,ht=st.length;et<ht;et++){let pt=n.get(st[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(C)}let V=0;function K(){V=0}function nt(){return V}function yt(C){V=C}function Ut(){let C=V;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function J(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ct(C,E){let H=n.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let st=C.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function St(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ee(H,C,E);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function It(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ee(H,C,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function xt(C,E){let H=n.get(C);if(C.version>0&&H.__version!==C.version){yn(H,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let Ft={[Un]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},ye={[Pe]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[bh]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Qd]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Bt={[sf]:i.NEVER,[Ih]:i.ALWAYS,[rf]:i.LESS,[Ch]:i.LEQUAL,[af]:i.EQUAL,[Ph]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function fe(C,E){let H=E.magFilter,st=E.minFilter;if(E.type===nn&&E.format!==mi&&E.format!==yi&&t.has("OES_texture_float_linear")===!1&&((H!==Pe||st!==Pe&&st!==tl)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Pe,st=st!==Pe&&st!==ke&&E.mipmaps.length>0?tl:Pe),i.texParameteri(C,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ye[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ye[st]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pe||E.minFilter!==bh&&E.minFilter!==Pn||E.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Me(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),R(E));let st=E.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let ht=J(E);if(ht!==C.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[ht].usedTimes++;let pt=et[C.__cacheKey];pt!==void 0&&(et[C.__cacheKey].usedTimes--,pt.usedTimes===0&&k(E)),C.__cacheKey=ht,C.__webglTexture=et[ht].texture}return H}function Jt(C,E,H){return Math.floor(Math.floor(C/H)/E)}function ze(C,E,H,st){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,st,E.data);else{ht.sort((Tt,N)=>Tt.start-N.start);let pt=0;for(let Tt=1;Tt<ht.length;Tt++){let N=ht[pt],j=ht[Tt],rt=N.start+N.count,lt=Jt(j.start,E.width,4),vt=Jt(N.start,E.width,4);j.start<=rt+1&&lt===vt&&Jt(j.start+j.count-1,E.width,4)===lt?N.count=Math.max(N.count,j.start+j.count-N.start):(++pt,ht[pt]=j)}ht.length=pt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,N=ht.length;Tt<N;Tt++){let j=ht[Tt],rt=Math.floor(j.start/4),lt=Math.ceil(j.count/4),vt=rt%E.width,Mt=Math.floor(rt/E.width),Ht=lt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Mt,Ht,at,H,st,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Ee(C,E,H){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let et=Me(C,E),ht=E.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+H);let pt=n.get(ht);if(ht.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=ae.getPrimaries(ae.workingColorSpace),jt=E.colorSpace===ki?null:ae.getPrimaries(E.colorSpace),Lt=E.colorSpace===ki||at===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=v(E.image,!1,s.maxTextureSize);tt=Ct(E,tt);let dt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),N=y(E.internalFormat,dt,Tt,E.normalized,E.colorSpace,E.isVideoTexture);fe(st,E);let j,rt=E.mipmaps,lt=E.isVideoTexture!==!0,vt=pt.__version===void 0||et===!0,Mt=ht.dataReady,Ht=b(E,tt);if(E.isDepthTexture)N=x(E.format===yi,E.type),vt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,Tt,null));else if(E.isDataTexture)if(rt.length>0){lt&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,rt[0].width,rt[0].height);for(let at=0,jt=rt.length;at<jt;at++)j=rt[at],lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,j.width,j.height,dt,Tt,j.data):e.texImage2D(i.TEXTURE_2D,at,N,j.width,j.height,0,dt,Tt,j.data);E.generateMipmaps=!1}else lt?(vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,tt.width,tt.height),Mt&&ze(E,tt,dt,Tt)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,Tt,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,rt[0].width,rt[0].height,tt.depth);for(let at=0,jt=rt.length;at<jt;at++)if(j=rt[at],E.format!==Je)if(dt!==null)if(lt){if(Mt)if(E.layerUpdates.size>0){let Lt=zh(j.width,j.height,E.format,E.type);for(let bt of E.layerUpdates){let Qt=j.data.subarray(bt*Lt/j.data.BYTES_PER_ELEMENT,(bt+1)*Lt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,bt,j.width,j.height,1,dt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,N,j.width,j.height,tt.depth,0,j.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,Tt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,N,j.width,j.height,tt.depth,0,dt,Tt,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,rt[0].width,rt[0].height);for(let at=0,jt=rt.length;at<jt;at++)j=rt[at],E.format!==Je?dt!==null?lt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,j.width,j.height,dt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,at,N,j.width,j.height,0,j.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,j.width,j.height,dt,Tt,j.data):e.texImage2D(i.TEXTURE_2D,at,N,j.width,j.height,0,dt,Tt,j.data)}else if(E.isDataArrayTexture)if(lt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,tt.width,tt.height,tt.depth),Mt)if(E.layerUpdates.size>0){let at=zh(tt.width,tt.height,E.format,E.type);for(let jt of E.layerUpdates){let Lt=tt.data.subarray(jt*at/tt.data.BYTES_PER_ELEMENT,(jt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,tt.width,tt.height,1,dt,Tt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(E.isData3DTexture)lt?(vt&&e.texStorage3D(i.TEXTURE_3D,Ht,N,tt.width,tt.height,tt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(E.isFramebufferTexture){if(vt)if(lt)e.texStorage2D(i.TEXTURE_2D,Ht,N,tt.width,tt.height);else{let at=tt.width,jt=tt.height;for(let Lt=0;Lt<Ht;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,N,at,jt,0,dt,Tt,null),at>>=1,jt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==at){at.appendChild(tt),d.add(E),at.onpaint=Qt=>{let We=Qt.changedElements;for(let ti of d)We.includes(ti.image)&&(ti.needsUpdate=!0)},at.requestPaint();return}let jt;try{jt=at.getElementImageDefaultSize(tt)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;at.requestPaint();return}let Lt=Math.ceil(jt.width),bt=Math.ceil(jt.height);if(Lt===0||bt===0)return;(vt||C.__width!==Lt||C.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Lt,C.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Lt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&vt){let at=Ot(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,N,at.width,at.height)}for(let at=0,jt=rt.length;at<jt;at++)j=rt[at],lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt,Tt,j):e.texImage2D(i.TEXTURE_2D,at,N,dt,Tt,j);E.generateMipmaps=!1}else if(lt){if(vt){let at=Ot(tt);e.texStorage2D(i.TEXTURE_2D,Ht,N,at.width,at.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,Tt,tt);w(E)&&E.mipmapsAutoUpdate===!0&&M(st),pt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function yn(C,E,H){if(E.image.length!==6)return;let st=Me(C,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ht=n.get(et);if(et.version!==ht.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let pt=ae.getPrimaries(ae.workingColorSpace),Q=E.colorSpace===ki?null:ae.getPrimaries(E.colorSpace),tt=E.colorSpace===ki||pt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let bt=0;bt<6;bt++)!dt&&!Tt?N[bt]=v(E.image[bt],!0,s.maxCubemapSize):N[bt]=Tt?E.image[bt].image:E.image[bt],N[bt]=Ct(E,N[bt]);let j=N[0],rt=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),vt=y(E.internalFormat,rt,lt,E.normalized,E.colorSpace),Mt=E.isVideoTexture!==!0,Ht=ht.__version===void 0||st===!0,at=et.dataReady,jt=b(E,j);fe(i.TEXTURE_CUBE_MAP,E);let Lt;if(E.isDepthTexture){if(vt=x(E.format===yi,E.type),Ht)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,j.width,j.height,0,rt,lt,null)}else if(dt){Mt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,vt,j.width,j.height);for(let bt=0;bt<6;bt++){Lt=N[bt].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let We=Lt[Qt];E.format!==Je?rt!==null?Mt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,We.width,We.height,rt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,vt,We.width,We.height,0,We.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,We.width,We.height,rt,lt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,vt,We.width,We.height,0,rt,lt,We.data)}}}else{if(Lt=E.mipmaps,Mt&&Ht){Lt.length>0&&jt++;let bt=Ot(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,N[bt].width,N[bt].height,rt,lt,N[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,N[bt].width,N[bt].height,0,rt,lt,N[bt].data);for(let Qt=0;Qt<Lt.length;Qt++){let ti=Lt[Qt].image[bt].image;Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,ti.width,ti.height,rt,lt,ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,vt,ti.width,ti.height,0,rt,lt,ti.data)}}else{Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,lt,N[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,rt,lt,N[bt]);for(let Qt=0;Qt<Lt.length;Qt++){let We=Lt[Qt];Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,rt,lt,We.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,vt,rt,lt,We.image[bt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ht.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function $(C,E,H,st,et,ht){let pt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),tt=y(H.internalFormat,pt,Q,H.normalized,H.colorSpace),dt=n.get(E),Tt=n.get(H);if(Tt.__renderTarget=E,!dt.__hasExternalTextures){let N=Math.max(1,E.width>>ht),j=Math.max(1,E.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,tt,N,j,E.depth,0,pt,Q,null):e.texImage2D(et,ht,tt,N,j,0,pt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),it(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Tt.__webglTexture,0,ie(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Tt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let st=E.depthTexture,et=st&&st.isDepthTexture?st.type:null,ht=x(E.stencilBuffer,et),pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),ht,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),ht,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let st=E.textures;for(let et=0;et<st.length;et++){let ht=st[et],pt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),tt=y(ht.internalFormat,pt,Q,ht.normalized,ht.colorSpace);it(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),tt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,E,H){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ht=st?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),st?xt(E.depthTexture,0):ct(E.depthTexture,0);let pt=et.__webglTexture,Q=ie(E),tt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,dt=E.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===mi)it(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,pt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,pt,0);else if(E.depthTexture.format===yi)it(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,pt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(C){let E=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=st}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)qt(E.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],C,0):qt(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),ot(E.__webglDepthbuffer[st],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ot(E.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,E,H){let st=n.get(C);E!==void 0&&$(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ne(C)}function rn(C){let E=C.texture,H=n.get(C),st=n.get(E);C.addEventListener("dispose",L),R(C);let et=C.textures,ht=C.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,a.memory.textures++),ht){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)H.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Q=0,tt=et.length;Q<tt;Q++){let dt=n.get(et[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&it(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let dt=r.convert(tt.format,tt.colorSpace),Tt=r.convert(tt.type),N=y(tt.internalFormat,dt,Tt,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),j=ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),fe(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)$(H.__webglFramebuffer[Q][tt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else $(H.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Q=0,tt=et.length;Q<tt;Q++){let dt=et[Q],Tt=n.get(dt),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Tt.__webglTexture),fe(N,dt),$(H.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+Q,N,0),w(dt)&&M(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),fe(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)$(H.__webglFramebuffer[tt],C,E,i.COLOR_ATTACHMENT0,Q,tt);else $(H.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Q,0);w(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ne(C)}function B(C){let E=C.textures;for(let H=0,st=E.length;H<st;H++){let et=E[H];if(w(et)&&et.mipmapsAutoUpdate===!0){let ht=T(C),pt=n.get(et).__webglTexture;e.bindTexture(ht,pt),M(ht),e.unbindTexture()}}}let Ye=[];function Zt(C){if(C.samples>0){if(it(C)===!1){let E=C.textures,H=C.width,st=C.height,et=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),Q=E.length>1;if(Q)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,et,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ye.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ie(C){return Math.min(s.maxSamples,C.samples)}function it(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function se(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ct(C,E){let H=C.colorSpace,st=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ts&&H!==ki&&(ae.getTransfer(H)===ge?(st!==Je||et!==mn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",H)),E}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=nt,this.setTextureUnits=yt,this.setTexture2D=ct,this.setTexture2DArray=St,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=Ve,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=$,this.useMultisampledRTT=it,this.dispose=O}function K_(i,t){function e(n,s=ki){let r,a=ae.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===wh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Se)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Je)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===yr)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Ma||n===ba||n===Sa||n===wa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===Ea||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===Ta||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new tu,p={},v=e.getContextAttributes(),w=null,M=null,T=[],y=[],x=new Et,b=null,R=null,S=new $e;S.viewport=new he;let I=new $e;I.viewport=new he;let L=[S,I],P=new jo,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=T[J];return ct===void 0&&(ct=new ur,T[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=T[J];return ct===void 0&&(ct=new ur,T[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=T[J];return ct===void 0&&(ct=new ur,T[J]=ct),ct.getHandSpace()};function z(J){let ct=y.indexOf(J.inputSource);if(ct===-1)return;let St=T[ct];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let ct=y[J];ct!==null&&(y[J]=null,T[J].disconnect(ct))}F=null,O=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?yi:mi,It=v.stencil?Us:zn);let Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new xe(u.textureWidth,u.textureHeight,{format:Je,type:mn,depthTexture:new li(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xe(f.framebufferWidth,f.framebufferHeight,{format:Je,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(J){for(let ct=0;ct<J.removed.length;ct++){let St=J.removed[ct],It=y.indexOf(St);It>=0&&(y[It]=null,T[It].disconnect(St))}for(let ct=0;ct<J.added.length;ct++){let St=J.added[ct],It=y.indexOf(St);if(It===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=y.length){y.push(St),It=Ft;break}else if(y[Ft]===null){y[Ft]=St,It=Ft;break}if(It===-1)break}let xt=T[It];xt&&xt.connect(St)}}function V(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,St=J.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(St=g.depthFar)),P.near=I.near=S.near=ct,P.far=I.far=S.far=St,(F!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=J.layers.mask|6,S.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let It=J.parent,xt=P.cameras;V(P,It);for(let Ft=0;Ft<xt.length;Ft++)V(xt[Ft],It);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),K(J,P,It)};function K(J,ct,St){St===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=As*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let nt=null;function yt(J,ct){if(h=ct.getViewerPose(c||a),m=ct,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let It=!1;St.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let Bt=0;Bt<St.length;Bt++){let fe=St[Bt],Me=null;if(f!==null)Me=f.getViewport(fe);else{let ze=d.getViewSubImage(u,fe);Me=ze.viewport,Bt===0&&(t.setRenderTargetTextures(M,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(M))}let Jt=L[Bt];Jt===void 0&&(Jt=new $e,Jt.layers.enable(Bt),Jt.viewport=new he,L[Bt]=Jt),Jt.matrix.fromArray(fe.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(fe.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Me.x,Me.y,Me.width,Me.height),Bt===0&&(P.matrix.copy(Jt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push(Jt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Bt=d.getDepthInformation(St[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<St.length;Bt++){let fe=St[Bt].camera;if(fe){let Me=p[fe];Me||(Me=new ha,p[fe]=Me);let Jt=d.getCameraImage(fe);Me.sourceTexture=Jt}}}}for(let St=0;St<T.length;St++){let It=y[St],xt=T[St];It!==null&&xt!==void 0&&xt.update(It,ct,c||a)}nt&&nt(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}let Ut=new kf;Ut.setAnimationLoop(yt),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},ty=new te,Jf=new Xt;Jf.set(-1,0,0,0,1,0,0,0,1);function ey(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,M=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let w=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,x=M.length;y<x;y++){let b=M[y];if(Array.isArray(b))for(let R=0,S=b.length;R<S;R++)h(b[R],y,R,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,T){if(u(v,w,M,T)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let S=x[R],I=_(S,!0);d(S,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function d(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,T){let y=v.value,x=w+"_"+M;if(Array.isArray(y)){T[x]===void 0&&(T[x]=[]);let b=T[x],R=!1;for(let S=0;S<y.length;S++)f(y[S],b,S)===!0&&(R=!0);return R}return f(y,T,x)}function f(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let T=w[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let w=v.uniforms,M=0,T=16;for(let x=0,b=w.length;x<b;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let S=0,I=R.length;S<I;S++){let L=R[S],P=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(w[x])||Array.isArray(L.value),O=M;for(let k=0,Y=P.length;k<Y;k++){let V=P[k],K=_(V,F),nt=M%T,yt=nt%K.boundary,Ut=nt+yt;M+=yt,Ut!==0&&T-Ut<K.storage&&(M+=T-Ut),k===0&&(O=M),M+=K.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let y=M%T;return y>0&&(M+=T-y),v.__size=M,v.__cache={},this}function _(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function sy(){return bi===null&&(bi=new Bn(iy,16,16,os,Se),bi.name="DFG_LUT",bi.minFilter=ke,bi.magFilter=ke,bi.wrapS=pi,bi.wrapT=pi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Gl=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,g=new Set([al,rl,sl]),p=new Set([mn,zn,_r,Us,nl,il]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,L=null,P=null,F=null,O=null;this._outputColorSpace=Ue;let z=0,k=0,Y=null,V=-1,K=null,nt=new he,yt=new he,Ut=null,J=new ut(0),ct=0,St=e.width,It=e.height,xt=1,Ft=null,ye=null,Bt=new he(0,0,St,It),fe=new he(0,0,St,It),Me=!1,Jt=new Qi,ze=new Do,Ee=!1,yn=!1,$=new te,ot=new D,qt=new he,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function rn(){return Y===null?xt:1}let B=n;function Ye(A,U){return e.getContext(A,U)}let Zt,ie,it,se,Ct,Ot,C,E,H,st,et,ht,pt,Q,tt,dt,Tt,N,j,rt,lt,vt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),B===null){let U="webgl2";if(B=Ye(U,A),B===null)throw Ye(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+A.message),A}function Ht(){Zt=new mv(B),Zt.init(),lt=new K_(B,Zt),ie=new sv(B,Zt,t,lt),it=new $_(B,Zt),ie.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),P=B.createFramebuffer(),F=B.createFramebuffer(),O=B.createFramebuffer(),se=new vv(B),Ct=new F_,Ot=new J_(B,Zt,it,Ct,ie,lt,se),C=new pv(S),E=new x0(B),vt=new nv(B,E),H=new gv(B,E,se,vt),st=new yv(B,H,E,vt,se),N=new _v(B,ie,Ot),tt=new rv(Ct),et=new N_(S,C,Zt,ie,vt,tt),ht=new ey(S,Ct),pt=new B_,Q=new V_(Zt),Tt=new ev(S,C,it,st,m,l),dt=new Z_(S,st,ie),Mt=new ny(B,se,ie,it),j=new iv(B,Zt,se),rt=new xv(B,Zt,se),se.programs=et.programs,S.capabilities=ie,S.extensions=Zt,S.properties=Ct,S.renderLists=pt,S.shadowMap=dt,S.state=it,S.info=se}_!==mn&&(R=new bv(_,e.width,e.height,o,s,r));let at=new eu(S,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A===void 0||A===xt||(xt=A,this.setSize(St,It,!1))},this.getSize=function(A){return A.set(St,It)},this.setSize=function(A,U,q=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=A,It=U,e.width=Math.floor(A*xt),e.height=Math.floor(U*xt),q===!0&&(e.style.width=A+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(St*xt,It*xt).floor()},this.setDrawingBufferSize=function(A,U,q){St=A,It=U,xt=q,e.width=Math.floor(A*q),e.height=Math.floor(U*q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===mn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Bt)},this.setViewport=function(A,U,q,G){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,U,q,G),it.viewport(nt.copy(Bt).multiplyScalar(rn()).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,U,q,G){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,U,q,G),it.scissor(yt.copy(fe).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){it.setScissorTest(Me=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let G=0;if(A){let W=!1;if(Y!==null){let mt=Y.texture.format;W=g.has(mt)}if(W){let mt=Y.texture.type,At=p.has(mt),gt=Tt.getClearColor(),wt=Tt.getClearAlpha(),Nt=gt.r,Wt=gt.g,re=gt.b;At?(v[0]=Nt,v[1]=Wt,v[2]=re,v[3]=wt,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=Nt,w[1]=Wt,w[2]=re,w[3]=wt,B.clearBufferiv(B.COLOR,0,w))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),R!==null&&R.dispose(),Tt.dispose(),pt.dispose(),Q.dispose(),Ot.dispose(),Ct.dispose(),C.dispose(),st.dispose(),H.dispose(),vt.dispose(),Mt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",zu),at.removeEventListener("sessionend",ku),vs.stop()};function jt(A){A.preventDefault(),Dh("WebGLRenderer: Context Lost."),I=!0}function Lt(){Dh("WebGLRenderer: Context Restored."),I=!1;let A=se.autoReset,U=dt.enabled,q=dt.autoUpdate,G=dt.needsUpdate,W=dt.type;Ht(),se.autoReset=A,dt.enabled=U,dt.autoUpdate=q,dt.needsUpdate=G,dt.type=W}function bt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qt(A){let U=A.target;U.removeEventListener("dispose",Qt),We(U)}function We(A){ti(A),Ct.remove(A)}function ti(A){let U=Ct.get(A).programs;U!==void 0&&(U.forEach(function(q){et.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,G,W,mt){U===null&&(U=Ne);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=lm(A,U,q,G,W);it.setMaterial(G,At);let wt=q.index,Nt=1;if(G.wireframe===!0){if(wt=H.getWireframeAttribute(q),wt===void 0)return;Nt=2}let Wt=q.drawRange,re=q.attributes.position,Pt=Wt.start*Nt,ne=(Wt.start+Wt.count)*Nt;mt!==null&&(Pt=Math.max(Pt,mt.start*Nt),ne=Math.min(ne,(mt.start+mt.count)*Nt)),wt!==null?(Pt=Math.max(Pt,0),ne=Math.min(ne,wt.count)):re!=null&&(Pt=Math.max(Pt,0),ne=Math.min(ne,re.count));let Fe=ne-Pt;if(Fe<0||Fe===1/0)return;vt.setup(W,G,gt,q,wt);let Te,be=j;if(wt!==null&&(Te=E.get(wt),be=rt,be.setIndex(Te)),W.isMesh)G.wireframe===!0?(it.setLineWidth(G.wireframeLinewidth*rn()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(W.isLine){let hn=G.linewidth;hn===void 0&&(hn=1),it.setLineWidth(hn*rn()),W.isLineSegments?be.setMode(B.LINES):W.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else W.isPoints?be.setMode(B.POINTS):W.isSprite&&be.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let hn=W._multiDrawStarts,Rt=W._multiDrawCounts,Mn=W._multiDrawCount,pe=wt?E.get(wt).bytesPerElement:1,_s=Ct.get(G).currentProgram.getUniforms();for(let un=0;un<Mn;un++)_s.setValue(B,"_gl_DrawID",un),be.render(hn[un]/pe,Rt[un])}else if(W.isInstancedMesh)be.renderInstances(Pt,Fe,W.count);else if(q.isInstancedBufferGeometry){let hn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,hn);be.renderInstances(Pt,Fe,Rt)}else be.render(Pt,Fe)};function Ou(A,U,q,G){L!==null&&A.isNodeMaterial&&L.setObject(G,A),Ee===!0&&tt.setState(A,q,!1),A.transparent===!0&&A.side===Le&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,Xr(A,U,G),A.side=_i,A.needsUpdate=!0,Xr(A,U,G),A.side=Le):Xr(A,U,G)}this.compile=function(A,U,q=null){q===null&&(q=A),L!==null&&L.renderStart(A,U,q),y=Q.get(q),y.init(U),b.push(y),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),yn=this.localClippingEnabled,Ee=tt.init(this.clippingPlanes,yn),Ee===!0&&tt.setGlobalState(this.clippingPlanes,U),L!==null&&dt.render(y.state.shadowsArray,q,U);let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];Ou(gt,q,U,W),G.add(gt)}else Ou(mt,q,U,W),G.add(mt)}),y=b.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(A,U,q=null){let G=this.compile(A,U,q);return new Promise(W=>{function mt(){if(G.forEach(function(At){let wt=Ct.get(At).currentProgram;(wt===void 0||wt.isReady())&&G.delete(At)}),G.size===0){W(A);return}setTimeout(mt,10)}Zt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ac=null;function am(A){Ac&&Ac(A)}function zu(){vs.stop()}function ku(){vs.start()}let vs=new kf;vs.setAnimationLoop(am),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(A){Ac=A,at.setAnimationLoop(A),A===null?vs.stop():vs.start()},at.addEventListener("sessionstart",zu),at.addEventListener("sessionend",ku),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,U);let q=at.enabled===!0&&at.isPresenting===!0,G=R!==null&&(Y===null||q)&&R.begin(S,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,U,Y),y=Q.get(A,b.length),y.init(U),y.state.textureUnits=Ot.getTextureUnits(),b.push(y),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ze.setFromArrayCamera(U):Jt.setFromProjectionMatrix($,Xn,U.reversedDepth),yn=this.localClippingEnabled,Ee=tt.init(this.clippingPlanes,yn),T=pt.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let At=S.xr.getDepthSensingMesh();At!==null&&Rc(At,U,-1/0,S.sortObjects)}Rc(A,U,0,S.sortObjects),T.finish(),L!==null&&L.updateLights(y.state.lightsArray),S.sortObjects===!0&&T.sort(Ft,ye),Ve=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ve&&Tt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&tt.beginShadows();let W=y.state.shadowsArray;if(dt.render(W,A,U),Ee===!0&&tt.endShadows(),(G&&R.hasRenderPass())===!1){let At=T.opaque,gt=T.transmissive;if(y.setupLights(),U.isArrayCamera){let wt=U.cameras;if(gt.length>0)for(let Nt=0,Wt=wt.length;Nt<Wt;Nt++){let re=wt[Nt];Gu(At,gt,A,re)}Ve&&Tt.render(A);for(let Nt=0,Wt=wt.length;Nt<Wt;Nt++){let re=wt[Nt];Hu(T,A,re,re.viewport)}}else gt.length>0&&Gu(At,gt,A,U),Ve&&Tt.render(A),Hu(T,A,U)}Y!==null&&k===0&&(Ot.updateMultisampleRenderTarget(Y),Ot.updateRenderTargetMipmap(Y)),G&&R.end(S),A.isScene===!0&&A.onAfterRender(S,A,U),vt.resetDefaultState(),V=-1,K=null,b.pop(),b.length>0?(y=b[b.length-1],Ot.setTextureUnits(y.state.textureUnits),Ee===!0&&tt.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Rc(A,U,q,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let At=U.isArrayCamera?ze:Jt;if(!A.frustumCulled||A.intersectsFrustum(At)){G&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let gt=st.update(A),wt=A.material;wt.visible&&T.push(A,gt,wt,q,qt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let At=U.isArrayCamera?ze:Jt;if(!A.frustumCulled||A.intersectsFrustum(At)){let gt=st.update(A),wt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),qt.copy(gt.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(wt)){let Nt=gt.groups;for(let Wt=0,re=Nt.length;Wt<re;Wt++){let Pt=Nt[Wt],ne=wt[Pt.materialIndex];ne&&ne.visible&&T.push(A,gt,ne,q,qt.z,Pt,U)}}else wt.visible&&T.push(A,gt,wt,q,qt.z,null,U)}}}let mt=A.children;for(let At=0,gt=mt.length;At<gt;At++)Rc(mt[At],U,q,G)}function Hu(A,U,q,G){let{opaque:W,transmissive:mt,transparent:At}=A;y.setupLightsView(q),Ee===!0&&tt.setGlobalState(S.clippingPlanes,q),G&&it.viewport(nt.copy(G)),W.length>0&&ka(W,U,q),mt.length>0&&ka(mt,U,q),At.length>0&&ka(At,U,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Gu(A,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[G.id]===void 0){let Pt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[G.id]=new xe(1,1,{generateMipmaps:!0,type:Pt?Se:mn,minFilter:Pn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let mt=y.state.transmissionRenderTarget[G.id],At=G.viewport||nt;mt.setSize(At.z*S.transmissionResolutionScale,At.w*S.transmissionResolutionScale);let gt=S.getRenderTarget(),wt=S.getActiveCubeFace(),Nt=S.getActiveMipmapLevel();S.setRenderTarget(mt),S.getClearColor(J),ct=S.getClearAlpha(),ct<1&&S.setClearColor(16777215,.5),S.clear(),Ve&&Tt.render(q);let Wt=S.toneMapping;S.toneMapping=Jn;let re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),y.setupLightsView(G),Ee===!0&&tt.setGlobalState(S.clippingPlanes,G),ka(A,q,G),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ne=0,Fe=U.length;ne<Fe;ne++){let Te=U[ne],{object:be,geometry:hn,material:Rt,group:Mn}=Te;if(Rt.side===Le&&be.layers.test(G.layers)){let pe=Rt.side;Rt.side=on,Rt.needsUpdate=!0,Vu(be,q,G,hn,Rt,Mn),Rt.side=pe,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}S.setRenderTarget(gt,wt,Nt),S.setClearColor(J,ct),re!==void 0&&(G.viewport=re),S.toneMapping=Wt}function ka(A,U,q){let G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,mt=A.length;W<mt;W++){let At=A[W],{object:gt,geometry:wt,group:Nt}=At,Wt=At.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),gt.layers.test(q.layers)&&Vu(gt,U,q,wt,Wt,Nt)}}function Vu(A,U,q,G,W,mt){L!==null&&W.isNodeMaterial&&L.setObject(A,W),A.onBeforeRender(S,U,q,G,W,mt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(S,U,q,G,A,mt),W.transparent===!0&&W.side===Le&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,S.renderBufferDirect(q,U,G,W,A,mt),W.side=_i,W.needsUpdate=!0,S.renderBufferDirect(q,U,G,W,A,mt),W.side=Le):S.renderBufferDirect(q,U,G,W,A,mt),A.onAfterRender(S,U,q,G,W,mt)}function Wu(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function Xr(A,U,q){U.isScene!==!0&&(U=Ne);let G=Ct.get(A),W=y.state.lights,mt=y.state.shadowsArray,At=W.state.version,gt=et.getParameters(A,W.state,mt,U,q,y.state.lightProbeGridArray),wt=et.getProgramCacheKey(gt),Nt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Wt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=C.get(A.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",Qt),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let re=Nt.get(wt);if(re!==void 0){if(G.currentProgram===re&&G.lightsStateVersion===At)return qu(A,gt),re}else gt.uniforms=et.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,q,gt),A.onBeforeCompile(gt,S),re=et.acquireProgram(gt,wt),Nt.set(wt,re),G.uniforms=gt.uniforms;let Pt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),qu(A,gt),G.needsLights=hm(A),G.lightsStateVersion=At,G.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Wu(y.state.lightProbeGridArray),G.currentProgram=re,G.uniformsList=null,re}function om(A,U,q,G,W){let mt=Ct.get(A),At=mt.currentProgram.id+","+G+","+W,gt=mt.programVariants.get(At);return gt===void 0?(gt=Xr(A,U,q),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=W),gt}function Xu(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=br.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function qu(A,U){let q=Ct.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function lm(A,U,q,G,W){U.isScene!==!0&&(U=Ne),Ot.resetTextureUnits();let mt=U.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ae.workingColorSpace,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=C.get(G.envMap||At,wt),Wt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Fe=!!q.morphAttributes.color,Te=Jn;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Te=S.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hn=be!==void 0?be.length:0,Rt=Ct.get(G),Mn=y.state.lights;if(Ee===!0&&(yn===!0||A!==K)){let Re=A===K&&G.id===V;tt.setState(G,A,Re)}let pe=!1,_s=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Mn.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Nt||G.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==re||Rt.morphTargets!==Pt||Rt.morphNormals!==ne||Rt.morphColors!==Fe||Rt.morphTargetsCount!==hn||Rt.numLightProbeGrids!==Wu(y.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Te)&&(_s=!0):(pe=!0,Rt.__version=G.version);let un=Rt.currentProgram;(pe===!0||_s===!0)&&(un=_s===!0?om(G,U,W,gt,Te):Xr(G,U,W),L&&G.isNodeMaterial&&L.onUpdateProgram(G,un,Rt));let Ha=!1,Zi=!1,ys=!1,de=un.getUniforms(),Qe=Rt.uniforms;if(it.useProgram(un.program)&&(Ha=!0,Zi=!0,ys=!0),G.id!==V&&(V=G.id,Zi=!0),Ha||K!==A){it.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),de.setValue(B,"projectionMatrix",A.projectionMatrix),de.setValue(B,"viewMatrix",A.matrixWorldInverse);let Ze=de.map.cameraPosition;Ze!==void 0&&Ze.setValue(B,ot.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Zi=!0,ys=!0)}if(Rt.needsLights&&(Mn.state.sunShadowMap.length>0&&de.setValue(B,"sunShadowMap",Mn.state.sunShadowMap,Ot),Mn.state.directionalShadowMap.length>0&&de.setValue(B,"directionalShadowMap",Mn.state.directionalShadowMap,Ot),Mn.state.spotShadowMap.length>0&&de.setValue(B,"spotShadowMap",Mn.state.spotShadowMap,Ot),Mn.state.pointShadowMap.length>0&&de.setValue(B,"pointShadowMap",Mn.state.pointShadowMap,Ot)),W.isSkinnedMesh){de.setOptional(B,W,"bindMatrix"),de.setOptional(B,W,"bindMatrixInverse");let Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),de.setValue(B,"boneTexture",Re.boneTexture,Ot))}W.isBatchedMesh&&(de.setOptional(B,W,"batchingTexture"),de.setValue(B,"batchingTexture",W._matricesTexture,Ot),de.setOptional(B,W,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",W._indirectTexture,Ot),de.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",W._colorsTexture,Ot));let ei=q.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&N.update(W,q,un),(Zi||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,de.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=sy()),Zi){if(de.setValue(B,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&cm(Qe,ys),mt&&G.fog===!0&&ht.refreshFogUniforms(Qe,mt),ht.refreshMaterialUniforms(Qe,G,xt,It,y.state.transmissionRenderTarget[A.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Re=M,Ze=0;for(let ui of y.state.lightProbeGridArray)ui.texture!==null&&(Re.textures[Ze]=ui.texture,Re.min[Ze]=ui.boundingBox.min,Re.max[Ze]=ui.boundingBox.max,Re.resolution[Ze]=ui.resolution,Re.intensity[Ze]=ui.intensity,Ze++);for(let ui in Re)Re[ui].length=Ze;Qe.probesSH.value=Re.textures,Qe.probesMin.value=Re.min,Qe.probesMax.value=Re.max,Qe.probesResolution.value=Re.resolution,Qe.probesIntensity.value=Re.intensity}br.upload(B,Xu(Rt),Qe,Ot)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(br.upload(B,Xu(Rt),Qe,Ot),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(B,"center",W.center),de.setValue(B,"modelViewMatrix",W.modelViewMatrix),de.setValue(B,"normalMatrix",W.normalMatrix),de.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let Ze=0,ui=Re.length;Ze<ui;Ze++){let Zu=Re[Ze];Mt.update(Zu,un),Mt.bind(Zu,un)}}return un}function cm(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function hm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,U,q){let G=Ct.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=U,Ct.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=Ct.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){Y=A,z=U,k=q;let G=null,W=!1,mt=!1;if(A){let gt=Ct.get(A);if(gt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(A.viewport),yt.copy(A.scissor),Ut=A.scissorTest,it.viewport(nt),it.scissor(yt),it.setScissorTest(Ut),V=-1;return}else if(gt.__webglFramebuffer===void 0)Ot.setupRenderTarget(A);else if(gt.__hasExternalTextures)Ot.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Wt=A.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&Ct.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Nt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?G=Nt[U][q]:G=Nt[U],W=!0):A.samples>0&&Ot.useMultisampledRTT(A)===!1?G=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[q]:G=Nt,nt.copy(A.viewport),yt.copy(A.scissor),Ut=A.scissorTest}else nt.copy(Bt).multiplyScalar(xt).round(),yt.copy(fe).multiplyScalar(xt).round(),Ut=Me;if(q!==0&&(G=P),it.bindFramebuffer(B.FRAMEBUFFER,G)&&it.drawBuffers(A,G),it.viewport(nt),it.scissor(yt),it.setScissorTest(Ut),W){let gt=Ct.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,q)}else if(mt){let gt=U;for(let wt=0;wt<A.textures.length;wt++){let Nt=Ct.get(A.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,q,gt)}}else if(A!==null&&q!==0){let gt=Ct.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,q)}V=-1};function Yu(A){let U=Ct.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=ie.textureFormatReadable(A.format),U.__typeReadable=ie.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,G,W,mt,At,gt=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Nt=it.getBoundFramebuffer(B.READ_FRAMEBUFFER);it.bindFramebuffer(B.READ_FRAMEBUFFER,wt);try{let Wt=A.textures[gt],re=Wt.format,Pt=Wt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let ne=Yu(Wt);if(ne.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&q>=0&&q<=A.height-W&&B.readPixels(U,q,G,W,lt.convert(re),lt.convert(Pt),mt)}finally{it.bindFramebuffer(B.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,G,W,mt,At,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(U>=0&&U<=A.width-G&&q>=0&&q<=A.height-W){let Nt=it.getBoundFramebuffer(B.READ_FRAMEBUFFER);it.bindFramebuffer(B.READ_FRAMEBUFFER,wt);let Wt=A.textures[gt],re=Wt.format,Pt=Wt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let ne=Yu(Wt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(U,q,G,W,lt.convert(re),lt.convert(Pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);let Te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await df(B,Te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Fe),B.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let G=Math.pow(2,-q),W=Math.floor(A.image.width*G),mt=Math.floor(A.image.height*G),At=U!==null?U.x:0,gt=U!==null?U.y:0;Ot.setTexture2D(A,0),it.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,At,gt,W,mt),it.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,G=null,W=0,mt=0){let At,gt,wt,Nt,Wt,re,Pt,ne,Fe,Te=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(q!==null)At=q.max.x-q.min.x,gt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Wt=q.min.y,re=q.isBox3?q.min.z:0;else{let de=Math.pow(2,-W);At=Math.floor(A.width*de),gt=Math.floor(A.height*de),A.isDataArrayTexture?wt=Te.depth:A.isData3DTexture?wt=Math.floor(Te.depth*de):wt=1,Nt=0,Wt=0,re=0}G!==null?(Pt=G.x,ne=G.y,Fe=G.z):(Pt=0,ne=0,Fe=0);let be=lt.convert(U.format),hn=lt.convert(U.type),Rt;U.isData3DTexture?(Ot.setTexture3D(U,0),Rt=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),Rt=B.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),Rt=B.TEXTURE_2D),it.activeTexture(B.TEXTURE0),it.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),it.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),it.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let Mn=it.getParameter(B.UNPACK_ROW_LENGTH),pe=it.getParameter(B.UNPACK_IMAGE_HEIGHT),_s=it.getParameter(B.UNPACK_SKIP_PIXELS),un=it.getParameter(B.UNPACK_SKIP_ROWS),Ha=it.getParameter(B.UNPACK_SKIP_IMAGES);it.pixelStorei(B.UNPACK_ROW_LENGTH,Te.width),it.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te.height),it.pixelStorei(B.UNPACK_SKIP_PIXELS,Nt),it.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),it.pixelStorei(B.UNPACK_SKIP_IMAGES,re);let Zi=A.isDataArrayTexture||A.isData3DTexture,ys=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let de=Ct.get(A),Qe=Ct.get(U),ei=Ct.get(de.__renderTarget),Re=Ct.get(Qe.__renderTarget);it.bindFramebuffer(B.READ_FRAMEBUFFER,ei.__webglFramebuffer),it.bindFramebuffer(B.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ze=0;Ze<wt;Ze++)Zi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,W,re+Ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,mt,Fe+Ze)),B.blitFramebuffer(Nt,Wt,Nt+At,Wt+gt,Pt,ne,Pt+At,ne+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);it.bindFramebuffer(B.READ_FRAMEBUFFER,null),it.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ct.has(A)){let de=Ct.get(A),Qe=Ct.get(U);it.bindFramebuffer(B.READ_FRAMEBUFFER,F),it.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ei=0;ei<wt;ei++)Zi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.__webglTexture,W,re+ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,W),ys?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,mt,Fe+ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qe.__webglTexture,mt),W!==0?B.blitFramebuffer(Nt,Wt,Nt+At,Wt+gt,Pt,ne,Pt+At,ne+gt,B.COLOR_BUFFER_BIT,B.NEAREST):ys?B.copyTexSubImage3D(Rt,mt,Pt,ne,Fe+ei,Nt,Wt,At,gt):B.copyTexSubImage2D(Rt,mt,Pt,ne,Nt,Wt,At,gt);it.bindFramebuffer(B.READ_FRAMEBUFFER,null),it.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ys?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Rt,mt,Pt,ne,Fe,At,gt,wt,be,hn,Te.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,mt,Pt,ne,Fe,Te.width,Te.height,wt,be,Te.data):B.texSubImage3D(Rt,mt,Pt,ne,Fe,At,gt,wt,be,hn,Te):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Pt,ne,At,gt,be,hn,Te.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Pt,ne,Te.width,Te.height,be,Te.data):B.texSubImage2D(B.TEXTURE_2D,mt,Pt,ne,At,gt,be,hn,Te);it.pixelStorei(B.UNPACK_ROW_LENGTH,Mn),it.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),it.pixelStorei(B.UNPACK_SKIP_PIXELS,_s),it.pixelStorei(B.UNPACK_SKIP_ROWS,un),it.pixelStorei(B.UNPACK_SKIP_IMAGES,Ha),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),it.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Ot.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ot.setTextureCube(A,0):A.isData3DTexture?Ot.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ot.setTexture2DArray(A,0):Ot.setTexture2D(A,0),it.unbindTexture()},this.resetState=function(){z=0,k=0,Y=null,it.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Xl=class extends $t{constructor(t,e={}){super(t),this.isWater=!0;let n=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new D(.70707,.70707,0),d=new ut(e.sunColor!==void 0?e.sunColor:16777215),u=new ut(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new D(0,0,0),m=e.distortionScale!==void 0?e.distortionScale:20,_=e.side!==void 0?e.side:_i,g=e.fog!==void 0?e.fog:!1,p=new Fn,v=new D,w=new D,M=new D,T=new te,y=new D(0,0,-1),x=new he,b=new D,R=new D,S=new he,I=new te,L=new $e,P=new xe(s,r,{type:Se}),F={name:"MirrorShader",uniforms:Mi.merge([_t.fog,_t.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new te},sunColor:{value:new ut(8355711)},sunDirection:{value:new D(.70707,.70707,0)},eye:{value:new D},waterColor:{value:new ut(5592405)}}]),vertexShader:`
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
				}`},O=new ue({name:F.name,uniforms:Mi.clone(F.uniforms),vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,transparent:o<1,lights:!0,side:_,fog:g});O.uniforms.mirrorSampler.value=P.texture,O.uniforms.textureMatrix.value=I,O.uniforms.alpha.value=o,O.uniforms.time.value=l,O.uniforms.normalSampler.value=c,O.uniforms.sunColor.value=d,O.uniforms.waterColor.value=u,O.uniforms.sunDirection.value=h,O.uniforms.distortionScale.value=m,O.uniforms.eye.value=f,n.material=O,n.onBeforeRender=function(z,k,Y){if(w.setFromMatrixPosition(n.matrixWorld),M.setFromMatrixPosition(Y.matrixWorld),T.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(T),b.subVectors(w,M),b.dot(v)>0)return;b.reflect(v).negate(),b.add(w),T.extractRotation(Y.matrixWorld),y.set(0,0,-1),y.applyMatrix4(T),y.add(M),R.subVectors(w,y),R.reflect(v).negate(),R.add(w),L.position.copy(b),L.up.set(0,1,0),L.up.applyMatrix4(T),L.up.reflect(v),L.lookAt(R),L.far=Y.far,L.updateMatrixWorld(),L.projectionMatrix.copy(Y.projectionMatrix),I.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.multiply(L.projectionMatrix),I.multiply(L.matrixWorldInverse),p.setFromNormalAndCoplanarPoint(v,w),p.applyMatrix4(L.matrixWorldInverse),x.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let V=L.projectionMatrix;S.x=(Math.sign(x.x)+V.elements[8])/V.elements[0],S.y=(Math.sign(x.y)+V.elements[9])/V.elements[5],S.z=-1,S.w=(1+V.elements[10])/V.elements[14],x.multiplyScalar(2/x.dot(S)),V.elements[2]=x.x,V.elements[6]=x.y,V.elements[10]=x.z+1-a,V.elements[14]=x.w,f.setFromMatrixPosition(Y.matrixWorld);let K=z.getRenderTarget(),nt=z.xr.enabled,yt=z.shadowMap.autoUpdate;n.visible=!1,z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(P),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(k,L),n.visible=!0,z.xr.enabled=nt,z.shadowMap.autoUpdate=yt,z.setRenderTarget(K);let Ut=Y.viewport;Ut!==void 0&&z.state.viewport(Ut)},this.dispose=()=>{super.dispose(),P.dispose(),n.material.dispose()}}};var Gs={};dm(Gs,{R:()=>ln,ROAD_W:()=>Be,Rp:()=>ks,SEG:()=>zs,autumn:()=>Hi,clamp:()=>Kf,drive:()=>hs,groveNoise:()=>La,hash:()=>Ae,height:()=>vn,info:()=>ou,lake:()=>ep,lakesNear:()=>Gi,lerp:()=>cs,mount:()=>Ei,place:()=>np,placesNear:()=>En,regionName:()=>Hs,roadGrade:()=>au,roadH:()=>wi,smooth:()=>Kt,snowLine:()=>lu,treeDensity:()=>Cr,treeLine:()=>us});var ry=.5*(Math.sqrt(3)-1),Pa=(3-Math.sqrt(3))/6,Tr=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]),kn=new Uint8Array(512),ql=new Uint8Array(512);function ay(i){let t=i*2654435761>>>0,e=()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}for(let s=0;s<512;s++)kn[s]=n[s&255],ql[s]=kn[s]&7}ay(7);function _e(i,t){let e=(i+t)*ry,n=Math.floor(i+e),s=Math.floor(t+e),r=(n+s)*Pa,a=i-n+r,o=t-s+r,l=a>o?1:0,c=1-l,h=a-l+Pa,d=o-c+Pa,u=a-1+2*Pa,f=o-1+2*Pa,m=n&255,_=s&255,g=0,p,v;return p=.5-a*a-o*o,p>0&&(v=ql[m+kn[_]]*2,p*=p,g+=p*p*(Tr[v]*a+Tr[v+1]*o)),p=.5-h*h-d*d,p>0&&(v=ql[m+l+kn[_+c]]*2,p*=p,g+=p*p*(Tr[v]*h+Tr[v+1]*d)),p=.5-u*u-f*f,p>0&&(v=ql[m+1+kn[_+1]]*2,p*=p,g+=p*p*(Tr[v]*u+Tr[v+1]*f)),70*g}function Yl(i,t,e=5,n=2.03,s=.5){let r=1,a=1,o=0,l=0;for(let c=0;c<e;c++)o+=r*_e(i*a+c*17.3,t*a-c*9.1),l+=r,r*=s,a*=n;return o/l}function nu(i,t,e=6){let n=.5,s=1,r=0,a=1,o=0;for(let l=0;l<e;l++){let c=_e(i*s+l*31.7,t*s+l*7.7),h=1.09-Math.sqrt(c*c+.0081);h*=h,h*=a,a=Math.min(1,h*2),r+=h*n,o+=n,n*=.5,s*=2.1}return r/o}var ls=(i,t=0)=>_e(i,t*13.37+.5),Kt=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},cs=(i,t,e)=>i+(t-i)*e,Kf=(i,t,e)=>Math.min(e,Math.max(t,i));function Ae(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function xn(i){let t=i*2654435761+1>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Ar=[0,0,0],Ia=new Float32Array(256);{let i=99991;for(let t=0;t<256;t++)i=Math.imul(i^i>>>13,1274126177)>>>0,Ia[t]=(i&65535)/65535,i+=7919*(t+1)}function oy(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=e&255,o=n&255,l=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=30*s*s*(s*(s-2)+1),d=30*r*r*(r*(r-2)+1),u=a+1&255,f=o+1&255,m=Ia[kn[a+kn[o]]],_=Ia[kn[u+kn[o]]],g=Ia[kn[a+kn[f]]],p=Ia[kn[u+kn[f]]],v=_-m,w=g-m,M=m-_-g+p;Ar[0]=m+v*l+w*c+M*l*c,Ar[1]=h*(v+M*c),Ar[2]=d*(w+M*l)}function jf(i,t,e=8){let n=0,s=1,r=0,a=0,o=0;for(let l=0;l<e;l++){oy(i,t),r+=Ar[1]*.62,a+=Ar[2]*.62,n+=s*Ar[0]/(1+r*r+a*a),o+=s,s*=.5;let c=(i*.8-t*.6)*2.02;t=(i*.6+t*.8)*2.02,i=c}return n/o*1.38}var Be=7.4,zs=650,Ei=i=>Kt(-.45,.55,ls(i/7e3,1)),Hi=i=>Kt(.1,.6,ls(i/3100+40,9)),ly=i=>.18+.82*Kt(.15,.8,Ei(i));function ln(i){return 190*ls(i/2300,2)+ly(i)*(34*Math.sin(i/150)+15*Math.sin(i/73+2)+4*ls(i/140,3))}var ks=i=>ln(i+.5)-ln(i-.5);function wi(i){let t=Ei(i);return 30+45*ls(i/3200,3)+t*(110+35*ls(i/1600,4))+3*ls(i/300,5)}var au=i=>wi(i+1)-wi(i-1),ru=900,iu=new Map,Qf=["Raven","Silver","Loon","Mirror","Cedar","Kestrel","Glass","Moose","Hollow","Fern","Granite","Otter","Echo","Quiet","Bluebell","Larch","Amber","Heron","Willow","Frost"];function ep(i){if(iu.has(i))return iu.get(i);let t=xn(i*7919+13),e=null;if(t()<.62&&i!==0){let n=i*ru+150+t()*600,s=55+t()*110,r=t()<.5?-1:1,a=s+55+t()*80;for(let l=0;l<8;l++){let c=ln(n)+r*a,h=1e9;for(let d=-s-80;d<=s+80;d+=10)h=Math.min(h,Math.hypot(ln(n+d)-c,d));if(h>s+50)break;a+=25}let o=1e9;for(let l=-s-170;l<=s+170;l+=10)o=Math.min(o,wi(n+l));e={k:i,zc:n,xc:ln(n)+r*a,rad:s,side:r,level:o-1.6-t()*2,name:Qf[(i*7+3&2147483647)%Qf.length]+" Lake",id:"L"+i}}return iu.set(i,e),e}function Gi(i,t){let e=[];for(let n=Math.floor((i-t)/ru)-1;n<=Math.floor((i+t)/ru)+1;n++){let s=ep(n);s&&Math.abs(s.zc-i)<t+s.rad&&e.push(s)}return e}var su=new Map,Rr=["Cedar","Juniper","Larch","Aspen","Granite","Silver","Raven","Elk","Wolf","Bear","Owl","Fern","Moss","Cinder","Frost","Amber","Echo","Lone","Bighorn","Marmot","Thistle","Copper","Wren","Spruce"],tp=["Bend","Ridge","Point","Overlook","Meadow","Basin","Narrows","Gap","Flats","Bluff","Knoll","Hollow"];function np(i){if(su.has(i))return su.get(i);let t=xn(i*104729+7),e=null,n=(i%4+4)%4,s=i*zs+325,r,a=t()<.5?-1:1;if(n===0)r="outpost",a=1;else if(n===2)r="camp",s+=(t()-.5)*200;else{r="view",s+=(t()-.5)*220;let f=Gi(s,300).find(m=>Math.abs(m.zc-s)<300);f&&(s=f.zc,a=f.side)}i===0&&(s=260);let o=ks(s),l=Math.hypot(o,1),c=1/l,h=-o/l,d=Be/2+(r==="outpost"?15:10),u=r==="outpost"?Rr[(i*5+11&2147483647)%Rr.length]+" Outpost":Rr[(i*13+5&2147483647)%Rr.length]+" "+(r==="camp"?"Camp":tp[(i*3+1&2147483647)%tp.length]);return e={k:i,id:"P"+i,type:r,side:a,z:s+h*a*d,x:ln(s)+c*a*d,rz:s,y:wi(s),name:u,yaw:Math.atan2(o,1),nx:c*a,nz:h*a,ob:Math.atan2(c*a,h*a),outpostIndex:r==="outpost"?i/4:null},su.set(i,e),e}function En(i,t){let e=[];for(let n=Math.floor((i-t)/zs)-1;n<=Math.floor((i+t)/zs)+1;n++){let s=np(n);Math.abs(s.rz-i)<t&&e.push(s)}return e}var ou={d:0,side:0,zr:0,base:0,lake:null,m:0,slopeHint:0};function vn(i,t,e=ou){let n=t;for(let v=0;v<2;v++){let w=ks(n),M=i-ln(n);n=n+(M*w+(t-n))/(1+w*w)}let s=i-ln(n),r=Math.hypot(s,t-n),a=wi(n),o=Ei(t),l=i+130*_e(i/900+5,t/900),c=t+130*_e(i/900,t/900-9),h=Yl(i/420,t/420,3)*30+Yl(i/95,t/95,4)*6,d=Kt(25,750,r)*(30+130*o),u=nu(l/1250+3,c/1250,e.far?3:5),f=jf(l/760,c/760,e.far?5:8)*.62+u*.55,m=nu(l/2600,c/2600,3),_=f*(.35+.95*m)*(90+640*o)*Kt(45,900,r),g=a+h*Kt(14,170,r)+d+_,p=cs(a-.3,g,Kt(Be/2+2,Be/2+36,r));e.lake=null;for(let v of Gi(t,260)){let w=Math.hypot(i-v.xc,t-v.zc)+16*_e(i/55,t/55);if(w<v.rad+130){let M=w<v.rad?v.level+.4-9*(1-(w/v.rad)**2):v.level+.4+(w-v.rad)*.05;p=cs(M,p,Kt(v.rad-2,v.rad+130,w)),w>=v.rad&&(p=Math.max(p,v.level+.25)),r<45&&(p=cs(a-.3,p,Kt(Be/2+2,Be/2+34,r))),w<v.rad+30&&(e.lake=v)}}for(let v of En(t,60)){let w=Math.hypot(i-v.x,t-v.z);w<34&&(p=cs(p,v.y-.2,1-Kt(16,34,w)))}return r<24&&(p=cs(a-.3,p,Kt(Be/2+1.7,Be/2+15,r))),e.d=r,e.side=Math.sign(s),e.zr=n,e.base=a,e.m=o,p}function hs(i,t,e=ou){let n=vn(i,t,e);return e.d<Be/2+1.6?cs(e.base+.06,Math.max(n,e.base-.22),Kt(Be/2,Be/2+1.6,e.d)):n}function Cr(i,t){return Kt(-.32,.02,Yl(i/300,t/300,3)+.1)*(.35+.65*Kt(-.55,.1,_e(i/48,t/48)))}var La=(i,t)=>_e(i/170+31,t/170-12)*.75+_e(i/38,t/38+4)*.25,lu=(i,t)=>430+60*_e(i/260,t/260)+25*_e(i/60,t/60),us=(i,t)=>345+40*_e(i/190,t/190)+14*_e(i/45,t/45);function Hs(i){let t=Ei(i),e=Hi(i),n=Math.floor(i/3e3),s=Rr[(n*17+3&2147483647)%Rr.length];return t>.7?s+" High Pass":t>.35?s+" Foothills":s+(e>.5?" Aspen Valley":" Pine Flats")}function Ti(i,t,e){let n=xn(e),s=new Float32Array(t*t);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i*t,c=a/i*t,h=Math.floor(l),d=Math.floor(c),u=l-h,f=c-d;u=u*u*(3-2*u),f=f*f*(3-2*f);let m=s[d%t*t+h%t],_=s[d%t*t+(h+1)%t],g=s[(d+1)%t*t+h%t],p=s[(d+1)%t*t+(h+1)%t];r[a*i+o]=m+(_-m)*u+(g+(p-g)*u-(m+(_-m)*u))*f}return r}function Vi(i,t,e,n,s=.5){let r=new Float32Array(i*i),a=1,o=0;for(let l=0;l<e;l++){let c=Ti(i,t<<l,n+l*101);for(let h=0;h<r.length;h++)r[h]+=c[h]*a;o+=a,a*=s}for(let l=0;l<r.length;l++)r[l]/=o;return r}function cu(i,t,e){let n=xn(e),s=[];for(let d=0;d<t;d++)s.push([n()*i,n()*i]);let r=new Float32Array(i*i),a=new Float32Array(i*i),o=Math.max(1,Math.floor(Math.sqrt(t/2))),l=i/o,c=Array.from({length:o*o},()=>[]);for(let d of s)c[Math.min(o-1,d[1]/l|0)*o+Math.min(o-1,d[0]/l|0)].push(d);let h=o<5?null:2;for(let d=0;d<i;d++)for(let u=0;u<i;u++){let f=1e9,m=1e9,_=u/l|0,g=d/l|0,p=v=>{let w=Math.abs(u-v[0]),M=Math.abs(d-v[1]);w=Math.min(w,i-w),M=Math.min(M,i-M);let T=w*w+M*M;T<f?(m=f,f=T):T<m&&(m=T)};if(h===null)for(let v of s)p(v);else for(let v=-h;v<=h;v++)for(let w=-h;w<=h;w++)for(let M of c[(g+v+o)%o*o+(_+w+o)%o])p(M);r[d*i+u]=Math.sqrt(f),a[d*i+u]=Math.sqrt(m)}return{f1:r,f2:a}}function Wi(i,t,e){let n=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=i[s*t+(r-1+t)%t],o=i[s*t+(r+1)%t],l=i[(s-1+t)%t*t+r],c=i[(s+1)%t*t+r],h=(a-o)*e,d=(l-c)*e,u=1,f=Math.hypot(h,d,u);h/=f,d/=f,u/=f;let m=(s*t+r)*4;n[m]=(h*.5+.5)*255,n[m+1]=(d*.5+.5)*255,n[m+2]=(u*.5+.5)*255,n[m+3]=255}return n}function Oe(i,t,e,n=8){let s=new Bn(i,t,t,Je);return s.wrapS=s.wrapT=Un,s.generateMipmaps=!0,s.minFilter=Pn,s.magFilter=ke,s.anisotropy=n,e&&(s.colorSpace=Ue),s.needsUpdate=!0,s}var ds=(i,t)=>{let e=new Uint8Array(t*t*4);for(let n=0;n<t*t;n++){let s=Math.max(0,Math.min(255,i[n]*255));e[n*4]=e[n*4+1]=e[n*4+2]=s,e[n*4+3]=255}return e};function ip(i=512){let t=Vi(i,4,5,11),e=Ti(i,128,12),n=Ti(i,256,13),s=cu(i,14,14),r=Vi(i,3,3,15),a=new Float32Array(i*i),o=new Uint8Array(i*i*4),l=new Float32Array(i*i),c=new Float32Array(i*i);for(let h=0;h<i*i;h++){let d=Math.max(0,1-(s.f2[h]-s.f1[h])/1.1)*(t[h]>.62?1:0),u=n[h]>.78?(n[h]-.78)*1.6:0,f=r[h]>.62?1:0;a[h]=e[h]*.5+n[h]*.5+u-d*1.5;let m=.13+t[h]*.06+n[h]*.05+u*.25-d*.07-f*.04;o[h*4]=m*255,o[h*4+1]=m*252,o[h*4+2]=m*246,o[h*4+3]=255,l[h]=.8+e[h]*.15-f*.22-u*.1,c[h]=1-d*.7-(1-n[h])*.15}return{map:Oe(o,i,!0),normalMap:Oe(Wi(a,i,2.2),i),roughnessMap:Oe(ds(l,i),i),aoMap:Oe(ds(c,i),i)}}function sp(i=512){let t=Vi(i,16,5,21),e=Ti(i,192,22),n=cu(i,120,23),s=new Float32Array(i*i),r=new Float32Array(i*i),a=new Float32Array(i*i);for(let o=0;o<i*i;o++){let l=Math.max(0,1-n.f1[o]/5);s[o]=t[o]*.7+e[o]*.3+l*.4,r[o]=.93+e[o]*.07-l*.06,a[o]=.75+s[o]*.25}return{normalMap:Oe(Wi(s,i,2),i),roughnessMap:Oe(ds(r,i),i),aoMap:Oe(ds(a,i),i)}}function cy(i,t){let e=xn(t),n=new Float32Array(i*i);for(let s=0;s<i*i/34;s++){let r=(2+Math.pow(e(),3)*9)*i/512,a=e()*i,o=e()*i,l=e()*3.14,c=.6+e()*.4,h=.35+e()*.65,d=Math.cos(l),u=Math.sin(l),f=Math.ceil(r);for(let m=-f;m<=f;m++)for(let _=-f;_<=f;_++){let g=(_*d+m*u)/r,p=(-_*u+m*d)/(r*c),v=g*g*g*g+p*p*p*p+g*g*p*p;if(v>1)continue;let w=(((o|0)+m)%i+i)%i*i+(((a|0)+_)%i+i)%i;n[w]=h*(.55+.45*Math.sqrt(1-v))}}return n}function rp(i=512){let t=h=>{let d=Float32Array.from(h).sort(),u=d[d.length*.02|0],f=d[d.length*.98|0];return h.map(m=>Math.max(0,Math.min(1,(m-u)/(f-u))))},e=Vi(i,64,3,201,.75),n=Vi(i,8,6,202,.55),s=Vi(i,3,4,204),r=cy(i,203),a=t(e),o=t(n),l=t(s),c=new Uint8Array(i*i*4);for(let h=0;h<i*i;h++)c[h*4]=a[h]*255,c[h*4+1]=o[h]*255,c[h*4+2]=r[h]*255,c[h*4+3]=l[h]*255;return Oe(c,i)}function ap(i=256){let t=Vi(i,5,7,31,.6),e=cu(i,26,32),n=Ti(i,96,33),s=new Float32Array(i*i),r=new Uint8Array(i*i*4),a=new Float32Array(i*i),o=new Float32Array(i*i);for(let l=0;l<i*i;l++){let c=Math.max(0,1-(e.f2[l]-e.f1[l])/2.5)*(t[l]>.5?1:.25);s[l]=t[l]*1.3+n[l]*.25-c*.12;let h=.26+t[l]*.24-c*.03,d=n[l]>.78?.08:0;r[l*4]=(h+d*.6)*255,r[l*4+1]=(h*.97+d)*255,r[l*4+2]=h*.92*255,r[l*4+3]=255,a[l]=.75+n[l]*.2,o[l]=1-c*.3}return{map:Oe(r,i,!0),normalMap:Oe(Wi(s,i,4),i),roughnessMap:Oe(ds(a,i),i),aoMap:Oe(ds(o,i),i)}}function op(i=256){let t=new Float32Array(i*i),e=Vi(i,8,4,41),n=Ti(i,32,42),s=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=r*i+a,l=n[(r>>3)%i*i+a];t[o]=Math.pow(Math.abs(Math.sin(a/i*Math.PI*14+l*6)),.5)*.7+e[o]*.4;let c=.28+t[o]*.2;s[o*4]=c*255,s[o*4+1]=c*210,s[o*4+2]=c*170,s[o*4+3]=255}return{map:Oe(s,i,!0),normalMap:Oe(Wi(t,i,5),i)}}function lp(i=256){let t=Ti(i,64,51),e=Ti(i,24,52),n=new Float32Array(i*i);for(let s=0;s<i*i;s++)n[s]=t[s]*.7+e[s]*.3;return Oe(Wi(n,i,.6),i)}function cp(i=256){let t=new Float32Array(i*i),e=Ti(i,64,61),n=new Float32Array(i*i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=s*i+r,o=r%32/32,l=s/i,c=Math.floor(r/32)%2*.5,h=(l*4+c)%1,d=o<.18||h<.12||Math.abs(l-.5)<.04?0:1;t[a]=d*.8+e[a]*.2,n[a]=.55+d*.45}return{normalMap:Oe(Wi(t,i,6),i),aoMap:Oe(ds(n,i),i)}}function hp(i=256){let t=new Uint8Array(i*i*4),e=new Float32Array(i*i),n=new Float32Array(i*i),s=Ti(i,128,71);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=r*i+a,l=a%32,c=r%32,h=l<2||c<2,d=l%8===4,u=h?.75:d?.55:.05+s[o]*.05;t[o*4]=u*180,t[o*4+1]=u*200,t[o*4+2]=(h?.75:u+.12)*255,t[o*4+3]=255,e[o]=h?0:1,n[o]=h?.6:.15+s[o]*.1}return{map:Oe(t,i,!0),normalMap:Oe(Wi(e,i,1.5),i),roughnessMap:Oe(ds(n,i),i)}}function up(i=256){let t=Vi(i,8,5,81,.55);return Oe(Wi(t,i,9),i)}function dp(i=128){let t=new Float32Array(i*i);for(let e=0;e<i;e++)for(let n=0;n<i;n++)t[e*i+n]=Math.sin(n*1.6)*Math.sin(e*1.6)*.5+.5;return Oe(Wi(t,i,1.2),i)}function fp(i=64,t=2){let e=new Uint8Array(i*i*4);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=Math.hypot(r-i/2+.5,s-i/2+.5)/(i/2),o=Math.max(0,1-a),l=(s*i+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=Math.pow(o,t)*255}let n=new Bn(e,i,i,Je);return n.needsUpdate=!0,n.generateMipmaps=!0,n.minFilter=Pn,n}function pp(i=128){let t=new Uint8Array(i*i*4);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/i-.5)*2,a=(n/i-.5)*2,o=Math.pow(Math.pow(Math.abs(r),4)+Math.pow(Math.abs(a),4),.25),l=Math.max(0,1-o),c=(n*i+s)*4;t[c]=t[c+1]=t[c+2]=0,t[c+3]=Math.min(255,Math.pow(l,.8)*330)}let e=new Bn(t,i,i,Je);return e.needsUpdate=!0,e}function hu(i,t,e,n,s){let r=new Uint8Array(t*e*4);for(let f=0;f<e;f++)r.set(i.subarray((e-1-f)*t*4,(e-f)*t*4),f*t*4);for(let f=0;f<r.length;f+=4)r[f+3]<12&&(r[f]=s[0],r[f+1]=s[1],r[f+2]=s[2]);let a=(f,m)=>{let _=0;for(let g=3;g<f.length;g+=4)f[g]*m>n*255&&_++;return _/(f.length/4)},o=a(r,1),l=[{data:r,width:t,height:e}],c=r,h=t,d=e;for(;h>1||d>1;){let f=Math.max(1,h>>1),m=Math.max(1,d>>1),_=new Uint8Array(f*m*4);for(let w=0;w<m;w++)for(let M=0;M<f;M++){let T=0,y=0,x=0,b=0,R=0;for(let I=0;I<2;I++)for(let L=0;L<2;L++){let P=(Math.min(d-1,w*2+I)*h+Math.min(h-1,M*2+L))*4,F=c[P+3]+1;T+=c[P]*F,y+=c[P+1]*F,x+=c[P+2]*F,b+=c[P+3],R+=F}let S=(w*f+M)*4;_[S]=T/R,_[S+1]=y/R,_[S+2]=x/R,_[S+3]=b/4}let g=new Uint8Array(_),p=.2,v=6;for(let w=0;w<12;w++){let M=(p+v)/2;a(_,M)<o?p=M:v=M}for(let w=3;w<g.length;w+=4)g[w]=Math.min(255,_[w]*v);l.push({data:g,width:f,height:m}),c=_,h=f,d=m}let u=new Bn(r,t,e,Je);return u.mipmaps=l,u.generateMipmaps=!1,u.minFilter=Pn,u.magFilter=ke,u.colorSpace=Ue,u.anisotropy=4,u.needsUpdate=!0,u}function uu(i,t){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.lineCap="round",n}var Zl=i=>`rgb(${i[0]|0},${i[1]|0},${i[2]|0})`,gp=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function hy(i=512){let t=uu(i,i),e=xn(17),n=i/2,s=[34,54,26],r=[60,88,38],a=[104,128,52],o=[84,64,46],l=(h,d,u,f,m,_)=>{let g=Math.hypot(u-h,f-d),p=(u-h)/g,v=(f-d)/g,w=g/1.7;for(let M=0;M<w;M++){let T=M/w,y=h+p*g*T,x=d+v*g*T;for(let b of[-1,1]){let R=Math.atan2(v,p)+b*(.75+e()*.35),S=m*(.7+e()*.45)*(1-T*.35);t.strokeStyle=Zl(gp(gp(s,r,e()),a,Math.max(0,_+T*.55-.35+e()*.15))),t.lineWidth=1.5+e()*.7,t.beginPath(),t.moveTo(y,x),t.lineTo(y+Math.cos(R)*S,x+Math.sin(R)*S),t.stroke()}}},c=[];for(let h=i-26,d=1;h>46;h-=11+e()*5,d=-d){let u=1-h/i,f=Math.sin(Math.min(1,u*1.7+.18)*Math.PI*.5)*Math.pow(1-u,.72),m=i*.52*f*(.78+e()*.3),_=-Math.PI/2+d*(1.05-u*.35+(e()-.5)*.16);c.push([n,h,n+Math.cos(_)*m,h+Math.sin(_)*m+m*.1,u])}for(let[h,d,u,f,m]of c){t.strokeStyle=Zl(o),t.lineWidth=2.2,t.beginPath(),t.moveTo(h,d),t.lineTo(u,f),t.stroke();let _=Math.hypot(u-h,f-d);if(_>60)for(let g=.35;g<.9;g+=.2)for(let p of[-1,1]){let v=Math.atan2(f-d,u-h)+p*.7,w=_*.22*(1.15-g),M=h+(u-h)*g,T=d+(f-d)*g;l(M,T,M+Math.cos(v)*w,T+Math.sin(v)*w,11,.45+m*.2)}l(h,d,u,f,13,.15+m*.2)}return t.strokeStyle=Zl(o),t.lineWidth=5,t.beginPath(),t.moveTo(n,i),t.lineTo(n,60),t.stroke(),l(n,i*.8,n,26,13,.2),hu(t.getImageData(0,0,i,i).data,i,i,.4,[58,76,40])}function xp(i=512,t=23,e=330,n=17){let s=uu(i,i),r=xn(t),a=i/2;s.strokeStyle="rgb(92,80,62)";let o=[];for(let l=0;l<15;l++){let c=r()*6.283,h=i*(.2+r()*.24);s.lineWidth=2.4,s.beginPath(),s.moveTo(a,a);let d=a+Math.cos(c)*h,u=a+Math.sin(c)*h;s.quadraticCurveTo(a+Math.cos(c+.4)*h*.5,a+Math.sin(c+.4)*h*.5,d,u),s.stroke(),o.push([d,u],[a+Math.cos(c)*h*.55,a+Math.sin(c)*h*.55])}for(let l=0;l<e;l++){let c=o[r()*o.length|0],h=Math.pow(r(),.7)*i*.16,d=r()*6.283,u=c[0]+Math.cos(d)*h,f=c[1]+Math.sin(d)*h;if(Math.hypot(u-a,f-a)>i*.47)continue;let m=n*(.6+r()*.6),_=.5+.5*(l/e)*(.7+r()*.5);s.save(),s.translate(u,f),s.rotate(r()*6.283),s.scale(1,.55+r()*.45),s.fillStyle=Zl([205*_,205*_,200*_]),s.beginPath(),s.moveTo(m*.75,0),s.quadraticCurveTo(m*.35,m*.75,-m*.5,m*.25),s.quadraticCurveTo(-m*.6,0,-m*.5,-m*.25),s.quadraticCurveTo(m*.35,-m*.75,m*.75,0),s.fill(),s.strokeStyle=`rgba(255,255,240,${.25*_})`,s.lineWidth=1,s.beginPath(),s.moveTo(-m*.5,0),s.lineTo(m*.7,0),s.stroke(),s.restore()}return hu(s.getImageData(0,0,i,i).data,i,i,.4,[150,150,145])}var Pr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),this.c.push(r[0],r[1],r[2]),this.p.length/3-1}geo(){let t=new le;return t.setAttribute("position",new Dt(this.p,3)),t.setAttribute("normal",new Dt(this.n,3)),t.setAttribute("uv",new Dt(this.u,2)),t.setAttribute("color",new Dt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},He=(i,t,e)=>new D(i,t,e);function vp(i,t,e,n,s,r,a=1){let o=new Pr,l=6;for(let c=0;c<=l;c++){let h=c/l,d=h*i,u=t+(e-t)*Math.pow(h,.8)+(c===0?t*.45:0),f=Math.sin(h*2.4)*s;for(let m=0;m<=n;m++){let _=m/n*6.2832,g=He(Math.cos(_),.05,Math.sin(_));o.v(He(f+g.x*u,d-.25,g.z*u),g,m/n*1,d*.22*a,r(h))}}for(let c=0;c<l;c++)for(let h=0;h<n;h++){let d=c*(n+1)+h;o.i.push(d,d+n+1,d+1,d+1,d+n+1,d+n+2)}return o.geo()}function du(i,t){let e=xn(i*97+5),n=new Pr,s=12.5,r=.82+e()*.4,a=t?.85:.4,o=t?5:7,l=1.1+e()*1.2,c=0;for(let d=l;d<s-.35;d+=a*(1-d/s*.45)){let u=(d-l)/(s-l),f=(2.55*Math.pow(1-u,.78)*r+.28)*(t?1.12:1);c+=1.1+e();let m=u>.85?4:o;for(let _=0;_<m;_++){if(e()<.07&&u<.8)continue;let g=c+_/m*6.2832+(e()-.5)*.5,p=f*(.72+e()*.42),v=Math.min(p*(t?1:.82),1.9)*.5+.1,w=He(Math.cos(g),0,Math.sin(g)),M=He(-w.z,0,w.x),T=-.3+u*.95+(e()-.5)*.18,y=d+(e()-.5)*a*.6,x=t?1:2,b=[],R=.85+e()*.3;for(let S=0;S<=x;S++){let I=S/x,L=p*I,P=y+Math.sin(T)*L-.16*p*I*I+(I>.6?.05*p:0);for(let F of[-1,0,1]){let O=w.clone().multiplyScalar(L*Math.cos(T)).addScaledVector(M,F*v);O.y=P-Math.abs(F)*v*.38;let z=He(O.x*.55/Math.max(f,.6),.62+u*.2,O.z*.55/Math.max(f,.6)).addScaledVector(M,F*.28).normalize(),k=Math.min(1,I*.8+Math.abs(F)*.25),Y=(.34+.66*k)*(.68+.32*u)*R;b.push(n.v(O,z,.5+F*.5,I,[Y,Y,Y*.98]))}}for(let S=0;S<x;S++)for(let I=0;I<2;I++){let L=S*3+I;n.i.push(b[L],b[L+1],b[L+3],b[L+1],b[L+4],b[L+3])}}}for(let d=0;d<3;d++){let u=d*1.047,f=He(Math.cos(u),0,Math.sin(u)),m=He(0,1,0),_=[1,1,1],g=.24,p=n.v(He(-f.x*g,s-1,-f.z*g),m,.2,.3,_),v=n.v(He(f.x*g,s-1,f.z*g),m,.8,.3,_),w=n.v(He(-f.x*g,s+.45,-f.z*g),m,.2,1,_),M=n.v(He(f.x*g,s+.45,f.z*g),m,.8,1,_);n.i.push(p,v,w,v,M,w)}let h=vp(s-.4,.23,.03,t?5:9,.05,d=>{let u=.75-d*.35;return[u*.62,u*.66,u*.7]});return{fol:n.geo(),trunk:h,H:s+.5,R:3.1}}function _p(i,t){let e=xn(i*131+9),n=new Pr,s=10.5,r=3.4,a=t?34:110,o=[];for(let c=0;c<7;c++){let h=c/6,d=e()*6.28;o.push([Math.cos(d)*.75*(1-h*.5),r+.9+h*5.4,Math.sin(d)*.75*(1-h*.5),1.55-Math.abs(h-.35)*.95])}for(let c=0;c<a;c++){let h=o[c%7],d=He(e()-.5,e()-.42,e()-.5).normalize(),u=h[3]*(.55+.45*Math.sqrt(e())),f=He(h[0]+d.x*u,h[1]+d.y*u*.95,h[2]+d.z*u),m=(t?1.25:.72)*(.75+e()*.5),_=He(e()-.5,(e()-.5)*.7,e()-.5).normalize(),g=He(e()-.5,e()+.3,e()-.5).cross(_).normalize(),p=He(f.x,(f.y-6.3)*.55,f.z).normalize(),v=He(p.x*.8,p.y*.7+.42,p.z*.8).normalize(),w=(.42+.58*Math.min(1,u/h[3]))*(.72+.28*(f.y-r)/6)*(.85+e()*.3),M=[w,w,w],T=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([y,x])=>n.v(f.clone().addScaledVector(_,y*m).addScaledVector(g,x*m),v,y*.5+.5,x*.5+.5,M));n.i.push(T[0],T[1],T[2],T[1],T[3],T[2])}let l=vp(s-1.2,.15,.03,t?5:8,.16,c=>[1,1,1],1.4);return{fol:n.geo(),trunk:l,H:s,R:2.7}}function yp(i){let t=xn(i*53+3),e=new Pr;for(let n=0;n<22;n++){let s=t()*6.28,r=Math.sqrt(t())*.65,a=He(Math.cos(s)*r,.18+t()*.6*(1-r*.7),Math.sin(s)*r),o=.3+t()*.16,l=He(Math.cos(s*3.1),(t()-.5)*.5,Math.sin(s*3.1)).normalize(),c=He((t()-.5)*.8,1,(t()-.5)*.8).cross(l).cross(l).negate().normalize(),h=He(a.x,.7,a.z).normalize(),d=(.4+.6*Math.min(1,a.y/.7))*(.85+t()*.3),u=[d,d,d],f=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([m,_])=>e.v(a.clone().addScaledVector(l,m*o).addScaledVector(c,_*o),h,m*.5+.5,_*.5+.5,u));e.i.push(f[0],f[1],f[2],f[1],f[3],f[2])}return e.geo()}function uy(i=256){let t=uu(i,i),e=xn(77);t.fillStyle="rgb(196,192,176)",t.fillRect(0,0,i,i);for(let s=0;s<2600;s++){let r=170+e()*50;t.fillStyle=`rgba(${r},${r-4},${r-20},.35)`,t.fillRect(e()*i,e()*i,10+e()*30,1+e()*2)}for(let s=0;s<46;s++){t.fillStyle=`rgba(38,34,30,${.5+e()*.45})`;let r=e()*i,a=e()*i;t.beginPath(),t.ellipse(r,a,5+e()*22,1+e()*2.6,(e()-.5)*.2,0,7),t.fill()}let n=new Oi(t.canvas);return n.wrapS=n.wrapT=Un,n.colorSpace=Ue,n.anisotropy=4,n}var Mp=i=>({frond:hy(i),leaf:xp(i),shrub:xp(i>>1,41,260,11),aspenBark:uy()});function bp(i,t,e,n){let o=new Fi,l=e.R,c=e.H;for(let[p,v,w]of t)o.add(new $t(p,new Sn({map:v,vertexColors:!0,alphaTest:.35,side:Le})));let h=new ci(-l,l,c,-.3,.1,40);h.position.set(0,0,20);let d=new xe(256*2,512*2,{type:nn}),u=new ut;i.getClearColor(u);let f=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(d),i.clear(),i.render(o,h);let m=new Float32Array(256*2*512*2*4);i.readRenderTargetPixels(d,0,0,256*2,512*2,m),i.setRenderTarget(null),i.setClearColor(u,f),d.dispose();let _=new Uint8Array(256*512*4),g=p=>Math.min(255,255*(p<.0031308?p*12.92:1.055*Math.pow(p,1/2.4)-.055));for(let p=0;p<512;p++)for(let v=0;v<256;v++){let w=0,M=0,T=0,y=0;for(let b=0;b<2;b++)for(let R=0;R<2;R++){let S=((p*2+b)*256*2+v*2+R)*4;m[S+3]>.01&&(w+=m[S],M+=m[S+1],T+=m[S+2],y++)}let x=((511-p)*256+v)*4;y&&(_[x]=g(w/y),_[x+1]=g(M/y),_[x+2]=g(T/y),_[x+3]=y/4*255)}return hu(_,256,512,.4,n)}var fu=`
vec3 grassAlbedo( float n1, float n2, float dry, float forest ) {
  vec3 g = mix( vec3( 0.036, 0.066, 0.010 ), vec3( 0.088, 0.120, 0.022 ), clamp( n1 * 0.9 + n2 * 0.5 - 0.2, 0.0, 1.0 ) );
  g = mix( g, vec3( 0.185, 0.140, 0.062 ), clamp( dry * ( 0.45 + n2 * 1.1 ), 0.0, 0.92 ) );
  return mix( g, vec3( 0.045, 0.058, 0.018 ), forest * 0.6 );
}`;function pu(i,t,e,n,s,r,a,o){let l=us(i,t),c=lu(i,t),h=Cr(i,t),d=Be/2,u=1-Kt(l-60,l+5,e),f=h*u*Kt(d+3,d+12,n.d),m=Math.min(1,Math.max(0,.04+.5*_e(i/170,t/170)+.22*_e(i/31,t/31)+Hi(t)*.3+Kt(l-90,l+30,e)*.35)),_=n.d<d+5?1-Kt(d+1.3,d+3.6+_e(i/5,t/5)*.9,n.d):0,g=0;for(let p of En(t,40)){let v=Math.hypot(p.x-i,p.z-t);v<22&&(_=Math.max(_,1-Kt(11,19+_e(i/7,t/7)*3,v)))}n.lake&&(g=1-Kt(.25,1.5,e-n.lake.level)),r[o*4]=f,r[o*4+1]=m,r[o*4+2]=_,r[o*4+3]=g,a[o*4]=(e-c)/100,a[o*4+2]=(e-l)/100,a[o*4+3]=f*(1-Kt(.75,1,s))}var In=256,$l=class{constructor(t,e,n){this.data=new Float32Array(In*In*4),this.tex=new Bn(this.data,In,In,Je,nn),this.tex.wrapS=this.tex.wrapT=Un,this.tex.minFilter=this.tex.magFilter=Pe,this.tex.needsUpdate=!0,this.cx=null,this.cz=null,this.I={},this.meshes=[];let s=[[36,e.grass*.36,.36,.01,6],[96,e.grass*.34,.46,.018,7],[214,e.grass*.3,.6,.04,8]];s.push([70,e.grass*.06,.34,.006,0]),s.forEach(([r,a,o,l,c],h)=>{let d=new va,u=[],f=[],m=[],_=[],g=[.17,.34,.62,0][h],p=h===3;if(p)for(let x=0;x<4;x++){let b=x*1.7+.4,R=.05+x*.05,S=Math.cos(b)*R,I=Math.sin(b)*R,L=o*(.7+Ae(x,77)*.6),P=u.length/3;u.push(S-.004,0,I,S+.004,0,I,S,L,I),f.push(0,1,0,0,1,0,0,1,0),m.push(.5,0,.5,0,.5,.6),_.push(P,P+1,P+2);let F=u.length/3,O=Math.cos(b*3)*.4,z=Math.sin(b*3)*.4;u.push(S,L+.004,I),f.push(O,1,z),m.push(3,1);for(let k=0;k<7;k++){let Y=k/7*6.283,V=.021;u.push(S+Math.cos(Y)*V,L+(Math.cos(Y)*O+Math.sin(Y)*z)*-V+.006,I+Math.sin(Y)*V),f.push(O,1,z),m.push(2,1),_.push(F,F+1+k,F+1+(k+1)%7)}}for(let x=0;x<c;x++){let b=Ae(x,h*7+1)*6.283,R=Math.sqrt(Ae(x,h*7+2))*g,S=Math.cos(b)*R,I=Math.sin(b)*R,L=Ae(x,h*7+3)*6.283,P=o*(.55+Ae(x,h*7+4)*.75),F=P*(.2+Ae(x,h*7+5)*.65),O=l*(.8+Ae(x,9)*.5),z=u.length/3,k=Math.cos(L),Y=Math.sin(L);for(let[K,nt]of h===0?[[0,1],[.4,.85],[.75,.5],[1,0]]:[[0,1],[.55,.75],[1,0]]){let yt=P*(K-.12*K*K),Ut=F*K*K;for(let J of nt?[-1,1]:[0])u.push(S+k*O*nt*J-Y*Ut,yt,I+Y*O*nt*J+k*Ut),f.push(-Y*.35+k*J*.25,1,k*.35+Y*J*.25),m.push(Ae(x,6),K)}let V=h===0?3:2;for(let K=0;K<V;K++){let nt=z+K*2;K<V-1?_.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2):_.push(nt,nt+1,nt+2)}}d.setAttribute("position",new Dt(u,3)),d.setAttribute("normal",new Dt(f,3)),d.setAttribute("uv",new Dt(m,2)),d.setIndex(_);let v=Math.round(a),w=new Float32Array(v*4);for(let x=0;x<v;x++)w[x*4]=Ae(x,h+40),w[x*4+1]=Ae(x,h+50),w[x*4+2]=Ae(x,h+60),w[x*4+3]=Ae(x,h+70);d.setAttribute("aO",new oi(w,4)),d.instanceCount=v;let M=h===0||p?0:s[h-1][0]*.5,T=new Yt({roughness:.75,side:Le,envMapIntensity:1});T.name="grass"+h,T.defines={USE_UV:""},T.onBeforeCompile=x=>{x.uniforms.tH={value:this.tex},x.uniforms.tG={value:n},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
          attribute vec4 aO; uniform sampler2D tH; uniform sampler2D tG; uniform float uTime; uniform float uWind; varying vec4 vGr; ${fu}
          vec4 hAt( ivec2 c ) { return texelFetch( tH, ( c % ${In} + ${In} ) % ${In}, 0 ); }`).replace("#include <begin_vertex>",`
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
          ${p?"keep *= smoothstep( 0.50, 0.62, nB.a * 0.7 + nB.g * 0.5 - hm.a * 0.4 );":""}
          keep *= 1.0 - smoothstep( BOX * 0.38, BOX * 0.5, gd );
          ${M?`keep *= smoothstep( ${(M*.72).toFixed(1)}, ${M.toFixed(1)}, gd );`:""}
          float sz = keep * ( 0.55 + 0.75 * aO.w ) * ( 0.6 + 0.75 * nB.a ) * mix( 0.65, 1.0, dens );
          float ca = cos( aO.z * 40.0 ), sa = sin( aO.z * 40.0 );
          vec3 lp = vec3( position.x * ca - position.z * sa, position.y, position.x * sa + position.z * ca ) * vec3( mix( 1.0, sz, 0.5 ) * step( 0.02, keep ), sz, mix( 1.0, sz, 0.5 ) * step( 0.02, keep ) );
          float gust = sin( uTime * 1.6 + gp.x * 0.21 + gp.y * 0.13 ) * 0.6 + sin( uTime * 3.7 + gp.x * 0.7 - gp.y * 0.5 ) * 0.3 + 0.35;
          lp.xz += vec2( 0.8, 0.5 ) * gust * uWind * uv.y * uv.y * 0.11 * sz;
          vec3 transformed = vec3( gp.x + lp.x, hm.r + dot( grad, lp.xz ) - 0.03 + lp.y, gp.y + lp.z );
          vGr.rgb = grassAlbedo( nB.g, nA.r, hm.b, hm.a ) * ( 0.8 + 0.45 * uv.x ) * mix( vec3( 0.42, 0.40, 0.36 ), vec3( 1.32, 1.28, 1.12 ), uv.y ); vGr.a = uv.y;
          ${p?"keep = 1.0; if ( uv.x > 1.5 ) { vec3 fc = aO.w < 0.4 ? vec3( 0.75, 0.74, 0.68 ) : aO.w < 0.7 ? vec3( 0.80, 0.55, 0.03 ) : vec3( 0.30, 0.13, 0.55 ); vGr.rgb = uv.x > 2.5 ? mix( vec3( 0.55, 0.32, 0.02 ), fc, 0.2 ) : fc; }":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal = normalize( vec3( objectNormal.x, 1.1, objectNormal.z ) );`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vGr;`).replace("#include <color_fragment>","diffuseColor.rgb = vGr.rgb;").replace("#include <normal_fragment_begin>",Vt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Da(T,14213216,.55,0);let y=new $t(d,T);y.frustumCulled=!1,y.receiveShadow=!0,t.add(y),this.meshes.push(y)})}sample(t,e){let n=(t%In+In)%In,s=(e%In+In)%In,r=(s*In+n)*4,a=this.I,o=vn(t,e,a),l=Be/2,c=us(t,e),h=Cr(t,e)*(1-Kt(c-60,c+5,o)),d=Kt(l+1.7,l+4.2+_e(t/5,e/5)*.9,a.d)*(1-h*.55)*(1-Kt(c-20,c+60,o));a.lake&&(d*=Kt(.35,1.3,o-a.lake.level));for(let f of En(e,40))d*=Kt(12,19,Math.hypot(f.x-t,f.z-e));let u=Math.min(1,Math.max(0,.04+.5*_e(t/170,e/170)+.22*_e(t/31,e/31)+Hi(e)*.3+Kt(c-90,c+30,o)*.35));this.data[r]=o,this.data[r+1]=d,this.data[r+2]=u,this.data[r+3]=h}update(t){let n=Math.floor(t.x/4)*4,s=Math.floor(t.z/4)*4;if(n===this.cx&&s===this.cz)return;let r=112,a=n-r,o=n+r,l=s-r,c=s+r,h=this.cx===null||Math.abs(n-this.cx)>=r||Math.abs(s-this.cz)>=r;for(let d=l;d<c;d++)for(let u=a;u<o;u++){if(!h&&u>=this.cx-r&&u<this.cx+r&&d>=this.cz-r&&d<this.cz+r){u=this.cx+r-1;continue}this.sample(u,d)}this.cx=n,this.cz=s,this.tex.needsUpdate=!0}},Jl=class{constructor(t,e,n){this.scene=t,this.mat=e,this.inner=n,this.mesh=null,this.gen=null,this.at=null}*build(t,e){let r=this.inner,a=401*84,o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*4),h=new Float32Array(a*4),d=new Float32Array(a),u={};for(let p=0;p<84;p++){let v=r*Math.pow(9200/r,p/83);for(let w=0;w<=400;w++){let M=p*401+w,T=w/400*6.283185,y=t+Math.cos(T)*v,x=e+Math.sin(T)*v;o[M*3]=y-t,o[M*3+2]=x-e,u.far=v>2200;let b=w===400?d[M-400]:vn(y,x,u);d[M]=b,o[M*3+1]=b-(p<6?(6-p)*4:0)-Math.max(0,v-6500)*.02,u.lake=null,pu(y,x,b,u,0,c,h,M),h[M*4+1]=1}yield}let f=[];for(let p=0;p<83;p++)for(let v=0;v<400;v++){let w=p*401+v,M=w+400+1;f.push(w,w+1,M,w+1,M+1,M)}let m=new le;m.setAttribute("position",new oe(o,3)),m.setAttribute("aA",new oe(c,4)),m.setAttribute("aG",new oe(h,4)),m.setIndex(f),yield,m.computeVertexNormals(),yield;let _=m.attributes.normal;for(let p=0;p<a;p++)h[p*4+3]*=1-Kt(.4,.62,1-_.getY(p));for(let p=0;p<84;p++){let v=p*401,w=v+400;_.setXYZ(w,_.getX(v),_.getY(v),_.getZ(v))}let g=new $t(m,this.mat);g.position.set(t,0,e),g.frustumCulled=!1,g.receiveShadow=!1,this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose()),this.mesh=g,this.scene.add(g)}update(t,e){!this.gen&&(!this.at||Math.hypot(t.x-this.at.x,t.z-this.at.z)>150)&&(this.at={x:Math.round(t.x/50)*50,z:Math.round(t.z/50)*50},this.gen=this.build(this.at.x,this.at.z));let n=performance.now();for(;this.gen&&performance.now()-n<e;)this.gen.next().done&&(this.gen=null);return this.gen||!this.mesh?1:0}};var ve={uTime:{value:0},uWind:{value:1},uSunDir:{value:new D(0,1,0)},uSunCol:{value:new ut(1,1,1)},uSSS:{value:1},uWet:{value:0},uMapN:{value:1},uMapR:{value:1},uMapA:{value:1},uTreeFar:{value:800},uForest:{value:new he(0,0,100,800)}},Kl={normal:[],rough:[],ao:[]};function Ir(i){return i.normalMap&&Kl.normal.push([i,i.normalMap]),i.roughnessMap&&Kl.rough.push([i,i.roughnessMap]),i.aoMap&&Kl.ao.push([i,i.aoMap]),i}function jl(i,t){ve[{normal:"uMapN",rough:"uMapR",ao:"uMapA"}[i]].value=t?1:0;for(let[e,n]of Kl[i])e[i==="normal"?"normalMap":i==="rough"?"roughnessMap":"aoMap"]=t?n:null,e.needsUpdate=!0}var dy=Vt.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \]([^;]*);/,(i,t)=>`{ float _sh = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]${t}; directLight.color *= _sh; if ( UNROLLED_LOOP_INDEX == 0 ) sssShadow = _sh; }`);function Da(i,t,e=1,n=0){let s=i.onBeforeCompile;return i.onBeforeCompile=r=>{Object.assign(r.uniforms,ve),r.uniforms.uSSSCol={value:new ut(t)},r.uniforms.uSSSk={value:e},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSSSCol; uniform float uSSS; uniform float uSSSk;`).replace("#include <lights_fragment_begin>",`float sssShadow = 1.0;
`+dy).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        }`)),s&&s(r)},i.customProgramCacheKey=()=>"sss"+n+e+i.name,i}function wp(i){let t=i.aniso,e=ip(i.tex),n=sp(i.tex),s=ap(256),r=op(256);for(let S of[e,n,s,r])for(let I in S)S[I].anisotropy=t;let a=new Yt({color:16777215,roughness:1});a.name="terrain";let o=rp(i.tex);o.anisotropy=t,a.onBeforeCompile=S=>{Object.assign(S.uniforms,ve,{tG:{value:o},tGN:{value:n.normalMap},tRN:{value:s.normalMap},tR:{value:s.map}}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aA; attribute vec4 aG; varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vA = aA; vG = aG; vWP = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vWN = normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vA; varying vec4 vG; varying vec3 vWP; varying vec3 vWN;
      uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tRN; uniform sampler2D tR; uniform float uMapN; uniform float uMapR; uniform float uMapA; uniform float uWet; uniform float uTreeFar;
      ${fu}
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
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gAO; reflectedLight.directDiffuse *= mix( 1.0, gAO, 0.35 ); reflectedLight.indirectSpecular *= 0.35 * gAO; reflectedLight.directSpecular *= 0.6;")};let l=Ir(new Yt({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,aoMap:e.aoMap,roughness:1,normalScale:new Et(.2,.2)}));l.onBeforeCompile=S=>{S.uniforms.uWet=ve.uWet,S.uniforms.tG={value:o},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix( roughnessFactor, 0.12 + roughnessFactor * 0.15, uWet );`)};let c=Mp(i.name==="low"?256:512),h=Vt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"),d=(S,I,L,P,F,O="")=>{let z=new Yt({map:S,vertexColors:!0,alphaTest:.4,side:Le,roughness:.72});return z.name=I,z.alphaToCoverage=i.msaa>0,z.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",h)},Da(z,L,P,F)},u=d(c.frond,"needle",12111968,.55,.004),f=d(c.leaf,"leaf",16769136,1.2,.012),m=d(c.shrub,"shrub",13164640,.9,.03),_=new Yt({map:c.aspenBark,roughness:.85,vertexColors:!0}),g=(S,I)=>{let L=new Yt({map:S,alphaTest:.4,side:Le,roughness:.9});return L.name="bb"+(I?1:0),L.alphaToCoverage=i.msaa>0,L.onBeforeCompile=P=>{Object.assign(P.uniforms,ve);let F="vec3 bip = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz; float bfd = distance( bip.xz, uForest.xy ), bon = step( uForest.z, bfd ) * step( bfd, uForest.w ); vec2 bdd = normalize( cameraPosition.xz - bip.xz + 1e-3 ); vec3 brt = vec3( bdd.y, 0.0, -bdd.x ) * ( fract( bip.x * 3.7 ) > 0.5 ? 1.0 : -1.0 );";P.vertexShader=P.vertexShader.replace("#include <beginnormal_vertex>",F+" vec3 objectNormal = normalize( brt * ( uv.x - 0.5 ) * 2.6 + vec3( bdd.x, 0.0, bdd.y ) * 0.55 + vec3( 0.0, 0.35 + uv.y * 0.6, 0.0 ) );").replace("#include <begin_vertex>","vec3 transformed = ( brt * position.x + vec3( 0.0, position.y, 0.0 ) ) * bon;").replace("#include <common>",`#include <common>
uniform vec4 uForest;`),P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",h).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.3; reflectedLight.directDiffuse *= 0.8;`)},L},p=Ir(new Yt({map:r.map,normalMap:r.normalMap,roughness:.95,vertexColors:!0})),v=new Yt({color:16777215,roughness:.9,vertexColors:!0});v.name="rock",v.onBeforeCompile=S=>{Object.assign(S.uniforms,ve,{tG:{value:o},tRN:{value:s.normalMap},tR:{value:s.map}}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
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
      }`).replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gWN, 0.0 ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vColor.r; reflectedLight.indirectSpecular *= 0.4 * vColor.r;")};let w=new Yt({color:662046,roughness:.04,metalness:0,envMapIntensity:1.2}),M=new Yt({color:7031347,roughness:.85,map:r.map,normalMap:r.normalMap}),T=new Yt({color:9080208,roughness:.35,metalness:.9}),y=new Yt({color:2369322,roughness:.5,metalness:.6}),x=new Yt({color:15328991,roughness:.6}),b=new Yt({color:16734751,roughness:.5}),R=new Yt({color:1118481,emissive:16767392,emissiveIntensity:3});return{terrain:a,road:l,needle:u,leafCard:f,shrub:m,aspenBark:_,billboard:g,ft:c,packed:o,uTreeFar:ve.uTreeFar,bark:p,rock:v,lakeFar:w,wood:M,metal:T,darkMetal:y,whitePaint:x,orange:b,glow:R,tex:{asphalt:e,ground:n,rock:s,bark:r}}}var Ap=new Float64Array(1),Ep=new Int32Array(Ap.buffer);function Ql(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let y of n)s+=y.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),d=0;for(let y of n){let x=y.itemSize;for(let b=0;b<r;b++)for(let R=0;R<x;R++){let S=Math.trunc(y.getComponent(b,R)*l+c)+0;h[b*s+d+R]=S===S?S:.5}d+=x}let u=1;for(;u<r*2;)u<<=1;let f=u-1,m=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(a),v=0;for(let y=0;y<a;y++){let x=e?e.getX(y):y,b=_[x];if(b===4294967295){let R=x*s,S=-2128831035;for(let L=0;L<s;L++)Ap[0]=h[R+L],S^=Ep[0]^Ep[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let I=S&f;for(;;){let L=m[I];if(L===4294967295){g[v]=x,b=v++,m[I]=x;break}let P=L*s,F=!0;for(let O=0;O<s;O++)if(h[P+O]!==h[R+O]){F=!1;break}if(F){b=_[L];break}I=I+1&f}_[x]=b}p[y]=b}let w=g.subarray(0,v),M=new Map,T=i.clone();for(let y in i.attributes)T.setAttribute(y,Tp(i.attributes[y],w,M));for(let y in i.morphAttributes)T.morphAttributes[y]=i.morphAttributes[y].map(x=>Tp(x,w,M));return T.setIndex(v>65535?new Cs(p.buffer,1):new Rs(p,1)),T}function Tp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function fy(i,t){let e=i.attributes.position,n=new Float32Array(e.count*3),s=new ut;for(let r=0;r<e.count;r++)t(e.getX(r),e.getY(r),e.getZ(r),s),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b;return i.setAttribute("color",new oe(n,3)),i}function Rp(i){let t=xn(Math.round(i*100)+3),e=[];for(let a=0;a<13;a++){let o=new D(t()*2-1,t()*1.6-.6,t()*2-1).normalize();e.push([o,.62+t()*.3])}let n=new fa(1,5);n.deleteAttribute("uv"),n.deleteAttribute("normal"),n=Ql(n,1e-4);let s=n.attributes.position,r=new D;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=0;for(let[c,h]of e){let d=r.dot(c);d>.05&&(o+=Math.pow(d/h,14))}o=Math.pow(o+1,-1/14),o*=1+_e(r.x*2.4+i,r.z*2.4+r.y*2)*.05+_e(r.x*7-i,r.y*7+r.z*5)*.018;let l=r.y*o*.78;l<-.3&&(l=-.3+(l+.3)*.2),s.setXYZ(a,r.x*o*1.1,l,r.z*o)}return n.computeVertexNormals(),n.setAttribute("uv",new Dt(new Float32Array(s.count*2),2)),fy(n,(a,o,l,c)=>{let h=.35+.65*Math.min(1,Math.max(0,(o+.22)/.55));c.setRGB(h,h,h)}),n}function sn(i,t,e,n,s,r,a,o=0){let l=new $t(new en(i,t,e),n);return l.position.set(s,r,a),l.rotation.y=o,l.castShadow=l.receiveShadow=!0,l}function Lr(i,t,e,n,s,r,a=10){let o=new $t(new pn(i,i,t,a),e);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function mu(i,t,e,n=3.2){let s=document.createElement("canvas");s.width=512,s.height=160;let r=s.getContext("2d");r.fillStyle="#1b1c1d",r.fillRect(0,0,512,160),r.fillStyle="#ff5a1f",r.fillRect(0,0,14,160),r.fillStyle="#ecebe6",r.font="300 58px Inter, Helvetica, Arial, sans-serif",r.fillText(i,36,78),r.fillStyle="#9a9a96",r.font='500 28px "IBM Plex Mono", monospace',r.fillText(t,38,128);let a=new Oi(s);a.colorSpace=Ue,a.anisotropy=8;let o=new ce,l=new $t(new an(n,n*160/512),new Yt({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:.012}));return l.position.set(0,1.9,.06),o.add(l),o.add(sn(n+.1,n*160/512+.1,.1,e.darkMetal,0,1.9,0)),o.add(Lr(.05,1.9,e.darkMetal,-n/2+.2,.95,-.02,6),Lr(.05,1.9,e.darkMetal,n/2-.2,.95,-.02,6)),o}function Cp(i,t){let e=new ce;e.add(sn(9,.35,6,t.whitePaint,0,4.4,0)),e.add(sn(9.05,.12,6.05,t.orange,0,4.18,0));for(let c of[-3.6,3.6])for(let h of[-2.2,2.2])e.add(Lr(.14,4.2,t.metal,c,2.1,h,8));let n=new $t(new an(7,.25),t.glow);n.rotation.x=Math.PI/2,n.position.set(0,4.2,0),e.add(n);for(let c of[-1.6,1.6])e.add(sn(.7,1.6,.5,t.whitePaint,c,.8,0)),e.add(sn(.72,.3,.52,t.orange,c,1.45,0));e.add(sn(9,.15,6,t.darkMetal,0,.07,0));let s=new Yt({color:5595242,roughness:.7,metalness:.2});e.add(sn(8,4,7,s,0,2,-9));let r=sn(8.6,.25,8.2,t.darkMetal,0,4.4,-9);r.rotation.x=.12,e.add(r),e.add(sn(4.2,3.2,.1,new Yt({color:2829616,roughness:.5,metalness:.5}),0,1.6,-5.45));let a=new $t(new an(1.4,.9),t.glow);a.position.set(3,2.4,-5.44),e.add(a);let o=mu(i.name.toUpperCase(),"FUEL \xB7 GARAGE \xB7 JOBS",t,4);o.position.set(-6,0,3),o.rotation.y=-.4,e.add(o);let l=new Ls(16765600,0,26,1.6);return l.position.set(0,3.8,0),e.add(l),e.userData.night=[l],e.userData.lamps=[n,a],e}function Pp(i,t){let e=new ce;for(let s=0;s<10;s++){let r=s/10*Math.PI*2,a=new $t(new Ps(.22),t.rock);a.position.set(Math.cos(r)*.75,.12,Math.sin(r)*.75-3),a.castShadow=!0,e.add(a)}e.add(sn(2,.08,.8,t.wood,4,.8,-3),sn(2,.06,.3,t.wood,4,.48,-3.6),sn(2,.06,.3,t.wood,4,.48,-2.4));for(let s of[3.2,4.8])e.add(sn(.08,.8,1.4,t.wood,s,.4,-3));let n=mu(i.name.toUpperCase(),"CAMPSITE \xB7 E TO CAMP",t,3.2);n.position.set(-2,0,3.5),n.rotation.y=-.3,e.add(n);for(let s=0;s<6;s++){let r=Lr(.12,1.2,t.wood,-3+s%3*.26,.12+Math.floor(s/3)*.23,-4,7);r.rotation.x=Math.PI/2,e.add(r)}return e}function Ip(i,t){let e=new ce,n=mu(i.name.toUpperCase(),"SCENIC VIEW \xB7 E PHOTO",t,3.2);n.position.set(0,0,3.5),e.add(n),e.add(sn(1.8,.07,.45,t.wood,0,.5,-4),sn(1.8,.4,.06,t.wood,0,.8,-3.78));for(let a of[-.8,.8])e.add(sn(.07,.5,.45,t.darkMetal,a,.25,-4));for(let a=-6;a<=6;a+=2)e.add(Lr(.05,1,t.darkMetal,a,.5,-7.5,6));let s=sn(12.2,.07,.07,t.darkMetal,0,1,-7.5);e.add(s),e.add(Lr(.06,1.1,t.darkMetal,2.5,.55,-6.5,6));let r=sn(.3,.25,.5,t.orange,2.5,1.2,-6.5);return e.add(r),e}var Tn=200,tc=class{constructor(t,e,n,s,r){this.scene=t,this.Q=r,this.cells=new Map,this.last=new D(1e9,0,0),this.dirty=!0,this.shadows=!0;let a=[du,du,_p];this.kinds=a.map((o,l)=>{let c=o(l+1,0),h=o(l+1,1),d=l===2,u=d?n.leafCard:n.needle,f=d?n.aspenBark:n.bark,m=bp(e,[[c.fol,d?s.leaf:s.frond],[c.trunk,f.map]],c,d?[130,130,120]:[40,52,30]),_=(y,x,b,R)=>{let S=new Ui(y,x,b);return S.count=0,S.frustumCulled=!1,S.castShadow=R,S.receiveShadow=!0,S.instanceColor=new oi(new Float32Array(b*3),3),t.add(S),S},g=(y,x,b,R)=>{let S=new Ui(x,b,1);return S.instanceMatrix=y.instanceMatrix,S.count=0,S.frustumCulled=!1,S.castShadow=R,S.receiveShadow=!0,t.add(S),S},p=r.treeHi,v=r.treeLo,w=_(c.fol,u,p,!0),M=_(h.fol,u,v,!0),T=new an(c.R*2,c.H+.3);return T.translate(0,(c.H-.3)/2,0),{sets:[w,M],extra:[g(w,c.trunk,f,!0),g(M,h.trunk,f,!0)],bbG:T,bbM:n.billboard(m,d)}})}buildCell(t,e){let n=t*Tn,s=e*Tn,r=this.Q.treeStep,a=t*73856093^e*19349663,o=[],l={},c=0;for(let u=s;u<s+Tn;u+=r)for(let f=n;f<n+Tn;f+=r){c++;let m=Ae(a+c,1),_=Ae(a+c,2),g=Ae(a+c,3),p=f+m*r,v=u+_*r,w=Cr(p,v);if(g>w)continue;let M=vn(p,v,l);if(l.d<Be/2+5.5+m*4||l.lake&&M<l.lake.level+1.3)continue;let T=us(p,v),y=1-Kt(T-60,T+5,M);if(g>w*y)continue;let x=vn(p+2.5,v,{})-M,b=vn(p,v+2.5,{})-M;if(Math.hypot(x,b)/2.5>.95-g*.35||En(v,50).some(nt=>Math.hypot(nt.x-p,nt.z-v)<23))continue;let S=Ae(a+c,4),I=Ae(a+c,5),L=S<.24?.35+I*.3:1,P=Kt(.15,.55,La(p,v)),F=I<P*(.85-Ei(v)*.45)*(.4+.6*y),O=(.72+S*.62)*L*(.55+.45*y),z=O*(.88+_*.3),k=Hi(v),Y=Math.min(1,Math.max(0,k*1.25+(m-.5)*.55)),V,K=.8+I*.42;if(F){let nt=[.23,.34,.075],yt=[.86,.5,.075],Ut=[.72,.24,.045],J=Math.max(0,Y-.82)*2.5;V=nt.map((ct,St)=>{let It=ct+(yt[St]-ct)*Y;return(It+(Ut[St]-It)*J)*K})}else V=[K*(.95+m*.18),K,K*(.82+_*.3)];o.push({x:p,y:M-.12,z:v,s:O,sy:z,a:m*6.283,k:F?2:_<.5?0:1,c:V,r:.32*O})}o.bb=[];let h=n+Tn/2,d=s+Tn/2;for(let u=0;u<3;u++){let f=o.filter(M=>M.k===u);if(!f.length)continue;let m=this.kinds[u],_=new Ui(m.bbG,m.bbM,f.length),g=_.instanceMatrix.array,p=new Float32Array(f.length*3),v=1e9,w=-1e9;f.forEach((M,T)=>{let y=T*16;g[y]=g[y+10]=M.s,g[y+5]=M.sy,g[y+12]=M.x-h,g[y+13]=M.y,g[y+14]=M.z-d,g[y+15]=1,p.set(M.c,T*3),v=Math.min(v,M.y),w=Math.max(w,M.y+16)}),_.instanceColor=new oi(p,3),_.position.set(h,0,d),_.boundingSphere=new Yn(new D(0,(v+w)/2,0),Math.hypot(Tn*.72,(w-v)/2+3)),this.scene.add(_),o.bb.push(_)}return o}update(t,e){let n=this.Q,s=Math.ceil(n.treeFar/Tn),r=Math.floor(t.x/Tn),a=Math.floor(t.z/Tn),o=performance.now();if(this.lcx!==r||this.lcz!==a||!this.jobs){this.lcx=r,this.lcz=a,this.jobs=[];for(let c=-s;c<=s;c++)for(let h=-s;h<=s;h++){let d=r+h+","+(a+c);this.cells.has(d)||this.jobs.push([h*h+c*c,d,r+h,a+c])}this.jobs.sort((c,h)=>h[0]-c[0]);for(let c of this.cells.keys()){let[h,d]=c.split(",").map(Number);if(Math.abs(h-r)>s+1||Math.abs(d-a)>s+1){for(let u of this.cells.get(c).bb)this.scene.remove(u),u.dispose();this.cells.delete(c)}}}for(;this.jobs.length&&performance.now()-o<e;){let c=this.jobs.pop();this.cells.set(c[1],this.buildCell(c[2],c[3])),this.dirty=!0}let l=performance.now();return(t.distanceTo(this.last)>7||this.dirty&&l-(this.lastT||0)>400)&&(this.lastT=l,this.last.copy(t),this.dirty=!1,this.sort(t)),this.jobs.length}sort(t){let e=this.Q,n=this.kinds.map(()=>[0,0]),s=e.lod0**2,r=e.lod1**2;ve.uForest.value.set(t.x,t.z,e.lod1,e.treeFar);let a=[...this.cells.entries()].map(([o,l])=>{let[c,h]=o.split(",").map(Number);return[Math.hypot((c+.5)*Tn-t.x,(h+.5)*Tn-t.z),l]}).filter(o=>o[0]<e.lod1+Tn*.72).sort((o,l)=>o[0]-l[0]);for(let[,o]of a)for(let l of o){let c=l.x-t.x,h=l.z-t.z,d=c*c+h*h;if(d>=r)continue;let u=d<s?0:1,f=this.kinds[l.k],m=n[l.k];for(;u<1&&m[u]>=f.sets[u].instanceMatrix.count;)u++;let _=f.sets[u],g=m[u];if(g>=_.instanceMatrix.count)continue;m[u]++;let p=_.instanceMatrix.array,v=g*16,w=Math.cos(l.a)*l.s,M=Math.sin(l.a)*l.s;p[v]=w,p[v+1]=0,p[v+2]=-M,p[v+8]=M,p[v+9]=0,p[v+10]=w,p[v+3]=0,p[v+4]=0,p[v+5]=l.sy,p[v+6]=0,p[v+7]=0,p[v+11]=0,p[v+12]=l.x,p[v+13]=l.y,p[v+14]=l.z,p[v+15]=1;let T=_.instanceColor.array;T[g*3]=l.c[0],T[g*3+1]=l.c[1],T[g*3+2]=l.c[2]}this.kinds.forEach((o,l)=>o.sets.forEach((c,h)=>{c.count=n[l][h],o.extra[h]&&(o.extra[h].count=n[l][h]);for(let d of[c.instanceMatrix,c.instanceColor])d.clearUpdateRanges(),d.addUpdateRange(0,n[l][h]*d.itemSize),d.needsUpdate=!0;c.visible=n[l][h]>0,o.extra[h]&&(o.extra[h].visible=c.visible)})),this.total=n}near(t,e,n){let s=Math.floor(t/Tn),r=Math.floor(e/Tn);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.cells.get(s+o+","+(r+a));if(l)for(let c of l){let h=c.x-t,d=c.z-e;h*h+d*d<36&&n(c.x,c.z,c.r)}}}};var Ln=200,ec=class{constructor(t,e,n,s){this.scene=t,this.mats=e,this.Q=n,this.chunks=new Map,this.roads=new Map,this.details=new Map,this.placeObjs=new Map,this.lakeObjs=new Map,this.queue=[],this.center=new D,this.geo={rocks:[0,1,2,3].map(r=>Rp(r*7.1+1)),bush:[1,2].map(yp)},this.forest=new tc(t,s,e,e.ft,n),this.grass=new $l(t,n,e.packed),this.horizon=new Jl(t,e.terrain,(n.ring+.05)*Ln),e.uTreeFar.value=n.treeFar,this.group=new ce,t.add(this.group),this.tmpI={}}lodFor(t){return t<=1?this.Q.seg:t<=3?50:34}buildTerrain(...t){let e=this.genTerrain(...t),n;do n=e.next();while(!n.done);return n.value}*genTerrain(t,e,n){let s=Ln/n,r=n+1,a=t*Ln,o=e*Ln,l=n+5,c=new Float32Array(l*l),h={},d=new Float32Array(l*l),u=new Array(l*l);for(let S=0;S<l;S++){S&7||(yield);for(let I=0;I<l;I++){let L=a+(I-2)*s,P=o+(S-2)*s,F=S*l+I;c[F]=vn(L,P,h),d[F]=h.d,u[F]=h.lake}}let f=4*r,m=r*r+f,_=new Float32Array(m*3),g=new Float32Array(m*3),p=new Float32Array(m*4),v=new Float32Array(m*4),w=new D,M={d:0,lake:null};for(let S=0;S<r;S++){S&7||(yield);for(let I=0;I<r;I++){let L=(S+2)*l+(I+2),P=S*r+I,F=a+I*s,O=o+S*s,z=c[L],k=d[L];w.set(c[L-1]-c[L+1],2*s,c[L-l]-c[L+l]).normalize();let Y=1-w.y;M.d=k,M.lake=u[L],pu(F,O,z,M,Y,p,v,P);let V=(c[L-2]+c[L+2]+c[L-2*l]+c[L+2*l])*.25;v[P*4+1]=Math.max(.45,Math.min(1.1,1+(z-V)*.12/s))*(1-p[P*4]*.4),_[P*3]=I*s,_[P*3+1]=z,_[P*3+2]=S*s,g[P*3]=w.x,g[P*3+1]=w.y,g[P*3+2]=w.z}}yield;let T=[];for(let S=0;S<n;S++)for(let I=0;I<n;I++){let L=S*r+I,P=L+1,F=L+r,O=F+1;T.push(L,F,P,P,F,O)}let y=[[...Array(r).keys()].map(S=>S),[...Array(r).keys()].map(S=>(r-1)*r+S),[...Array(r).keys()].map(S=>S*r),[...Array(r).keys()].map(S=>S*r+r-1)],x=r*r;y.forEach((S,I)=>{let L=x;for(let P of S)_.set([_[P*3],_[P*3+1]-6,_[P*3+2]],x*3),g.set(g.subarray(P*3,P*3+3),x*3),p.set(p.subarray(P*4,P*4+4),x*4),v.set(v.subarray(P*4,P*4+4),x*4),x++;for(let P=0;P<S.length-1;P++){let F=S[P],O=S[P+1],z=L+P,k=L+P+1;T.push(F,O,z,O,k,z,F,z,O,O,z,k)}});let b=new le;b.setAttribute("position",new oe(_,3)),b.setAttribute("normal",new oe(g,3)),b.setAttribute("aA",new oe(p,4)),b.setAttribute("aG",new oe(v,4)),b.setIndex(T),b.computeBoundingSphere();let R=new $t(b,this.mats.terrain);return R.position.set(a,0,o),R.receiveShadow=!0,R.castShadow=n>=60||n===this.Q.seg,R}buildRoad(t,e){let n=t*Ln,s=Math.round(Ln/e)+1,r=Be,a=[-r/2-1.6,-r/2,r/2,r/2+1.6],o=[-.21,0,1,1.21],l=[-.22,.06,.06,-.22],c=[],h=[],d=[],u=[],f=[],m=ln(n);for(let p=0;p<s;p++){let v=n+p*e,w=ln(v),M=wi(v),T=ks(v),y=Math.hypot(T,1),x=1/y,b=-T/y,R=au(v)/2;for(let S=0;S<4;S++){c.push(w+x*a[S]-m,M+l[S],v+b*a[S]-n);let I=new D(0,1,-R).normalize();u.push(I.x,I.y,I.z),h.push(a[S]/3.5,v/3.5),d.push(o[S],v)}}for(let p=0;p<s-1;p++)for(let v=0;v<3;v++){let w=p*4+v,M=w+1,T=w+4,y=T+1;f.push(w,T,M,M,T,y)}let _=new le;_.setAttribute("position",new Dt(c,3)),_.setAttribute("normal",new Dt(u,3)),_.setAttribute("uv",new Dt(h,2)),_.setAttribute("aRoad",new Dt(d,2)),_.setIndex(f),_.computeBoundingSphere();let g=new $t(_,this.mats.road);return g.position.set(m,0,n),g.receiveShadow=!0,g.renderOrder=1,g.material.polygonOffset=!0,g.material.polygonOffsetFactor=-2,g.material.polygonOffsetUnits=-2,g}buildDetail(t,e){let n=t*Ln,s=e*Ln,r={},a=t*73856093^e*19349663^20979,o=[[],[],[],[]],l=[[],[]],c=[[],[]],h=[],d=5.5,u=new te,f=new qn,m=new ai,_=new D,g=new D,p=0;for(let T=s;T<s+Ln;T+=d)for(let y=n;y<n+Ln;y+=d){p++;let x=Ae(a+p,3);if(x<.62)continue;let b=Ae(a+p,1),R=Ae(a+p,2),S=Ae(a+p,4),I=y+b*d,L=T+R*d,P=vn(I,L,r);if(r.d<Be/2+4.2||r.lake&&P<r.lake.level-.5||En(L,50).some(z=>Math.hypot(z.x-I,z.z-L)<21))continue;let F=us(I,L),O=La(I*2.3+90,L*2.3);if(x>.955-Kt(F-60,F+60,P)*.12-(O>.45?.05:0)){let z=.16+Math.pow(S,4)*2.1;m.set((b-.5)*.5,R*6.28,(S-.5)*.5),f.setFromEuler(m),_.set(z*(.8+b*.6),z*(.75+R*.4),z*(.8+R*.5)),g.set(I-n,P-.08*z,L-s),o[p&3].push(u.compose(g,f,_).clone()),z>.8&&h.push(I,L,z*.85)}else if(P<F&&!(r.lake&&P<r.lake.level+.7)&&O>.05-(x-.62)){let z=.55+S*1;m.set(0,b*6.28,0),f.setFromEuler(m),_.set(z*1.1,z*(.7+R*.5),z*1.1),g.set(I-n,P-.06,L-s),l[p&1].push(u.compose(g,f,_).clone());let k=.75+R*.5,Y=Math.min(1,Hi(L)*S*1.6);c[p&1].push([(.13+.42*Y)*k,(.185+.02*Y)*k,.05*k])}}let v=new ce,w=new ut;v.position.set(n,0,s);let M=(T,y,x,b)=>{if(!x.length)return;let R=new Ui(T,y,x.length);x.forEach((S,I)=>{R.setMatrixAt(I,S),b&&R.setColorAt(I,w.setRGB(...b[I]))}),R.castShadow=R.receiveShadow=!0,R.computeBoundingSphere(),v.add(R)};return o.forEach((T,y)=>M(this.geo.rocks[y],this.mats.rock,T)),l.forEach((T,y)=>M(this.geo.bush[y],this.mats.shrub,T,c[y])),v.userData.obst=new Float32Array(h),v}update(t,e=6){let n=Math.floor(t.x/Ln),s=Math.floor(t.z/Ln),r=this.Q.ring,a=this.Q.detailRing,o=new Map;for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++){let m=Math.max(Math.abs(f),Math.abs(u));m>r||o.set(n+f+","+(s+u),{cx:n+f,cz:s+u,seg:this.lodFor(m),ring:m})}let l=performance.now(),c=[];for(let[u,f]of o){let m=this.chunks.get(u);(!m||m.seg!==f.seg)&&c.push(["t",u,f])}for(let u=-r;u<=r;u++){let f=s+u,m=Math.abs(u)<=1?1.25:Math.abs(u)<=3?4:10,_=this.roads.get(f);(!_||_.step!==m)&&c.push(["r",f,m])}for(let u=-a;u<=a;u++)for(let f=-a;f<=a;f++){let m=n+f+","+(s+u);this.details.has(m)||c.push(["d",m,{cx:n+f,cz:s+u,ring:Math.max(Math.abs(f),Math.abs(u))}])}c.sort((u,f)=>(u[0]==="r"?Math.abs(u[1]-s)-1.5:u[2].ring)-(f[0]==="r"?Math.abs(f[1]-s)-1.5:f[2].ring));for(let u of c){if(performance.now()-l>e)break;if(u[0]==="t"){let f=u[1]+":"+u[2].seg;(!this.cur||this.cur.id!==f)&&(this.cur={id:f,g:this.genTerrain(u[2].cx,u[2].cz,u[2].seg)});let m;do m=this.cur.g.next();while(!m.done&&performance.now()-l<e);if(!m.done)break;this.cur=null;let _=this.chunks.get(u[1]),g=m.value;this.group.add(g),_&&(this.group.remove(_.mesh),_.mesh.geometry.dispose()),this.chunks.set(u[1],{mesh:g,seg:u[2].seg})}else if(u[0]==="r"){let f=this.roads.get(u[1]),m=this.buildRoad(u[1],u[2]);this.group.add(m),f&&(this.group.remove(f.mesh),f.mesh.geometry.dispose()),this.roads.set(u[1],{mesh:m,step:u[2]})}else{let f=this.buildDetail(u[2].cx,u[2].cz);this.group.add(f),this.details.set(u[1],f)}}for(let[u,f]of this.chunks)o.has(u)||(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.chunks.delete(u));for(let[u,f]of this.roads)Math.abs(u-s)>r&&(this.group.remove(f.mesh),f.mesh.geometry.dispose(),this.roads.delete(u));for(let[u,f]of this.details){let[m,_]=u.split(",").map(Number);Math.max(Math.abs(m-n),Math.abs(_-s))>a+1&&(this.group.remove(f),f.traverse(g=>g.isInstancedMesh&&g.dispose()),this.details.delete(u))}let h=Math.max(0,e-(performance.now()-l)),d=this.forest.update(t,Math.max(1.5,h))+this.horizon.update(t,c.length?1:Math.max(1.5,h*.5));this.grass.update(t);for(let u of En(t.z,1400))if(!this.placeObjs.has(u.id)){let f=u.type==="outpost"?Cp(u,this.mats):u.type==="camp"?Pp(u,this.mats):Ip(u,this.mats);f.position.set(u.x,u.y-.2,u.z),f.rotation.y=Math.atan2(-u.nx,-u.nz),f.userData.place=u,this.scene.add(f),this.placeObjs.set(u.id,f)}for(let[u,f]of this.placeObjs)Math.abs(f.userData.place.rz-t.z)>1700&&(this.scene.remove(f),this.placeObjs.delete(u));for(let u of Gi(t.z,1500))if(!this.lakeObjs.has(u.id)){let f=new $t(new Zn(u.rad+80,64).rotateX(-Math.PI/2),this.mats.lakeFar);f.position.set(u.xc,u.level,u.zc),f.userData.lake=u,this.scene.add(f),this.lakeObjs.set(u.id,f)}for(let[u,f]of this.lakeObjs)Math.abs(f.userData.lake.zc-t.z)>1700&&(this.scene.remove(f),f.geometry.dispose(),this.lakeObjs.delete(u));return c.length+d}obstaclesNear(t,e,n){this.forest.near(t,e,n);let s=Math.floor(t/Ln),r=Math.floor(e/Ln);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.details.get(s+o+","+(r+a));if(!l)continue;let c=l.userData.obst;for(let h=0;h<c.length;h+=3){let d=c[h]-t,u=c[h+1]-e;d*d+u*u<36&&n(c[h],c[h+1],c[h+2])}}}nightLights(t){for(let e of this.placeObjs.values())e.userData.night&&e.userData.night.forEach(n=>n.intensity=t?18:0)}};var Na=new D;function jn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let c=.5*a/(a+o),h=1-Na.angleTo(i)/l;return Math.sign(Na[e])===1?h*c:o/(a+o)+c+c*(1-h)}var nc=class i extends en{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new D,g=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[v+0]=jn(_,c,"z","y",r,n),f[v+1]=1-jn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-jn(_,c,"z","y",r,n),f[v+1]=1-jn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-jn(_,c,"x","z",r,t),f[v+1]=jn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-jn(_,c,"x","z",r,t),f[v+1]=1-jn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-jn(_,c,"x","y",r,t),f[v+1]=1-jn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=jn(_,c,"x","y",r,t),f[v+1]=1-jn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Fa={sage:{name:"Sage & cream",up:15262675,lo:8228722,stripe:16734751,cost:0},rust:{name:"Rust & bone",up:15459542,lo:10635814,stripe:2763306,cost:120},sky:{name:"Sky & white",up:15921644,lo:7314360,stripe:16734751,cost:120},mustard:{name:"Mustard",up:14197306,lo:14197306,stripe:1907997,cost:150},forest:{name:"Forest green",up:3099190,lo:3099190,stripe:15262675,cost:150},graph:{name:"Graphite & orange",up:3816511,lo:2303014,stripe:16734751,cost:220},te:{name:"Studio grey",up:13224390,lo:9277068,stripe:16734751,cost:220}},xu=[{id:"rack",name:"Roof rack",cost:180,desc:"Steel rack on the roof. Needed for panels, the roof box and the light bar."},{id:"awning",name:"Side awning",cost:220,desc:"Roll-out shade. Camping rests you fully and the camp gets string lights."},{id:"tank",name:"Long range tank",cost:300,desc:"Fuel tank goes from 70 L to 110 L, plus two jerry cans on the back."},{id:"tires",name:"All-terrain tyres",cost:340,desc:"Bigger knobbly tyres. Much faster and steadier off the road."},{id:"lights",name:"Roof light bar",cost:260,desc:"A wide bright bar for night driving.",needs:"rack"},{id:"camera",name:"Better camera",cost:320,desc:"Lookout photos sell for 60% more."},{id:"solar",name:"Solar panels",cost:420,desc:"Two panels on the rack. With the water tank you can wild camp anywhere.",needs:"rack"},{id:"water",name:"Water tank + pump",cost:260,desc:"Fresh water on board. With solar you can wild camp anywhere."},{id:"box",name:"Roof box",cost:160,desc:"More storage: delivery jobs pay 25% more.",needs:"rack"},{id:"lift",name:"Lift kit",cost:480,desc:"Raises the van. Off-road speed goes up again.",needs:"tires"},{id:"bull",name:"Bull bar",cost:200,desc:"Steel front bar. Bumps into trees and rocks barely slow you down."},{id:"engine",name:"Engine rebuild",cost:650,desc:"Top speed 105 \u2192 135 km/h and quicker pulls up hills."},{id:"bed",name:"Bed + kitchen",cost:520,desc:"A real bed and a little stove. Camping also saves you a meal: +$25 each night."}],gu=i=>new ut(i);function kt(i,t,e=!0){let n=new $t(i,t);return n.castShadow=e,n.receiveShadow=!0,n}var An=(i,t,e,n=.03,s=3)=>new nc(i,t,e,s,n),Xi=[[-2.8,2.58],[-2.5,2.66],[-1,2.69],[.5,2.67],[.95,2.6],[1.16,2.47],[1.76,1.56],[1.9,1.47],[2.35,1.4],[2.7,1.29],[2.93,1.1]];function my(i){for(let t=1;t<Xi.length;t++)if(i<=Xi[t][0]){let e=Xi[t-1],n=Xi[t],s=Xi[Math.max(0,t-2)],r=Xi[Math.min(Xi.length-1,t+1)],a=Math.max(0,(i-e[0])/(n[0]-e[0])),o=n[0]-e[0],l=(n[1]-s[1])/Math.max(.01,n[0]-s[0])*o*.55,c=(r[1]-e[1])/Math.max(.01,r[0]-e[0])*o*.55,h=a*a,d=h*a;return(2*d-3*h+1)*e[1]+(d-2*h+a)*l+(-2*d+3*h)*n[1]+(d-h)*c}return Xi[Xi.length-1][1]}function gy(){let i=new en(2,2,2,26,26,104);i.deleteAttribute("uv"),i.deleteAttribute("normal");let t=Ql(i,1e-5),e=t.attributes.position,n=.44,s=[.99,1.1,2.83],r=.17,a=l=>Math.sign(l)*(1-Math.pow(1-Math.abs(l),1.5));for(let l=0;l<e.count;l++){let c=[a(e.getX(l))*s[0],a(e.getY(l))*s[1],e.getZ(l)*s[2]],h=c.map((w,M)=>Math.max(-(s[M]-r),Math.min(s[M]-r,w))),d=c.map((w,M)=>w-h[M]),u=Math.hypot(...d)||1,[f,m,_]=h.map((w,M)=>w+d[M]/u*r);_+=.07;let g=(m/s[1]+1)/2,p=my(_),v=n+g*(p-n);f*=1-.105*Math.pow(Math.max(0,(v-1.32)/1.35),1.5),f*=1-.03*Math.pow(Math.max(0,(1-v)/.55),2),f*=1-.11*Math.pow(Kt(1.7,2.95,_),1.6),_>2.4&&(_+=.07*(1-(f/.99)**2)*Kt(2.4,2.9,_)-.05*Kt(.95,1.4,v)*Kt(2.5,2.9,_)),_<-2.4&&(_-=.035*(1-(f/.99)**2)-.05*Kt(1.4,2.6,v)),e.setXYZ(l,f,v,_)}t.computeVertexNormals();let o=new Float32Array(e.count*2);for(let l=0;l<e.count;l++)o[l*2]=(e.getZ(l)+e.getX(l))*.8,o[l*2+1]=e.getY(l)*.8;return t.setAttribute("uv",new oe(o,2)),t}var xy=`
float sdR( vec2 p, vec2 a, vec2 b, float r ) { vec2 c = ( a + b ) * 0.5, h = ( b - a ) * 0.5 - r; vec2 q = abs( p - c ) - h; return length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - r; }
float lnz( float d, float w ) { float a = fwidth( d ) * 0.8; return 1.0 - smoothstep( w - a, w + a, abs( d ) ); }
float fil( float d ) { float a = fwidth( d ) * 0.7 + 1e-5; return 1.0 - smoothstep( -a, a, d ); }`,ic=class{constructor(t,e){this.scene=t,this.mats=e,this.root=new ce,t.add(this.root),this.body=new ce,this.root.add(this.body),this.ups={},this.paint="sage",this.x=0,this.z=0,this.yaw=0,this.v=0,this.steer=0,this.y=0,this.vy=0,this.pitch=0,this.roll=0,this.lean=0,this.dive=0,this.wheelRot=0,this.onRoad=!0,this.inWater=!1,this.bump=0,this.headlights=!1,this.braking=!1,this.camped=!1,this.build()}get stats(){let t=this.ups;return{vmax:(t.engine?135:105)/3.6,accel:t.engine?4.4:3.3,off:t.lift?.86:t.tires?.7:.42,tank:t.tank?110:70,rad:t.tires?.47:.42,lift:t.lift?.14:0}}build(){let t=lp(),e=cp(),n=hp(),s=dp();this.paintU={uUp:{value:gu(15262675)},uLo:{value:gu(8228722)},uStripe:{value:gu(16734751)}};let r=Ir(new ts({color:16777215,roughness:.38,metalness:0,clearcoat:1,clearcoatRoughness:.06,normalMap:t,normalScale:new Et(.25,.25),clearcoatNormalMap:t,clearcoatNormalScale:new Et(.15,.15)}));this.packed=this.mats.packed,r.onBeforeCompile=$=>{Object.assign($.uniforms,this.paintU,{tG:{value:this.packed},uWet:ve.uWet}),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP; varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position; vLN = normal;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vLP; varying vec3 vLN; uniform vec3 uUp; uniform vec3 uLo; uniform vec3 uStripe; uniform sampler2D tG; uniform float uWet; float bGlass = 0.0, bRub = 0.0, bGap = 0.0, bDirt = 0.0; ${xy}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 p = vLP, n = normalize( vLN ); float sx = abs( p.x ); vec2 s = p.zy;
          float side = step( 0.62, abs( n.x ) ), front = step( 0.35, n.z ) * ( 1.0 - side ), rear = step( 0.5, -n.z ) * ( 1.0 - side );
          float arch = min( length( s - vec2( 1.70, 0.44 ) ), length( s - vec2( -1.75, 0.44 ) ) );
          if ( arch < 0.535 && sx > 0.6 ) discard;
          float gl = 1e3, gap = 0.0;
          if ( side > 0.5 ) {
            float cab = max( sdR( s, vec2( 0.52, 1.50 ), vec2( 1.75, 2.36 ), 0.09 ), ( s.x - 1.70 ) * 0.836 + ( s.y - 1.50 ) * 0.549 );
            float qv = lnz( s.x - 1.28, 0.012 ) * step( cab, 0.0 );
            gl = min( cab, min( sdR( s, vec2( -0.80, 1.52 ), vec2( 0.36, 2.34 ), 0.11 ), sdR( s, vec2( -2.36, 1.52 ), vec2( -0.98, 2.34 ), 0.11 ) ) );
            bRub = max( bRub, qv );
            float door = max( sdR( s, vec2( 0.44, 0.60 ), vec2( 1.80, 2.46 ), 0.10 ), ( s.x - 1.80 ) * 0.836 + ( s.y - 1.50 ) * 0.549 );
            gap = lnz( max( door, 0.555 - arch + 0.03 ), 0.0055 );
            gap = max( gap, lnz( sdR( s, vec2( -0.90, 0.60 ), vec2( 0.42, 2.46 ), 0.09 ), 0.0055 ) * step( 0.0, p.x ) );
            gap = max( gap, lnz( sdR( s, vec2( -2.52, 1.02 ), vec2( -2.30, 1.24 ), 0.03 ), 0.004 ) * step( p.x, 0.0 ) );
            gap = max( gap, lnz( s.y - 1.43, 0.007 ) * step( s.x, -0.9 ) * step( 0.0, p.x ) );
          }
          if ( front > 0.5 && p.z < 2.2 ) gl = sdR( p.xy, vec2( -0.83, 1.60 ), vec2( 0.83, 2.45 ), 0.11 );
          if ( n.y > 0.5 && p.z > 1.86 ) gap = max( gap, lnz( sdR( p.xz, vec2( -0.80, 1.90 ), vec2( 0.80, 3.4 ), 0.08 ), 0.006 ) );
          if ( rear > 0.5 ) {
            gl = sdR( vec2( sx, p.y ), vec2( 0.10, 1.52 ), vec2( 0.76, 2.30 ), 0.09 );
            gap = max( lnz( p.x, 0.007 ), lnz( sdR( p.xy, vec2( -0.86, 0.58 ), vec2( 0.86, 2.48 ), 0.10 ), 0.006 ) );
          }
          bGlass = fil( gl ); bRub = max( bRub, fil( gl - 0.028 ) ) * ( 1.0 - bGlass * ( 1.0 - bRub ) );
          bRub = max( bRub, fil( p.y - 0.60 ) * side ); bRub = max( bRub, fil( arch - 0.585 ) * side );
          float st = fil( abs( p.y - 1.30 ) - 0.034 ), st2 = fil( abs( p.y - 1.225 ) - 0.009 );
          vec3 c = mix( uLo, uUp, fil( 1.30 - p.y ) ); c = mix( c, uStripe, max( st, st2 ) );
          vec2 du = vec2( p.z + p.x, p.y );
          float g1 = texture2D( tG, du * 0.21 ).g, g2 = texture2D( tG, du * 0.9 ).r, g3 = texture2D( tG, vec2( du.x * 1.7, du.y * 0.12 ) ).g;
          bDirt = smoothstep( 1.25, 0.45, p.y + ( g1 - 0.5 ) * 0.9 ) * 0.75 + smoothstep( 1.0, 0.6, arch ) * side * 0.35 + ( g3 - 0.4 ) * 0.10 + rear * 0.16 * g1;
          bDirt = clamp( bDirt * ( 0.45 + g2 * 0.75 ), 0.0, 0.85 ) * ( 1.0 - uWet * 0.5 );
          c = mix( c, vec3( 0.012 ), gap * 0.92 ); bGap = gap;
          c = mix( c, vec3( 0.016 ), bRub );
          c = mix( c, vec3( 0.115, 0.088, 0.062 ), bDirt * ( 1.0 - bGlass * 0.85 ) );
          // tinted glass with a hint of curtains and seats behind it
          float cur = side * smoothstep( 0.55, 0.9, abs( fract( ( p.z + 0.2 ) * 0.62 ) - 0.5 ) * 2.0 ) * step( p.z, 0.4 );
          vec3 gc = mix( vec3( 0.006, 0.007, 0.008 ), vec3( 0.055, 0.045, 0.034 ) * ( 0.65 + 0.35 * sin( p.z * 95.0 ) ), cur * 0.8 );
          c = mix( c, gc, bGlass * ( 1.0 - bDirt * 0.2 ) );
          diffuseColor.rgb = c;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix( mix( mix( roughness, 0.8, max( bRub, bGap ) ), 0.9, bDirt ), 0.03, bGlass );").replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
 clearcoatNormal = normalize( mix( clearcoatNormal, nonPerturbedNormal, bGlass ) );`).replace("#include <metalnessmap_fragment>","float metalnessFactor = 0.0;").replace("#include <lights_physical_fragment>",`normal = normalize( mix( normal, nonPerturbedNormal, bGlass ) );
`+Vt.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = clearcoat * ( 1.0 - max( bRub, bGap ) ) * ( 1.0 - bDirt * 0.9 );"))},this.paintMat=r;let a=new ts({color:197637,roughness:.04,metalness:0,clearcoat:1,envMapIntensity:.9,side:Le}),o=new Yt({color:1842463,roughness:.75}),l=new Yt({color:14342874,roughness:.15,metalness:1}),c=Ir(new Yt({color:1776153,roughness:.95,normalMap:e.normalMap,normalScale:new Et(1.6,1.6),aoMap:e.aoMap}));e.normalMap.repeat.set(1,1),this.headMat=new ts({color:12106944,emissive:16773848,emissiveIntensity:0,roughness:.18,metalness:.8,clearcoat:1}),this.tailMat=new Yt({color:5899780,emissive:16718346,emissiveIntensity:0,roughness:.2});let h=new Yt({color:10109444,roughness:.25}),d=this.body;d.add(kt(gy(),r));let u=.99,f=new Yt({color:10132896,roughness:.3,metalness:1}),m=new Sn({color:131586,side:Le});for(let $ of[-1,1]){for(let it of[1.7,-1.75]){let se=kt(new pn(.57,.57,.4,28,1,!1).rotateZ(Math.PI/2),m,!1);se.position.set($*.5,.46,it);{let E=se.geometry.attributes.position;for(let H=0;H<E.count;H++)E.getY(H)<0&&E.setY(H,0)}let Ct=kt(new pn(.57,.57,.3,28,1,!0,0,Math.PI).rotateZ(Math.PI/2),m,!1);Ct.position.set($*.82,.46,it);{let E=Ct.geometry.attributes.position;for(let H=0;H<E.count;H++)E.setXYZ(H,E.getX(H),Math.sin(H%29/28*Math.PI)*.57,Math.cos(H%29/28*Math.PI)*.57)}d.add(se);let Ot=kt(new mr(.56,.028,8,36,Math.PI*1.06).rotateZ(-Math.PI*.03).rotateY(Math.PI/2),o);Ot.position.set($*(it>0?.965:.985),.44,it),d.add(Ot);let C=kt(An(.26,.3,.02,.008),o);C.position.set($*.84,.38,it-.6),d.add(C)}let ot=kt(new pn(.014,.014,3.5,6).rotateX(Math.PI/2),o);ot.position.set($*.9,2.52,-.82),d.add(ot);let qt=kt(An(.09,.34,.22,.04,4),o);qt.position.set($*(u+.17),1.78,1.55),qt.rotation.y=$*.12,d.add(qt);let Ne=kt(new an(.16,.27),new Yt({color:16777215,roughness:.02,metalness:1}),!1);Ne.rotation.y=Math.PI,Ne.position.set($*(u+.17),1.78,1.435),Ne.scale.x=.4,d.add(Ne);let Ve=kt(An(.24,.035,.05,.015),o);Ve.position.set($*(u+.06),1.62,1.55),d.add(Ve);for(let it of[.62,-.72]){if($<0&&it<0)continue;let se=kt(An(.035,.045,.2,.015),f);se.position.set($*(u+.008),1.42,it),d.add(se)}let rn=kt(new mr(.135,.022,10,32),f);rn.position.set($*.66,1,2.95),d.add(rn);let B=kt(new pr(.13,20,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.35),this.headMat,!1);B.position.set($*.66,1,2.94),d.add(B);let Ye=kt(An(.2,.06,.05,.02),h,!1);Ye.position.set($*.66,.79,2.93),Ye.rotation.y=$*.1,d.add(Ye);let Zt=kt(An(.155,.62,.05,.03),o);Zt.position.set($*.86,1.12,-2.785),d.add(Zt),[[.3,this.tailMat],[.08,h],[-.09,new Yt({color:13157564,roughness:.25})],[-.22,this.tailMat]].forEach(([it,se],Ct)=>{let Ot=kt(An(.125,Ct===0?.24:.12,.05,.02),se,!1);Ot.position.set($*.86,1.1+it*.9,-2.8),d.add(Ot)});for(let it of[.85,1.45,2.2]){let se=kt(An(.05,.09,.04,.012),f);se.position.set($*.9*(it>2?.95:1),it+.02,-2.76),d.add(se)}let ie=kt(An(.6,.014,.014,.005),o,!1);ie.position.set($*.36-.05,1.63,1.765),ie.rotation.z=.12,d.add(ie)}let _=kt(An(.05,.16,.05,.018),f);_.position.set(-.08,1.28,-2.83),d.add(_),this.spare=new ce,this.spare.position.set(.44,1.08,-2.97),this.spare.rotation.y=Math.PI/2,d.add(this.spare);let g=kt(An(.98,.3,.05,.03),o);g.position.set(0,1,2.965),d.add(g);for(let $=0;$<6;$++){let ot=kt(An(.94,.012,.03,.005),f,!1);ot.position.set(0,.885+$*.046,2.985),d.add(ot)}let p=kt(An(1.98,.24,.26,.07,5),o);p.position.set(0,.57,2.9),d.add(p);let v=kt(An(1.98,.22,.26,.06,5),o);v.position.set(0,.57,-2.8),d.add(v);let w=document.createElement("canvas");w.width=256,w.height=72;{let $=w.getContext("2d");$.fillStyle="#dcdad2",$.fillRect(0,0,256,72),$.strokeStyle="#33363a",$.lineWidth=3,$.strokeRect(5,5,246,62),$.fillStyle="#23262b",$.font='600 46px "IBM Plex Mono", monospace',$.textAlign="center",$.fillText("SWB\xB7K26",128,52)}let M=new Oi(w);M.colorSpace=Ue;let T=kt(new an(.5,.14),new Yt({map:M,roughness:.5}),!1);T.rotation.y=Math.PI,T.position.set(-.3,.6,-2.934),d.add(T);let y=kt(new an(.5,.14),T.material,!1);y.position.set(0,.6,3.034),d.add(y);let x=kt(new en(1.3,.1,5.3),m);x.position.set(0,.5,.05),d.add(x);let b=kt(An(.42,.1,.42,.04),new Yt({color:13618630,roughness:.6}));b.position.set(.3,2.72,.35),d.add(b);let R=kt(new pn(.03,.03,.35,10).rotateX(Math.PI/2),f);R.position.set(-.6,.38,-2.75),d.add(R),this.wheels=[],this.tireMat=c,this.rimMat=new Yt({color:12170925,roughness:.42,metalness:.55,side:Le});let S=$=>{let ot=new ce,qt=.135,Ne=$/.42,Ve=.235,rn=[[Ve,-qt*.86],[Ve+.02,-qt],[$*.8,-qt*1.06],[$*.93,-qt*.99],[$*.985,-qt*.8],[$,-qt*.5],[$,0],[$,qt*.5],[$*.985,qt*.8],[$*.93,qt*.99],[$*.8,qt*1.06],[Ve+.02,qt],[Ve,qt*.86]].map(Zt=>new Et(Zt[0],Zt[1])),B=new fr(rn,48);{let Zt=B.attributes.uv;for(let ie=0;ie<Zt.count;ie++)Zt.setXY(ie,Zt.getX(ie)*8,Zt.getY(ie))}B.rotateZ(Math.PI/2);let Ye=new fr([[.001,.055],[.05,.06],[.06,.045],[.1,.03],[.15,.055],[.175,.06],[.2,.02],[.215,.09],[.24,.118],[.245,.128],[.232,.132]].map(Zt=>new Et(Zt[0],Zt[1])),36);Ye.rotateZ(-Math.PI/2),ot.add(kt(B,c));for(let Zt of[1,-1]){let ie=kt(Ye,this.rimMat,!1);ie.scale.x=Zt,ot.add(ie);for(let it=0;it<5;it++){let se=it/5*6.283,Ct=kt(new pn(.011,.011,.025,6).rotateZ(Math.PI/2),o,!1);Ct.position.set(Zt*.055,Math.cos(se)*.078,Math.sin(se)*.078),ot.add(Ct)}for(let it=0;it<8;it++){let se=(it+.5)/8*6.283,Ct=kt(new Zn(.019,10).rotateY(Math.PI/2*Zt),m,!1);Ct.position.set(Zt*.062,Math.cos(se)*.163,Math.sin(se)*.163),ot.add(Ct)}}return ot};this.mkWheel=S,this.spare.add(S(.4)),this.spare.children[0].scale.setScalar(.94);for(let[$,ot]of[[.86,1.7],[-.86,1.7],[.86,-1.75],[-.86,-1.75]]){let qt=new ce;qt.position.set($,.42,ot),this.root.add(qt);let Ne=S(.42);qt.add(Ne),this.wheels.push({piv:qt,w:Ne,x:$,z:ot,front:ot>0})}this.blob=new $t(new an(2.9,6.4).rotateX(-Math.PI/2),new Sn({map:pp(),transparent:!0,depthWrite:!1,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-4})),this.blob.renderOrder=2,this.scene.add(this.blob),this.spots=[];for(let $ of[-.68,.68]){let ot=new xr(16773590,0,70,.48,.55,1.4);ot.position.set($,1.02,2.95),ot.target.position.set($*1.6,-.6,22),d.add(ot,ot.target),this.spots.push(ot)}this.barSpot=new xr(15988479,0,120,.75,.6,1.2),this.barSpot.position.set(0,2.95,1),this.barSpot.target.position.set(0,-1,30),d.add(this.barSpot,this.barSpot.target),this.beamMat=new ue({transparent:!0,depthWrite:!1,blending:$n,side:Le,uniforms:{uI:{value:0},uTime:ve.uTime},vertexShader:"varying float vT; varying vec3 vP; void main(){ vT = uv.y; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying float vT; varying vec3 vP; uniform float uI; uniform float uTime;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        void main(){ float a = pow(vT, 3.0) * smoothstep(0.0, 0.25, 1.0 - vT) * uI; gl_FragColor = vec4(vec3(1.0,0.93,0.8)*a*0.05, 1.0); }`}),this.beams=new ce,d.add(this.beams);for(let $ of[-.68,.68]){let ot=new $t(new pn(.1,5.5,22,20,1,!0),this.beamMat);ot.geometry.translate(0,-11,0),ot.rotation.x=-Math.PI/2+.03,ot.position.set($,1.02,2.95),ot.rotation.z=$*.01,this.beams.add(ot)}let I=this.parts={},L=this.mats.darkMetal,P=($,ot=.025)=>new pn(ot,ot,$,8),F=new ce;for(let $ of[-.82,.82]){let ot=kt(P(4),L);ot.rotation.x=Math.PI/2,ot.position.set($,2.82,-.85),F.add(ot)}for(let $=0;$<6;$++){let ot=kt(P(1.7),L);ot.rotation.z=Math.PI/2,ot.position.set(0,2.82,-2.8+$*.78+.05),F.add(ot)}for(let $ of[-.82,.82])for(let ot of[-2.6,-.9,.9]){let qt=kt(P(.22,.03),L);qt.position.set($,2.72,ot),F.add(qt)}for(let $ of[-.82,-.38]){let ot=kt(P(2.1,.022),L);ot.position.set($,1.75,-2.83),F.add(ot)}for(let $=0;$<6;$++){let ot=kt(P(.44,.02),L);ot.rotation.z=Math.PI/2,ot.position.set(-.6,.95+$*.32,-2.83),F.add(ot)}I.rack=F;let O=new ce,z=Ir(new Yt({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,metalness:.4,roughness:1,envMapIntensity:1.4}));for(let $ of[-2.15,-1.05]){let ot=kt(new en(1.62,.04,1.02),[L,L,z,L,L,L]);ot.position.set(0,2.88,$),O.add(ot)}I.solar=O;let k=new ce,Y=kt(new ua(.28,1.1,6,16).rotateZ(Math.PI/2).scale(1.2,1,1.6),new ts({color:2040100,roughness:.3,clearcoat:.6}));Y.position.set(0,3.05,0),k.add(Y),I.box=k;let V=new ce,K=kt(new en(1.5,.12,.12),L);K.position.set(0,2.95,.98),V.add(K),this.barMat=new Yt({color:16777215,emissive:15988479,emissiveIntensity:.1,roughness:.1});for(let $=0;$<8;$++){let ot=kt(new Zn(.045,12),this.barMat,!1);ot.position.set(-.63+$*.18,2.95,1.045),V.add(ot)}I.lights=V;let nt=Da(new Yt({color:14273972,roughness:.9,side:Le,normalMap:s,normalScale:new Et(.6,.6)}),16767136,1.4);nt.onBeforeCompile=($=>ot=>{$(ot),ot.fragmentShader=ot.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.35,0.12)*0.8, step(0.5, fract(vNormalMapUv.x*0.999)) * 0.0 + step(fract(vNormalMapUv.x/8.0), 0.18));`)})(nt.onBeforeCompile);let yt=new ce,Ut=kt(new pn(.09,.09,3.2,12).rotateX(Math.PI/2),new Yt({color:2763565,roughness:.4,metalness:.4}));Ut.position.set(-u-0,2.5,-1),yt.add(Ut),I.awning=yt;let J=new ce,ct=new an(2.6,3.1,8,4);ct.rotateX(-Math.PI/2);let St=ct.attributes.position,It=ct.attributes.uv;for(let $=0;$<St.count;$++){let ot=St.getX($);St.setY($,-.12*(ot+1.3)-.05*Math.sin((ot+1.3)/2.6*Math.PI)),It.setXY($,St.getZ($)*8,ot)}ct.computeVertexNormals();let xt=kt(ct,nt);xt.position.set(-u-1.38,2.52,-1),J.add(xt);for(let $ of[-2.45,.45]){let ot=kt(P(2.2,.025),L);ot.position.set(-u-2.6,1.1,$),J.add(ot)}this.stringLights=[];let Ft=new Yt({color:3351040,emissive:16758880,emissiveIntensity:0});for(let $=0;$<12;$++){let ot=kt(new pr(.035,8,6),Ft,!1),qt=$/11;ot.position.set(-u-2.58,2.18-Math.sin(qt*Math.PI)*.15,-2.45+qt*2.9),J.add(ot)}this.bulbMat=Ft,I.awningOpen=J;let ye=new ce,Bt=new Yt({color:4151861,roughness:.55});for(let $ of[-.62,.62]){let ot=kt(new en(.2,.5,.36),Bt);ot.position.set($,1.4,-2.98),ye.add(ot)}I.tank=ye;let fe=new ce,Me=kt(new pn(.16,.16,.6,14).rotateZ(Math.PI/2),new Yt({color:3108771,roughness:.4}));Me.position.set(u-.15,.4,-.7),fe.add(Me),I.water=fe;let Jt=new ce;for(let $ of[-.75,.75]){let ot=kt(P(.75,.04),L);ot.position.set($,.88,3.08),Jt.add(ot)}let ze=kt(P(1.6,.04),L);ze.rotation.z=Math.PI/2,ze.position.set(0,1.24,3.08),Jt.add(ze);let Ee=kt(P(1.6,.04),L);Ee.rotation.z=Math.PI/2,Ee.position.set(0,.72,3.12),Jt.add(Ee);for(let $ of[-.3,.3]){let ot=kt(P(.55,.03),L);ot.position.set($,.98,3.1),Jt.add(ot)}I.bull=Jt;let yn=new ce;for(let $ of[-.6,-.42]){let ot=kt(new pn(.045,.045,.3,10).rotateX(Math.PI/2),l);ot.position.set($,.45,-2.85),yn.add(ot)}I.engine=yn;for(let $ in I)I[$].visible=!1,d.add(I[$]);this.body.traverse($=>$.layers.enable(1));for(let $ of this.wheels)$.piv.traverse(ot=>ot.layers.enable(1));this.beams.traverse($=>$.layers.disable(1))}applyLook(){let t=Fa[this.paint]||Fa.sage;this.paintU.uUp.value.set(t.up),this.paintU.uLo.value.set(t.lo),this.paintU.uStripe.value.set(t.stripe);for(let n of["rack","solar","box","lights","awning","tank","water","bull","engine"])this.parts[n].visible=!!this.ups[n];this.parts.awningOpen.visible=!!this.ups.awning&&this.camped,this.parts.awning.visible=!!this.ups.awning&&!this.camped;let e=this.stats;for(let n of this.wheels)n.r!==e.rad&&(n.piv.remove(n.w),n.w=this.mkWheel(e.rad),n.piv.add(n.w),n.r=e.rad,n.w.traverse(s=>s.layers.enable(1))),n.piv.position.y=e.rad;this.tireMat.normalScale.set(this.ups.tires?3:1.6,this.ups.tires?3:1.6),this.body.position.y=e.lift+(e.rad-.42)}place(t,e,n){this.x=t,this.z=e,this.yaw=n,this.v=0,this.y=hs(t,e)+0,this.vy=0}update(t,e,n,s){let r=this.stats,a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=o,c=-a,h={},d=hs(this.x,this.z,h);this.onRoad=h.d<Be/2+.4;let u=h.d<Be/2+1.8,f=h.lake;this.inWater=!!(f&&d<f.level-.35);let m=this.wheels.map(nt=>hs(this.x+a*nt.z+l*nt.x,this.z+o*nt.z+c*nt.x)),_=(m[0]+m[1])/2,g=(m[2]+m[3])/2,p=(m[1]+m[3])/2,v=(m[0]+m[2])/2,w=Math.atan2(_-g,3.45),M=Math.atan2(v-p,1.72),T=e.throttle,y=e.brake;s||(T=0),this.camped&&(T=0,y=1);let x=0,b=this.onRoad?1:u?.85:r.off,R=r.vmax*b;this.v>=-.3?(x+=T*r.accel*Math.max(0,1-(this.v/R)**2),y>0&&this.v>.4?x-=y*9:y>0&&(x-=y*2.4*(this.v>-25/3.6?1:0))):(T>0&&(x+=T*9),y>0&&(x-=y*2.4*(this.v>-25/3.6?1:0))),e.hand&&(x-=Math.sign(this.v)*7);let S=this.onRoad?.12:u?.5:this.ups.tires?.8:1.5;x-=Math.sign(this.v)*(S+42e-5*this.v*this.v),this.v>R&&(x-=(this.v-R)*1.2),x-=9.81*Math.sin(w)*(this.ups.engine?.62:.8),this.inWater&&(x-=this.v*3);let I=this.v+x*t;T===0&&Math.abs(I)<.15&&Math.sign(I)!==Math.sign(this.v)?this.v=0:this.v=I,T===0&&y===0&&Math.abs(this.v)<.25&&Math.abs(Math.sin(w))<.12&&(this.v*=.9),this.braking=y>0&&this.v>.3;let L=.6/(1+Math.abs(this.v)*.065);this.steer+=(e.steer*L-this.steer)*Math.min(1,t*5);let P=this.v*Math.tan(this.steer)/3.45;e.hand&&Math.abs(this.v)>6&&(P*=1.5),this.yaw-=P*t;let F=this.x,O=this.z;this.x+=Math.sin(this.yaw)*this.v*t,this.z+=Math.cos(this.yaw)*this.v*t,this.bump=Math.max(0,this.bump-t*3);let z=0;for(let nt of[-1.7,0,1.7]){let yt=this.x+Math.sin(this.yaw)*nt,Ut=this.z+Math.cos(this.yaw)*nt;n.obstaclesNear(yt,Ut,(J,ct,St)=>{let It=yt-J,xt=Ut-ct,Ft=Math.hypot(It,xt),ye=St+1;Ft<ye&&Ft>1e-4&&(this.x+=It/Ft*(ye-Ft),this.z+=xt/Ft*(ye-Ft),z=Math.max(z,Math.abs(this.v)))})}z>1.5&&(this.v*=this.ups.bull?.75:-.2,this.bump=Math.min(1,z/10),this.onHit&&this.onHit(z));let k=hs(this.x,this.z,h);((k-d)/Math.max(.01,Math.hypot(this.x-F,this.z-O))>.9&&!this.onRoad||h.lake&&k<h.lake.level-1.1)&&(this.x=F,this.z=O,this.v*=-.15,this.onHit&&this.onHit(4));let V=this.onRoad?0:(_e(this.x*.9,this.z*.9)*.05+_e(this.x*3,this.z*3)*.02)*Math.min(1,Math.abs(this.v)/6)*(this.ups.lift?.6:1),K=(m[0]+m[1]+m[2]+m[3])/4+V;return this.vy+=((K-this.y)*90-this.vy*14)*t,this.y+=this.vy*t,this.y<K-.15&&(this.y=K-.15,this.vy=0),this.pitch+=(w-this.pitch)*Math.min(1,t*10),this.roll+=(M-this.roll)*Math.min(1,t*10),this.lean+=(-P*this.v*.006-this.lean)*Math.min(1,t*4),this.dive+=(-x*.006-this.dive)*Math.min(1,t*5),this.wheelRot+=this.v*t/r.rad,this.accel=x,this.sync(),{dist:Math.hypot(this.x-F,this.z-O)}}sync(){this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,0,0),this.root.rotateY(this.yaw),this.root.rotateX(-this.pitch),this.root.rotateZ(this.roll),this.body.rotation.set(this.dive,0,this.lean);for(let t of this.wheels)t.piv.rotation.y=t.front?-this.steer:0,t.w.rotation.x=this.wheelRot;this.blob.position.set(this.x,hs(this.x,this.z)+.04,this.z),this.blob.rotation.set(-this.pitch*0,0,0),this.blob.rotation.y=this.yaw,this.blob.quaternion.copy(this.root.quaternion),this.blob.material.opacity=.8-Math.min(.5,(this.y-hs(this.x,this.z))*.8)}setLights(t,e){let n=this.headlights;for(let s of this.spots)s.intensity=n?190:0;this.barSpot.intensity=n&&this.ups.lights&&e?380:0,this.headMat.emissiveIntensity=n?30:0,this.barMat.emissiveIntensity=n&&this.ups.lights&&e?40:.1,this.tailMat.emissiveIntensity=this.braking?9:n?2.5:0,this.beamMat.uniforms.uI.value=n?t?1:.25:0,this.beams.visible=n}};var _u=512,Dp=32,Lp=new he;function vy(i,t){let e=i.value;Object.defineProperty(i,"value",{get:()=>e,set:n=>{Cn(t),e=n}})}var Dr=class i extends $t{constructor(){let t=i.SkyShader,e=new ue({name:t.name,uniforms:Mi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:on,depthWrite:!1});super(new en(1,1,1),e),vy(e.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new xe(_u,_u,{type:Se,format:yr,depthBuffer:!1,generateMipmaps:!0,minFilter:Pn,magFilter:ke,wrapS:Un,wrapT:Un});let n=new le;n.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new Dt([0,2,0,0,2,0],2)),this._noiseMesh=new $t(n,new ue({name:vu.name,vertexShader:vu.vertexShader,fragmentShader:vu.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new ci(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh,o=!0;e.uniforms.noiseMap.value=r.texture,e.onBeforeRender=function(c,h,d){o===!0&&(o=!1,l(c,d)),c.getCurrentViewport(Lp),e.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*Lp.w),e.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function l(c,h){let d=c.getRenderTarget(),u=c.getActiveCubeFace(),f=c.getActiveMipmapLevel(),m=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=m,c.shadowMap.autoUpdate=_,c.setRenderTarget(d,u,f);let g=h.viewport;g!==void 0&&c.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},vu={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Dp}.0;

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

		}`};Dr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new ut(.451084,.681483,1)},mieAlbedo:{value:new ut(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new ut(.3125,1,.04375)},sunPosition:{value:new D},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new D(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${_u}.0;
		const float NOISE_CELLS = ${Dp}.0;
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

		}`};var Fp=.22,sc=[[-.12,.002],[0,.03],[.05,.12],[.15,.5],[.24,1.2],[.53,3],[.75,4.2],[1.2,5]],_y=i=>{for(let t=1;t<sc.length;t++)if(i<sc[t][0]){let[e,n]=sc[t-1],[s,r]=sc[t];return n+(r-n)*Math.max(0,(i-e)/(s-e))}return 5};function Np(i,t){let e=i.material;e.uniforms.uSkyK={value:Fp},e.uniforms.uGround={value:new ut},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform float uSkyK; uniform vec3 uGround;
void main() {`).replace("gl_FragColor = vec4( texColor, 1.0 );",`vec3 oc = min( texColor, vec3( 400.0 ) ) * uSkyK; ${t?"oc = mix( oc, uGround, smoothstep( 0.02, -0.06, direction.y ) );":""} gl_FragColor = vec4( oc, 1.0 );`)}var rc=class{constructor(t,e,n){this.r=t,this.scene=e,this.Q=n,this.sky=new Dr,this.sky.scale.setScalar(9e3),this.sky.renderOrder=-10,e.add(this.sky),Np(this.sky,!1);let s=this.sky.material.uniforms;s.rayleigh.value=1.4,s.mieCoefficient.value=.0045,s.mieDirectionalG.value=.82,s.cloudCoverage.value=.38,s.cloudDensity.value=.5,s.cloudScale.value=18e-5,this.envScene=new Fi,this.envSky=new Dr,this.envSky.scale.setScalar(900),this.envScene.add(this.envSky),Np(this.envSky,!0),this.pmrem=new Sr(t),this.envRT=null,this.lastEnv=-1,this.cubeRT=new Os(32,{type:Se}),this.cubeCam=new ss(1,2e3,this.cubeRT),this.envScene.add(this.cubeCam),this.sun=new xa(16777215,3),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(n.shadow,n.shadow);let a=this.ext=n.shadowExt;r.camera.left=-a,r.camera.right=a,r.camera.top=a,r.camera.bottom=-a,r.camera.near=1,r.camera.far=900,r.bias=-4e-4,r.normalBias=.06,r.radius=n.shadowRadius,r.blurSamples=12,e.add(this.sun,this.sun.target),this.hemi=new ma(9414344,2564893,0),e.add(this.hemi),this.sunDir=new D,this.lightDir=new D;let o=4500,l=new Float32Array(o*3),c=new Float32Array(o),h=Math.random;for(let u=0;u<o;u++){let f=new D(h()*2-1,h()*2-1,h()*2-1);u<o*.45&&f.set(h()*2-1,(h()-.5)*.18,h()*2-1).applyAxisAngle(new D(1,.2,.3).normalize(),1.1),f.normalize().multiplyScalar(4e3),l.set([f.x,f.y,f.z],u*3),c[u]=Math.pow(h(),6)*3+.6}let d=new le;d.setAttribute("position",new oe(l,3)),d.setAttribute("size",new oe(c,1)),this.starMat=new ue({transparent:!0,depthWrite:!1,blending:$n,uniforms:{uA:{value:0},uTime:ve.uTime},vertexShader:"attribute float size; varying float vS; uniform float uTime; void main(){ vS = size; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = size * (0.8 + 0.35*sin(uTime*3.0 + position.x)); }",fragmentShader:"uniform float uA; varying float vS; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vec3(0.9,0.95,1.0)*a*uA*vS*0.9, 1.0); }"}),this.stars=new Bi(d,this.starMat),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new $t(new Zn(70,32),new Sn({color:new ut(2.4,2.35,2.2),transparent:!0,depthWrite:!1,fog:!1})),this.moon.renderOrder=-8,e.add(this.moon),this.fogColor=new ut,this.sunFog=new ut,this.night=0,this.golden=0}update(t,e,n,s){let r=(t-5.75)/14.5,a=((t-20.25)%24+24)%24/9.5,o=r>=0&&r<=1?Math.sin(r*Math.PI)*1.05:-Math.sin(Math.min(1,a)*Math.PI)*.55,l=r>=0&&r<=1?r*Math.PI:Math.PI+Math.min(1,a)*Math.PI;this.sunDir.set(Math.cos(l),Math.sin(o),Math.sin(l)*.35+.45).normalize();let c=this.sunDir.y,h=this.sky.material.uniforms,d=this.envSky.material.uniforms,u=.3+s*.55;for(let b of[h,d])b.sunPosition.value.copy(this.sunDir),b.cloudCoverage.value=u,b.cloudDensity.value=.45+s*.4,b.rayleigh.value=1.2+(1-Math.min(1,Math.abs(c)*3))*1.6,b.mieCoefficient.value=.004+s*.01,b.time.value=ve.uTime.value;d.showSunDisc.value=0,this.sky.position.copy(e),this.stars.position.copy(e),this.night=wn.smoothstep(-c,-.02,.16),this.golden=Math.max(0,1-Math.abs(c-.07)/.12)*(1-this.night),this.starMat.uniforms.uA.value=this.night*1.7*(1-s*.8);let f=new D(-this.sunDir.x,Math.abs(this.sunDir.y)*.8+.15,-this.sunDir.z+.3).normalize();this.moon.position.copy(e).addScaledVector(f,3800),this.moon.lookAt(e),this.moon.material.opacity=this.night*(1-s*.7);let m=c>-.06;if(this.lightDir.copy(m?this.sunDir:f),m){let b=1/(Math.max(c,0)+.045),R=wn.smoothstep(c,-.045,.02),S=Math.exp(-.045*b),I=Math.exp(-.095*b),L=Math.exp(-.2*b),P=S;this.sun.color.setRGB(1,I/P,L/P),this.sun.intensity=17*S*R*(1-s*.93)}else this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.55*(1-s*.7);this.hemi.intensity=this.night*.25,ve.uSunDir.value.copy(this.lightDir),ve.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI);let _=this.sun.shadow,g=this.ext*2/_.mapSize.x,p=n.clone().addScaledVector(this.ahead||new D,this.ext*.45);p.x=Math.round(p.x/g)*g,p.z=Math.round(p.z/g)*g,this.sun.position.copy(p).addScaledVector(this.lightDir,400),this.sun.target.position.copy(p),this.sun.target.updateMatrixWorld();let v=wn.smoothstep(c,-.1,.3),w=_y(c)*Fp*(1-s*.45);this.day=v;let M=this.sun.intensity*Math.max(.02,this.lightDir.y);d.uGround.value.setRGB(.075,.078,.05).multiplyScalar(M/Math.PI*.8).multiply(this.sun.color).add(new ut(.06,.068,.06).multiplyScalar(w)),this.fogColor.setRGB(.8,.95,1.2).multiplyScalar(w*.9).lerp(new ut(.012,.016,.03),this.night),this.sunFog.copy(this.sun.color).multiplyScalar(m?this.sun.intensity*.01:.02);let T=this.sun.color.r*.21+this.sun.color.g*.72+this.sun.color.b*.07,y=M*T+Math.PI*w;this.exposure=wn.lerp(Math.min(5,.56*Math.pow(12/Math.max(y,.02),.78)),1.7,this.night),this.exposure*=1-s*.22,this.av=w;let x=Math.round(t*12)+Math.round(s*10)*1e3;if(x!==this.lastEnv){this.lastEnv=x;let b=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,.02,1,2e3),this.scene.environment=this.envRT.texture,b&&b.dispose(),this.cubeCam.update(this.r,this.envScene)}this.scene.environmentIntensity=this.Q.envOn*(1.35-this.night*.8)}};var ac=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yy=new ci(-1,1,1,-1,0,1),yu=class extends le{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},My=new yu,Nr=class{constructor(t){this._mesh=new $t(My,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var oc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Up={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fr=class i extends ac{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xe(r,a,{type:Se,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new xe(r,a,{type:Se,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new xe(r,a,{type:Se,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Up;this.highPassUniforms=Mi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mi.clone(oc.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:oc.vertexShader,fragmentShader:oc.fragmentShader,premultipliedAlpha:!0,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new Sn,this._fsQuad=new Nr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fr.BlurDirectionX=new Et(1,0);Fr.BlurDirectionY=new Et(0,1);var Ua="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",by=`uniform float cNear; uniform float cFar;
  float linDepth(float d){ float z = d * 2.0 - 1.0; return 2.0 * cNear * cFar / (cFar + cNear - z * (cFar - cNear)); }`,lc=class{constructor(t,e){this.r=t,this.Q=e;let n={type:Se,depthBuffer:!0};this.sceneRT=new xe(1,1,{...n,samples:e.msaa}),this.sceneRT.depthTexture=new li(1,1),this.sceneRT.depthTexture.type=zn,this.a=new xe(1,1,{type:Se,depthBuffer:!1}),this.b=new xe(1,1,{type:Se,depthBuffer:!1}),this.rays=new xe(1,1,{type:Se,depthBuffer:!1}),this.mask=new xe(1,1,{type:mn,depthBuffer:!0}),this.white=new Sn({color:16777215}),this.on={fog:!0,rays:!0,blur:!0,bloom:!0,grade:!0,ao:!0},this.prevVP=new te,this.invVP=new te,this.first=!0,this.aoRT=new xe(1,1,{type:Se,depthBuffer:!1}),this.invP=new te,this.aoM=new ue({vertexShader:Ua,uniforms:{tD:{value:null},invP:{value:this.invP},p11:{value:1},rad:{value:1.6},k:{value:1},res:{value:new Et}},fragmentShader:`varying vec2 vUv; uniform sampler2D tD; uniform mat4 invP; uniform float p11; uniform float rad; uniform float k; uniform vec2 res;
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
      }`}),this.fogM=new ue({vertexShader:Ua,uniforms:{tAO:{value:null},aoOn:{value:1},tSky:{value:null},aoRes:{value:new Et},tC:{value:null},tD:{value:null},invVP:{value:this.invVP},camPos:{value:new D},cNear:{value:.1},cFar:{value:1},fogCol:{value:new ut},sunCol:{value:new ut},sunDir:{value:new D},dens:{value:6e-4},hFall:{value:.006},h0:{value:0},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tAO; uniform float aoOn; uniform samplerCube tSky; uniform vec2 aoRes; uniform sampler2D tC; uniform sampler2D tD; uniform mat4 invVP; uniform vec3 camPos; uniform vec3 fogCol; uniform vec3 sunCol; uniform vec3 sunDir; uniform float dens; uniform float hFall; uniform float h0; uniform float on; ${by}
      void main(){
        vec4 c = texture2D(tC, vUv); float d = texture2D(tD, vUv).r;
        if (d < 0.99999 && aoOn > 0.5) { // depth-aware blur of the half-res AO
          float s = 0.0, w = 0.0;
          for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { vec2 o = vec2(float(x) - 0.5, float(y) - 0.5) / aoRes; float dd = texture2D(tD, vUv + o * 0.5).r; float ww = 1.0 / (1.0 + abs(dd - d) * 4000.0); s += texture2D(tAO, vUv + o).r * ww; w += ww; }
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
      }`}),this.raysM=new ue({vertexShader:Ua,uniforms:{tC:{value:null},tD:{value:null},sun:{value:new Et},amt:{value:0},col:{value:new ut},aspect:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform vec2 sun; uniform float amt; uniform vec3 col; uniform float aspect;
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
      }`}),this.blurM=new ue({vertexShader:Ua,uniforms:{tC:{value:null},tD:{value:null},tM:{value:null},invVP:{value:this.invVP},prevVP:{value:this.prevVP},k:{value:.5},on:{value:1}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tD; uniform sampler2D tM; uniform mat4 invVP; uniform mat4 prevVP; uniform float k; uniform float on;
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
      }`}),this.gradeM=new ue({vertexShader:Ua,uniforms:{tC:{value:null},tR:{value:null},exposure:{value:1},toneMappingExposure:{value:1},on:{value:1},time:{value:0},drowsy:{value:0},flash:{value:0},lift:{value:new D(0,.01,.025)},gain:{value:new D(1.04,1,.94)},sat:{value:1.08},contrast:{value:1.06},vig:{value:.35},warm:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tR; uniform float exposure; uniform float on; uniform float time; uniform float drowsy; uniform float flash;
      uniform vec3 lift; uniform vec3 gain; uniform float sat; uniform float contrast; uniform float vig; uniform float warm;
      ${Vt.tonemapping_pars_fragment}
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
      void main(){
        vec2 uv = vUv;
        vec2 cc = uv - 0.5;
        vec3 c;
        if (on > 0.5) { // slight lens chromatic aberration at the edges
          float ca = dot(cc, cc) * 0.006;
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
      }`}),this.quad=new Nr,this.bloom=new Fr(new Et(256,256),.32,.55,1.4),this.setSize(2,2)}setSize(t,e){this.w=t,this.h=e,this.sceneRT.setSize(t,e),this.a.setSize(t,e),this.b.setSize(t,e),this.rays.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoRT.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.fogM.uniforms.aoRes.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.aoM.uniforms.res.value.set(Math.max(1,t>>1),Math.max(1,e>>1)),this.mask.setSize(Math.max(1,t>>1),Math.max(1,e>>1)),this.bloom.setSize(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.quad.render(this.r)}render(t,e,n){let s=this.r;e.updateMatrixWorld();let r=new te().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);if(this.invVP.copy(r).invert(),this.first&&(this.prevVP.copy(r),this.first=!1),s.setRenderTarget(this.sceneRT),s.clear(),s.render(t,e),this.stats={calls:s.info.render.calls,tris:s.info.render.triangles},this.on.blur){let u=e.layers.mask;e.layers.set(1),t.overrideMaterial=this.white;let f=t.background;t.background=null,s.setRenderTarget(this.mask),s.setClearColor(0,1),s.clear(),s.render(t,e),t.overrideMaterial=null,t.background=f,e.layers.mask=u}let a=this.sceneRT.depthTexture;if(this.on.ao){this.invP.copy(e.projectionMatrix).invert();let u=this.aoM.uniforms;u.tD.value=a,u.p11.value=e.projectionMatrix.elements[5],this.pass(this.aoM,this.aoRT)}let o=this.fogM.uniforms;o.tAO.value=this.aoRT.texture,o.aoOn.value=this.on.ao?1:0,o.tSky.value=n.skyCube,o.tC.value=this.sceneRT.texture,o.tD.value=a,o.camPos.value.copy(e.position),o.cNear.value=e.near,o.cFar.value=e.far,o.fogCol.value.copy(n.fogCol),o.sunCol.value.copy(n.sunFog),o.sunDir.value.copy(n.sunDir),o.dens.value=n.fogDensity,o.h0.value=n.fogBase,o.on.value=this.on.fog?1:0,this.pass(this.fogM,this.a);let l=this.raysM.uniforms,c=0;if(this.on.rays){let u=n.sunDir.clone().multiplyScalar(5e3).add(e.position).project(e),f=new D;e.getWorldDirection(f),c=wn.smoothstep(f.dot(n.sunDir),0,.5)*n.raysAmt,l.sun.value.set(u.x*.5+.5,u.y*.5+.5)}l.amt.value=c,l.tC.value=this.sceneRT.texture,l.tD.value=a,l.col.value.copy(n.raysCol),l.aspect.value=this.w/this.h,this.pass(this.raysM,this.rays);let h=this.blurM.uniforms;h.tC.value=this.a.texture,h.tD.value=a,h.tM.value=this.mask.texture,h.k.value=n.shutter,h.on.value=this.on.blur?1:0,this.pass(this.blurM,this.b),this.on.bloom&&(this.bloom.threshold=3.2/n.exposure,this.bloom.strength=.16,this.bloom.render(s,null,this.b,0,!1));let d=this.gradeM.uniforms;d.tC.value=this.b.texture,d.tR.value=this.rays.texture,d.on.value=this.on.grade?1:0,d.exposure.value=n.exposure,d.time.value=n.time,d.drowsy.value=n.drowsy,d.flash.value=n.flash,this.pass(this.gradeM,null),this.prevVP.copy(r)}},Ur={film:{lift:[0,.012,.03],gain:[1.04,1,.94],sat:1.3,contrast:1.08,vig:.35,warm:0,name:"Film"},golden:{lift:[.02,.008,0],gain:[1.08,1,.86],sat:1.12,contrast:1.04,vig:.4,warm:.6,name:"Golden"},cool:{lift:[0,.02,.05],gain:[.95,1,1.06],sat:.95,contrast:1.1,vig:.3,warm:0,name:"Cool"},faded:{lift:[.06,.06,.07],gain:[.98,.97,.94],sat:.82,contrast:.92,vig:.25,warm:.15,name:"Faded"},neutral:{lift:[0,0,0],gain:[1,1,1],sat:1,contrast:1,vig:.15,warm:0,name:"Neutral"}};function Mu(i,t){let e=i.gradeM.uniforms;e.lift.value.set(...t.lift),e.gain.value.set(...t.gain),e.sat.value=t.sat,e.contrast.value=t.contrast,e.vig.value=t.vig,e.warm.value=t.warm}var bu=fp(64,1.6),Vs=class{constructor(t,e,{additive:n=!1,lit:s=!0,size:r=1}={}){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s=new Float32Array(e),this.c=new Float32Array(e*4),this.grow=new Float32Array(e);let a=new le;a.setAttribute("position",new oe(this.p,3)),a.setAttribute("size",new oe(this.s,1)),a.setAttribute("col",new oe(this.c,4)),this.mat=new ue({transparent:!0,depthWrite:!1,blending:n?$n:rs,uniforms:{map:{value:bu},light:{value:new ut(1,1,1)},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 col; varying vec4 vC; uniform float scale; void main(){ vC = col; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / -mv.z; }",fragmentShader:`uniform sampler2D map; uniform vec3 light; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb * ${s?"light":"vec3(1.0)"} * ${n?"t.a * vC.a":"1.0"}, ${n?"1.0":"t.a * vC.a"}); }`}),this.pts=new Bi(a,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5,t.add(this.pts),this.g=a,this.base=new Float32Array(e*4),this.drag=1,this.grav=0}emit(t,e,n,s,r,a,o,l,c,h,d,u,f=1){let m=this.i;this.i=(this.i+1)%this.n,this.p.set([t,e,n],m*3),this.v.set([s,r,a],m*3),this.life[m]=o,this.max[m]=o,this.s[m]=l,this.grow[m]=f,this.base.set([c,h,d,u],m*4)}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.c[e*4+3]=0;continue}this.life[e]-=t;let n=1-this.life[e]/this.max[e];this.v[e*3+1]+=this.grav*t;let s=Math.exp(-this.drag*t);this.v[e*3]*=s,this.v[e*3+1]*=s,this.v[e*3+2]*=s,this.p[e*3]+=this.v[e*3]*t,this.p[e*3+1]+=this.v[e*3+1]*t,this.p[e*3+2]+=this.v[e*3+2]*t,this.s[e]*=1+(this.grow[e]-1)*t;let r=Math.min(1,n*6)*(1-n);this.c[e*4]=this.base[e*4],this.c[e*4+1]=this.base[e*4+1],this.c[e*4+2]=this.base[e*4+2],this.c[e*4+3]=this.base[e*4+3]*r}this.g.attributes.position.needsUpdate=this.g.attributes.size.needsUpdate=this.g.attributes.col.needsUpdate=!0}},cc=class{constructor(t){this.scene=t,this.enabled=!0,this.dust=new Vs(t,700,{size:1}),this.dust.drag=1.4,this.dust.grav=.15,this.smoke=new Vs(t,160),this.smoke.drag=.8,this.smoke.grav=.5,this.splash=new Vs(t,300),this.splash.drag=.5,this.splash.grav=-9,this.sparks=new Vs(t,260,{additive:!0,lit:!1}),this.sparks.drag=.6,this.sparks.grav=1.2,this.fire=new Vs(t,200,{additive:!0,lit:!1}),this.fire.drag=1.5,this.fire.grav=2.2;let e=(o,{add:l,size:c})=>{let h=new Float32Array(o*3),d=new Float32Array(o);for(let f=0;f<o;f++)h.set([(Math.random()-.5)*60,Math.random()*14,(Math.random()-.5)*60],f*3),d[f]=Math.random()*100;let u=new le;return u.setAttribute("position",new oe(h,3)),u.setAttribute("ph",new oe(d,1)),u};this.moteMat=new ue({transparent:!0,depthWrite:!1,blending:$n,uniforms:{uTime:ve.uTime,map:{value:bu},uCam:{value:new D},uA:{value:0},uCol:{value:new ut},uFire:{value:0},uRain:{value:0}},vertexShader:`attribute float ph; uniform float uTime; uniform vec3 uCam; uniform float uFire; varying float vA; varying float vF;
        void main(){
          vec3 p = position; p.x += sin(uTime * 0.3 + ph) * 2.0; p.y += sin(uTime * 0.2 + ph * 1.7) * 1.2; p.z += cos(uTime * 0.25 + ph) * 2.0;
          p.xz = mod(p.xz - uCam.xz + 30.0, 60.0) - 30.0 + uCam.xz; p.y += uCam.y - 4.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          float blink = uFire > 0.5 ? pow(max(0.0, sin(uTime * 1.6 + ph * 3.0)), 6.0) : 1.0;
          vA = blink * smoothstep(60.0, 10.0, -mv.z); vF = uFire;
          gl_PointSize = (uFire > 0.5 ? 90.0 : 45.0) / -mv.z;
        }`,fragmentShader:"uniform sampler2D map; uniform float uA; uniform vec3 uCol; varying float vA; varying float vF; void main(){ float a = texture2D(map, gl_PointCoord).a; gl_FragColor = vec4(uCol * a * vA * uA, 1.0); }"}),this.motes=new Bi(e(500,{}),this.moteMat),this.motes.frustumCulled=!1,t.add(this.motes),this.flyMat=this.moteMat.clone(),this.flyMat.uniforms.uTime=ve.uTime,this.flyMat.uniforms.map.value=bu,this.flyMat.uniforms.uFire.value=1,this.flies=new Bi(e(180,{}),this.flyMat),this.flies.frustumCulled=!1,t.add(this.flies);let n=2600,s=new Float32Array(n*6),r=new Float32Array(n*2);for(let o=0;o<n;o++){let l=(Math.random()-.5)*70,c=Math.random()*30,h=(Math.random()-.5)*70;s.set([l,c,h,l,c,h],o*6),r[o*2+1]=1}let a=new le;a.setAttribute("position",new oe(s,3)),a.setAttribute("e",new oe(r,1)),this.rainMat=new ue({transparent:!0,depthWrite:!1,uniforms:{uTime:ve.uTime,uCam:{value:new D},uA:{value:0},uWind:{value:new Et(1,.4)}},vertexShader:`attribute float e; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y - uTime * 22.0, 30.0) - e * 0.8;
          p.xz += uWind * (30.0 - p.y) * 0.08; p.xz = mod(p.xz - uCam.xz + 35.0, 70.0) - 35.0 + uCam.xz; p.y += uCam.y - 8.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vA = smoothstep(70.0, 5.0, -mv.z); }`,fragmentShader:"uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.7,0.75,0.8), 0.28 * vA * uA); }"}),this.rain=new oa(a,this.rainMat),this.rain.frustumCulled=!1,t.add(this.rain),this.fireLight=new Ls(16747066,0,18,1.6),this.fireLight.castShadow=!1,t.add(this.fireLight),this.firePos=null,this.acc=0}setEnabled(t){this.enabled=t;for(let e of[this.dust,this.smoke,this.splash,this.sparks,this.fire])e.pts.visible=t;this.motes.visible=this.flies.visible=this.rain.visible=t}update(t,e){let{van:n,cam:s,night:r,golden:a,rain:o,sunCol:l,light:c,campfire:h}=e;this.acc+=t;for(let d of[this.dust,this.smoke,this.splash])d.mat.uniforms.light.value.copy(c);if(this.enabled){let d=Math.abs(n.v),u=Math.sin(n.yaw),f=Math.cos(n.yaw);if(!n.onRoad&&d>2&&!n.inWater&&o<.5){let m=Math.min(4,d*.25*t*30);for(let _=0;_<m;_++)for(let g of[-1,1]){let p=n.x-u*1.9+f*g*.9,v=n.z-f*1.9-u*g*.9;this.dust.emit(p,n.y+.2,v,(Math.random()-.5)*2-u*d*.15,Math.random()*1.2+.3,(Math.random()-.5)*2-f*d*.15,1.8+Math.random()*1.5,.9,.62,.55,.45,.45,2.2)}}if(n.inWater&&d>1)for(let m=0;m<6;m++){let _=Math.random()<.5?-1:1;this.splash.emit(n.x+f*_*1,n.y+.3,n.z-u*_*1,f*_*2+(Math.random()-.5)*2,2+Math.random()*3,-u*_*2+(Math.random()-.5)*2,.9,.35,.8,.88,.95,.6,1.2)}if(n.engineOn&&Math.random()<.35+Math.max(0,n.accel)*.1&&this.smoke.emit(n.x-u*2.9-f*.5,n.y+.45,n.z-f*2.9+u*.5,-u*.6,.3,-f*.6,1.4,.25,.55,.55,.56,.18,2.5),h){let[m,_,g]=h;for(let p=0;p<3;p++)this.fire.emit(m+(Math.random()-.5)*.5,_+.15,g+(Math.random()-.5)*.5,(Math.random()-.5)*.3,.8+Math.random()*.8,(Math.random()-.5)*.3,.5+Math.random()*.5,.55,1.6,.55,.12,.8,.5);Math.random()<.25&&this.sparks.emit(m,_+.4,g,(Math.random()-.5)*1.2,2+Math.random()*3,(Math.random()-.5)*1.2,1.5+Math.random()*1.5,.1,3,1.2,.3,1,1),this.fireLight.position.set(m,_+1,g),this.fireLight.intensity=30+Math.sin(this.acc*17)*6+Math.sin(this.acc*7.3)*8}else this.fireLight.intensity=0}for(let d of[this.dust,this.smoke,this.splash,this.sparks,this.fire])d.update(t);this.moteMat.uniforms.uCam.value.copy(s.position),this.flyMat.uniforms.uCam.value.copy(s.position),this.rainMat.uniforms.uCam.value.copy(s.position),this.moteMat.uniforms.uA.value=(1-r)*(.25+a*.8)*(1-o),this.moteMat.uniforms.uCol.value.copy(l).multiplyScalar(.35),this.flyMat.uniforms.uA.value=r*(1-o)*e.firefly,this.flyMat.uniforms.uCol.value.setRGB(2.5,3.2,.9),this.rainMat.uniforms.uA.value=o,this.rain.visible=this.enabled&&o>.02}};var hc=class{constructor(){this.ctx=null,this.on=!0}start(){if(this.ctx){this.ctx.resume();return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=.6,this.master.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),s=0;for(let l=0;l<n.length;l++)s=.97*s+.03*(Math.random()*2-1),n[l]=s*4;let r=()=>{let l=t.createBufferSource();return l.buffer=e,l.loop=!0,l.start(),l};this.eF=t.createBiquadFilter(),this.eF.type="lowpass",this.eF.frequency.value=400,this.eF.Q.value=2,this.eG=t.createGain(),this.eG.gain.value=0,this.eF.connect(this.eG).connect(this.master),this.o1=t.createOscillator(),this.o1.type="sawtooth",this.o2=t.createOscillator(),this.o2.type="sawtooth",this.o3=t.createOscillator(),this.o3.type="sine";let a=t.createGain();a.gain.value=.25;let o=t.createGain();o.gain.value=.6,this.o1.connect(a).connect(this.eF),this.o2.connect(a),this.o3.connect(o).connect(this.eF),this.o1.start(),this.o2.start(),this.o3.start(),this.wF=t.createBiquadFilter(),this.wF.type="bandpass",this.wF.frequency.value=500,this.wF.Q.value=.6,this.wG=t.createGain(),this.wG.gain.value=0,r().connect(this.wF).connect(this.wG).connect(this.master),this.gF=t.createBiquadFilter(),this.gF.type="lowpass",this.gF.frequency.value=250,this.gG=t.createGain(),this.gG.gain.value=0,r().connect(this.gF).connect(this.gG).connect(this.master),this.rF=t.createBiquadFilter(),this.rF.type="highpass",this.rF.frequency.value=2500,this.rG=t.createGain(),this.rG.gain.value=0,r().connect(this.rF).connect(this.rG).connect(this.master),this.t=0,this.nextBird=2,this.nextCricket=0,this.nextCrack=0}chirp(t,e,n,s,r="sine"){let a=this.ctx,o=a.createOscillator(),l=a.createGain(),c=a.currentTime;o.type=r,o.frequency.setValueAtTime(t,c),o.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(s,c+n*.2),l.gain.exponentialRampToValueAtTime(1e-4,c+n);let h=a.createStereoPanner?a.createStereoPanner():null;h?(h.pan.value=Math.random()*1.6-.8,o.connect(l).connect(h).connect(this.master)):o.connect(l).connect(this.master),o.start(c),o.stop(c+n+.05)}shutter(){this.ctx&&(this.chirp(3e3,800,.05,.3,"square"),setTimeout(()=>this.chirp(2500,600,.06,.25,"square"),90))}thud(t){this.ctx&&this.chirp(120,40,.25,Math.min(.8,t*.1),"sine")}ding(){this.ctx&&(this.chirp(880,880,.35,.15,"triangle"),setTimeout(()=>this.chirp(1320,1320,.5,.12,"triangle"),120))}update(t,e){if(!this.ctx)return;this.master.gain.setTargetAtTime(this.on?.6:0,this.ctx.currentTime,.1);let n=Math.abs(e.v),s=Math.min(5,Math.floor(n/7)),r=e.engineOn?800+(n-s*7)/7*2600*(.6+s*.08)+e.throttle*500:0,a=r/60*1.5,o=this.ctx.currentTime;if(this.o1.frequency.setTargetAtTime(a,o,.05),this.o2.frequency.setTargetAtTime(a*1.007,o,.05),this.o3.frequency.setTargetAtTime(a/2,o,.05),this.eF.frequency.setTargetAtTime(250+e.throttle*900+r*.15,o,.08),this.eG.gain.setTargetAtTime(e.engineOn?(.06+e.throttle*.09)*e.inside:0,o,.1),this.wG.gain.setTargetAtTime(Math.min(.25,n*.006)*(e.onRoad?1:.6),o,.2),this.wF.frequency.setTargetAtTime(300+n*25,o,.2),this.gG.gain.setTargetAtTime(e.onRoad?0:Math.min(.5,n*.03),o,.1),this.rG.gain.setTargetAtTime(e.rain*.12,o,.5),this.t+=t,!e.night&&e.rain<.3&&this.t>this.nextBird){this.nextBird=this.t+1.5+Math.random()*5;let l=2200+Math.random()*1800,c=2+(Math.random()*4|0);for(let h=0;h<c;h++)setTimeout(()=>this.chirp(l,l*(.7+Math.random()*.6),.09+Math.random()*.08,.025),h*130)}if(e.night&&e.rain<.3&&this.t>this.nextCricket){this.nextCricket=this.t+.6+Math.random()*.5;for(let l=0;l<3;l++)setTimeout(()=>this.chirp(4600,4500,.04,.012,"square"),l*55)}e.fire&&this.t>this.nextCrack&&(this.nextCrack=this.t+.05+Math.random()*.4,this.chirp(800+Math.random()*2e3,200,.02,.05*Math.random(),"square"))}};var Sy="1.1.0",ft=i=>document.getElementById(i),wy={low:{pr:.75,shadow:1024,shadowExt:60,shadowRadius:2,msaa:0,seg:50,ring:3,detailRing:1,treeStep:9,treeHi:40,treeLo:400,treeBB:9e3,lod0:22,lod1:90,treeFar:600,grass:9e3,tex:256,aniso:4,reflect:0},medium:{pr:1,shadow:2048,shadowExt:80,shadowRadius:2.5,msaa:0,seg:66,ring:4,detailRing:1,treeStep:7,treeHi:100,treeLo:900,treeBB:18e3,lod0:34,lod1:125,treeFar:850,grass:26e3,tex:512,aniso:8,reflect:256},high:{pr:1.25,shadow:4096,shadowExt:105,shadowRadius:3,msaa:4,seg:100,ring:5,detailRing:1,treeStep:5.8,treeHi:260,treeLo:1800,treeBB:4e4,lod0:50,lod1:165,treeFar:1050,grass:56e3,tex:512,aniso:8,reflect:512},ultra:{pr:2,shadow:4096,shadowExt:130,shadowRadius:3.5,msaa:4,seg:100,ring:6,detailRing:2,treeStep:5.2,treeHi:700,treeLo:3500,treeBB:7e4,lod0:75,lod1:220,treeFar:1300,grass:1e5,tex:1024,aniso:16,reflect:1024}},Vp=matchMedia("(pointer: coarse)").matches,Bp=(()=>{try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return i.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}})(),Ey=/intel|uhd|iris|vega \d+ graphics|radeon\(tm\) graphics|mali|adreno/i.test(Bp)&&!/arc/i.test(Bp),Vr=localStorage.getItem("sb-quality")||(Vp?"low":Ey?"medium":"high"),_n={...wy[Vr],name:Vr,envOn:1};_n.pr=Math.min(_n.pr,window.devicePixelRatio||1)*1;var Ri=ft("gl"),Qn=new Gl({canvas:Ri,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});Qn.setPixelRatio(_n.pr);Qn.shadowMap.enabled=!0;Qn.shadowMap.type=Ds;Qn.toneMapping=Jn;Qn.outputColorSpace=Ts;var Yi=new Fi,we=new $e(62,1,.3,14e3),Nu=wp(_n),me=new rc(Qn,Yi,_n),Ai=new ec(Yi,Nu,_n,Qn),X=new ic(Yi,Nu),hi=new lc(Qn,_n),Wp=new cc(Yi),Vn=new hc,qe=null;if(_n.reflect){qe=new Xl(new Zn(1,72),{textureWidth:_n.reflect,textureHeight:_n.reflect,waterNormals:up(),sunDirection:new D,sunColor:16777215,waterColor:797235,distortionScale:1.6,fog:!1,alpha:1}),qe.material.fragmentShader=qe.material.fragmentShader.replace("diffuseLight * 0.3 + scatter","diffuseLight * 0.012 + scatter"),qe.material.uniforms.size.value=5,qe.visible=!1,qe.rotation.x=-Math.PI/2,Yi.add(qe);let i=qe.onBeforeRender;qe.onBeforeRender=(...t)=>{let e=Ai.grass.meshes;e.forEach(n=>n.visible=!1),i.apply(qe,t),e.forEach(n=>n.visible=!0)}}var bc="switchback-save",Fu="switchback-album",Xp=()=>({v:1,cash:250,fuel:70,rest:.9,hour:7.4,day:1,ups:{},paint:"sage",paints:["sage"],seen:{},sold:{},job:null,km:0,photos:0,x:ln(0)+1.8,z:0,yaw:0,weather:0,grade:"film",fx:{}}),Z=Xp();try{let i=JSON.parse(localStorage.getItem(bc));i&&i.v===1&&(Z={...Xp(),...i})}catch{}var Uu=!!localStorage.getItem(bc),gs=[];try{gs=JSON.parse(localStorage.getItem(Fu))||[]}catch{}function cn(){Z.x=X.x,Z.z=X.z,Z.yaw=X.yaw,Z.ups=X.ups,Z.paint=X.paint;try{localStorage.setItem(bc,JSON.stringify(Z))}catch{}}X.ups=Z.ups;X.paint=Z.paint;X.applyLook();X.place(Z.x,Z.z,Z.yaw);X.onHit=i=>{Vn.thud(i),Br=Math.min(1,i/8)};Z.grade&&Ur[Z.grade]&&Mu(hi,Ur[Z.grade]);var qp=[["noise","Procedural noise","The whole world: terrain, road, forests, textures",null],["normal","Normal maps","Asphalt, ground, rock, bark, paint, tyres",i=>jl("normal",i)],["rough","Roughness maps","Wet patches, paint lines, solar glass",i=>jl("rough",i)],["ao","Ambient occlusion","Screen-space AO + baked cavity AO + maps + contact shadow",i=>{jl("ao",i),X.blob.visible=i,hi.on.ao=i}],["hdr","HDR sky lighting","Physical sky with clouds lights the scene",i=>{_n.envOn=i?1:0}],["shadow","Soft shadows","Filtered sun/moon shadows",i=>{Qn.shadowMap.enabled=i,Yi.traverse(t=>t.material&&(t.material.needsUpdate=!0))}],["reflect","Planar reflection","Mirror-camera lake reflections",i=>{Iu=i}],["sss","Subsurface scattering","Light through leaves, grass and the awning",i=>{ve.uSSS.value=i?1:0}],["particles","Particles","Dust, exhaust, splashes, motes, fireflies, rain, fire",i=>Wp.setEnabled(i)],["rays","Volumetric light","God rays, height fog, headlight beams",i=>{hi.on.rays=i,hi.on.fog=i,Yp=i}],["blur","Motion blur","Camera motion blur, van stays sharp",i=>{hi.on.blur=i}],["grade","Colour grade","AgX tone map, lift/gain, split tone, vignette, grain",i=>{hi.on.grade=i}],["bloom","Bloom","HDR glow on sun, lamps, fire",i=>{hi.on.bloom=i}]],Iu=!!_n.reflect,Yp=!0;for(let[i,,,t]of qp)t&&Z.fx[i]===!1&&t(!1);function Zp(){let i=ft("fxList");i.innerHTML="";for(let[e,n,s,r]of qp){let a=document.createElement("div");a.className="tog";let o=Z.fx[e]!==!1&&!(e==="reflect"&&!_n.reflect);a.innerHTML=`<div>${n}<small>${s}${e==="reflect"&&!_n.reflect?" (off on Low)":""}${r?"":" \xB7 always on"}</small></div><div class="switch ${o?"on":""}"></div>`,r&&(a.querySelector(".switch").onclick=l=>{let c=Z.fx[e]===!1;Z.fx[e]=c,l.target.classList.toggle("on",c),r(c),cn()}),i.appendChild(a)}let t=ft("gTabs");t.innerHTML="";for(let e in Ur){let n=document.createElement("button");n.className="k"+(Z.grade===e?" sel":""),n.textContent=Ur[e].name,n.onclick=()=>{Z.grade=e,Mu(hi,Ur[e]),Zp(),cn()},t.appendChild(n)}document.querySelectorAll("#qTabs .k").forEach(e=>{e.classList.toggle("sel",e.dataset.q===Vr),e.onclick=()=>{cn(),localStorage.setItem("sb-quality",e.dataset.q),location.reload()}})}var Ba={},Xs=null,fs=0,ps=0,xc=0,Hr=1,Ge=0,Br=0,Rn={throttle:0,brake:0,steer:0,hand:!1};addEventListener("keydown",i=>{if(i.repeat){["Tab","Space"].includes(i.code)&&i.preventDefault();return}Ba[i.code]=!0,Vn.start(),kr&&!vc()&&(i.code==="KeyE"&&wc(),i.code==="KeyC"&&(Ge=(Ge+1)%4,Hn=null,De(["Chase cam","Far cam","Cab cam","Cinematic cam"][Ge])),i.code==="KeyL"&&(X.headlights=!X.headlights,Ec=!0),i.code==="KeyP"&&Bu(!1),i.code==="KeyH"&&document.body.classList.toggle("hide-ui")),i.code==="KeyN"&&Kp(),i.code==="Tab"&&(i.preventDefault(),xs("albumS")),i.code==="KeyO"&&xs("setS"),i.code==="F1"&&(i.preventDefault(),xs("helpS")),i.code==="Escape"&&Wr(),["Space","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{Ba[i.code]=!1});Ri.addEventListener("pointerdown",i=>{Xs={x:i.clientX,y:i.clientY},Ri.setPointerCapture(i.pointerId)});Ri.addEventListener("pointermove",i=>{!Xs||i.pointerType==="touch"||(fs-=(i.clientX-Xs.x)*.006,ps=wn.clamp(ps+(i.clientY-Xs.y)*.004,-.4,.9),Xs={x:i.clientX,y:i.clientY},xc=2.5)});Ri.addEventListener("pointerup",()=>{Xs=null});Ri.addEventListener("wheel",i=>{Hr=wn.clamp(Hr*(1+Math.sign(i.deltaY)*.1),.6,2.2)},{passive:!0});var Or={L:0,R:0,G:0,B:0};if(Vp){ft("touch").style.display="block";for(let[i,t]of[["tL","L"],["tR","R"],["tG","G"],["tB","B"]]){let e=ft(i);e.addEventListener("pointerdown",n=>{Or[t]=1,e.classList.add("down"),Vn.start(),n.preventDefault()});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>{Or[t]=0,e.classList.remove("down")})}ft("tE").onclick=()=>wc(),ft("tC").onclick=()=>{Ge=(Ge+1)%4,Hn=null}}var Op=[];function Ty(){let i=e=>Ba[e]?1:0;Rn.throttle=Math.max(i("KeyW"),i("ArrowUp"),Or.G),Rn.brake=Math.max(i("KeyS"),i("ArrowDown"),Or.B),Rn.steer=Math.max(i("KeyD"),i("ArrowRight"),Or.R)-Math.max(i("KeyA"),i("ArrowLeft"),Or.L),Rn.hand=!!Ba.Space;let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=Math.abs(e.axes[0])>.12?e.axes[0]:0;n&&(Rn.steer=Math.sign(n)*Math.pow(Math.abs(n),1.4)),Rn.throttle=Math.max(Rn.throttle,e.buttons[7]?.value||0),Rn.brake=Math.max(Rn.brake,e.buttons[6]?.value||0),e.buttons[1]?.pressed&&(Rn.hand=!0);let s=e.buttons.map(a=>a.pressed),r=a=>Op[a];s[0]&&!r(0)&&(vc()?Wr():wc()),s[3]&&!r(3)&&(Ge=(Ge+1)%4,Hn=null),s[2]&&!r(2)&&(X.headlights=!X.headlights,Ec=!0),s[9]&&!r(9)&&xs("setS"),s[8]&&!r(8)&&xs("albumS"),Math.abs(e.axes[2])>.2&&(fs-=e.axes[2]*.04,xc=1.5),Op=s;break}}function De(i,t=3200){let e=document.createElement("div");for(e.className="toast disp",e.innerHTML=i,ft("toasts").appendChild(e),setTimeout(()=>e.remove(),t);ft("toasts").children.length>4;)ft("toasts").firstChild.remove()}var zp=0;function $p(i,t){ft("bannerS").textContent=i,ft("bannerT").textContent=t,ft("banner").style.opacity=1,clearTimeout(zp),zp=setTimeout(()=>ft("banner").style.opacity=0,3500)}var vc=()=>!!document.querySelector(".sheet.open");function Jp(i){Wr(),ft(i).classList.add("open"),i==="setS"&&Zp(),i==="albumS"&&Cy()}function xs(i){ft(i).classList.contains("open")?Wr():Jp(i)}function Wr(){for(let i of document.querySelectorAll(".sheet.open"))i.id!=="campS"&&i.classList.remove("open")}document.querySelectorAll("[data-close]").forEach(i=>i.onclick=Wr);ft("bAlbum").onclick=()=>xs("albumS");ft("bSet").onclick=()=>xs("setS");ft("bHelp").onclick=ft("bHelp2").onclick=()=>xs("helpS");function Kp(){Vn.on=!Vn.on,ft("bSnd").classList.toggle("orange",!Vn.on),ft("bSnd").textContent=Vn.on?"Snd":"Muted"}ft("bSnd").onclick=Kp;var Gn=i=>"$"+Math.round(i).toLocaleString();function Sc(i){let t=Math.floor(i)%24,e=Math.floor(i%1*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var pc=null;function jp(){pc=null;let i=1e9;for(let t of En(X.z,80)){let e=Math.hypot(t.x-X.x,t.z-X.z);e<(t.type==="outpost"?26:22)&&e<i&&(i=e,pc=t)}return pc}function Ay(){return Z.weather>.5?["rain","in the rain",1.4]:me.night>.6?["night","at night",1.7]:me.golden>.35?["golden","at golden hour",1.8]:["day","by day",1]}function wc(){if(Ie)return;if(Z.fuel<=.05&&Math.abs(X.v)<1){let t=Math.min(90,Math.max(0,Z.cash));Z.cash-=t,Z.fuel=20,De(t?`Fuel truck came by: <b>\u2212${Gn(t)}</b> for 20 L`:"Fuel truck driver felt sorry for you: 20 L free"),cn();return}let i=jp();if(Math.abs(X.v)>2.5){i&&De("Stop first");return}if(i&&i.type==="outpost")return em(i);if(i&&i.type==="view")return Bu(!0,i);if(i&&i.type==="camp")return Lu(i);if(Qp())return Lu(null)}var Qp=()=>X.ups.solar&&X.ups.water&&!X.onRoad&&Math.abs(X.v)<1&&!pc,tm=null,zr="fuel";function em(i){if(tm=i,Jp("shop"),ft("shopT").textContent=i.name,ft("shopSub").textContent="Outpost "+i.outpostIndex+" \xB7 "+Hs(i.rz),Z.job&&Z.job.to===i.outpostIndex){let t=Z.job.pay;Z.cash+=t,De(`Delivered ${Z.job.what}: <b>+${Gn(t)}</b>`),Vn.ding(),Z.job=null,cn()}zr="fuel",ms()}document.querySelectorAll("#shopTabs .k").forEach(i=>i.onclick=()=>{zr=i.dataset.tab,ms()});var uc=1.55;function ms(){document.querySelectorAll("#shopTabs .k").forEach(s=>s.classList.toggle("sel",s.dataset.tab===zr)),ft("shopCash").textContent=Gn(Z.cash);let i=ft("shopBody"),t=X.stats;i.innerHTML="";let e=(s,r,a,o,l,c,h="")=>{let d=document.createElement("div");if(d.className="item"+(c?" own":""),d.innerHTML=`<div><h4>${h}${s}</h4><p>${r}</p></div><div class="row"><span class="cost">${a}</span></div>`,o){let u=document.createElement("button");u.className="k orange",u.textContent=o,u.onclick=l,d.querySelector(".row").appendChild(u),o==="\u2014"&&(u.disabled=!0)}return i.appendChild(d),d},n=document.createElement("div");if(n.className="list",i.appendChild(n),zr==="fuel"){let s=t.tank-Z.fuel,r=s*uc;e("Fill the tank",`${Z.fuel.toFixed(0)} / ${t.tank} L. Diesel is ${Gn(uc)}.55 a litre today.`.replace(".55.55",".55"),Gn(r),s>.5?"Fill up":"\u2014",()=>{let a=Math.min(s,Z.cash/uc);if(a<=0)return De("Not enough cash");Z.fuel+=a,Z.cash-=a*uc,De(`Filled ${a.toFixed(0)} L`),cn(),ms()}),e("Coffee + a sandwich","Wakes you up a bit: +20% rest.",Gn(9),"Buy",()=>{if(Z.cash<9)return De("Not enough cash");Z.cash-=9,Z.rest=Math.min(1,Z.rest+.2),De("That hit the spot"),cn(),ms()}),e("Save the game","The game also saves when you camp and at every outpost.","","Save",()=>{cn(),De("Saved")})}else if(zr==="garage")for(let s of xu){let r=!!X.ups[s.id],a=s.needs&&!X.ups[s.needs];e(s.name,s.desc+(a?` Needs: ${xu.find(o=>o.id===s.needs).name}.`:""),r?"":Gn(s.cost),r?null:a?"\u2014":"Fit",()=>{if(Z.cash<s.cost)return De("Not enough cash");Z.cash-=s.cost,X.ups[s.id]=!0,X.applyLook(),Vn.ding(),De(`Fitted: <b>${s.name}</b>`),cn(),ms()},r)}else if(zr==="paint")for(let s in Fa){let r=Fa[s],a=Z.paints.includes(s),o=X.paint===s,l=`<span class="sw" style="background:linear-gradient(#${r.up.toString(16).padStart(6,"0")} 50%, #${r.lo.toString(16).padStart(6,"0")} 50%)"></span>`;e(r.name,o?"On the van now.":a?"You own this one.":"Respray in a couple of hours.",a?"":Gn(r.cost),o?null:a?"Use":"Spray",()=>{if(!a){if(Z.cash<r.cost)return De("Not enough cash");Z.cash-=r.cost,Z.paints.push(s),Z.hour+=2}X.paint=s,X.applyLook(),cn(),ms()},o,l)}else{let s=tm.outpostIndex,r=["a crate of apples","mail sacks","a guitar amp","bike parts","seed packets","a box of books","fresh bread","a fridge motor","canning jars","a wedding cake","climbing rope","honey jars"];Z.job&&e("Current job",`${Z.job.what} to outpost ${Z.job.to}. Pays ${Gn(Z.job.pay)}.`,"","Drop it",()=>{Z.job=null,cn(),ms()});for(let a=0;a<4;a++){let o=a%2?-1:1,l=a<2?1:2,c=s+o*l,h=r[Math.abs((s*7+a*3+Z.day*5)%r.length)],d=l*zs*4/1e3,u=Math.round((55+d*38*(1+(l-1)*.15))*(X.ups.box?1.25:1));e(`${h[0].toUpperCase()+h.slice(1)} \u2192 Outpost ${c}`,`${d.toFixed(1)} km ${o>0?"north, the way you are going":"south, back the way"}.`,Gn(u),Z.job?"\u2014":"Take",()=>{Z.job={to:c,pay:u,what:h},De(`Job: ${h} to outpost ${c}`),cn(),ms()})}}}async function Bu(i,t){Vn.shutter(),mc=e=>{let[n,s,r]=Ay(),a=0,o=t?t.name:Hs(X.z);if(i&&t){let l=t.id+":"+n;if(Z.sold[l])De(`Already sold ${t.name} ${s}. Come back at another time of day.`,4200);else{let c=Gi(t.rz,300).some(h=>Math.abs(h.zc-t.rz)<300)?25:0;a=Math.round((45+c)*r*(X.ups.camera?1.6:1)*(.9+Ei(t.rz)*.5)),Z.sold[l]=1,Z.cash+=a,De(`Sold a photo of ${t.name} ${s}: <b>+${Gn(a)}</b>`,4200)}}Z.photos++,gs.unshift({url:e,place:o,when:`Day ${Z.day} \xB7 ${Sc(Z.hour)}`,pay:a}),gs=gs.slice(0,30);try{localStorage.setItem(Fu,JSON.stringify(gs))}catch{gs.pop()}cn()}}var mc=null,dc=0;function Ry(){let i=document.createElement("canvas");i.width=384,i.height=216;let t=i.getContext("2d"),e=Ri.width,n=Ri.height,s=16/9,r=e,a=e/s;return a>n&&(a=n,r=n*s),t.drawImage(Ri,(e-r)/2,(n-a)/2,r,a,0,0,384,216),i.toDataURL("image/jpeg",.82)}function Cy(){let i=ft("albumG");i.innerHTML=gs.length?"":'<p style="color:#9a9a96;font:300 14px Inter">No photos yet. Stop at a lookout and press E, or press P anywhere.</p>',ft("albumSub").textContent=`${Z.photos} photos taken \xB7 ${Object.keys(Z.sold).length} sold`;for(let t of gs){let e=document.createElement("figure");e.innerHTML=`<img src="${t.url}" alt=""><figcaption>${t.place}<br>${t.when}${t.pay?" \xB7 +$"+t.pay:""}</figcaption>`,i.appendChild(e)}}var Ie=null;function Lu(i){Ie={p:i,fire:null},X.v=0,X.camped=!0,X.applyLook();{let t=Math.cos(X.yaw),e=-Math.sin(X.yaw),n=Math.sin(X.yaw),s=Math.cos(X.yaw),r=X.x-t*4.6+n*.6,a=X.z-e*4.6+s*.6;Ie.fire=[r,vn(r,a),a]}Ie.ring=Py(Ie.fire),document.body.classList.add("camping"),ft("campT").textContent=i?i.name:"Wild camp",ft("campSub").textContent=i?"Campsite":"Off grid \xB7 solar + water",ft("campTxt").textContent=(X.ups.awning?"Awning out, string lights on. ":"")+(X.ups.bed?"The bed is made and the stove is on. ":"You sleep on a foam pad in the back. ")+`Rest ${Math.round(Z.rest*100)}%.`,ft("campS").classList.add("open"),Ge=4,Ec=!1,cn()}function Py(i){let t=new ce;for(let e=0;e<9;e++){let n=e/9*6.283,s=new $t(new Ps(.2),Nu.rock);s.position.set(i[0]+Math.cos(n)*.7,i[1]+.1,i[2]+Math.sin(n)*.7),s.castShadow=!0,t.add(s)}return Yi.add(t),t}function nm(){Ie&&(Ie.ring&&Yi.remove(Ie.ring),Ie=null,X.camped=!1,X.applyLook(),ft("campS").classList.remove("open"),Ge=0,document.body.classList.remove("camping"))}function im(i,t){ft("fade").style.opacity=1,setTimeout(()=>{let e=(i-Z.hour%24+24)%24;e<.5&&(e+=24),Z.hour+=e,Z.day=Math.floor(Z.hour/24)+1,Z.rest=Math.min(1,Math.max(Z.rest,t*(X.ups.awning?1:.85))),X.ups.bed&&e>6&&(Z.cash+=25,De("Cooked dinner in the van: <b>+$25</b> saved")),Z.weather=Math.random()<.2?1:0,Oa=Z.weather,De(`Day ${Z.day}. Rest ${Math.round(Z.rest*100)}%`),cn(),ft("campTxt").textContent=`Day ${Z.day}, ${Sc(Z.hour)}. Rest ${Math.round(Z.rest*100)}%.`,setTimeout(()=>ft("fade").style.opacity=0,300)},850)}ft("cSleep").onclick=()=>im(7,1);ft("cSunset").onclick=()=>im(19.4,.75);ft("cHour").onclick=()=>{Z.hour+=1,Z.rest=Math.min(1,Z.rest+.08),ft("campTxt").textContent=`${Sc(Z.hour)}. Rest ${Math.round(Z.rest*100)}%.`};ft("cPack").onclick=nm;var za=i=>{Z.hour=Math.floor(Z.hour/24)*24+i};ft("tDawn").onclick=()=>za(6.2);ft("tNoon").onclick=()=>za(12.5);ft("tDusk").onclick=()=>za(19.6);ft("tNight").onclick=()=>za(22.5);ft("tRain").onclick=()=>{Oa=Oa>.5?0:1};ft("tHide").onclick=()=>{Wr(),document.body.classList.toggle("hide-ui")};ft("gSave").onclick=()=>{cn(),De("Saved")};ft("gNew").onclick=ft("bNew").onclick=()=>{confirm("Start over with a new van? Your save and album are wiped.")&&(localStorage.removeItem(bc),localStorage.removeItem(Fu),location.reload())};var Ws=new D,Su=new D,Hn=null,Du=!1;function sm(i){let t=window.__sb&&window.__sb.tune.cam;if(t){we.position.set(...t[0]),we.lookAt(...t[1]),we.fov=t[2]||60,we.updateProjectionMatrix();return}let e=new D(Math.sin(X.yaw),0,Math.cos(X.yaw)),n=new D(X.x,X.y,X.z);xc-=i,xc<0&&!Xs&&(fs*=Math.exp(-i*1.5),ps*=Math.exp(-i*1.5));let s=new D,r=new D,a=62,o=6;if(Ge===4&&Ie){let c=Math.cos(X.yaw),h=-Math.sin(X.yaw),d=Math.sin(X.yaw),u=Math.cos(X.yaw),f=Math.sin(ve.uTime.value*.05)*3,m=9*Hr,_=fs,g=-c*m+d*(5+f),p=-h*m+u*(5+f);s.set(X.x+g*Math.cos(_)-p*Math.sin(_),X.y+2.2+ps*6,X.z+g*Math.sin(_)+p*Math.cos(_)),r.set((X.x+Ie.fire[0])/2,X.y+1.2,(X.z+Ie.fire[2])/2),a=55,o=3}else if(Ge===0||Ge===1||Ge===4){let c=Ge===1?1.7:1,h=(Ge===4?11:9.5)*c*Hr,d=(Ge===4?3.2:3.4)*c*Hr,u=X.yaw+fs+(Ge===4?2.2+ve.uTime.value*.03:0);s.set(X.x-Math.sin(u)*h*Math.cos(ps),X.y+d+Math.sin(ps)*h,X.z-Math.cos(u)*h*Math.cos(ps)),r.copy(n).addScaledVector(e,Ge===4?0:3).add(new D(0,1.8,0)),a=60+Math.min(12,Math.abs(X.v)*.25)}else if(Ge===2){let c=new D(0,1,0).applyQuaternion(X.root.quaternion),h=new D(0,0,1).applyQuaternion(X.root.quaternion);s.copy(n).addScaledVector(c,2.05+X.stats.lift).addScaledVector(h,1.25).add(new D(Math.cos(X.yaw)*.38,0,-Math.sin(X.yaw)*.38)),r.copy(s).addScaledVector(h,20).addScaledVector(new D(Math.cos(X.yaw+fs*0),0,0),0);let d=new D(Math.sin(X.yaw+fs),0,Math.cos(X.yaw+fs));r.copy(s).addScaledVector(d,20).addScaledVector(c,-1.5+ps*-10),a=70,o=40}else{if(!Hn||Math.hypot(Hn.x-X.x,Hn.z-X.z)>70||(Hn.z-X.z)*Math.sign(X.v||1)*Math.cos(X.yaw)<-45){let c=X.z+Math.cos(X.yaw)*(30+Math.random()*30)*Math.sign(X.v||1),h=Math.random()<.5?-1:1,d=9+Math.random()*18,u=ks(c),f=Math.hypot(u,1),m=ln(c)+h*d/f,_=c-h*d*u/f;Hn={x:m,z:_,y:vn(m,_)+1.6+Math.random()*5,fov:35+Math.random()*20}}s.set(Hn.x,Hn.y,Hn.z),r.copy(n).add(new D(0,1.3,0)),a=Hn.fov,o=50}Du||(Ws.copy(s),Su.copy(r),Du=!0),Ws.lerp(s,1-Math.exp(-i*o)),Su.lerp(r,1-Math.exp(-i*(o+4)));let l=vn(Ws.x,Ws.z)+.9;Ws.y<l&&(Ws.y=l),we.position.copy(Ws),Br>0&&(we.position.x+=(Math.random()-.5)*Br*.3,we.position.y+=(Math.random()-.5)*Br*.3,Br=Math.max(0,Br-i*2.5)),we.lookAt(Su),we.fov+=(a-we.fov)*Math.min(1,i*3),we.updateProjectionMatrix()}var Iy=ft("map").getContext("2d");function Ly(){let e=Iy;e.clearRect(0,0,360,360),e.fillStyle="#0b0c0d",e.fillRect(0,0,360,360),e.save(),e.translate(360/2,360/2+60),e.rotate(X.yaw+Math.PI),e.scale(-1,1),e.strokeStyle="#1c1d1f",e.lineWidth=1;let n=X.x%100,s=X.z%100;for(let r=-8;r<=8;r++)e.beginPath(),e.moveTo((r*100-n)*.28,-800*.28),e.lineTo((r*100-n)*.28,800*.28),e.stroke(),e.beginPath(),e.moveTo(-800*.28,(r*100-s)*.28),e.lineTo(800*.28,(r*100-s)*.28),e.stroke();for(let r of Gi(X.z,900))e.fillStyle="#1d3842",e.beginPath(),e.arc((r.xc-X.x)*.28,(r.zc-X.z)*.28,r.rad*.28,0,7),e.fill();e.strokeStyle="#d8d8d4",e.lineWidth=3,e.beginPath();for(let r=X.z-900;r<X.z+900;r+=10){let a=(ln(r)-X.x)*.28,o=(r-X.z)*.28;r===X.z-900?e.moveTo(a,o):e.lineTo(a,o)}e.stroke();for(let r of En(X.z,900)){let a=(r.x-X.x)*.28,o=(r.z-X.z)*.28;e.fillStyle=r.type==="outpost"?"#ff5a1f":r.type==="camp"?"#6fbf5a":"#f2d36b",e.beginPath(),r.type==="outpost"?e.rect(a-6,o-6,12,12):e.arc(a,o,5.5,0,7),e.fill()}e.restore(),e.fillStyle="#ff5a1f",e.beginPath(),e.moveTo(360/2,360/2+48),e.lineTo(360/2-9,360/2+70),e.lineTo(360/2+9,360/2+70),e.fill(),e.fillStyle="#8d8d89",e.font="500 18px IBM Plex Mono, monospace",e.fillText("N",360/2-6,24)}var wu=0,gc="",Gr=60;function Dy(i){if(wu-=i,wu>0)return;wu=.15,ft("spd").firstChild.nodeValue=Math.round(Math.abs(X.v)*3.6);let t=X.stats;ft("fuelT").textContent=Z.fuel.toFixed(0)+" / "+t.tank+" L",ft("fuelB").firstChild.style.width=Z.fuel/t.tank*100+"%",ft("fuelB").classList.toggle("low",Z.fuel<12),ft("restT").textContent=Math.round(Z.rest*100)+"%",ft("restB").firstChild.style.width=Z.rest*100+"%",ft("restB").classList.toggle("low",Z.rest<.2),ft("ledL").classList.toggle("on",X.headlights),ft("surf").textContent=X.inWater?"Water":X.onRoad?"Asphalt":"Off road",ft("odo").textContent=Z.km.toFixed(1)+" km",ft("clock").textContent=Sc(Z.hour),ft("day").textContent="Day "+Z.day,ft("cash").textContent=Gn(Z.cash),ft("wx").textContent=Z.weather>.5?"Rain":me.night>.5?"Clear night":"Clear",ft("fps").textContent=Math.round(Gr)+" fps \xB7 "+Vr;let e=Hs(X.z);ft("region").textContent=e,e!==gc&&(gc&&$p("Entering",e),gc=e);let n=Math.cos(X.yaw)>=0?1:-1,s=En(X.z+n*1600,1700).filter(l=>(l.rz-X.z)*n>15).sort((l,c)=>(l.rz-c.rz)*n).slice(0,3),r={outpost:"Outpost",camp:"Camp",view:"Lookout"};if(s[0]&&(ft("nextName").textContent=s[0].name+" \xB7 "+(Math.abs(s[0].rz-X.z)/1e3).toFixed(1)+" km"),ft("nextList").innerHTML=s.slice(1).map(l=>`${r[l.type]} ${(Math.abs(l.rz-X.z)/1e3).toFixed(1)} km`).join("<br>"),Z.job){ft("job").style.display="block";let l=Z.job.to*4*zs+325-X.z;ft("job").textContent=`JOB \xB7 ${Z.job.what} \u2192 Outpost ${Z.job.to} \xB7 ${(Math.abs(l)/1e3).toFixed(1)} km ${l>0?"N":"S"} \xB7 ${Gn(Z.job.pay)}`}else ft("job").style.display="none";let a=jp(),o="";Ie?o="":Z.fuel<=.05?o=Math.abs(X.v)<1?"Out of fuel. Call the fuel truck ($90 for 20 L)":"Out of fuel\u2026":a?o=Math.abs(X.v)>2.5?"Stop to use "+a.name:a.type==="outpost"?"Fuel, garage and jobs":a.type==="camp"?"Make camp here":"Take a photo to sell":Qp()&&(o="Wild camp here"),ft("prompt").style.display=o?"flex":"none",ft("pt").textContent=o,Ly()}var Eu=0,Tu=1,kp=new D(1e9,0,0),kr=!1,_c=performance.now(),Oa=Z.weather,Au=0,Ec=!1,Ru=0,Cu=0,qi=1,fc=4,Hp=1;function Ny(i){fc-=i,!(fc>0||document.hidden)&&(fc=1.5,Gr<42&&qi>.56?(Hp=qi,qi=Math.max(.55,qi*.87),yc()):Gr>57&&qi<1&&qi*1.1<Hp&&(qi=Math.min(1,qi*1.08),yc(),fc=4))}function yc(){let i=innerWidth,t=innerHeight;Qn.setSize(i,t,!1),we.aspect=i/t,we.updateProjectionMatrix();let e=_n.pr*qi;Qn.setPixelRatio(e),Qn.setSize(i,t,!1),hi.setSize(Math.floor(i*e),Math.floor(t*e))}addEventListener("resize",yc);yc();var Mc=!1;function Tc(i){Mc||requestAnimationFrame(Tc);let t=Math.min(.05,(i-_c)/1e3);_c=i,Gr+=(1/Math.max(t,.001)-Gr)*.05,ve.uTime.value+=t,Ty();let e=!kr||vc()&&!Ie;if(!e||Ie){let a=Ie?t*2:t;Z.hour+=a/60,Z.day=Math.floor(Z.hour/24)+1,Ie||(Z.rest=Math.max(0,Z.rest-a/60/17)),Au-=a,Au<0&&(Au=25+Math.random()*40,Oa=Math.random()<.16?1:0),Z.weather+=(Oa-Z.weather)*Math.min(1,t*.08)}let n=me.night;if(Ec||(X.headlights=(n>.35||Z.weather>.6)&&!Ie),!e&&!Ie){let a=X.update(t,{...Rn,throttle:Rn.throttle*(Z.rest<.05?.6:1)},Ai,Z.fuel>.05);if(Z.km+=a.dist/1e3,Z.fuel=Math.max(0,Z.fuel-a.dist*125e-6*(.45+Rn.throttle*.9)*(X.onRoad?1:1.3)-(X.engineOn?t*4e-4:0)),X.engineOn=Z.fuel>.05,Ru-=t,Ru<0){Ru=1;for(let o of Gi(X.z,200))!Z.seen[o.id]&&Math.hypot(o.xc-X.x,o.zc-X.z)<o.rad+140&&(Z.seen[o.id]=1,Z.cash+=30,De(`Found <b>${o.name}</b> \xB7 +$30`),Vn.ding());for(let o of En(X.z,60))!Z.seen[o.id]&&Math.hypot(o.x-X.x,o.z-X.z)<40&&(Z.seen[o.id]=1,o.type==="view"&&De(`Lookout: <b>${o.name}</b> \xB7 stop and press E`));Z.rest<.15&&Math.random()<.05&&De("You are getting tired. Find a campsite."),Z.fuel<8&&Math.random()<.04&&De("Fuel is low")}Cu-=t,Cu<0&&(Cu=20,cn())}else X.v*=.9,X.sync();if(X.setLights(n,!0),ve.uWet.value=wn.smoothstep(Z.weather,.3,.9),ve.uWind.value=1+Z.weather*1.5,sm(t),we.getWorldDirection(me.ahead||(me.ahead=new D)),me.ahead.y=0,me.ahead.normalize(),me.update(Z.hour%24,we.position,new D(X.x,X.y,X.z),Z.weather),Eu-=t,Eu<0||we.position.distanceTo(kp)>15?(Eu=.3,kp.copy(we.position),Tu=Ai.update(we.position,kr?6:30)):Tu&&(Tu=Ai.update(we.position,4)),Ai.nightLights(n>.3),Ie?X.bulbMat.emissiveIntensity=n>.2||me.golden>.3?14:0:X.bulbMat.emissiveIntensity=0,qe){let a=null,o=1e9;for(let l of Ai.lakeObjs.values()){let c=l.userData.lake,h=Math.hypot(c.xc-we.position.x,c.zc-we.position.z)-c.rad;h<o&&(o=h,a=l)}for(let l of Ai.lakeObjs.values())l.visible=!(Iu&&l===a&&o<420);if(a&&Iu&&o<420){let l=a.userData.lake;qe.visible=!0,qe.position.set(l.xc,l.level+.02,l.zc),qe.scale.setScalar(l.rad+80),qe.material.uniforms.sunDirection.value.copy(me.lightDir),qe.material.uniforms.sunColor.value.copy(me.sun.color).multiplyScalar(me.sun.intensity/10),qe.material.uniforms.time.value=ve.uTime.value*.4,qe.material.uniforms.waterColor.value.setRGB(.012,.045,.05).multiplyScalar(me.av*1.1+.02),qe.material.uniforms.distortionScale.value=1.2+Z.weather*3}else qe.visible=!1}Wp.update(t,{van:X,cam:we,night:n,golden:me.golden,rain:wn.smoothstep(Z.weather,.4,.9),sunCol:me.sun.color,light:new ut(.8,.9,1).multiplyScalar(me.av*.6+.03).add(me.sun.color.clone().multiplyScalar(me.sun.intensity*.09)),campfire:Ie?Ie.fire:null,firefly:1-Ei(X.z)*.6}),Vn.update(t,{v:X.v,throttle:e?0:Rn.throttle,engineOn:X.engineOn&&!Ie,onRoad:X.onRoad,rain:wn.smoothstep(Z.weather,.4,.9),night:n>.5,inside:Ge===2?1.4:1,fire:!!Ie}),X.beams.visible=X.beams.visible&&Yp;let s=me.sunDir.y,r=95e-6+Z.weather*.0011+Math.max(0,1-Math.abs(Z.hour%24-6.7)/1.5)*55e-5+me.golden*8e-5;if(dc=Math.max(0,dc-t*3),hi.render(Yi,we,{fogCol:me.fogColor,sunFog:me.sunFog,skyCube:me.cubeRT.texture,sunDir:me.lightDir,fogDensity:r,fogBase:wi(X.z)-20,raysAmt:(s>-.05?.05+me.golden*.4:.2*n)*(1-Z.weather*.85),raysCol:s>-.05?me.sun.color.clone().multiplyScalar(.55):new ut(.3,.35,.5),shutter:Math.min(1,1/60/Math.max(t,1/240))*.55,exposure:(window.__sb?.tune.exp??1)*me.exposure*(Z.rest<.1?.92:1),time:ve.uTime.value,drowsy:Math.max(0,(.12-Z.rest)/.12),flash:dc}),mc){let a=mc;mc=null,a(Ry()),dc=1}kr&&(Dy(t),Mc||Ny(t)),kr&&!vc()&&(Pu=Gr<24?Pu+t:0,Pu>6&&!Gp&&Vr!=="low"&&(Gp=!0,De("Running slow on this computer. Try a lower quality in Visuals (O).",6e3)))}var Pu=0,Gp=!1;ft("ver").textContent="v"+Sy;Uu&&(ft("bNew").style.display="");sm(.016);me.update(Z.hour%24,we.position,new D(X.x,X.y,X.z),Z.weather);function rm(){let i=Ai.update(we.position,40);if(ft("load").textContent=i>0?`Growing a world\u2026 ${i} pieces left`:"Ready",i>0)return setTimeout(rm,0);ft("bGo").disabled=!1,ft("bGo").textContent=Uu?"Continue":"Start driving",requestAnimationFrame(Tc)}ft("bGo").onclick=()=>{kr=!0,ft("start").style.display="none",document.body.classList.remove("menu"),Vn.start(),$p(Uu?"Day "+Z.day:"Day 1 \xB7 your van, your road",Hs(X.z)),gc=Hs(X.z)};rm();window.__sb={S:Z,van:X,atm:me,world:Ai,post:hi,cam:we,Q:_n,setHour:za,start:()=>ft("bGo").click(),setCam:i=>{Ge=i,Hn=null},setZoom:i=>{Hr=i},tune:{},inp:Rn,keys:Ba,R:ln,T:Gs,openShop:em,interact:wc,startCamp:Lu,endCamp:nm,takePhoto:Bu};window.__sb.snap=(i=1)=>{Mc=!0;for(let t=0;t<i;t++)Tc(_c+33);return Ri.toDataURL("image/png")};window.__sb.resetCam=()=>{Du=!1};window.__sb.fill=(i=4e3)=>{Mc=!0;let t=performance.now();for(Tc(_c+33);performance.now()-t<i&&Ai.update(we.position,200););return performance.now()-t};
