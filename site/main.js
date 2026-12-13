(()=>{var pc=0,Mo=1,mc=2;var Ts=1,gc=2,Wi=3,$n=0,Ht=1,Ft=2,hi=0,Xi=1,bo=2,Eo=3,To=4,_c=5;var ui=100,xc=101,vc=102,yc=103,Sc=104,Mc=200,bc=201,Ec=202,Tc=203,wo=204,Ao=205,wc=206,Ac=207,Rc=208,Cc=209,Ic=210,Pc=211,Lc=212,Dc=213,Nc=214,dr=0,fr=1,pr=2,Li=3,mr=4,gr=5,_r=6,xr=7,Ro=0,Uc=1,Fc=2,en=0,Co=1,Io=2,Po=3,Lo=4,Do=5,No=6,Uo=7;var Fo=300,di=301,qi=302,Xr=303,qr=304,Di=1e3,gn=1001,vr=1002,Tt=1003,Oc=1004;var ws=1005;var Rt=1006,Yr=1007;var cn=1008;var Wt=1009,Oo=1010,Bo=1011,Yi=1012,Jr=1013,hn=1014,un=1015,Vt=1016,Zr=1017,$r=1018,fi=1020,zo=35902,ko=35899,Ho=1021,Vo=1022,dn=1023,Pn=1026,Un=1027,Go=1028,Kr=1029,Kn=1030,Qr=1031;var jr=1033,As=33776,Rs=33777,Cs=33778,Is=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,aa=37496,oa=37488,la=37489,Ps=37490,ca=37491,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,va=37817,ya=37818,Sa=37819,Ma=37820,ba=37821,Ea=36492,Ta=36494,wa=36495,Aa=36283,Ra=36284,Ls=36285,Ca=36286;var ls=2300,yr=2301,hr=2302,mo=2303,go=2400,_o=2401,xo=2402;var Bc=3200;var Ia=0,zc=1,fn="",Yt="srgb",cs="srgb-linear",hs="linear",tt="srgb";var ur=7680;var kc=519,Hc=512,Vc=513,Gc=514,Wo=515,Wc=516,Xc=517,Xo=518,qo=519,qc=35044;var Yo="300 es",jt=2e3,Ni=2001;function du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yc(){let i=us("canvas");return i.style.display="block",i}var Vl={},Ui=null;function Jo(...i){let e="THREE."+i.shift();Ui?Ui("log",e,...i):console.log(e,...i)}function Jc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Jc(i);let e="THREE."+i.shift();if(Ui)Ui("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Jc(i);let e="THREE."+i.shift();if(Ui)Ui("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in Vl||(Vl[e]=!0,Le(...i))}function Zc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $c={[dr]:dr,[pr]:_r,[mr]:mr,[Li]:gr,[fr]:fr,[_r]:pr,[xr]:xr,[gr]:Li},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=1234567,as=Math.PI/180,Fi=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function pu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mu(i,e,t){return i!==e?(t-i)/(e-i):0}function os(i,e,t){return(1-t)*i+t*e}function gu(i,e,t,n){return os(i,e,1-Math.exp(-t*n))}function _u(i,e=1){return e-Math.abs(Zo(i,e*2)-e)}function xu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Su(i,e){return i+Math.random()*(e-i)}function Mu(i){return i*(.5-Math.random())}function bu(i){i!==void 0&&(Gl=i);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eu(i){return i*as}function Tu(i){return i*Fi}function wu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Au(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $o(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ru(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kc(i,e){if(e.constructor===Float32Array)return i;let t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qc(i,e){if(e.constructor===Float32Array)return i;let t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qo={DEG2RAD:as,RAD2DEG:Fi,generateUUID:Ji,clamp:Ve,euclideanModulo:Zo,mapLinear:pu,inverseLerp:mu,lerp:os,damp:gu,pingpong:_u,smoothstep:xu,smootherstep:vu,randInt:yu,randFloat:Su,randFloatSpread:Mu,seededRandom:bu,degToRad:Eu,radToDeg:Tu,isPowerOfTwo:wu,ceilPowerOfTwo:Au,floorPowerOfTwo:$o,setQuaternionFromProperEuler:Ru,normalize:Qc,denormalize:Kc},sl=class sl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sl.prototype.isVector2=!0;var Re=sl,xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],_=r[a+2],S=r[a+3];if(f!==S||l!==u||c!==d||h!==_){let m=l*u+c*d+h*_+f*S;m<0&&(u=-u,d=-d,_=-_,S=-S,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);p=Math.sin(p*y)/A,o=Math.sin(o*y)/A,l=l*p+u*o,c=c*p+d*o,h=h*p+_*o,f=f*p+S*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+_*o,f=f*p+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*d-c*u,e[t+1]=l*_+h*u+c*f-o*d,e[t+2]=c*_+h*d+o*u-l*f,e[t+3]=h*_-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"YXZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"ZXY":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"ZYX":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"YZX":this._x=u*h*f+c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f-u*d*_;break;case"XZY":this._x=u*h*f-c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f+u*d*_;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rl=class rl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rl.prototype.isVector3=!0;var B=rl,Xa=new B,Wl=new xn,al=class al{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],_=n[8],S=s[0],m=s[3],p=s[6],y=s[1],A=s[4],b=s[7],w=s[2],T=s[5],g=s[8];return r[0]=a*S+o*y+l*w,r[3]=a*m+o*A+l*T,r[6]=a*p+o*b+l*g,r[1]=c*S+h*y+f*w,r[4]=c*m+h*A+f*T,r[7]=c*p+h*b+f*g,r[2]=u*S+d*y+_*w,r[5]=u*m+d*A+_*T,r[8]=u*p+d*b+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,_=t*f+n*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=f*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};al.prototype.isMatrix3=!0;var Oe=al,qa=new Oe,Xl=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:hs,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var Je=Cu();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,Sr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=us("canvas")),xi.width=e.width,xi.height=e.height;let s=xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(In(t[n]/255)*255):t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iu=0,Oi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ya(s[a].image)):r.push(Ya(s[a]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Pu=0,Ja=new B,Ct=class i extends _n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,s=gn,r=Rt,a=cn,o=dn,l=Wt,c=i.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Ji(),this.name="",this.source=new Oi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Fo;Ct.DEFAULT_ANISOTROPY=1;var ol=class ol{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],_=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(d+1)/2,w=(p+1)/2,T=(h+u)/4,g=(f+S)/4,M=(_+m)/4;return A>b&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=g/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(f-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ol.prototype.isVector4=!0;var rt=ol,Mr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends Mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var br=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wr=class Wr{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,_,S,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,_,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=_,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vi.setFromMatrixColumn(e,0).length(),r=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,_=o*h,S=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+_*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,_=c*h,S=c*f;t[0]=u+S*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,_=c*h,S=c*f;t[0]=u-S*o,t[4]=-a*f,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,_=o*h,S=o*f;t[0]=l*h,t[4]=_*c-d,t[8]=u*c+S,t[1]=l*f,t[5]=S*c+u,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=S-u*f,t[8]=_*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+_,t[10]=u-S*f}else if(e.order==="XZY"){let u=a*l,d=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+S,t[5]=a*h,t[9]=d*f-_,t[2]=_*f-d,t[6]=o*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lu,e,Du)}lookAt(e,t,n){let s=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Bn.crossVectors(n,Xt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Bn.crossVectors(n,Xt)),Bn.normalize(),Ws.crossVectors(Xt,Bn),s[0]=Bn.x,s[4]=Ws.x,s[8]=Xt.x,s[1]=Bn.y,s[5]=Ws.y,s[9]=Xt.y,s[2]=Bn.z,s[6]=Ws.z,s[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],_=n[2],S=n[6],m=n[10],p=n[14],y=n[3],A=n[7],b=n[11],w=n[15],T=s[0],g=s[4],M=s[8],D=s[12],I=s[1],L=s[5],U=s[9],V=s[13],R=s[2],X=s[6],J=s[10],H=s[14],ee=s[3],G=s[7],K=s[11],j=s[15];return r[0]=a*T+o*I+l*R+c*ee,r[4]=a*g+o*L+l*X+c*G,r[8]=a*M+o*U+l*J+c*K,r[12]=a*D+o*V+l*H+c*j,r[1]=h*T+f*I+u*R+d*ee,r[5]=h*g+f*L+u*X+d*G,r[9]=h*M+f*U+u*J+d*K,r[13]=h*D+f*V+u*H+d*j,r[2]=_*T+S*I+m*R+p*ee,r[6]=_*g+S*L+m*X+p*G,r[10]=_*M+S*U+m*J+p*K,r[14]=_*D+S*V+m*H+p*j,r[3]=y*T+A*I+b*R+w*ee,r[7]=y*g+A*L+b*X+w*G,r[11]=y*M+A*U+b*J+w*K,r[15]=y*D+A*V+b*H+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],_=e[3],S=e[7],m=e[11],p=e[15],y=l*d-c*u,A=o*d-c*f,b=o*u-l*f,w=a*d-c*h,T=a*u-l*h,g=a*f-o*h;return t*(S*y-m*A+p*b)-n*(_*y-m*w+p*T)+s*(_*A-S*w+p*g)-r*(_*b-S*T+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],_=e[12],S=e[13],m=e[14],p=e[15],y=t*o-n*a,A=t*l-s*a,b=t*c-r*a,w=n*l-s*o,T=n*c-r*o,g=s*c-r*l,M=h*S-f*_,D=h*m-u*_,I=h*p-d*_,L=f*m-u*S,U=f*p-d*S,V=u*p-d*m,R=y*V-A*U+b*L+w*I-T*D+g*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/R;return e[0]=(o*V-l*U+c*L)*X,e[1]=(s*U-n*V-r*L)*X,e[2]=(S*g-m*T+p*w)*X,e[3]=(u*T-f*g-d*w)*X,e[4]=(l*I-a*V-c*D)*X,e[5]=(t*V-s*I+r*D)*X,e[6]=(m*b-_*g-p*A)*X,e[7]=(h*g-u*b+d*A)*X,e[8]=(a*U-o*I+c*M)*X,e[9]=(n*I-t*U-r*M)*X,e[10]=(_*T-S*b+p*y)*X,e[11]=(f*b-h*T-d*y)*X,e[12]=(o*D-a*L-l*M)*X,e[13]=(t*L-n*D+s*M)*X,e[14]=(S*A-_*w-m*y)*X,e[15]=(h*w-f*A+u*y)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,_=r*f,S=a*h,m=a*f,p=o*f,y=l*c,A=l*h,b=l*f,w=n.x,T=n.y,g=n.z;return s[0]=(1-(S+p))*w,s[1]=(d+b)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(u+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(_+A)*g,s[9]=(m-y)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(s[0],s[1],s[2]).length(),o=vi.set(s[4],s[5],s[6]).length(),l=vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),nn.copy(this);let c=1/a,h=1/o,f=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===jt)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ni)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===jt)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ni)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wr.prototype.isMatrix4=!0;var ut=Wr,vi=new B,nn=new ut,Lu=new B(0,0,0),Du=new B(1,1,1),Bn=new B,Ws=new B,Xt=new B,Yl=new ut,Jl=new xn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nu=0,Zl=new B,yi=new xn,Tn=new ut,Xs=new B,ns=new B,Uu=new B,Fu=new xn,$l=new B(1,0,0),Kl=new B(0,1,0),Ql=new B(0,0,1),jl={type:"added"},Ou={type:"removed"},Si={type:"childadded",child:null},Za={type:"childremoved",child:null},kt=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Ln,n=new xn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Oe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Kl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Kl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ns,Xs,this.up):Tn.lookAt(Xs,ns,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Tn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jl),Si.child=e,this.dispatchEvent(Si),Si.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ou),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jl),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Uu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new B(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bu={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Zo(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$a(a,r,e+1/3),this.g=$a(a,r,e),this.b=$a(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Je.workingToColorSpace(Ut.copy(this),e),Math.round(Ve(Ut.r*255,0,255))*65536+Math.round(Ve(Ut.g*255,0,255))*256+Math.round(Ve(Ut.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Yt){Je.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(qs);let n=os(zn.h,qs.h,t),s=os(zn.s,qs.s,t),r=os(zn.l,qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Se;Se.NAMES=jc;var vn=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sn=new B,wn=new B,Ka=new B,An=new B,Mi=new B,bi=new B,ec=new B,Qa=new B,ja=new B,eo=new B,to=new rt,no=new rt,io=new rt,Gn=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){sn.subVectors(s,t),wn.subVectors(n,t),Ka.subVectors(e,t);let a=sn.dot(sn),o=sn.dot(wn),l=sn.dot(Ka),c=wn.dot(wn),h=wn.dot(Ka),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,n),io.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),wn.subVectors(e,t),sn.cross(wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Mi.subVectors(s,n),bi.subVectors(r,n),Qa.subVectors(e,n);let l=Mi.dot(Qa),c=bi.dot(Qa);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);let h=Mi.dot(ja),f=bi.dot(ja);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Mi,a);eo.subVectors(e,r);let d=Mi.dot(eo),_=bi.dot(eo);if(_>=0&&d<=_)return t.copy(r);let S=d*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(bi,o);let m=h*_-d*f;if(m<=0&&f-h>=0&&d-_>=0)return ec.subVectors(r,s),o=(f-h)/(f-h+(d-_)),t.copy(s).addScaledVector(ec,o);let p=1/(m+S+u);return a=S*p,o=u*p,t.copy(n).addScaledVector(Mi,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Js.subVectors(this.max,is),Ei.subVectors(e.a,is),Ti.subVectors(e.b,is),wi.subVectors(e.c,is),kn.subVectors(Ti,Ei),Hn.subVectors(wi,Ti),ni.subVectors(Ei,wi);let t=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];return!so(t,Ei,Ti,wi,Js)||(t=[1,0,0,0,1,0,0,0,1],!so(t,Ei,Ti,wi,Js))?!1:(Zs.crossVectors(kn,Hn),t=[Zs.x,Zs.y,Zs.z],so(t,Ei,Ti,wi,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new B,new B,new B,new B,new B,new B,new B,new B],rn=new B,Ys=new Wn,Ei=new B,Ti=new B,wi=new B,kn=new B,Hn=new B,ni=new B,is=new B,Js=new B,Zs=new B,ii=new B;function so(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ii.fromArray(i,r);let o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xt=new B,$s=new Re,zu=0,Zt=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?Ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.array)}};var ps=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ms=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ku=new Wn,ss=new B,ro=new B,zi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ku.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ss,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(ro)),this.expandByPoint(ss.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hu=0,Qt=new ut,ao=new kt,Ai=new B,qt=new Wn,rs=new Wn,Et=new B,Gt=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(du(e)?ms:ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(qt.min,rs.min),qt.expandByPoint(Et),Et.addVectors(qt.max,rs.max),qt.expandByPoint(Et)):(qt.expandByPoint(rs.min),qt.expandByPoint(rs.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(e,c),Et.add(Ai)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new B,l[D]=new B;let h=new B,f=new B,u=new B,d=new Re,_=new Re,S=new Re,m=new B,p=new B;function y(D,I,L){c[D]=c[I]=c[L]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,D),_.fromBufferAttribute(r,I),S.fromBufferAttribute(r,L),f.sub(h),u.sub(h),_.sub(d),S.sub(d);let U=1/(_.x*S.y-S.x*_.y);isFinite(U)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(U),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-S.x).multiplyScalar(U),o[D].add(m),o[I].add(m),o[L].add(m),l[D].add(p),l[I].add(p),l[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,I=A.length;D<I;++D){let L=A[D],U=L.start,V=L.count;for(let R=U,X=U+V;R<X;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new B,w=new B,T=new B,g=new B;function M(D){T.fromBufferAttribute(s,D),g.copy(T);let I=o[D];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),w.crossVectors(g,I);let U=w.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,I=n.count;D<I;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let u=0,d=e.count;u<d;u+=3){let _=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*h;for(let p=0;p<h;p++)u[_++]=c[d++]}return new Zt(u,h,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oo=new B,Vu=new B,Gu=new Oe,an=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oo.subVectors(n,t).cross(Vu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gu.getNormalMatrix(e),s=this.coplanarPoint(oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wu=0,Xn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Xi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Ao,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Cn=new B,lo=new B,Ks=new B,Qs=new B,Er=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lo.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(lo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Qs.dot(this.direction),l=-Qs.dot(Ks),c=Qs.lengthSq(),h=Math.abs(1-a*a),f,u,d,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let S=1/h;f*=S,u*=S,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lo).addScaledVector(Ks,u),d}intersectSphere(e,t){if(e.radius<0)return null;Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,_=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,A=n.z-a.z,b=Math.abs(l),w=Math.abs(c),T=Math.abs(h),g,M,D,I,L,U,V,R,X,J,H,ee;if(b>=w&&b>=T?(D=l,U=f,X=_,ee=p,l>=0?(g=c,M=h,I=u,L=d,V=S,R=m,J=y,H=A):(g=h,M=c,I=d,L=u,V=m,R=S,J=A,H=y)):w>=T?(D=c,U=u,X=S,ee=y,c>=0?(g=h,M=l,I=d,L=f,V=m,R=_,J=A,H=p):(g=l,M=h,I=f,L=d,V=_,R=m,J=p,H=A)):(D=h,U=d,X=m,ee=A,h>=0?(g=l,M=c,I=f,L=u,V=_,R=S,J=p,H=y):(g=c,M=l,I=u,L=f,V=S,R=_,J=y,H=p)),D===0)return null;let G=g/D,K=M/D,j=1/D,xe=I-G*U,De=L-K*U,Z=V-G*X,he=R-K*X,ye=J-G*ee,Ce=H-K*ee,pe=ye*he-Ce*Z,Fe=xe*Ce-De*ye,dt=Z*De-he*xe;if(s){if(pe<0||Fe<0||dt<0)return null}else if((pe<0||Fe<0||dt<0)&&(pe>0||Fe>0||dt>0))return null;let Ie=pe+Fe+dt;if(Ie===0)return null;let Ze=j*(pe*U+Fe*X+dt*ee);return(Ie>0?Ze<0:Ze>0)?null:this.at(Ze/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tc=new ut,si=new Er,js=new zi,nc=new B,er=new B,tr=new B,nr=new B,co=new B,ir=new B,ic=new B,sr=new B,nt=class extends kt{constructor(e=new Gt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(co.fromBufferAttribute(f,e),a?ir.addScaledVector(co,h):ir.addScaledVector(co.sub(t),h))}t.add(ir)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(js.containsPoint(si.origin)===!1&&(si.intersectSphere(js,nc)===null||si.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),si.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],p=a[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=A;b<w;b+=3){let T=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=rr(this,p,e,n,c,h,f,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let m=_,p=S;m<p;m+=3){let y=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=rr(this,a,e,n,c,h,f,y,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],p=a[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=A;b<w;b+=3){let T=b,g=b+1,M=b+2;s=rr(this,p,e,n,c,h,f,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=_,p=S;m<p;m+=3){let y=m,A=m+1,b=m+2;s=rr(this,a,e,n,c,h,f,y,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xu(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,er),i.getVertexPosition(l,tr),i.getVertexPosition(c,nr);let h=Xu(i,e,t,n,er,tr,nr,ic);if(h){let f=new B;Gn.getBarycoord(ic,er,tr,nr,f),s&&(h.uv=Gn.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Gn.getNormal(er,tr,nr,u.normal),h.face=u,h.barycoord=f}return h}var Tr=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=new zi,qu=new Re(.5,.5),ar=new B,qn=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],_=r[8],S=r[9],m=r[10],p=r[11],y=r[12],A=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,p-_,w-y).normalize(),s[1].setComponents(c+a,d+h,p+_,w+y).normalize(),s[2].setComponents(c+o,d+f,p+S,w+A).normalize(),s[3].setComponents(c-o,d-f,p-S,w-A).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,p-m,w-b).normalize();else if(s[4].setComponents(c-l,d-u,p-m,w-b).normalize(),t===jt)s[5].setComponents(c+l,d+u,p+m,w+b).normalize();else if(t===Ni)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);let t=qu.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ar.x=s.normal.x>0?e.max.x:e.min.x,ar.y=s.normal.y>0?e.max.y:e.min.y,ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sc=new ut,wr=class i{constructor(){this.coordinateSystem=jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qn),n[s].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gs=class extends Ct{constructor(e=[],t=di,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oi=class extends Ct{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Ct{constructor(e,t,n=hn,s,r,a,o=Tt,l=Tt,c,h=Pn,f=1){if(h!==Pn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_s=class extends Dn{constructor(e,t=hn,n=di,s,r,a=Tt,o=Tt,l,c=Pn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xs=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function _(S,m,p,y,A,b,w,T,g,M,D){let I=b/g,L=w/M,U=b/2,V=w/2,R=T/2,X=g+1,J=M+1,H=0,ee=0,G=new B;for(let K=0;K<J;K++){let j=K*L-V;for(let xe=0;xe<X;xe++){let De=xe*I-U;G[S]=De*y,G[m]=j*A,G[p]=R,c.push(G.x,G.y,G.z),G[S]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(xe/g),f.push(1-K/M),H+=1}}for(let K=0;K<M;K++)for(let j=0;j<g;j++){let xe=u+j+X*K,De=u+j+X*(K+1),Z=u+(j+1)+X*(K+1),he=u+(j+1)+X*K;l.push(xe,De,he),l.push(De,Z,he),ee+=6}o.addGroup(d,ee,D),d+=ee,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vs=class i extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ys=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],_=0,S=[],m=n/2,p=0;y(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function y(){let b=new B,w=new B,T=0,g=(t-e)/n;for(let M=0;M<=r;M++){let D=[],I=M/r,L=I*(t-e)+e;for(let U=0;U<=s;U++){let V=U/s,R=V*l+o,X=Math.sin(R),J=Math.cos(R);w.x=L*X,w.y=-I*n+m,w.z=L*J,f.push(w.x,w.y,w.z),b.set(X,g,J).normalize(),u.push(b.x,b.y,b.z),d.push(V,1-I),D.push(_++)}S.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let I=S[D][M],L=S[D+1][M],U=S[D+1][M+1],V=S[D][M+1];(e>0||D!==0)&&(h.push(I,L,V),T+=3),(t>0||D!==r-1)&&(h.push(L,U,V),T+=3)}c.addGroup(p,T,0),p+=T}function A(b){let w=_,T=new Re,g=new B,M=0,D=b===!0?e:t,I=b===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),_++;let L=_;for(let U=0;U<=s;U++){let R=U/s*l+o,X=Math.cos(R),J=Math.sin(R);g.x=D*J,g.y=m*I,g.z=D*X,f.push(g.x,g.y,g.z),u.push(0,I,0),T.x=X*.5+.5,T.y=J*.5*I+.5,d.push(T.x,T.y),_++}for(let U=0;U<s;U++){let V=w+U,R=L+U;b===!0?h.push(R,R+1,V):h.push(R+1,R,V),M+=3}c.addGroup(p,M,b===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ar=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new ut;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ve(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function jo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var rc=new B,ac=new B,ho=new jo,uo=new jo,fo=new jo,li=class extends Ar{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ac.subVectors(s[0],s[1]).add(s[0]),c=ac);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);S<1e-4&&(S=1),_<1e-4&&(_=S),m<1e-4&&(m=S),ho.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,S,m),uo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,S,m),fo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,S,m)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),uo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),fo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ho.calc(l),uo.calc(l),fo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Nn=class i extends Gt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new B,u=new Re,d=new B,_=new B,S=new B,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(_)}for(let y=0;y<=t;y++){let A=n+y*h*s,b=Math.sin(A),w=Math.cos(A);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*b,f.y=e[T].y,f.z=e[T].x*w,a.push(f.x,f.y,f.z),u.x=y/t,u.y=T/(e.length-1),o.push(u.x,u.y);let g=l[3*T+0]*b,M=l[3*T+1],D=l[3*T+0]*w;c.push(g,M,D)}}for(let y=0;y<t;y++)for(let A=0;A<e.length-1;A++){let b=A+y*e.length,w=b,T=b+e.length,g=b+e.length+1,M=b+1;r.push(w,T,M),r.push(g,M,T)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var on=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],_=[],S=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let A=0;A<c;A++){let b=A*f-r;_.push(b,-y,0),S.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let A=y+c*p,b=y+c*(p+1),w=y+1+c*(p+1),T=y+1+c*p;d.push(A,b,T),d.push(b,w,T)}this.setIndex(d),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,d=[],_=[],S=[],m=[];for(let p=0;p<=n;p++){let y=[],A=p/n,b=a+A*o,w=e*Math.cos(b),T=Math.sqrt(e*e-w*w),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let D=M/t,I=s+D*r;f.x=-T*Math.cos(I),f.y=w,f.z=T*Math.sin(I),_.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),m.push(D+g,1-A),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let A=h[p][y+1],b=h[p][y],w=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(A,b,T),(p!==n-1||l<Math.PI)&&d.push(b,w,T)}this.setIndex(d),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(oc(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=pi(i[t]);for(let s in n)e[s]=n[s]}return e}function oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function el(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var eh={clone:pi,merge:Ot},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pi(e.uniforms),this.uniformsGroups=Yu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ir=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pr=class extends Yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:go,endingEnd:go}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _o:r=e,o=2*t-n;break;case xo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _o:a=e,l=2*n-t;break;case xo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),S=_*_,m=S*_,p=-u*m+2*u*S-u*_,y=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*_+1,A=(-1-d)*m+(1.5+d)*S+.5*_,b=d*m-d*S;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+y*a[c+w]+A*a[l+w]+b*a[f+w];return r}},Lr=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Dr=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nr=class extends Yn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),S=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*_;return r}let u=o*2,d=e-1;for(let _=0;_!==o;++_){let S=a[c+_],m=a[l+_],p=d*u+_*2,y=f[p],A=f[p+1],b=e*u+_*2,w=h[b],T=h[b+1],g=Ku(n,t,y,w,s);r[_]=th(g,S,A,T,m)}return r}};function th(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $u(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ku(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=th(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$u(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $t=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),or(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case hr:t=this.InterpolantFactoryMethodSmooth;break;case mo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return hr;case this.InterpolantFactoryMethodBezier:return mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;or(this.settings)&&(lc(this.settings.inTangents,e),lc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;or(this.settings)&&(cc(this.settings.inTangents,e),cc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let _=0;_!==n;++_){let S=t[f+_];if(S!==t[u+_]||S!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=yr;var Jn=class extends $t{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ls;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="color";var Fr=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="number";var Or=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ms=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends $t{constructor(e,t,n){super(e,t,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=ls;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};Br.prototype.ValueTypeName="vector";var zr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nh=new zr,kr=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var po=new ut,hc=new B,uc=new B,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Wt,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(hc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ni||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lr=new B,cr=new xn,mn=new B,bs=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lr,cr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lr,cr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vn=new B,dc=new Re,fc=new Re,zt=class extends bs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fi*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,dc,fc),t.subVectors(fc,dc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ci=class extends bs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vo=class extends Vr{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new vo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ci=-90,Ii=1,Gi=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ci,Ii,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ci,Ii,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ci,Ii,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ci,Ii,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ci,Ii,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ci,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ni)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Gr=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tl="\\[\\]\\.:\\/",Qu=new RegExp("["+tl+"]","g"),nl="[^"+tl+"]",ju="[^"+tl.replace("\\.","")+"]",ed=/((?:WC+[\/:])*)/.source.replace("WC",nl),td=/(WCOD+)?/.source.replace("WCOD",ju),nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),sd=new RegExp("^"+ed+td+nd+id+"$"),rd=["material","materials","bones","map"],yo=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qu,"")}static parseTrackName(e){let t=sd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=yo;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);var ll=class ll{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ll.prototype.isMatrix2=!0;var So=ll;function il(i,e,t,n){let s=ad(n);switch(t){case Ho:return i*e;case Go:return i*e/s.components*s.byteLength;case Kr:return i*e/s.components*s.byteLength;case Kn:return i*e*2/s.components*s.byteLength;case Qr:return i*e*2/s.components*s.byteLength;case Vo:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case jr:return i*e*4/s.components*s.byteLength;case As:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case Ps:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ls:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ad(i){switch(i){case Wt:case Oo:return{byteLength:1,components:1};case Yi:case Bo:case Vt:return{byteLength:2,components:1};case Zr:case $r:return{byteLength:2,components:4};case hn:case Jr:case un:return{byteLength:4,components:1};case zo:case ko:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Eh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ld(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<f.length;d++){let _=f[u],S=f[d];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++u,f[u]=S)}f.length=u+1;for(let d=0,_=f.length;d<_;d++){let S=f[d];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`uniform sampler2D dfgLUT;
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Up=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:vd,beginnormal_vertex:yd,bsdfs:Sd,iridescence_fragment:Md,bumpmap_pars_fragment:bd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Id,color_vertex:Pd,common:Ld,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Ud,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:kd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:ef,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:$d,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Qd,lights_pars_begin:jd,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,lightprobes_pars_fragment:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:vf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:Mf,morphcolor_vertex:bf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Tf,morphtarget_vertex:wf,normal_fragment_begin:Af,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:If,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:kf,dithering_fragment:Hf,dithering_pars_fragment:Vf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Jf,skinbase_vertex:Zf,skinning_pars_vertex:$f,skinning_vertex:Kf,skinnormal_vertex:Qf,specularmap_fragment:jf,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:_p,distance_frag:xp,equirect_vert:vp,equirect_frag:yp,linedashed_vert:Sp,linedashed_frag:Mp,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:wp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Ip,meshphong_vert:Pp,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Np,meshtoon_vert:Up,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:kp,sprite_vert:Hp,sprite_frag:Vp},ge={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Sn={basic:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ot([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ot([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ot([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ot([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ot([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ot([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ot([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ot([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Ot([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Ot([ge.lights,ge.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Sn.physical={uniforms:Ot([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Pa={r:0,b:0,g:0},Gp=new ut,Th=new Oe;Th.set(-1,0,0,0,1,0,0,0,1);function Wp(i,e,t,n,s,r){let a=new Se(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let b=y.backgroundBlurriness>0;A=e.get(A,b)}return A}function _(y){let A=!1,b=d(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,A){let b=d(A);b&&b.isCubeTexture?(c===void 0&&(c=new nt(new Hi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:pi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Th),c.material.toneMapped=Je.getTransfer(b.colorSpace)!==tt,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new nt(new on(2,2),new Pt({name:"BackgroundMaterial",uniforms:pi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Je.getTransfer(b.colorSpace)!==tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,A){y.getRGB(Pa,el(i)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:_,addToRenderList:S,dispose:p}}function Xp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,V,R,X){let J=!1,H=f(L,R,V,U);r!==H&&(r=H,c(r.object)),J=d(L,R,V,X),J&&_(L,R,V,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(L,U,V,R),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,U,V,R){let X=R.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let H=L.isInstancedMesh===!0?L.id:0,ee=J[H];ee===void 0&&(ee={},J[H]=ee);let G=ee[V.id];G===void 0&&(G={},ee[V.id]=G);let K=G[X];return K===void 0&&(K=u(l()),G[X]=K),K}function u(L){let U=[],V=[],R=[];for(let X=0;X<t;X++)U[X]=0,V[X]=0,R[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,U,V,R){let X=r.attributes,J=U.attributes,H=0,ee=V.getAttributes();for(let G in ee)if(ee[G].location>=0){let j=X[G],xe=J[G];if(xe===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(xe=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(xe=L.instanceColor)),j===void 0||j.attribute!==xe||xe&&j.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function _(L,U,V,R){let X={},J=U.attributes,H=0,ee=V.getAttributes();for(let G in ee)if(ee[G].location>=0){let j=J[G];j===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let xe={};xe.attribute=j,j&&j.data&&(xe.data=j.data),X[G]=xe,H++}r.attributes=X,r.attributesNum=H,r.index=R}function S(){let L=r.newAttributes;for(let U=0,V=L.length;U<V;U++)L[U]=0}function m(L){p(L,0)}function p(L,U){let V=r.newAttributes,R=r.enabledAttributes,X=r.attributeDivisors;V[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),X[L]!==U&&(i.vertexAttribDivisor(L,U),X[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let V=0,R=U.length;V<R;V++)U[V]!==L[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function A(L,U,V,R,X,J,H){H===!0?i.vertexAttribIPointer(L,U,V,X,J):i.vertexAttribPointer(L,U,V,R,X,J)}function b(L,U,V,R){S();let X=R.attributes,J=V.getAttributes(),H=U.defaultAttributeValues;for(let ee in J){let G=J[ee];if(G.location>=0){let K=X[ee];if(K===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let j=K.normalized,xe=K.itemSize,De=e.get(K);if(De===void 0)continue;let Z=De.buffer,he=De.type,ye=De.bytesPerElement,Ce=he===i.INT||he===i.UNSIGNED_INT||K.gpuType===Jr;if(K.isInterleavedBufferAttribute){let pe=K.data,Fe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,dt=K.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ie=0;Ie<G.locationSize;Ie++)p(G.location+Ie,pe.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ie=0;Ie<G.locationSize;Ie++)A(G.location+Ie,xe/G.locationSize,he,j,Fe*ye,(dt+xe/G.locationSize*Ie)*ye,Ce)}else{if(K.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)p(G.location+pe,K.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pe=0;pe<G.locationSize;pe++)m(G.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pe=0;pe<G.locationSize;pe++)A(G.location+pe,xe/G.locationSize,he,j,xe*ye,xe/G.locationSize*pe*ye,Ce)}}else if(H!==void 0){let j=H[ee];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(G.location,j);break;case 3:i.vertexAttrib3fv(G.location,j);break;case 4:i.vertexAttrib4fv(G.location,j);break;default:i.vertexAttrib1fv(G.location,j)}}}}y()}function w(){D();for(let L in n){let U=n[L];for(let V in U){let R=U[V];for(let X in R){let J=R[X];for(let H in J)h(J[H].object),delete J[H];delete R[X]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let V in U){let R=U[V];for(let X in R){let J=R[X];for(let H in J)h(J[H].object),delete J[H];delete R[X]}}delete n[L.id]}function g(L){for(let U in n){let V=n[U];for(let R in V){let X=V[R];if(X[L.id]===void 0)continue;let J=X[L.id];for(let H in J)h(J[H].object),delete J[H];delete X[L.id]}}}function M(L){for(let U in n){let V=n[U],R=L.isInstancedMesh===!0?L.id:0,X=V[R];if(X!==void 0){for(let J in X){let H=X[J];for(let ee in H)h(H[ee].object),delete H[ee];delete X[J]}delete V[R],Object.keys(V).length===0&&delete n[U]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function qp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==dn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Wt&&g!==un&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:T}}function Jp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new an,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let _=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,A=y*4,b=p.clippingState||null;l.value=b,b=h(_,u,A,d);for(let w=0;w!==A;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,_){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,_!==!0||m===null){let p=d+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=d;A!==S;++A,b+=4)a.copy(f[A]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Us=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:hi});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Rt),new Gi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ih=256,Zp=3,$p=20,wh=256,Ah=16,Kp=3,Qp=new B,jp=new Se,$i=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gi(1,10,null),this._boxMesh=new nt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(jp));let m=new Gi(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ih,$o(e))}_fromTexture(e,t){e.mapping===di||e.mapping===qi?this._setSize(e.image.length===0?ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sh(e,!1,!1),n=Math.log2(e)-Zp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===di||e.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=em(),this._integrationMaterial=tm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ah);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Kp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sh(i,e,t){return new Us(i,{minFilter:cn,generateMipmaps:e,type:Vt,colorSpace:cs,depthBuffer:t})}function Fs(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Ht,blending:hi,depthTest:!1,depthWrite:!1})}function em(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wh}u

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
	`)}function tm(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ah}},`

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
	`)}function nm(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$p}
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
	`)}function rh(){return Fs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ah(){return Fs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function im(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Xr||d===qr)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new Us(_.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===Xr||d===qr,S=d===di||d===qi;if(_||S){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new $i(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return _&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new $i(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Xr?u.mapping=di:d===qr&&(u.mapping=qi),u}function l(u){let d=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function sm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function rm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(_){let S=_.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function f(_){let S=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let y=S!==null?S.array.length:m.array.length/3-1,A=m.count>=65535?ms:ps,b=new A(Math.ceil(y/3)*6,1),w=b.array;if(S!==null){let g=S.array;p=S.version;for(let M=0,D=0;M<y;M+=3){let I=g[M+0],L=g[M+1],U=g[M+2];w[D++]=I,w[D++]=L,w[D++]=L,w[D++]=U,w[D++]=U,w[D++]=I}}else{p=m.version;for(let g=0,M=0;g<y;g+=3){let D=g+0,I=g+1,L=g+2;w[M++]=D,w[M++]=I,w[M++]=I,w[M++]=L,w[M++]=L,w[M++]=D}}b.version=p;let T=r.get(_);T&&e.remove(T),r.set(_,b)}function u(_){let S=r.get(_);if(S){let m=_.index;m!==null&&S.version<m.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function am(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let S=0;for(let m=0;m<d;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function om(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lm(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let b=o.attributes.position.count*A,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*w*4*f),g=new ds(T,b,w,f);g.type=un,g.needsUpdate=!0;let M=A*4;for(let I=0;I<f;I++){let L=m[I],U=p[I],V=y[I],R=b*w*4*I;for(let X=0;X<L.count;X++){let J=X*M;d===!0&&(s.fromBufferAttribute(L,X),T[R+J+0]=s.x,T[R+J+1]=s.y,T[R+J+2]=s.z,T[R+J+3]=0),_===!0&&(s.fromBufferAttribute(U,X),T[R+J+4]=s.x,T[R+J+5]=s.y,T[R+J+6]=s.z,T[R+J+7]=0),S===!0&&(s.fromBufferAttribute(V,X),T[R+J+8]=s.x,T[R+J+9]=s.y,T[R+J+10]=s.z,T[R+J+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Re(b,w)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var hm={[Co]:"LINEAR_TONE_MAPPING",[Io]:"REINHARD_TONE_MAPPING",[Po]:"CINEON_TONE_MAPPING",[Lo]:"ACES_FILMIC_TONE_MAPPING",[No]:"AGX_TONE_MAPPING",[Uo]:"NEUTRAL_TONE_MAPPING",[Do]:"CUSTOM_TONE_MAPPING"};function um(i,e,t,n,s,r){let a=new It(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Gt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(h,f),d=new ci(-1,1,1,-1,0,1),_=null,S=null,m=!1,p,y=null,A=[],b=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<A.length;g++){let M=A[g];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;let T=a.width,g=a.height;A.length>0&&o===null&&(o=new It(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new It(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Dn(T,g),r===!0&&(c.format=Un,c.type=fi)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<A.length;D++){let I=A[D];I.setSize&&I.setSize(T,g),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===en&&A.length===0)return!1;if(y=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=en,!0},this.hasRenderPass=function(){return b},this.end=function(w,T){w.toneMapping=p,m=!0;let g=a,M=o;for(let D=0;D<A.length;D++){let I=A[D];I.enabled!==!1&&(I.render(w,M,g,T),I.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(_!==w.outputColorSpace||S!==w.toneMapping){_=w.outputColorSpace,S=w.toneMapping,f.defines={},Je.getTransfer(_)===tt&&(f.defines.SRGB_TRANSFER="");let D=hm[S];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Rh=new Ct,Ch=new Dn(1,1),Ih=new _s(1),Ph=new ds,Lh=new br,Dh=new gs,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Ki(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),St(t,n)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),St(t,n)}}function xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),St(t,n)}}function vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function Ua(i){return i.version===0&&(i.compareFunction=qo,i.needsUpdate=!0),i}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ua(Ch):r=Rh,t.setTexture2D(e||r,s)}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lh,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ua(Ih):r=Dh,t.setTextureCube(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ph,s)}function Pm(i){switch(i){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return Sm;case 35669:case 35673:return Mm;case 5125:return bm;case 36294:return Em;case 36295:return Tm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Im}}function Lm(i,e){i.uniform1fv(this.addr,e)}function Dm(i,e){let t=Ki(e,this.size,2);i.uniform2fv(this.addr,t)}function Nm(i,e){let t=Ki(e,this.size,3);i.uniform3fv(this.addr,t)}function Um(i,e){let t=Ki(e,this.size,4);i.uniform4fv(this.addr,t)}function Fm(i,e){let t=Ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Om(i,e){let t=Ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bm(i,e){let t=Ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zm(i,e){i.uniform1iv(this.addr,e)}function km(i,e){i.uniform2iv(this.addr,e)}function Hm(i,e){i.uniform3iv(this.addr,e)}function Vm(i,e){i.uniform4iv(this.addr,e)}function Gm(i,e){i.uniform1uiv(this.addr,e)}function Wm(i,e){i.uniform2uiv(this.addr,e)}function Xm(i,e){i.uniform3uiv(this.addr,e)}function qm(i,e){i.uniform4uiv(this.addr,e)}function Ym(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ua(Ch):a=Rh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jm(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lh,r[a])}function Zm(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ua(Ih):a=Dh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $m(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ph,r[a])}function Km(i){switch(i){case 5126:return Lm;case 35664:return Dm;case 35665:return Nm;case 35666:return Um;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return $m}}var ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pm(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function dh(i,e){i.seq.push(e),i.map[e.id]=e}function Qm(i,e,t){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),a=cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(t,c===void 0?new ul(o,i,e):new dl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new fl(o),dh(t,f)),t=f}}}var Zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jm=37297,e0=0;function t0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ph=new Oe;function n0(i){Je._getMatrix(ph,Je.workingColorSpace,i);let e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case hs:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+t0(i.getShaderSource(e),o)}else return r}function i0(i,e){let t=n0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s0={[Co]:"Linear",[Io]:"Reinhard",[Po]:"Cineon",[Lo]:"ACESFilmic",[No]:"AgX",[Uo]:"Neutral",[Do]:"Custom"};function r0(i,e){let t=s0[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var La=new B;function a0(){Je.getLuminanceCoefficients(La);let i=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function l0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ns(i){return i!==""}function gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(h0,u0)}function u0(i,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pl(t)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(d0,f0)}function f0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var p0={[Ts]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function m0(i){return p0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g0={[qi]:"ENVMAP_MODE_REFRACTION"};function _0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x0={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[Uc]:"ENVMAP_BLENDING_MIX",[Fc]:"ENVMAP_BLENDING_ADD"};function v0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x0[i.combine]||"ENVMAP_BLENDING_NONE"}function y0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=m0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_0(t),f=v0(t),u=o0(t),d=l0(r),_=s.createProgram(),S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ns).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ns).join(`
`),m.length>0&&(m+=`
`)):(S=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),m=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?Ge.tonemapping_pars_fragment:"",t.toneMapping!==en?r0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,i0("linearToOutputTexel",t.outputColorSpace),a0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=pl(a),a=gh(a,t),a=_h(a,t),o=pl(o),o=gh(o,t),o=_h(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+S+a,A=p+m+o,b=fh(s,s.VERTEX_SHADER,y),w=fh(s,s.FRAGMENT_SHADER,A);s.attachShader(_,b),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",R=L.trim(),X=U.trim(),J=V.trim(),H=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,w);else{let G=mh(s,b,"vertex"),K=mh(s,w,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+G+`
`+K)}else R!==""?Le("WebGLProgram: Program Info Log:",R):(X===""||J==="")&&(ee=!1);ee&&(I.diagnostics={runnable:H,programLog:R,vertexShader:{log:X,prefix:S},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(w),g=new Zi(s,_),M=c0(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,jm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var S0=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gl(e),t.set(e,n)),n}},gl=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function M0(i){return i===Kn||i===Ps||i===Ls}function b0(i,e,t,n,s,r){let a=new fs,o=new ml,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,D,I,L,U){let V=I.fog,R=L.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||X,J),ee=u[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Le("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=K!==void 0?K.length:0,xe=0;R.morphAttributes.position!==void 0&&(xe=1),R.morphAttributes.normal!==void 0&&(xe=2),R.morphAttributes.color!==void 0&&(xe=3);let De,Z,he,ye;if(ee){let me=Sn[ee];De=me.vertexShader,Z=me.fragmentShader}else{De=g.vertexShader,Z=g.fragmentShader;let me=o.getVertexShaderStage(g),st=o.getFragmentShaderStage(g);o.update(g,me,st),he=me.id,ye=st.id}let Ce=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Fe=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,Ie=!!g.map,Ze=!!g.matcap,Qe=!!H,ke=Qe&&H.isPMREMTexture===!0,gt=!!g.aoMap,ft=!!g.lightMap,vt=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,Kt=!!g.displacementMap,de=!!g.emissiveMap,$e=!!g.metalnessMap,We=!!g.roughnessMap,je=g.anisotropy>0,N=g.clearcoat>0,pt=g.diffuseRoughness>0,Be=g.dispersion>0,Xe=g.retroreflectivity>0,se=g.iridescence>0,it=g.sheen>0,Ae=g.transmission>0,Pe=je&&!!g.anisotropyMap,E=N&&!!g.clearcoatMap,x=N&&!!g.clearcoatNormalMap,O=N&&!!g.clearcoatRoughnessMap,te=pt&&!!g.diffuseRoughnessMap,Q=se&&!!g.iridescenceMap,le=se&&!!g.iridescenceThicknessMap,ce=it&&!!g.sheenColorMap,F=it&&!!g.sheenRoughnessMap,W=!!g.specularMap,ie=!!g.specularColorMap,C=!!g.specularIntensityMap,$=Ae&&!!g.transmissionMap,Y=Ae&&!!g.thicknessMap,re=!!g.gradientMap,ae=!!g.alphaMap,oe=g.alphaTest>0,ve=!!g.alphaHash,Ne=!!g.extensions,ne=en;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);let we=ke?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:Z,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ze,envMap:Qe,envMapMode:Qe&&H.mapping,envMapPMREM:ke,envMapMaxLod:ke?we.length-1:null,envMapSize:ke?we[0].width:null,aoMap:gt,lightMap:ft,bumpMap:vt,normalMap:ct,displacementMap:Kt,emissiveMap:de,normalMapObjectSpace:ct&&g.normalMapType===zc,normalMapTangentSpace:ct&&g.normalMapType===Ia,packedNormalMap:ct&&g.normalMapType===Ia&&M0(g.normalMap.format),metalnessMap:$e,roughnessMap:We,anisotropy:je,anisotropyMap:Pe,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:pt,diffuseRoughnessMap:te,dispersion:Be,retroreflection:Xe,iridescence:se,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:it,sheenColorMap:ce,sheenRoughnessMap:F,specularMap:W,specularColorMap:ie,specularIntensityMap:C,transmission:Ae,transmissionMap:$,thicknessMap:Y,gradientMap:re,opaque:g.transparent===!1&&g.blending===Xi&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:ve,combine:g.combine,mapUv:Ie&&d(g.map.channel),aoMapUv:gt&&d(g.aoMap.channel),lightMapUv:ft&&d(g.lightMap.channel),bumpMapUv:vt&&d(g.bumpMap.channel),normalMapUv:ct&&d(g.normalMap.channel),displacementMapUv:Kt&&d(g.displacementMap.channel),emissiveMapUv:de&&d(g.emissiveMap.channel),metalnessMapUv:$e&&d(g.metalnessMap.channel),roughnessMapUv:We&&d(g.roughnessMap.channel),anisotropyMapUv:Pe&&d(g.anisotropyMap.channel),clearcoatMapUv:E&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:F&&d(g.sheenRoughnessMap.channel),specularMapUv:W&&d(g.specularMap.channel),specularColorMapUv:ie&&d(g.specularColorMap.channel),specularIntensityMapUv:C&&d(g.specularIntensityMap.channel),transmissionMapUv:$&&d(g.transmissionMap.channel),thicknessMapUv:Y&&d(g.thicknessMap.channel),alphaMapUv:ae&&d(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ct||je),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ie||ae),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===tt,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ft,flipSided:g.side===Ht,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ne&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)M.push(D),M.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let M=u[g.type],D;if(M){let I=Sn[M];D=eh.clone(I.uniforms)}else D=g.uniforms;return D}function A(g,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new y0(i,M,g,s),c.push(D),h.set(M,D)),D}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function E0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,S,m,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=_,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,d,_,S,m,p,y){y.reversedDepth===!0&&(m=-m);let A=o(u,d,_,S,m,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(u,d,_,S,m,p){let y=o(u,d,_,S,m,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||T0),n.length>1&&n.sort(d||yh),s.length>1&&s.sort(d||yh)}function f(){for(let u=e,d=i.length;u<d;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function w0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sh,i.set(n,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function A0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Se};break;case"SpotLight":t={position:new B,direction:new B,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C0=0;function I0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P0(i){let e=new A0,t=R0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ut,a=new ut;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,_=0,S=0,m=0,p=0,y=0,A=0,b=0,w=0,T=0,g=0,M=0,D=0,I=0;c.sort(I0);for(let U=0,V=c.length;U<V;U++){let R=c[U],X=R.color,J=R.intensity,H=R.distance,ee=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Kn?ee=R.shadow.map.texture:ee=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=X.r*J,f+=X.g*J,u+=X.b*J;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],J);I++}else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,j=t.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=ee;let xe=K.getViewportCount();for(let De=0;De<xe;De++)n.sunShadowMatrix[S+De]=K.getMatrix(De),n.sunShadowCascade[S+De]=K._cascadeData[De];S+=xe,_++}n.sun[d]=G,d++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,j=t.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=G,m++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(X).multiplyScalar(J),G.distance=H,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;let K=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[y]=K.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=ee,g++}y++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(X).multiplyScalar(J),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[A]=G,A++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let K=R.shadow,j=t.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=ee,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=G,p++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(J),G.groundColor.copy(R.groundColor).multiplyScalar(J),n.hemi[b]=G,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==A||L.hemiLength!==b||L.numSunShadows!==_||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==M||L.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,L.sunLength=d,L.directionalLength=m,L.pointLength=p,L.spotLength=y,L.rectAreaLength=A,L.hemiLength=b,L.numSunShadows=_,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=M,L.numLightProbes=I,n.version=C0++)}function l(c,h){let f=0,u=0,d=0,_=0,S=0,m=0,p=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let b=c[y];if(b.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(b.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let e=new P0(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mh(i),e.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`,U0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],F0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],bh=new ut,Ds=new B,hl=new B;function O0(i,e,t){let n=new qn,s=new Re,r=new Re,a=new rt,o=new Cr,l=new Ir,c={},h=t.maxTextureSize,f={[$n]:Ht,[Ht]:$n,[Ft]:Ft},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:D0,fragmentShader:N0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Gt;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new nt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let p=this.type;this.render=function(T,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===gc&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==this.type;V&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(X=>X.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,X=T.length;R<X;R++){let J=T[R],H=J.shadow;if(H===void 0){Le("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wi){if(J.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new It(s.x,s.y,{format:Kn,type:Vt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Dn(s.x,s.y,un),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=Pn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt}else J.isPointLight?(H.map=new Us(s.x),H.map.depthTexture=new _s(s.x,hn)):(H.map=new It(s.x,s.y),H.map.depthTexture=new Dn(s.x,s.y,hn)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=Pn,this.type===Ts?(H.map.depthTexture.compareFunction=G?Xo:Wo,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,M);let j=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let xe=0;xe<K;xe++){let De=H.getCamera(xe);if(J.isPointLight){let Z=H.camera,he=H.matrix,ye=J.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Ds.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ds),hl.copy(Z.position),hl.add(U0[xe]),Z.up.copy(F0[xe]),Z.lookAt(hl),Z.updateMatrixWorld(),he.makeTranslation(-Ds.x,-Ds.y,-Ds.z),bh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bh,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(xe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=H.getFrustum(xe),b(g,M,De,J,j,this.type)}H.isPointLightShadow!==!0&&this.type===Wi&&y(H,M),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,I,L)};function y(T,g){let M=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new It(s.x,s.y,{format:Kn,type:Vt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,S,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,d,S,null)}function A(T,g,M,D){let I=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)I=L;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=I.uuid,V=g.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let X=R[V];X===void 0&&(X=I.clone(),R[V]=X,g.addEventListener("dispose",w)),I=X}if(I.visible=g.visible,I.wireframe=g.wireframe,D===Wi?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=M}return I}function b(T,g,M,D,I,L){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Wi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let R=e.update(T),X=T.material;if(Array.isArray(X)){let J=R.groups;for(let H=0,ee=J.length;H<ee;H++){let G=J[H],K=X[G.materialIndex];if(K&&K.visible){let j=A(T,K,D,L);T.onBeforeShadow(i,T,g,M,R,j,G),i.renderBufferDirect(M,null,R,j,T,G),T.onAfterShadow(i,T,g,M,R,j,G)}}}else if(X.visible){let J=A(T,X,D,L);T.onBeforeShadow(i,T,g,M,R,J,null),i.renderBufferDirect(M,null,R,J,T,null),T.onAfterShadow(i,T,g,M,R,J,null)}}let V=T.children;for(let R=0,X=V.length;R<X;R++)b(V[R],g,M,D,I,L)}function w(T){T.target.removeEventListener("dispose",w);for(let M in c){let D=c[M],I=T.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function B0(i,e){function t(){let C=!1,$=new rt,Y=null,re=new rt(0,0,0,0);return{setMask:function(ae){Y!==ae&&!C&&(i.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){C=ae},setClear:function(ae,oe,ve,Ne,ne){ne===!0&&(ae*=Ne,oe*=Ne,ve*=Ne),$.set(ae,oe,ve,Ne),re.equals($)===!1&&(i.clearColor(ae,oe,ve,Ne),re.copy($))},reset:function(){C=!1,Y=null,re.set(-1,0,0,0)}}}function n(){let C=!1,$=!1,Y=null,re=null,ae=null;return{setReversed:function(oe){if($!==oe){let ve=e.get("EXT_clip_control");oe?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let Ne=ae;ae=null,this.setClear(Ne)}},getReversed:function(){return $},setTest:function(oe){oe?pe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(oe){Y!==oe&&!C&&(i.depthMask(oe),Y=oe)},setFunc:function(oe){if($&&(oe=$c[oe]),re!==oe){switch(oe){case dr:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case _r:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=oe}},setLocked:function(oe){C=oe},setClear:function(oe){ae!==oe&&(ae=oe,$&&(oe=1-oe),i.clearDepth(oe))},reset:function(){C=!1,Y=null,re=null,ae=null,$=!1}}}function s(){let C=!1,$=null,Y=null,re=null,ae=null,oe=null,ve=null,Ne=null,ne=null;return{setTest:function(we){C||(we?pe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(we){$!==we&&!C&&(i.stencilMask(we),$=we)},setFunc:function(we,He,me){(Y!==we||re!==He||ae!==me)&&(i.stencilFunc(we,He,me),Y=we,re=He,ae=me)},setOp:function(we,He,me){(oe!==we||ve!==He||Ne!==me)&&(i.stencilOp(we,He,me),oe=we,ve=He,Ne=me)},setLocked:function(we){C=we},setClear:function(we){ne!==we&&(i.clearStencil(we),ne=we)},reset:function(){C=!1,$=null,Y=null,re=null,ae=null,oe=null,ve=null,Ne=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],S=null,m=!1,p=null,y=null,A=null,b=null,w=null,T=null,g=null,M=new Se(0,0,0),D=0,I=!1,L=null,U=null,V=null,R=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=ee>=2);let K=null,j={},xe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Z=new rt().fromArray(xe),he=new rt().fromArray(De);function ye(C,$,Y,re){let ae=new Uint8Array(4),oe=i.createTexture();i.bindTexture(C,oe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<Y;ve++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D($+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return oe}let Ce={};Ce[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Li),vt(!1),ct(Mo),pe(i.CULL_FACE),gt(hi);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Fe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function dt(C,$){return u[C]!==$?(i.bindFramebuffer(C,$),u[C]=$,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ie(C,$){let Y=_,re=!1;if(C){Y=d.get($),Y===void 0&&(Y=[],d.set($,Y));let ae=C.textures;if(Y.length!==ae.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ve=ae.length;oe<ve;oe++)Y[oe]=i.COLOR_ATTACHMENT0+oe;Y.length=ae.length,re=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,re=!0);re&&i.drawBuffers(Y)}function Ze(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let Qe={[ui]:i.FUNC_ADD,[xc]:i.FUNC_SUBTRACT,[vc]:i.FUNC_REVERSE_SUBTRACT};Qe[yc]=i.MIN,Qe[Sc]=i.MAX;let ke={[Mc]:i.ZERO,[bc]:i.ONE,[Ec]:i.SRC_COLOR,[wo]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[wc]:i.DST_ALPHA,[Tc]:i.ONE_MINUS_SRC_COLOR,[Ao]:i.ONE_MINUS_SRC_ALPHA,[Cc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Nc]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(C,$,Y,re,ae,oe,ve,Ne,ne,we){if(C===hi){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),C!==_c){if(C!==p||we!==I){if((y!==ui||w!==ui)&&(i.blendEquation(i.FUNC_ADD),y=ui,w=ui),we)switch(C){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case Eo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",C);break}else switch(C){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eo:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case To:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",C);break}A=null,b=null,T=null,g=null,M.set(0,0,0),D=0,p=C,I=we}return}ae=ae||$,oe=oe||Y,ve=ve||re,($!==y||ae!==w)&&(i.blendEquationSeparate(Qe[$],Qe[ae]),y=$,w=ae),(Y!==A||re!==b||oe!==T||ve!==g)&&(i.blendFuncSeparate(ke[Y],ke[re],ke[oe],ke[ve]),A=Y,b=re,T=oe,g=ve),(Ne.equals(M)===!1||ne!==D)&&(i.blendColor(Ne.r,Ne.g,Ne.b,ne),M.copy(Ne),D=ne),p=C,I=!1}function ft(C,$){C.side===Ft?Fe(i.CULL_FACE):pe(i.CULL_FACE);let Y=C.side===Ht;$&&(Y=!Y),vt(Y),C.blending===Xi&&C.transparent===!1?gt(hi):gt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let re=C.stencilWrite;o.setTest(re),re&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),de(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function ct(C){C!==pc?(pe(i.CULL_FACE),C!==U&&(C===Mo?i.cullFace(i.BACK):C===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),U=C}function Kt(C){C!==V&&(H&&i.lineWidth(C),V=C)}function de(C,$,Y){C?(pe(i.POLYGON_OFFSET_FILL),(R!==$||X!==Y)&&(R=$,X=Y,a.getReversed()&&($=-$,Y=-Y),i.polygonOffset($,Y))):Fe(i.POLYGON_OFFSET_FILL)}function $e(C){C?pe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function We(C){C===void 0&&(C=i.TEXTURE0+J-1),K!==C&&(i.activeTexture(C),K=C)}function je(C,$,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+J-1:Y=K);let re=j[Y];re===void 0&&(re={type:void 0,texture:void 0},j[Y]=re),(re.type!==C||re.texture!==$)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(C,$||Ce[C]),re.type=C,re.texture=$)}function N(){let C=j[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Xe(){try{i.texSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function se(){try{i.texSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Pe(){try{i.texStorage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function te(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function Q(C,$){f[C]!==$&&(i.pixelStorei(C,$),f[C]=$)}function le(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function ce(C){he.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),he.copy(C))}function F(C,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let re=Y.get(C);re===void 0&&(re=i.getUniformBlockIndex($,C.name),i.uniformBlockBinding($,re,re),Y.set(C,re))}function W(C,$,Y){let ae=c.get($).get(C);l[ae]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,j={},u={},l={},d=new WeakMap,_=[],S=null,m=!1,p=null,y=null,A=null,b=null,w=null,T=null,g=null,M=new Se(0,0,0),D=0,I=!1,L=null,U=null,V=null,R=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Fe,bindFramebuffer:dt,drawBuffers:Ie,useProgram:Ze,setBlending:gt,setMaterial:ft,setFlipSided:vt,setCullFace:ct,setLineWidth:Kt,setPolygonOffset:de,setScissorTest:$e,activeTexture:We,bindTexture:je,unbindTexture:N,compressedTexImage2D:pt,compressedTexImage3D:Be,texImage2D:x,texImage3D:O,pixelStorei:Q,getParameter:te,updateUBOMapping:F,uniformBlockBinding:W,texStorage2D:Pe,texStorage3D:E,texSubImage2D:Xe,texSubImage3D:se,compressedTexSubImage2D:it,compressedTexSubImage3D:Ae,scissor:le,viewport:ce,reset:ie}}function z0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,S=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):us("canvas")}function y(E,x,O){let te=1,Q=Pe(E);if((Q.width>O||Q.height>O)&&(te=O/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(te*Q.width),ce=Math.floor(te*Q.height);u===void 0&&(u=p(le,ce));let F=x?p(le,ce):u;return F.width=le,F.height=ce,F.getContext("2d").drawImage(E,0,0,le,ce),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+ce+")."),F}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function A(E){return E.generateMipmaps}function b(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,x,O,te,Q,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=x;if(x===i.RED&&(O===i.FLOAT&&(F=i.R32F),O===i.HALF_FLOAT&&(F=i.R16F),O===i.UNSIGNED_BYTE&&(F=i.R8),O===i.UNSIGNED_SHORT&&ce&&(F=ce.R16_EXT),O===i.SHORT&&ce&&(F=ce.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.R8UI),O===i.UNSIGNED_SHORT&&(F=i.R16UI),O===i.UNSIGNED_INT&&(F=i.R32UI),O===i.BYTE&&(F=i.R8I),O===i.SHORT&&(F=i.R16I),O===i.INT&&(F=i.R32I)),x===i.RG&&(O===i.FLOAT&&(F=i.RG32F),O===i.HALF_FLOAT&&(F=i.RG16F),O===i.UNSIGNED_BYTE&&(F=i.RG8),O===i.UNSIGNED_SHORT&&ce&&(F=ce.RG16_EXT),O===i.SHORT&&ce&&(F=ce.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RG8UI),O===i.UNSIGNED_SHORT&&(F=i.RG16UI),O===i.UNSIGNED_INT&&(F=i.RG32UI),O===i.BYTE&&(F=i.RG8I),O===i.SHORT&&(F=i.RG16I),O===i.INT&&(F=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGB8UI),O===i.UNSIGNED_SHORT&&(F=i.RGB16UI),O===i.UNSIGNED_INT&&(F=i.RGB32UI),O===i.BYTE&&(F=i.RGB8I),O===i.SHORT&&(F=i.RGB16I),O===i.INT&&(F=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),O===i.UNSIGNED_INT&&(F=i.RGBA32UI),O===i.BYTE&&(F=i.RGBA8I),O===i.SHORT&&(F=i.RGBA16I),O===i.INT&&(F=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ce&&(F=ce.RGB16_EXT),O===i.SHORT&&ce&&(F=ce.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),x===i.RGBA){let W=le?hs:Je.getTransfer(Q);O===i.FLOAT&&(F=i.RGBA32F),O===i.HALF_FLOAT&&(F=i.RGBA16F),O===i.UNSIGNED_BYTE&&(F=W===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ce&&(F=ce.RGBA16_EXT),O===i.SHORT&&ce&&(F=ce.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function g(E,x){let O;return E?x===null||x===hn||x===fi?O=i.DEPTH24_STENCIL8:x===un?O=i.DEPTH32F_STENCIL8:x===Yi&&(O=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hn||x===fi?O=i.DEPTH_COMPONENT24:x===un?O=i.DEPTH_COMPONENT32F:x===Yi&&(O=i.DEPTH_COMPONENT16),O}function M(E,x){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==Rt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function D(E){let x=new WeakRef(E);n.get(E).__ref=x,_.add(x),S.register(E,x,x)}function I(E){let x=n.get(E).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function L(E){V(E.target)}function U(E){R(E.target)}function V(E){E.removeEventListener("dispose",L),I(E),J(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function R(E){E.removeEventListener("dispose",U),I(E),ee(E)}function X(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):V(x))}_.clear(),f.clear()}function J(E){let x=n.get(E);if(x.__webglInit===void 0)return;let O=E.source,te=d.get(O);if(te){let Q=te[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(E),Object.keys(te).length===0&&d.delete(O)}n.remove(E)}function H(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let O=E.source,te=d.get(O);delete te[x.__cacheKey],a.memory.textures--}function ee(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&V(O),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let le=0;le<x.__webglFramebuffer[Q].length;le++)i.deleteFramebuffer(x.__webglFramebuffer[Q][le]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=E.textures;for(let Q=0,le=te.length;Q<le;Q++){let ce=n.get(te[Q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[Q])}n.remove(E)}let G=0;function K(){G=0}function j(){return G}function xe(E){G=E}function De(){let E=G;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,E}function Z(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function he(E,x){let O=n.get(E);if(E.isVideoTexture&&it(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let te=E.image;if(te===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,E,x);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function ye(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ft(O,E,x);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Ce(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ft(O,E,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function pe(E,x){let O=n.get(E);if(E.version>0&&O.__version!==E.version){vt(O,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Fe={[Di]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[vr]:i.MIRRORED_REPEAT},dt={[Tt]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Hc]:i.NEVER,[qo]:i.ALWAYS,[Vc]:i.LESS,[Wo]:i.LEQUAL,[Gc]:i.EQUAL,[Xo]:i.GEQUAL,[Wc]:i.GREATER,[Xc]:i.NOTEQUAL};function Ze(E,x){if(x.type===un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Rt||x.magFilter===Yr||x.magFilter===ws||x.magFilter===cn||x.minFilter===Rt||x.minFilter===Yr||x.minFilter===ws||x.minFilter===cn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Fe[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Fe[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Fe[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==ws&&x.minFilter!==cn||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qe(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",L),D(x));let te=x.source,Q=d.get(te);Q===void 0&&(Q={},d.set(te,Q));let le=Z(x);if(le!==E.__cacheKey){Q[le]===void 0&&(Q[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[le].usedTimes++;let ce=Q[E.__cacheKey];ce!==void 0&&(Q[E.__cacheKey].usedTimes--,ce.usedTimes===0&&H(x)),E.__cacheKey=le,E.__webglTexture=Q[le].texture}return O}function ke(E,x,O){return Math.floor(Math.floor(E/O)/x)}function gt(E,x,O,te){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,te,x.data);else{le.sort((C,$)=>C.start-$.start);let ce=0;for(let C=1;C<le.length;C++){let $=le[ce],Y=le[C],re=$.start+$.count,ae=ke(Y.start,x.width,4),oe=ke($.start,x.width,4);Y.start<=re+1&&ae===oe&&ke(Y.start+Y.count-1,x.width,4)===ae?$.count=Math.max($.count,Y.start+Y.count-$.start):(++ce,le[ce]=Y)}le.length=ce+1;let F=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,$=le.length;C<$;C++){let Y=le[C],re=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),oe=re%x.width,ve=Math.floor(re/x.width),Ne=ae,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,oe,ve,Ne,ne,O,te,x.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,F),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function ft(E,x,O){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let Q=Qe(E,x),le=x.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+O);let ce=n.get(le);if(le.version!==ce.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=Je.getPrimaries(Je.workingColorSpace),we=x.colorSpace===fn?null:Je.getPrimaries(x.colorSpace),He=x.colorSpace===fn||ne===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let W=y(x.image,!1,s.maxTextureSize);W=Ae(x,W);let ie=r.convert(x.format,x.colorSpace),C=r.convert(x.type),$=T(x.internalFormat,ie,C,x.normalized,x.colorSpace,x.isVideoTexture);Ze(te,x);let Y,re=x.mipmaps,ae=x.isVideoTexture!==!0,oe=ce.__version===void 0||Q===!0,ve=le.dataReady,Ne=M(x,W);if(x.isDepthTexture)$=g(x.format===Un,x.type),oe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,$,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,$,W.width,W.height,0,ie,C,null));else if(x.isDataTexture)if(re.length>0){ae&&oe&&t.texStorage2D(i.TEXTURE_2D,Ne,$,re[0].width,re[0].height);for(let ne=0,we=re.length;ne<we;ne++)Y=re[ne],ae?ve&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ie,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,ie,C,Y.data);x.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(i.TEXTURE_2D,Ne,$,W.width,W.height),ve&&gt(x,W,ie,C)):t.texImage2D(i.TEXTURE_2D,0,$,W.width,W.height,0,ie,C,W.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,$,re[0].width,re[0].height,W.depth);for(let ne=0,we=re.length;ne<we;ne++)if(Y=re[ne],x.format!==dn)if(ie!==null)if(ae){if(ve)if(x.layerUpdates.size>0){let He=il(Y.width,Y.height,x.format,x.type);for(let me of x.layerUpdates){let st=Y.data.subarray(me*He/Y.data.BYTES_PER_ELEMENT,(me+1)*He/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,me,Y.width,Y.height,1,ie,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,W.depth,ie,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,$,Y.width,Y.height,W.depth,0,Y.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,W.depth,ie,C,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,$,Y.width,Y.height,W.depth,0,ie,C,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(i.TEXTURE_2D,Ne,$,re[0].width,re[0].height);for(let ne=0,we=re.length;ne<we;ne++)Y=re[ne],x.format!==dn?ie!==null?ae?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ie,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,Y.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ve&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ie,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,ie,C,Y.data)}else if(x.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,$,W.width,W.height,W.depth),ve)if(x.layerUpdates.size>0){let ne=il(W.width,W.height,x.format,x.type);for(let we of x.layerUpdates){let He=W.data.subarray(we*ne/W.data.BYTES_PER_ELEMENT,(we+1)*ne/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,W.width,W.height,1,ie,C,He)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ie,C,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,W.width,W.height,W.depth,0,ie,C,W.data);else if(x.isData3DTexture)ae?(oe&&t.texStorage3D(i.TEXTURE_3D,Ne,$,W.width,W.height,W.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ie,C,W.data)):t.texImage3D(i.TEXTURE_3D,0,$,W.width,W.height,W.depth,0,ie,C,W.data);else if(x.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(i.TEXTURE_2D,Ne,$,W.width,W.height);else{let ne=W.width,we=W.height;for(let He=0;He<Ne;He++)t.texImage2D(i.TEXTURE_2D,He,$,ne,we,0,ie,C,null),ne>>=1,we>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),W.parentNode!==ne){ne.appendChild(W),f.add(x),ne.onpaint=we=>{let He=we.changedElements;for(let me of f)He.includes(me.image)&&(me.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let He=i.RGBA,me=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,me,st,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ae&&oe){let ne=Pe(re[0]);t.texStorage2D(i.TEXTURE_2D,Ne,$,ne.width,ne.height)}for(let ne=0,we=re.length;ne<we;ne++)Y=re[ne],ae?ve&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie,C,Y):t.texImage2D(i.TEXTURE_2D,ne,$,ie,C,Y);x.generateMipmaps=!1}else if(ae){if(oe){let ne=Pe(W);t.texStorage2D(i.TEXTURE_2D,Ne,$,ne.width,ne.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,C,W)}else t.texImage2D(i.TEXTURE_2D,0,$,ie,C,W);A(x)&&x.mipmapsAutoUpdate===!0&&b(te),ce.__version=le.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function vt(E,x,O){if(x.image.length!==6)return;let te=Qe(E,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let le=n.get(Q);if(Q.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+O);let ce=Je.getPrimaries(Je.workingColorSpace),F=x.colorSpace===fn?null:Je.getPrimaries(x.colorSpace),W=x.colorSpace===fn||ce===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let ie=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,$=[];for(let me=0;me<6;me++)!ie&&!C?$[me]=y(x.image[me],!0,s.maxCubemapSize):$[me]=C?x.image[me].image:x.image[me],$[me]=Ae(x,$[me]);let Y=$[0],re=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),oe=T(x.internalFormat,re,ae,x.normalized,x.colorSpace),ve=x.isVideoTexture!==!0,Ne=le.__version===void 0||te===!0,ne=Q.dataReady,we=M(x,Y);Ze(i.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(oe=g(x.format===Un,x.type),Ne)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,Y.width,Y.height,0,re,ae,null)}else if(ie){ve&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,oe,Y.width,Y.height);for(let me=0;me<6;me++){He=$[me].mipmaps;for(let st=0;st<He.length;st++){let Mt=He[st];x.format!==dn?re!==null?ve?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st,0,0,Mt.width,Mt.height,re,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st,oe,Mt.width,Mt.height,0,Mt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st,0,0,Mt.width,Mt.height,re,ae,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st,oe,Mt.width,Mt.height,0,re,ae,Mt.data)}}}else{if(He=x.mipmaps,ve&&Ne){He.length>0&&we++;let me=Pe($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,oe,me.width,me.height)}for(let me=0;me<6;me++)if(C){ve?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,$[me].width,$[me].height,re,ae,$[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,$[me].width,$[me].height,0,re,ae,$[me].data);for(let st=0;st<He.length;st++){let Fn=He[st].image[me].image;ve?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st+1,0,0,Fn.width,Fn.height,re,ae,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st+1,oe,Fn.width,Fn.height,0,re,ae,Fn.data)}}else{ve?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,re,ae,$[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,re,ae,$[me]);for(let st=0;st<He.length;st++){let Mt=He[st];ve?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st+1,0,0,re,ae,Mt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,st+1,oe,re,ae,Mt.image[me])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=Q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ct(E,x,O,te,Q,le){let ce=r.convert(O.format,O.colorSpace),F=r.convert(O.type),W=T(O.internalFormat,ce,F,O.normalized,O.colorSpace),ie=n.get(x),C=n.get(O);if(C.__renderTarget=x,!ie.__hasExternalTextures){let $=Math.max(1,x.width>>le),Y=Math.max(1,x.height>>le);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,W,$,Y,x.depth,0,ce,F,null):t.texImage2D(Q,le,W,$,Y,0,ce,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,C.__webglTexture,0,Xe(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,C.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(E,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let te=x.depthTexture,Q=te&&te.isDepthTexture?te.type:null,le=g(x.stencilBuffer,Q),ce=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(x),le,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(x),le,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,le,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,E)}else{let te=x.textures;for(let Q=0;Q<te.length;Q++){let le=te[Q],ce=r.convert(le.format,le.colorSpace),F=r.convert(le.type),W=T(le.internalFormat,ce,F,le.normalized,le.colorSpace);se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(x),W,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(x),W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(E,x,O){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let le=te?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||le.width!==x.width||le.height!==x.height)&&(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),te?pe(x.depthTexture,0):he(x.depthTexture,0);let ce=Q.__webglTexture,F=Xe(x),W=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ie=x.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Pn)se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,W,ce,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ie,W,ce,0);else if(x.depthTexture.format===Un)se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,W,ce,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ie,W,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(E){let x=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=te}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)de(x.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],E,0):de(x.__webglFramebuffer,E,0);else if(O){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),Kt(x.__webglDepthbuffer[te],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Kt(x.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(E,x,O){let te=n.get(E);x!==void 0&&ct(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&$e(E)}function je(E){let x=E.texture,O=n.get(E),te=n.get(x);E.addEventListener("dispose",U),D(E);let Q=E.textures,le=E.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),le){O.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps.length>0){O.__webglFramebuffer[F]=[];for(let W=0;W<x.mipmaps.length;W++)O.__webglFramebuffer[F][W]=i.createFramebuffer()}else O.__webglFramebuffer[F]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)O.__webglFramebuffer[F]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ce)for(let F=0,W=Q.length;F<W;F++){let ie=n.get(Q[F]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&se(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let F=0;F<Q.length;F++){let W=Q[F];O.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[F]);let ie=r.convert(W.format,W.colorSpace),C=r.convert(W.type),$=T(W.internalFormat,ie,C,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),Y=Xe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,O.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)ct(O.__webglFramebuffer[F][W],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,W);else ct(O.__webglFramebuffer[F],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let F=0,W=Q.length;F<W;F++){let ie=Q[F],C=n.get(ie),$=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,C.__webglTexture),Ze($,ie),ct(O.__webglFramebuffer,E,ie,i.COLOR_ATTACHMENT0+F,$,0),A(ie)&&b($)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,te.__webglTexture),Ze(F,x),x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)ct(O.__webglFramebuffer[W],E,x,i.COLOR_ATTACHMENT0,F,W);else ct(O.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,F,0);A(x)?b(F):x.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&$e(E)}function N(E){let x=E.textures;for(let O=0,te=x.length;O<te;O++){let Q=x[O];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let le=w(E),ce=n.get(Q).__webglTexture;t.bindTexture(le,ce),b(le),t.unbindTexture()}}}let pt=[];function Be(E){if(E.samples>0){if(se(E)===!1){let x=E.textures,O=E.width,te=E.height,Q=i.COLOR_BUFFER_BIT,le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(E),F=x.length>1;if(F)for(let ie=0;ie<x.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ie=0;ie<x.length;ie++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ie]);let C=n.get(x[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,te,0,0,O,te,Q,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+ie),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&pt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let ie=0;ie<x.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ie]);let C=n.get(x[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Xe(E){return Math.min(s.maxSamples,E.samples)}function se(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function it(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Ae(E,x){let O=E.colorSpace,te=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==cs&&O!==fn&&(Je.getTransfer(O)===tt?(te!==dn||Q!==Wt)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",O)),x}function Pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=K,this.getTextureUnits=j,this.setTextureUnits=xe,this.setTexture2D=he,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=pe,this.rebindTextures=We,this.setupRenderTarget=je,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=se,this.dispose=X}function k0(i,e){function t(n,s=fn){let r,a=Je.getTransfer(s);if(n===Wt)return i.UNSIGNED_BYTE;if(n===Zr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$r)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ko)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oo)return i.BYTE;if(n===Bo)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===Jr)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Ho)return i.ALPHA;if(n===Vo)return i.RGB;if(n===dn)return i.RGBA;if(n===Pn)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Kr)return i.RED_INTEGER;if(n===Kn)return i.RG;if(n===Qr)return i.RG_INTEGER;if(n===jr)return i.RGBA_INTEGER;if(n===As||n===Rs||n===Cs||n===Is)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===aa||n===oa||n===la||n===Ps||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ps)return r.COMPRESSED_RG11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Sa||n===Ma||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ta||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===Ls||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ls)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`,_l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:H0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xl=class extends _n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,_=null,S=typeof XRWebGLBinding<"u",m=new _l,p={},y=t.getContextAttributes(),A=null,b=null,w=[],T=[],g=new Re,M=null,D=null,I=new zt;I.viewport=new rt;let L=new zt;L.viewport=new rt;let U=[I,L],V=new Gr,R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=w[Z];return he===void 0&&(he=new Bi,w[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=w[Z];return he===void 0&&(he=new Bi,w[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=w[Z];return he===void 0&&(he=new Bi,w[Z]=he),he.getHandSpace()};function J(Z){let he=T.indexOf(Z.inputSource);if(he===-1)return;let ye=w[he];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||a),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<w.length;Z++){let he=T[Z];he!==null&&(T[Z]=null,w[Z].disconnect(he))}R=null,X=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(A),d=null,u=null,f=null,s=null,b=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?Un:Pn,Ce=y.stencil?fi:hn);let Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new It(u.textureWidth,u.textureHeight,{format:dn,type:Wt,depthTexture:new Dn(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new It(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Z){for(let he=0;he<Z.removed.length;he++){let ye=Z.removed[he],Ce=T.indexOf(ye);Ce>=0&&(T[Ce]=null,w[Ce].disconnect(ye))}for(let he=0;he<Z.added.length;he++){let ye=Z.added[he],Ce=T.indexOf(ye);if(Ce===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=T.length){T.push(ye),Ce=Fe;break}else if(T[Fe]===null){T[Fe]=ye,Ce=Fe;break}if(Ce===-1)break}let pe=w[Ce];pe&&pe.connect(ye)}}function G(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let he=Z.near,ye=Z.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),V.near=L.near=I.near=he,V.far=L.far=I.far=ye,(R!==V.near||X!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),R=V.near,X=V.far),V.layers.mask=Z.layers.mask|6,I.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ce=Z.parent,pe=V.cameras;G(V,Ce);for(let Fe=0;Fe<pe.length;Fe++)G(pe[Fe],Ce);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,V,Ce)};function K(Z,he,ye){ye===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return p[Z]};let j=null;function xe(Z,he){if(h=he.getViewerPose(c||a),_=he,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ce=!1;ye.length!==V.cameras.length&&(V.cameras.length=0,Ce=!0);for(let Ie=0;Ie<ye.length;Ie++){let Ze=ye[Ie],Qe=null;if(d!==null)Qe=d.getViewport(Ze);else{let gt=f.getViewSubImage(u,Ze);Qe=gt.viewport,Ie===0&&(e.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(b))}let ke=U[Ie];ke===void 0&&(ke=new zt,ke.layers.enable(Ie),ke.viewport=new rt,U[Ie]=ke),ke.matrix.fromArray(Ze.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ze.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ie===0&&(V.matrix.copy(ke.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ce===!0&&V.cameras.push(ke)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Ie=f.getDepthInformation(ye[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(pe&&pe.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Ie=0;Ie<ye.length;Ie++){let Ze=ye[Ie].camera;if(Ze){let Qe=p[Ze];Qe||(Qe=new xs,p[Ze]=Qe);let ke=f.getCameraImage(Ze);Qe.sourceTexture=ke}}}}for(let ye=0;ye<w.length;ye++){let Ce=T[ye],pe=w[ye];Ce!==null&&pe!==void 0&&pe.update(Ce,he,c||a)}j&&j(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),_=null}let De=new Eh;De.setAnimationLoop(xe),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},G0=new ut,Nh=new Oe;Nh.set(-1,0,0,0,1,0,0,0,1);function W0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,el(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),A=y.envMap,b=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X0(i,e,t,n){let s={},r={};function a(y,A){let b=A.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,A){let b=s[y.id];b===void 0&&(_(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let A=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,g=b.length;T<g;T++){let M=b[T];if(Array.isArray(M))for(let D=0,I=M.length;D<I;D++)h(M[D],T,D,w);else h(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,b,w){if(u(y,A,b,w)===!0){let T=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let D=0;D<g.length;D++){let I=g[D],L=S(I,!0);f(I,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,A,b){typeof y=="number"||typeof y=="boolean"?A[b]=y:y.isMatrix3?(A[b]=y.elements[0],A[b+1]=y.elements[1],A[b+2]=y.elements[2],A[b+3]=0,A[b+4]=y.elements[3],A[b+5]=y.elements[4],A[b+6]=y.elements[5],A[b+7]=0,A[b+8]=y.elements[6],A[b+9]=y.elements[7],A[b+10]=y.elements[8],A[b+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-b),b):y.toArray(A,b)}function u(y,A,b,w){let T=y.value,g=A+"_"+b;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let M=w[g],D=!1;for(let I=0;I<T.length;I++)d(T[I],M,I)===!0&&(D=!0);return D}return d(T,w,g)}function d(y,A,b){if(A[b]===void 0)return typeof y=="number"||typeof y=="boolean"?A[b]=y:ArrayBuffer.isView(y)?A[b]=y.slice():A[b]=y.clone(),!0;{let w=A[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function _(y){let A=y.uniforms,b=0,w=16;for(let g=0,M=A.length;g<M;g++){let D=Array.isArray(A[g])?A[g]:[A[g]];for(let I=0,L=D.length;I<L;I++){let U=D[I],V=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(A[g])||Array.isArray(U.value),X=b;for(let H=0,ee=V.length;H<ee;H++){let G=V[H],K=S(G,R),j=b%w,xe=j%K.boundary,De=j+xe;b+=xe,De!==0&&w-De<K.storage&&(b+=w-De),H===0&&(X=b),b+=K.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((b-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let T=b%w;return T>0&&(b+=w-T),y.__size=b,y.__cache={},this}function S(y,A){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var q0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function Y0(){return yn===null&&(yn=new Tr(q0,16,16,Kn,Vt),yn.name="DFG_LUT",yn.minFilter=Rt,yn.magFilter=Rt,yn.wrapS=gn,yn.wrapT=gn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var Da=class{constructor(e={}){let{canvas:t=Yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Wt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=d,m=new Set([jr,Qr,Kr]),p=new Set([Wt,hn,Yi,fi,Zr,$r]),y=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,T=null,g=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,U=null,V=null,R=null,X=null;this._outputColorSpace=Yt;let J=0,H=0,ee=null,G=-1,K=null,j=new rt,xe=new rt,De=null,Z=new Se(0),he=0,ye=t.width,Ce=t.height,pe=1,Fe=null,dt=null,Ie=new rt(0,0,ye,Ce),Ze=new rt(0,0,ye,Ce),Qe=!1,ke=new qn,gt=new wr,ft=!1,vt=!1,ct=new ut,Kt=new B,de=new rt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function je(){return ee===null?pe:1}let N=n;function pt(v,P){return t.getContext(v,P)}let Be,Xe,se,it,Ae,Pe,E,x,O,te,Q,le,ce,F,W,ie,C,$,Y,re,ae,oe,ve;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let P="webgl2";if(N=pt(P,v),N===null)throw pt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(v){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue("WebGLRenderer: "+v.message),v}function Ne(){Be=new sm(N),Be.init(),ae=new k0(N,Be),Xe=new Yp(N,Be,e,ae),se=new B0(N,Be),Xe.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),V=N.createFramebuffer(),R=N.createFramebuffer(),X=N.createFramebuffer(),it=new om(N),Ae=new E0,Pe=new z0(N,Be,se,Ae,Xe,ae,it),E=new im(I),x=new ld(N),oe=new Xp(N,x),O=new rm(N,x,it,oe),te=new cm(N,O,x,oe,it),$=new lm(N,Xe,Pe),W=new Jp(Ae),Q=new b0(I,E,Be,Xe,oe,W),le=new W0(I,Ae),ce=new w0,F=new L0(Be),C=new Wp(I,E,se,te,_,l),ie=new O0(I,te,Xe),ve=new X0(N,it,Xe,se),Y=new qp(N,Be,it),re=new am(N,Be,it),it.programs=Q.programs,I.capabilities=Xe,I.extensions=Be,I.properties=Ae,I.renderLists=ce,I.shadowMap=ie,I.state=se,I.info=it}S!==Wt&&(D=new um(S,t.width,t.height,o,s,r));let ne=new xl(I,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=Be.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Be.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v!==void 0&&(pe=v,this.setSize(ye,Ce,!1))},this.getSize=function(v){return v.set(ye,Ce)},this.setSize=function(v,P,q=!0){if(ne.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,Ce=P,t.width=Math.floor(v*pe),t.height=Math.floor(P*pe),q===!0&&(t.style.width=v+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ye*pe,Ce*pe).floor()},this.setDrawingBufferSize=function(v,P,q){ye=v,Ce=P,pe=q,t.width=Math.floor(v*q),t.height=Math.floor(P*q),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(S===Wt){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Ie)},this.setViewport=function(v,P,q,z){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,P,q,z),se.viewport(j.copy(Ie).multiplyScalar(je()).round())},this.getScissor=function(v){return v.copy(Ze)},this.setScissor=function(v,P,q,z){v.isVector4?Ze.set(v.x,v.y,v.z,v.w):Ze.set(v,P,q,z),se.scissor(xe.copy(Ze).multiplyScalar(je()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(v){se.setScissorTest(Qe=v)},this.setOpaqueSort=function(v){Fe=v},this.setTransparentSort=function(v){dt=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,q=!0){let z=0;if(v){let k=!1;if(ee!==null){let fe=ee.texture.format;k=m.has(fe)}if(k){let fe=ee.texture.type,Me=p.has(fe),ue=C.getClearColor(),_e=C.getClearAlpha(),Te=ue.r,ze=ue.g,qe=ue.b;Me?(y[0]=Te,y[1]=ze,y[2]=qe,y[3]=_e,N.clearBufferuiv(N.COLOR,0,y)):(A[0]=Te,A[1]=ze,A[2]=qe,A[3]=_e,N.clearBufferiv(N.COLOR,0,A))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C.dispose(),ce.dispose(),F.dispose(),Pe.dispose(),Ae.dispose(),E.dispose(),te.dispose(),O.dispose(),oe.dispose(),ve.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ll),ne.removeEventListener("sessionend",Dl),jn.stop()};function we(v){v.preventDefault(),Jo("WebGLRenderer: Context Lost."),L=!0}function He(){Jo("WebGLRenderer: Context Restored."),L=!1;let v=it.autoReset,P=ie.enabled,q=ie.autoUpdate,z=ie.needsUpdate,k=ie.type;Ne(),it.autoReset=v,ie.enabled=P,ie.autoUpdate=q,ie.needsUpdate=z,ie.type=k}function me(v){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function st(v){let P=v.target;P.removeEventListener("dispose",st),Mt(P)}function Mt(v){Fn(v),Ae.remove(v)}function Fn(v){let P=Ae.get(v).programs;P!==void 0&&(P.forEach(function(q){Q.releaseProgram(q)}),v.isShaderMaterial&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,q,z,k,fe){P===null&&(P=$e);let Me=k.isMesh&&k.matrixWorld.determinantAffine()<0,ue=cu(v,P,q,z,k);se.setMaterial(z,Me);let _e=q.index,Te=1;if(z.wireframe===!0){if(_e=O.getWireframeAttribute(q),_e===void 0)return;Te=2}let ze=q.drawRange,qe=q.attributes.position,be=ze.start*Te,Ye=(ze.start+ze.count)*Te;fe!==null&&(be=Math.max(be,fe.start*Te),Ye=Math.min(Ye,(fe.start+fe.count)*Te)),_e!==null?(be=Math.max(be,0),Ye=Math.min(Ye,_e.count)):qe!=null&&(be=Math.max(be,0),Ye=Math.min(Ye,qe.count));let _t=Ye-be;if(_t<0||_t===1/0)return;oe.setup(k,z,ue,q,_e);let ot,at=Y;if(_e!==null&&(ot=x.get(_e),at=re,at.setIndex(ot)),k.isMesh)z.wireframe===!0?(se.setLineWidth(z.wireframeLinewidth*je()),at.setMode(N.LINES)):at.setMode(N.TRIANGLES);else if(k.isLine){let Lt=z.linewidth;Lt===void 0&&(Lt=1),se.setLineWidth(Lt*je()),k.isLineSegments?at.setMode(N.LINES):k.isLineLoop?at.setMode(N.LINE_LOOP):at.setMode(N.LINE_STRIP)}else k.isPoints?at.setMode(N.POINTS):k.isSprite&&at.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Lt=k._multiDrawStarts,Ee=k._multiDrawCounts,Bt=k._multiDrawCount,et=_e?x.get(_e).bytesPerElement:1,ei=Ae.get(z).currentProgram.getUniforms();for(let Dt=0;Dt<Bt;Dt++)ei.setValue(N,"_gl_DrawID",Dt),at.render(Lt[Dt]/et,Ee[Dt])}else if(k.isInstancedMesh)at.renderInstances(be,_t,k.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Lt);at.renderInstances(be,_t,Ee)}else at.render(be,_t)};function Pl(v,P,q,z){U!==null&&v.isNodeMaterial&&U.setObject(z,v),ft===!0&&W.setState(v,q,!1),v.transparent===!0&&v.side===Ft&&v.forceSinglePass===!1?(v.side=Ht,v.needsUpdate=!0,ts(v,P,z),v.side=$n,v.needsUpdate=!0,ts(v,P,z),v.side=Ft):ts(v,P,z)}this.compile=function(v,P,q=null){q===null&&(q=v),U!==null&&U.renderStart(v,P,q),T=F.get(q),T.init(P),M.push(T),q.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),v!==q&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,ft=W.init(this.clippingPlanes,vt),ft===!0&&W.setGlobalState(this.clippingPlanes,P),U!==null&&ie.render(T.state.shadowsArray,q,P);let z=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let ue=fe[Me];Pl(ue,q,P,k),z.add(ue)}else Pl(fe,q,P,k),z.add(fe)}),T=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(v,P,q=null){let z=this.compile(v,P,q);return new Promise(k=>{function fe(){if(z.forEach(function(Me){let _e=Ae.get(Me).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Me)}),z.size===0){k(v);return}setTimeout(fe,10)}Be.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ga=null;function ou(v){Ga&&Ga(v)}function Ll(){jn.stop()}function Dl(){jn.start()}let jn=new Eh;jn.setAnimationLoop(ou),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(v){Ga=v,ne.setAnimationLoop(v),v===null?jn.stop():jn.start()},ne.addEventListener("sessionstart",Ll),ne.addEventListener("sessionend",Dl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(v,P);let q=ne.enabled===!0&&ne.isPresenting===!0,z=D!==null&&(ee===null||q)&&D.begin(I,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,ee),T=F.get(v,M.length),T.init(P),T.state.textureUnits=Pe.getTextureUnits(),M.push(T),ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?gt.setFromArrayCamera(P):ke.setFromProjectionMatrix(ct,jt,P.reversedDepth),vt=this.localClippingEnabled,ft=W.init(this.clippingPlanes,vt),w=ce.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Me=I.xr.getDepthSensingMesh();Me!==null&&Wa(Me,P,-1/0,I.sortObjects)}Wa(v,P,0,I.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),I.sortObjects===!0&&w.sort(Fe,dt),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&C.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),ft===!0&&W.beginShadows();let k=T.state.shadowsArray;if(ie.render(k,v,P),ft===!0&&W.endShadows(),(z&&D.hasRenderPass())===!1){let Me=w.opaque,ue=w.transmissive;if(T.setupLights(),P.isArrayCamera){let _e=P.cameras;if(ue.length>0)for(let Te=0,ze=_e.length;Te<ze;Te++){let qe=_e[Te];Ul(Me,ue,v,qe)}We&&C.render(v);for(let Te=0,ze=_e.length;Te<ze;Te++){let qe=_e[Te];Nl(w,v,qe,qe.viewport)}}else ue.length>0&&Ul(Me,ue,v,P),We&&C.render(v),Nl(w,v,P)}ee!==null&&H===0&&(Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee)),z&&D.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),oe.resetDefaultState(),G=-1,K=null,M.pop(),M.length>0?(T=M[M.length-1],Pe.setTextureUnits(T.state.textureUnits),ft===!0&&W.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,U!==null&&U.renderEnd()};function Wa(v,P,q,z){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Me=P.isArrayCamera?gt:ke;if(!v.frustumCulled||v.intersectsFrustum(Me)){z&&de.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ct);let ue=te.update(v),_e=v.material;_e.visible&&w.push(v,ue,_e,q,de.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Me=P.isArrayCamera?gt:ke;if(!v.frustumCulled||v.intersectsFrustum(Me)){let ue=te.update(v),_e=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),de.copy(v.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),de.copy(ue.boundingSphere.center)),de.applyMatrix4(v.matrixWorld).applyMatrix4(ct)),Array.isArray(_e)){let Te=ue.groups;for(let ze=0,qe=Te.length;ze<qe;ze++){let be=Te[ze],Ye=_e[be.materialIndex];Ye&&Ye.visible&&w.push(v,ue,Ye,q,de.z,be,P)}}else _e.visible&&w.push(v,ue,_e,q,de.z,null,P)}}}let fe=v.children;for(let Me=0,ue=fe.length;Me<ue;Me++)Wa(fe[Me],P,q,z)}function Nl(v,P,q,z){let{opaque:k,transmissive:fe,transparent:Me}=v;T.setupLightsView(q),ft===!0&&W.setGlobalState(I.clippingPlanes,q),z&&se.viewport(j.copy(z)),k.length>0&&Vs(k,P,q),fe.length>0&&Vs(fe,P,q),Me.length>0&&Vs(Me,P,q),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Ul(v,P,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let be=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new It(1,1,{generateMipmaps:!0,type:be?Vt:Wt,minFilter:cn,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let fe=T.state.transmissionRenderTarget[z.id],Me=z.viewport||j;fe.setSize(Me.z*I.transmissionResolutionScale,Me.w*I.transmissionResolutionScale);let ue=I.getRenderTarget(),_e=I.getActiveCubeFace(),Te=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(Z),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),We&&C.render(q);let ze=I.toneMapping;I.toneMapping=en;let qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ft===!0&&W.setGlobalState(I.clippingPlanes,z),Vs(v,q,z),Pe.updateMultisampleRenderTarget(fe),Pe.updateRenderTargetMipmap(fe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ye=0,_t=P.length;Ye<_t;Ye++){let ot=P[Ye],{object:at,geometry:Lt,material:Ee,group:Bt}=ot;if(Ee.side===Ft&&at.layers.test(z.layers)){let et=Ee.side;Ee.side=Ht,Ee.needsUpdate=!0,Fl(at,q,z,Lt,Ee,Bt),Ee.side=et,Ee.needsUpdate=!0,be=!0}}be===!0&&(Pe.updateMultisampleRenderTarget(fe),Pe.updateRenderTargetMipmap(fe))}I.setRenderTarget(ue,_e,Te),I.setClearColor(Z,he),qe!==void 0&&(z.viewport=qe),I.toneMapping=ze}function Vs(v,P,q){let z=P.isScene===!0?P.overrideMaterial:null;for(let k=0,fe=v.length;k<fe;k++){let Me=v[k],{object:ue,geometry:_e,group:Te}=Me,ze=Me.material;ze.allowOverride===!0&&z!==null&&(ze=z),ue.layers.test(q.layers)&&Fl(ue,P,q,_e,ze,Te)}}function Fl(v,P,q,z,k,fe){U!==null&&k.isNodeMaterial&&U.setObject(v,k),v.onBeforeRender(I,P,q,z,k,fe),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(I,P,q,z,v,fe),k.transparent===!0&&k.side===Ft&&k.forceSinglePass===!1?(k.side=Ht,k.needsUpdate=!0,I.renderBufferDirect(q,P,z,k,v,fe),k.side=$n,k.needsUpdate=!0,I.renderBufferDirect(q,P,z,k,v,fe),k.side=Ft):I.renderBufferDirect(q,P,z,k,v,fe),v.onAfterRender(I,P,q,z,k,fe)}function Ol(v){let P=0;for(let q of v)q.texture!==null&&P++;return P}function ts(v,P,q){P.isScene!==!0&&(P=$e);let z=Ae.get(v),k=T.state.lights,fe=T.state.shadowsArray,Me=k.state.version,ue=Q.getParameters(v,k.state,fe,P,q,T.state.lightProbeGridArray),_e=Q.getProgramCacheKey(ue),Te=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=E.get(v.envMap||z.environment,ze),z.envMapRotation=z.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",st),Te=new Map,z.programs=Te,z.programVariants=new Map);let qe=Te.get(_e);if(qe!==void 0){if(z.currentProgram===qe&&z.lightsStateVersion===Me)return zl(v,ue),qe}else ue.uniforms=Q.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,q,ue),v.onBeforeCompile(ue,I),qe=Q.acquireProgram(ue,_e),Te.set(_e,qe),z.uniforms=ue.uniforms;let be=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=W.uniform),zl(v,ue),z.needsLights=uu(v),z.lightsStateVersion=Me,z.needsLights&&(be.ambientLightColor.value=k.state.ambient,be.lightProbe.value=k.state.probe,be.sunLights.value=k.state.sun,be.sunLightShadows.value=k.state.sunShadow,be.directionalLights.value=k.state.directional,be.directionalLightShadows.value=k.state.directionalShadow,be.spotLights.value=k.state.spot,be.spotLightShadows.value=k.state.spotShadow,be.rectAreaLights.value=k.state.rectArea,be.ltc_1.value=k.state.rectAreaLTC1,be.ltc_2.value=k.state.rectAreaLTC2,be.pointLights.value=k.state.point,be.pointLightShadows.value=k.state.pointShadow,be.hemisphereLights.value=k.state.hemi,be.sunShadowMatrix.value=k.state.sunShadowMatrix,be.sunShadowCascade.value=k.state.sunShadowCascade,be.directionalShadowMatrix.value=k.state.directionalShadowMatrix,be.spotLightMatrix.value=k.state.spotLightMatrix,be.spotLightMap.value=k.state.spotLightMap,be.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=Ol(T.state.lightProbeGridArray),z.currentProgram=qe,z.uniformsList=null,qe}function lu(v,P,q,z,k){let fe=Ae.get(v),Me=fe.currentProgram.id+","+z+","+k,ue=fe.programVariants.get(Me);return ue===void 0?(ue=ts(v,P,q),fe.programVariants.set(Me,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=k),ue}function Bl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Zi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function zl(v,P){let q=Ae.get(v);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function cu(v,P,q,z,k){P.isScene!==!0&&(P=$e),Pe.resetTextureUnits();let fe=P.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ue=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Je.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Te=E.get(z.envMap||Me,_e),ze=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!q.morphAttributes.position,Ye=!!q.morphAttributes.normal,_t=!!q.morphAttributes.color,ot=en;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=I.toneMapping);let at=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Lt=at!==void 0?at.length:0,Ee=Ae.get(z),Bt=T.state.lights;if(ft===!0&&(vt===!0||v!==K)){let mt=v===K&&z.id===G;W.setState(z,v,mt)}let et=!1,ei=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Bt.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Te||z.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==W.numPlanes||Ee.numIntersection!==W.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==qe||Ee.morphTargets!==be||Ee.morphNormals!==Ye||Ee.morphColors!==_t||Ee.morphTargetsCount!==Lt||Ee.numLightProbeGrids!==Ol(T.state.lightProbeGridArray)?et=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==ot)&&(ei=!0):(et=!0,Ee.__version=z.version);let Dt=Ee.currentProgram;(et===!0||ei===!0)&&(Dt=ei===!0?lu(z,P,k,ue,ot):ts(z,P,k),U&&z.isNodeMaterial&&U.onUpdateProgram(z,Dt,Ee));let Gs=!1,On=!1,ti=!1,Ke=Dt.getUniforms(),At=Ee.uniforms;if(se.useProgram(Dt.program)&&(Gs=!0,On=!0,ti=!0),z.id!==G&&(G=z.id,On=!0),Gs||K!==v){se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ke.setValue(N,"projectionMatrix",v.projectionMatrix),Ke.setValue(N,"viewMatrix",v.matrixWorldInverse);let bt=Ke.map.cameraPosition;bt!==void 0&&bt.setValue(N,Kt.setFromMatrixPosition(v.matrixWorld)),Xe.logarithmicDepthBuffer&&Ke.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ke.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,On=!0,ti=!0)}if(Ee.needsLights&&(Bt.state.sunShadowMap.length>0&&Ke.setValue(N,"sunShadowMap",Bt.state.sunShadowMap,Pe),Bt.state.directionalShadowMap.length>0&&Ke.setValue(N,"directionalShadowMap",Bt.state.directionalShadowMap,Pe),Bt.state.spotShadowMap.length>0&&Ke.setValue(N,"spotShadowMap",Bt.state.spotShadowMap,Pe),Bt.state.pointShadowMap.length>0&&Ke.setValue(N,"pointShadowMap",Bt.state.pointShadowMap,Pe)),k.isSkinnedMesh){Ke.setOptional(N,k,"bindMatrix"),Ke.setOptional(N,k,"bindMatrixInverse");let mt=k.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),Ke.setValue(N,"boneTexture",mt.boneTexture,Pe))}k.isBatchedMesh&&(Ke.setOptional(N,k,"batchingTexture"),Ke.setValue(N,"batchingTexture",k._matricesTexture,Pe),Ke.setOptional(N,k,"batchingIdTexture"),Ke.setValue(N,"batchingIdTexture",k._indirectTexture,Pe),Ke.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Ke.setValue(N,"batchingColorTexture",k._colorsTexture,Pe));let tn=q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&$.update(k,q,Dt),(On||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,Ke.setValue(N,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(At.envMapIntensity.value=P.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=Y0()),On){if(Ke.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights&&hu(At,ti),fe&&z.fog===!0&&le.refreshFogUniforms(At,fe),le.refreshMaterialUniforms(At,z,pe,Ce,T.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let mt=b,bt=0;for(let En of T.state.lightProbeGridArray)En.texture!==null&&(mt.textures[bt]=En.texture,mt.min[bt]=En.boundingBox.min,mt.max[bt]=En.boundingBox.max,mt.resolution[bt]=En.resolution,bt++);for(let En in mt)mt[En].length=bt;At.probesSH.value=mt.textures,At.probesMin.value=mt.min,At.probesMax.value=mt.max,At.probesResolution.value=mt.resolution}Zi.upload(N,Bl(Ee),At,Pe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zi.upload(N,Bl(Ee),At,Pe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ke.setValue(N,"center",k.center),Ke.setValue(N,"modelViewMatrix",k.modelViewMatrix),Ke.setValue(N,"normalMatrix",k.normalMatrix),Ke.setValue(N,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let mt=z.uniformsGroups;for(let bt=0,En=mt.length;bt<En;bt++){let Hl=mt[bt];ve.update(Hl,Dt),ve.bind(Hl,Dt)}}return Dt}function hu(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function uu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,P,q){let z=Ae.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ae.get(v.texture).__webglTexture=P,Ae.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let q=Ae.get(v);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,q=0){ee=v,J=P,H=q;let z=null,k=!1,fe=!1;if(v){let ue=Ae.get(v);if(ue.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(N.FRAMEBUFFER,ue.__webglFramebuffer),j.copy(v.viewport),xe.copy(v.scissor),De=v.scissorTest,se.viewport(j),se.scissor(xe),se.setScissorTest(De),G=-1;return}else if(ue.__webglFramebuffer===void 0)Pe.setupRenderTarget(v);else if(ue.__hasExternalTextures)Pe.rebindTextures(v,Ae.get(v.texture).__webglTexture,Ae.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ze=v.depthTexture;if(ue.__boundDepthTexture!==ze){if(ze!==null&&Ae.has(ze)&&(v.width!==ze.image.width||v.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(v)}}let _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Te=Ae.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[P])?z=Te[P][q]:z=Te[P],k=!0):v.samples>0&&Pe.useMultisampledRTT(v)===!1?z=Ae.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?z=Te[q]:z=Te,j.copy(v.viewport),xe.copy(v.scissor),De=v.scissorTest}else j.copy(Ie).multiplyScalar(pe).floor(),xe.copy(Ze).multiplyScalar(pe).floor(),De=Qe;if(q!==0&&(z=V),se.bindFramebuffer(N.FRAMEBUFFER,z)&&se.drawBuffers(v,z),se.viewport(j),se.scissor(xe),se.setScissorTest(De),k){let ue=Ae.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,q)}else if(fe){let ue=P;for(let _e=0;_e<v.textures.length;_e++){let Te=Ae.get(v.textures[_e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_e,Te.__webglTexture,q,ue)}}else if(v!==null&&q!==0){let ue=Ae.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,q)}G=-1};function kl(v){let P=Ae.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=Xe.textureFormatReadable(v.format),P.__typeReadable=Xe.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,q,z,k,fe,Me,ue=0){if(!(v&&v.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){se.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Te=v.textures[ue],ze=Te.format,qe=Te.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let be=kl(Te);if(be.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-z&&q>=0&&q<=v.height-k&&N.readPixels(P,q,z,k,ae.convert(ze),ae.convert(qe),fe)}finally{let Te=ee!==null?Ae.get(ee).__webglFramebuffer:null;se.bindFramebuffer(N.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,P,q,z,k,fe,Me,ue=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(P>=0&&P<=v.width-z&&q>=0&&q<=v.height-k){se.bindFramebuffer(N.FRAMEBUFFER,_e);let Te=v.textures[ue],ze=Te.format,qe=Te.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let be=kl(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(P,q,z,k,ae.convert(ze),ae.convert(qe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let _t=ee!==null?Ae.get(ee).__webglFramebuffer:null;se.bindFramebuffer(N.FRAMEBUFFER,_t);let ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zc(N,ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ye),N.deleteSync(ot),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,q=0){let z=Math.pow(2,-q),k=Math.floor(v.image.width*z),fe=Math.floor(v.image.height*z),Me=P!==null?P.x:0,ue=P!==null?P.y:0;Pe.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Me,ue,k,fe),se.unbindTexture()},this.copyTextureToTexture=function(v,P,q=null,z=null,k=0,fe=0){let Me,ue,_e,Te,ze,qe,be,Ye,_t,ot=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(q!==null)Me=q.max.x-q.min.x,ue=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Te=q.min.x,ze=q.min.y,qe=q.isBox3?q.min.z:0;else{let Ke=Math.pow(2,-k);Me=Math.floor(ot.width*Ke),ue=Math.floor(ot.height*Ke),v.isDataArrayTexture?_e=ot.depth:v.isData3DTexture?_e=Math.floor(ot.depth*Ke):_e=1,Te=0,ze=0,qe=0}z!==null?(be=z.x,Ye=z.y,_t=z.z):(be=0,Ye=0,_t=0);let at=ae.convert(P.format),Lt=ae.convert(P.type),Ee;P.isData3DTexture?(Pe.setTexture3D(P,0),Ee=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Pe.setTexture2DArray(P,0),Ee=N.TEXTURE_2D_ARRAY):(Pe.setTexture2D(P,0),Ee=N.TEXTURE_2D),se.activeTexture(N.TEXTURE0),se.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),se.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),se.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Bt=se.getParameter(N.UNPACK_ROW_LENGTH),et=se.getParameter(N.UNPACK_IMAGE_HEIGHT),ei=se.getParameter(N.UNPACK_SKIP_PIXELS),Dt=se.getParameter(N.UNPACK_SKIP_ROWS),Gs=se.getParameter(N.UNPACK_SKIP_IMAGES);se.pixelStorei(N.UNPACK_ROW_LENGTH,ot.width),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot.height),se.pixelStorei(N.UNPACK_SKIP_PIXELS,Te),se.pixelStorei(N.UNPACK_SKIP_ROWS,ze),se.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let On=v.isDataArrayTexture||v.isData3DTexture,ti=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Ke=Ae.get(v),At=Ae.get(P),tn=Ae.get(Ke.__renderTarget),mt=Ae.get(At.__renderTarget);se.bindFramebuffer(N.READ_FRAMEBUFFER,tn.__webglFramebuffer),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let bt=0;bt<_e;bt++)On&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(v).__webglTexture,k,qe+bt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,fe,_t+bt)),N.blitFramebuffer(Te,ze,Te+Me,ze+ue,be,Ye,be+Me,Ye+ue,N.DEPTH_BUFFER_BIT,N.NEAREST);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ae.has(v)){let Ke=Ae.get(v),At=Ae.get(P);se.bindFramebuffer(N.READ_FRAMEBUFFER,R),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let tn=0;tn<_e;tn++)On?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,k,qe+tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,k),ti?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,fe,_t+tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,fe),k!==0?N.blitFramebuffer(Te,ze,Te+Me,ze+ue,be,Ye,be+Me,Ye+ue,N.COLOR_BUFFER_BIT,N.NEAREST):ti?N.copyTexSubImage3D(Ee,fe,be,Ye,_t+tn,Te,ze,Me,ue):N.copyTexSubImage2D(Ee,fe,be,Ye,Te,ze,Me,ue);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ti?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ee,fe,be,Ye,_t,Me,ue,_e,at,Lt,ot.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,fe,be,Ye,_t,Me,ue,_e,at,ot.data):N.texSubImage3D(Ee,fe,be,Ye,_t,Me,ue,_e,at,Lt,ot):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,be,Ye,Me,ue,at,Lt,ot.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,be,Ye,ot.width,ot.height,at,ot.data):N.texSubImage2D(N.TEXTURE_2D,fe,be,Ye,Me,ue,at,Lt,ot);se.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),se.pixelStorei(N.UNPACK_SKIP_PIXELS,ei),se.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),se.pixelStorei(N.UNPACK_SKIP_IMAGES,Gs),fe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),se.unbindTexture()},this.initRenderTarget=function(v){Ae.get(v).__webglFramebuffer===void 0&&Pe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pe.setTextureCube(v,0):v.isData3DTexture?Pe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pe.setTexture2DArray(v,0):Pe.setTexture2D(v,0),se.unbindTexture()},this.resetState=function(){J=0,H=0,ee=null,se.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Mn(i,e,t,n,s,r,a=0,o=9){let l=new nt(new on(n,s),new ki({color:new Se(e).multiplyScalar(t),side:Ft}));l.position.setFromSphericalCoords(o,Math.PI/2-a,r),l.lookAt(0,0,0),i.add(l)}function Uh(i){let e=new $i(i),t=new vn;t.background=new Se(.34,.32,.3),Mn(t,"#7a3400",.55,13,20,Math.PI),Mn(t,"#ffffff",16,1.5,12,.95,.12),Mn(t,"#ffffff",5,.5,12,1.28,.12),Mn(t,"#fff2cf",7,.7,10,-1.15,.05),Mn(t,"#ffffff",5,8,3,0,1.25);let n=new vn;n.background=new Se(.62,.6,.57),Mn(n,"#ffffff",5,6,8,.8,.6),Mn(n,"#ffe7b8",1.4,5,8,-1.4,.1),Mn(n,"#ffe9c4",1.5,16,9,Math.PI,.25),Mn(n,"#ffffff",2.2,9,9,0,1.4),Mn(n,"#b06a2c",.5,14,8,Math.PI,-.8);let s={glass:e.fromScene(t,.008).texture,studio:e.fromScene(n,.03).texture};return e.dispose(),s}var Fh="data:image/webp;base64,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";var Z0=1.9,Oh=.24,$0=2.78;function vl(i,e){return new li(i.map(([n,s])=>new B(n,s,0)),!1,"centripetal").getPoints(e).map(n=>new Re(Math.max(n.x,0),n.y))}var K0=[[0,.05],[.5,.04],[.74,0],[.86,.05],[.92,.18],[.93,.5],[.93,1.2],[.93,1.95],[.91,2.25],[.82,2.52],[.64,2.74],[.49,2.9],[.44,3.06],[.44,3.42]],Q0=[[0,.24],[.45,.22],[.68,.23],[.8,.32],[.835,.52],[.835,1.2],[.835,1.93],[.815,2.2],[.73,2.45],[.56,2.66],[.41,2.84],[.36,3.04],[.36,3.3]];async function zh(){let i=new Image;i.src=Fh,await i.decode();let e=new Ct(i);return e.colorSpace=fn,e.anisotropy=8,e.needsUpdate=!0,{texture:e,aspect:i.width/i.height}}var j0=`
  uniform sampler2D uMap;
  uniform vec3 uInk;
  uniform vec3 uSurface;
  uniform vec3 uUp;
  uniform float uScale;
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vec3 t = texture2D(uMap, vUv).rgb;
    if (t.r < 0.01) discard;
    vec3 logo = pow(vec3(1.0, t.g, t.b), vec3(2.2));
    float empty = smoothstep(-0.015, 0.015, dot(vWorld - uSurface, uUp) / uScale);
    vec3 col = mix(logo, uInk, empty * smoothstep(0.35, 0.65, t.b));
    gl_FragColor = vec4(col, t.r);
    #include <colorspace_fragment>
  }
`,Bh={vertex:`
    varying vec3 vLocal;
    varying vec3 vWorld;
    varying vec3 vN;
    void main() {
      vLocal = position;
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }
  `,fragment:`
    uniform vec3 uSurface;
    uniform vec3 uUp;
    uniform float uScale;
    uniform float uTime;
    uniform float uWave;
    varying vec3 vLocal;
    varying vec3 vWorld;
    varying vec3 vN;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 x) {
      vec3 i = floor(x), f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z);
    }
    float fbm(vec3 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1) + 0.15 * noise(p * 4.3); }

    void main() {
      vec3 rel = vWorld - uSurface;
      float ripple = uWave * 0.05 * uScale * sin(vLocal.x * 7.0 + uTime * 9.0) * cos(vLocal.z * 6.0 - uTime * 7.0);
      float depth = -(dot(rel, uUp) - ripple) / uScale; // > 0 berarti di bawah permukaan
      if (depth < 0.0) discard;

      vec3 deep = vec3(1.0, 0.17, 0.0);
      vec3 mid = vec3(1.0, 0.27, 0.0);
      vec3 high = vec3(1.0, 0.43, 0.006);
      vec3 pale = vec3(1.0, 0.76, 0.2);

      if (!gl_FrontFacing) {
        // Sisi belakang yang terlihat dari atas dibaca sebagai permukaan cairan.
        float r = length(vLocal.xz);
        vec3 top = mix(high, pale, smoothstep(0.35, 0.84, r));
        top = mix(top, vec3(1.0, 0.9, 0.55), 0.4 * smoothstep(0.55, 0.75, fbm(vec3(vLocal.xz * 9.0, uTime * 0.2))));
        gl_FragColor = vec4(top, 1.0);
        #include <colorspace_fragment>
        return;
      }

      vec3 v = normalize(cameraPosition - vWorld);
      vec3 n = normalize(vN);
      float facing = clamp(dot(n, v), 0.0, 1.0);
      float h = clamp(vLocal.y / 2.7, 0.0, 1.0);

      vec3 col = mix(deep, mid, smoothstep(0.0, 0.4, h));
      col = mix(col, high, smoothstep(0.3, 1.0, h));

      // Cahaya datang dari kanan atas, menembus, lalu keluar lebih terang di kiri bawah.
      float lit = dot(n, normalize(vec3(0.6, 0.45, 0.6)));
      float through = dot(n, normalize(vec3(-0.85, -0.35, 0.35)));
      col *= 0.86 + 0.2 * lit;
      col = mix(col, pale, 0.55 * pow(clamp(through, 0.0, 1.0), 2.2));
      col = mix(col, high, 0.6 * pow(1.0 - facing, 2.0));

      // Ampas halus yang mengendap pelan.
      float pulp = fbm(vec3(vLocal.x * 3.0, vLocal.y * 4.2 + uTime * 0.05, vLocal.z * 3.0));
      col *= 0.93 + 0.16 * pulp;
      float fleck = fbm(vec3(vLocal.x * 13.0, vLocal.y * 9.0 + uTime * 0.1, vLocal.z * 13.0));
      col = mix(col, pale, 0.3 * smoothstep(0.6, 0.78, fleck));

      // Garis busa tipis di bawah permukaan.
      float foam = 1.0 - smoothstep(0.0, 0.09, depth);
      col = mix(col, vec3(1.0, 0.87, 0.48), 0.85 * foam);

      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }
  `};function kh(i,e){let t=new Jt,n=new Jt;n.position.y=-Z0,t.add(n);let s=new ln({color:16777215,roughness:0,metalness:0,transmission:1,ior:1.5,thickness:.55,attenuationColor:new Se("#ffe9bd"),attenuationDistance:9,envMap:i.glass,envMapIntensity:1,specularIntensity:1});n.add(new nt(new Nn(vl(K0,90),96),s));let r=new Pt({vertexShader:Bh.vertex,fragmentShader:Bh.fragment,side:Ft,uniforms:{uSurface:{value:new B},uUp:{value:new B(0,1,0)},uScale:{value:1},uTime:{value:0},uWave:{value:0}}}),a=new nt(new Nn(vl(Q0,80),80),r);n.add(a);let o=1.78,l=.938,c=o*e.aspect/l,h=r.uniforms,f=new nt(new ys(l,l,o,64,1,!0,-c/2,c),new Pt({transparent:!0,depthWrite:!1,uniforms:{uMap:{value:e.texture},uInk:{value:new Se("#3b1c08")},uSurface:h.uSurface,uUp:h.uUp,uScale:h.uScale},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:j0}));f.position.y=1.22,n.add(f);let u=new Nn(vl([[0,.62],[.36,.62],[.5,.6],[.545,.53],[.55,.4],[.55,.12],[.545,.02],[.5,0]],48),180),d=u.attributes.position;for(let m=0;m<d.count;m++){let p=d.getX(m),y=d.getY(m),A=d.getZ(m);if(Math.hypot(p,A)>.52&&y<.5&&y>.06){let w=1+.018*Math.cos(Math.atan2(A,p)*45);d.setX(m,p*w),d.setZ(m,A*w)}}u.computeVertexNormals();let _=new nt(u,new ln({color:"#ffcf0a",roughness:.38,clearcoat:.2,clearcoatRoughness:.3,emissive:"#ffb000",emissiveIntensity:.16,envMap:i.studio,envMapIntensity:1.1}));_.position.y=3.2,n.add(_);let S=new B;return{root:t,glassMaterial:s,setLiquid(m,p,y,A){let b=r.uniforms;t.updateWorldMatrix(!0,!0),S.set(0,Oh+($0-Oh)*m,0),b.uSurface.value.copy(n.localToWorld(S)),b.uUp.value.set(p.x,1,p.y).normalize(),b.uScale.value=t.scale.x,b.uTime.value=A,b.uWave.value=y,a.visible=m>.004}}}var eg=`
  precision highp float;
  varying vec2 vUv;
  uniform float uSegments;
  uniform float uSeed;
  uniform vec3 uRind;
  uniform vec3 uPith;
  uniform vec3 uMembrane;
  uniform vec3 uPulpDark;
  uniform vec3 uPulpLight;
  uniform float uHeight;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p + uSeed) * 43758.5453);
  }
  float hash1(float n) { return fract(sin(n * 91.7 + uSeed) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash2(i).x, hash2(i + vec2(1, 0)).x, f.x), mix(hash2(i + vec2(0, 1)).x, hash2(i + vec2(1, 1)).x, f.x), f.y);
  }
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }
  // Jarak ke sel terdekat dan ke tepi sel.
  vec3 cells(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float d1 = 9.0, d2 = 9.0, id = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash2(i + g);
      float d = length(g + o * 0.9 - f);
      if (d < d1) { d2 = d1; d1 = d; id = hash2(i + g + 7.0).x; } else if (d < d2) d2 = d;
    }
    return vec3(d1, d2 - d1, id);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float wob = 0.012 * sin(a * 3.0 + uSeed) + 0.02 * (vnoise(p * 3.0) - 0.5);

    float sector = 6.2831853 / uSegments;
    float k = floor(a / sector);
    // Sekat digeser sedikit agar tiap juring tidak seragam.
    float jl = (hash1(mod(k, uSegments)) - 0.5) * 0.28;
    float jr = (hash1(mod(k + 1.0, uSegments)) - 0.5) * 0.28;
    float s = a / sector - k;
    float left = s - jl * 0.5;
    float right = 1.0 + jr * 0.5 - s;
    float side = min(left, right) * sector * r;

    float d = smin(side - 0.013, 0.865 + wob - r, 0.11);
    d = smin(d, r - 0.085, 0.07);
    float seg = smoothstep(0.0, 0.016, d);

    vec2 q = vec2((s + k * 3.0) * (5.2 + 2.0 * r), r * 5.6 + 0.25 * sin(s * 6.0) + k * 5.0);
    vec3 c = cells(q);
    float bulge = smoothstep(0.0, 0.5, c.y);
    float grain = vnoise(vec2(a * 34.0, r * 9.0));

    vec3 pulp = mix(uPulpLight, uPulpDark, 0.25 + 0.75 * bulge * (0.55 + 0.45 * c.z));
    pulp = mix(pulp, uPulpLight, 0.3 * grain * smoothstep(0.5, 0.0, r));
    pulp = mix(pulp, uPulpLight, 0.55 * (1.0 - smoothstep(0.0, 0.06, d)));
    pulp *= 0.94 + 0.12 * c.z;

    float pithEdge = smoothstep(0.86, 0.9, r - wob);
    vec3 base = mix(uMembrane, uPith, pithEdge);
    base *= 0.97 + 0.05 * vnoise(p * 40.0);
    vec3 col = mix(base, pulp, seg);
    float rind = smoothstep(0.944, 0.966, r + 0.008 * vnoise(p * 26.0));
    col = mix(col, uRind, rind);

    float height = mix(0.55, 0.36 + 0.5 * bulge * (0.7 + 0.3 * c.z), seg) - 0.2 * (1.0 - smoothstep(0.0, 0.03, abs(d)));
    height = mix(height, 0.6, pithEdge);
    gl_FragColor = uHeight > 0.5 ? vec4(vec3(height), 1.0) : vec4(col, 1.0);
  }
`;function Hh(i,e,t){let n=t?512:1024,s=new It(n,n,{type:Vt,generateMipmaps:!0,minFilter:cn,depthBuffer:!1});s.texture.anisotropy=8;let r=l=>({value:new Se(l)}),a=new Pt({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:eg,uniforms:{uSegments:{value:e.segments},uSeed:{value:e.seed},uRind:r(e.rind),uPith:r(e.pith),uMembrane:r(e.membrane),uPulpDark:r(e.pulpDark),uPulpLight:r(e.pulpLight),uHeight:{value:t?1:0}}}),o=new vn;return o.add(new nt(new on(2,2),a)),i.setRenderTarget(s),i.render(o,new ci(-1,1,1,-1,0,1)),i.setRenderTarget(null),a.dispose(),s.texture}function tg(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#bbb",t.fillRect(0,0,256,256);let n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<620;a++){let o=s()*256,l=s()*256,c=2+s()*3.4;for(let h of[-256,0,256])for(let f of[-256,0,256]){let u=t.createRadialGradient(o+h,l+f,0,o+h,l+f,c);u.addColorStop(0,"rgba(60,60,60,.75)"),u.addColorStop(1,"rgba(120,120,120,0)"),t.fillStyle=u,t.fillRect(o+h-c,l+f-c,c*2,c*2)}}let r=new oi(e);return r.wrapS=r.wrapT=Di,r}var ng={orange:{segments:10,seed:1.7,rind:"#ff7a00",pith:"#fff1d6",membrane:"#ffdf9f",pulpDark:"#ff7300",pulpLight:"#ffae2b",dome:[[0,-.95],[.2,-.94],[.45,-.85],[.7,-.67],[.88,-.42],[.97,-.18],[1,0]]},lemon:{segments:9,seed:4.2,rind:"#ffd000",pith:"#fffbe4",membrane:"#fff3b0",pulpDark:"#ffd21f",pulpLight:"#fff07a",dome:[[0,-1.5],[.1,-1.48],[.17,-1.38],[.27,-1.24],[.5,-1.02],[.74,-.72],[.9,-.42],[.98,-.18],[1,0]]}};function Vh(i){let t=new li(i.map(([n,s])=>new B(n,s,0)),!1,"centripetal").getPoints(40).map(n=>new Re(Math.max(0,n.x),n.y));return new Nn(t,80).rotateX(Math.PI/2)}function Gh(i,e){let t=tg(),n=s=>{let r=ng[s],a=Hh(i,r,!1),o=Hh(i,r,!0),l=new ln({map:a,bumpMap:o,bumpScale:2.2,emissive:16777215,emissiveMap:a,emissiveIntensity:.22,roughness:.42,clearcoat:.45,clearcoatRoughness:.2,envMap:e.studio,envMapIntensity:.78}),c=t.clone();c.repeat.set(7,3);let h=new ln({color:r.rind,bumpMap:c,bumpScale:1.2,roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMap:e.studio,envMapIntensity:1}),f=new vs(.985,96),u=new Jt;u.add(new nt(f,l),new nt(Vh(r.dome),h));let d=new Jt,_=.1,S=new nt(f,l);S.position.z=_;let m=new nt(f,l);return m.position.z=-_,m.rotation.y=Math.PI,d.add(S,m,new nt(Vh([[.982,-_],[1,-_*.5],[1,_*.5],[.982,_]]),h)),{half:u,slice:d}};return{orange:n("orange"),lemon:n("lemon")}}var Wh=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Os=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Xh=[[-1.15,-.1,0,.1,.02,.05,.36,.42],[.1,.02,.05,1.12,.22,0,.42,.3],[-.62,.02,0,-.86,.74,.1,.3,.2],[.18,.12,0,.12,.86,-.08,.31,.22],[.62,0,.05,.94,-.62,.12,.27,.18],[-.4,-.12,.1,-.52,-.6,.18,.24,.17],[.86,.22,0,1.06,.72,.02,.2,.14]],yl=new B(-.95,.12,.28).normalize(),ig=1.08;function sg(i,e,t){let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)}function zs(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=u=>u*u*(3-2*u),o=a(i-n),l=a(e-s),c=a(t-r),h=(u,d,_)=>u+(d-u)*_,f=(u,d,_)=>sg(n+u,s+d,r+_);return h(h(h(f(0,0,0),f(1,0,0),o),h(f(0,1,0),f(1,1,0),o),l),h(h(f(0,0,1),f(1,0,1),o),h(f(0,1,1),f(1,1,1),o),l),c)}function Bs(i,e,t,n){let s=9,r=9;for(let o=0;o<Xh.length;o++){let l=Xh[o],c=l[3]-l[0],h=l[4]-l[1],f=l[5]-l[2],u=i-l[0],d=e-l[1],_=t-l[2],S=c*c+h*h+f*f,m=Math.min(1,Math.max(0,(u*c+d*h+_*f)/S)),p=m*Math.sqrt(S),y=l[6]+(l[7]-l[6])*m+.008*Math.sin(p*46+o),A=Math.hypot(u-c*m,d-h*m,_-f*m)-y;A<r&&(r=A,n&&(n.along=p+o*.37));let b=.13,w=Math.max(b-Math.abs(s-A),0)/b;s=Math.min(s,A)-w*w*b*.25}s+=(zs(i*4,e*4,t*4)-.5)*.06;let a=i*yl.x+e*yl.y+t*yl.z-ig;return n&&(n.cut=a>s),Math.max(s,a)}function rg(){let i=[60,44,27],e=[-1.65,-.95,-.62],n=[3.2,2.2,1.3].map((D,I)=>D/(i[I]-1)),s=(D,I,L)=>D+i[0]*(I+i[1]*L),r=new Float32Array(i[0]*i[1]*i[2]);for(let D=0;D<i[2];D++)for(let I=0;I<i[1];I++)for(let L=0;L<i[0];L++)r[s(L,I,D)]=-Bs(e[0]+L*n[0],e[1]+I*n[1],e[2]+D*n[2]);let a=[],o=[],l=new Map,c=new Uint32Array(12),h=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],f=[1,2,8,4,16,32,128,64],u=[[0,1],[1,3],[2,3],[0,2],[4,5],[5,7],[6,7],[4,6],[0,4],[1,5],[3,7],[2,6]],d=new Float32Array(8);for(let D=0;D<i[2]-1;D++)for(let I=0;I<i[1]-1;I++)for(let L=0;L<i[0]-1;L++){let U=0;for(let R=0;R<8;R++)d[R]=r[s(L+h[R][0],I+h[R][1],D+h[R][2])],d[R]<0&&(U|=f[R]);let V=Wh[U];if(V){for(let R=0;R<12;R++){if(!(V&1<<R))continue;let[X,J]=u[R],H=h[X],ee=h[J],G=ee[0]!==H[0]?0:ee[1]!==H[1]?1:2,K=s(L+H[0],I+H[1],D+H[2])*3+G,j=l.get(K);if(j===void 0){let xe=d[X]/(d[X]-d[J]);j=a.length/3,a.push(e[0]+(L+H[0]+(ee[0]-H[0])*xe)*n[0],e[1]+(I+H[1]+(ee[1]-H[1])*xe)*n[1],e[2]+(D+H[2]+(ee[2]-H[2])*xe)*n[2]),l.set(K,j)}c[R]=j}for(let R=U<<4;Os[R]!==-1;R+=3)o.push(c[Os[R]],c[Os[R+1]],c[Os[R+2]])}}let _=new Float32Array(a.length),S=new Float32Array(a.length),m=new Se("#c4873f"),p=new Se("#e0b06a"),y=new Se("#6f3f14"),A=new Se("#ffd95e"),b=new Se("#eeb02c"),w=new Se,T={},g=.006;for(let D=0;D<a.length;D+=3){let I=a[D],L=a[D+1],U=a[D+2],V=Bs(I,L,U,T),R=Bs(I+g,L,U)-V,X=Bs(I,L+g,U)-V,J=Bs(I,L,U+g)-V,H=Math.hypot(R,X,J)||1;if(_[D]=R/H,_[D+1]=X/H,_[D+2]=J/H,T.cut)w.copy(A).lerp(b,.7*zs(L*26,U*26,3));else{let ee=Math.sin(T.along*46);w.copy(m).lerp(p,zs(I*5,L*5,U*5)),w.lerp(y,Math.pow(Math.max(0,-ee),5)*.75*zs(I*7,L*7,U*7)),w.lerp(y,.16*zs(I*30,L*30,U*30))}S[D]=w.r,S[D+1]=w.g,S[D+2]=w.b}let M=new Gt;return M.setAttribute("position",new lt(a,3)),M.setAttribute("normal",new Zt(_,3)),M.setAttribute("color",new Zt(S,3)),M.setIndex(o),M}function qh(i){return new nt(rg(),new Vi({vertexColors:!0,roughness:.72,envMap:i.studio,envMapIntensity:1,side:Ft}))}var mi=6,ag=`
  varying vec2 vUv;
  uniform vec2 uView;        // ukuran bidang dalam satuan dunia
  uniform vec2 uPx;          // ukuran layar dalam px CSS
  uniform vec3 uInk;
  uniform sampler2D uText;
  uniform vec4 uTextRect;    // x, y, w, h dalam px
  uniform float uTextOn;
  uniform vec4 uBottle;      // x, y, skala, rotasi
  uniform float uLevel;
  uniform vec4 uDisc;        // x, y, radius, alpha
  uniform vec3 uDiscColor;
  uniform vec4 uBlob[${mi}];   // x, y, radius, kekuatan
  uniform vec3 uBlobColor[${mi}];
  uniform float uTime;

  float box(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    vec2 w = (vUv - 0.5) * uView;
    vec3 col = vec3(1.0);

    // Cakram warna di bagian rasa.
    float dd = length(w - uDisc.xy) - uDisc.z;
    float aa = fwidth(dd) + 0.004;
    col = mix(col, uDiscColor, uDisc.w * (1.0 - smoothstep(-aa, aa, dd)));

    // Bayangan buah. Daging jeruk tembus cahaya, jadi bayangannya berwarna.
    for (int i = 0; i < ${mi}; i++) {
      vec4 b = uBlob[i];
      if (b.w < 0.01) continue;
      float d = length(w - b.xy) / max(b.z, 0.001);
      float m = (1.0 - smoothstep(0.45, 1.35, d)) * b.w;
      col *= mix(vec3(1.0), uBlobColor[i], m);
    }

    // Cahaya yang lewat botol: jingga di badan, garis lemon tempat kaca memusatkan sinar.
    vec2 p = (w - uBottle.xy) / uBottle.z;
    float cs = cos(uBottle.w), sn = sin(uBottle.w);
    p = mat2(cs, -sn, sn, cs) * p;
    // Hanya dihitung di sekitar botol, sisanya tetap putih.
    if (abs(p.x) < 1.5 && abs(p.y) < 2.4) {
    float blur = 0.16 + 0.16 * smoothstep(1.5, -2.0, p.y);
    float body = smin(box(p - vec2(0.0, -0.62), vec2(0.93, 1.28), 0.34), box(p - vec2(0.0, 1.0), vec2(0.44, 0.6), 0.1), 0.5);
    float m = 1.0 - smoothstep(-blur, blur, body);
    float top = -1.66 + 2.54 * uLevel;
    float filled = m * (1.0 - smoothstep(top - 0.2, top + 0.2, p.y)) * step(0.004, uLevel);
    float cap = 1.0 - smoothstep(-0.16, 0.2, box(p - vec2(0.0, 1.62), vec2(0.5, 0.32), 0.12));

    col *= mix(vec3(1.0), vec3(0.93, 0.90, 0.85), 0.5 * m);
    col *= mix(vec3(1.0), vec3(1.0, 0.50, 0.09), 0.72 * filled);
    col *= mix(vec3(1.0), vec3(0.95, 0.82, 0.50), 0.6 * cap);

    vec2 q = p * vec2(2.6, 0.9);
    q += 0.5 * vec2(noise(p * 2.3 + uTime * 0.12), noise(p * 2.3 + 9.0 - uTime * 0.1));
    float ray = pow(1.0 - abs(sin(q.x * 2.0 + noise(q * 1.7) * 2.4)), 5.0);
    float core = exp(-pow((p.x - 0.12 + 0.06 * p.y) * 3.1, 2.0));
    col = mix(col, vec3(1.0, 0.78, 0.16), filled * clamp(0.75 * core + 0.55 * ray, 0.0, 0.92) * (1.0 - 0.4 * uDisc.w));
    float clear = max(m - filled, 0.0);
    col = mix(col, vec3(1.0), clear * (0.35 * ray + 0.5 * core) * (1.0 - 0.9 * uDisc.w));
    }

    // Judul.
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uPx;
    vec2 t = (px - uTextRect.xy) / max(uTextRect.zw, vec2(1.0));
    if (uTextOn > 0.0 && t.x > 0.0 && t.x < 1.0 && t.y > 0.0 && t.y < 1.0) {
      float a = texture2D(uText, vec2(t.x, 1.0 - t.y)).a;
      col = mix(col, uInk, a * uTextOn);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;function Yh(){let i=n=>Array.from({length:n},()=>new rt),e={uView:{value:new Re(1,1)},uPx:{value:new Re(1,1)},uInk:{value:new Se("#3b1c08")},uText:{value:null},uTextRect:{value:new rt},uTextOn:{value:0},uBottle:{value:new rt(0,0,1,0)},uLevel:{value:0},uDisc:{value:new rt},uDiscColor:{value:new Se("#ffd60a")},uBlob:{value:i(mi)},uBlobColor:{value:Array.from({length:mi},()=>new Se(1,1,1))},uTime:{value:0}},t=new nt(new on(1,1),new Pt({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ag,uniforms:e}));return t.renderOrder=-10,{mesh:t,uniforms:e}}function Jh(i,e){let n=i.getBoundingClientRect(),s=n.width+48,r=n.height+48,a=Math.min(e,3072/s),o=document.createElement("canvas");o.width=Math.ceil(s*a),o.height=Math.ceil(r*a);let l=o.getContext("2d");l.scale(a,a),l.fillStyle="#000",l.textBaseline="alphabetic";for(let h of i.querySelectorAll("[data-word]")){let f=getComputedStyle(h),u=parseFloat(f.fontSize),d=h.getBoundingClientRect();l.font=`${f.fontWeight} ${u}px ${f.fontFamily}`,l.fontKerning="normal","letterSpacing"in l&&(l.letterSpacing=f.letterSpacing==="normal"?"0px":f.letterSpacing);let _=d.top+d.height/2+1400/2/2e3*u;l.fillText(h.textContent,d.left-n.left+24,_-n.top+24)}let c=new oi(o);return c.generateMipmaps=!1,c.minFilter=Rt,{texture:c,pad:24,w:s,h:r}}var $h={orangeHalf:[1.6,-1.5,0,1,.4,.6,1],orangeSlice:[-1.5,1.6,0,.8,1.2,.4,1],lemonHalf:[-1.6,-1.5,0,.8,.6,-.8,0],lemonSlice:[1.5,1.6,0,.7,1,-.6,2],ginger:[-1.5,-1.7,0,1,0,.4,1],gingerSmall:[1.5,1.7,0,.6,1,0,2]},og={hero:{bottle:[.56,-.04,1.98,-.2,-.2],level:.95,disc:0,orangeHalf:[.91,-.66,.6,1.25,-.25,-.5,.4],orangeSlice:[.28,.72,-.8,.92,.5,.55,.3],lemonHalf:[.2,-.66,.9,.82,-.3,.45,1.2],lemonSlice:[.93,.5,-1.1,.82,-.35,-.55,.8],ginger:[.66,-.98,1.8,.92,.15,.3,.25]},lemon:{bottle:[0,-.04,1.72,.12,-.15],level:.74,disc:3.75,color:"#ffdf1f",lemonHalf:[.235,-.5,1.9,1.35,-.3,-.42,.5],lemonSlice:[-.225,.5,.9,1.02,.3,.5,.2]},orange:{bottle:[0,-.04,1.72,-.1,.12],level:.52,disc:3.75,color:"#ff9a1c",orangeHalf:[-.235,-.48,1.9,1.45,-.3,.42,.2],orangeSlice:[.23,.48,.9,1.15,.25,-.5,.6]},ginger:{bottle:[0,-.04,1.72,.07,-.1],level:.3,disc:3.75,color:"#f4b04a",ginger:[.25,-.46,1.9,1.35,.1,.75,.3],gingerSmall:[-.23,.5,.9,.78,.3,.5,2.3]},about:{bottle:[.66,0,1.8,.2,.2],level:.24,disc:0,ginger:[.94,-.8,.9,.95,.15,.7,.5],orangeSlice:[.97,.66,-.6,1,.3,-.5,1.2],lemonHalf:[-1.07,-.5,.2,.95,-.2,.6,.8]},reviews:{bottle:[.97,.06,1.7,-.28,-.2],level:.13,disc:0,lemonSlice:[-.84,-1.06,-.3,1.1,.25,.5,2],orangeHalf:[.3,-.95,-.4,1,-.4,-.2,1]},order:{bottle:[0,-.02,2,.05,0],level:0,disc:0},end:{bottle:[0,2.4,2,.2,.3],level:0,disc:0,orangeSlice:[.98,.42,0,1.35,.2,-.45,.9],lemonHalf:[.06,-.52,.4,1.1,-.25,.5,.7],ginger:[.9,-.82,.8,1.05,.1,.6,.4]}},lg={hero:{bottle:[.38,-.76,1.62,-.22,.06],level:.95,disc:0,orangeHalf:[.98,-.83,.6,.85,-.25,-.5,.4],orangeSlice:[1,-.16,-.8,.55,.4,-.45,.3],lemonHalf:[-.6,-.74,.9,.72,-.3,.45,1.2],ginger:[-.95,-.42,-.2,.5,.15,.3,.9]},lemon:{bottle:[0,.2,1.16,.12,-.15],level:.74,disc:2,color:"#ffdf1f",lemonHalf:[.56,-.04,1.4,.72,-.3,-.42,.5],lemonSlice:[-.58,.5,.6,.56,.3,.5,.2]},orange:{bottle:[0,.2,1.16,-.1,.12],level:.52,disc:2,color:"#ff9a1c",orangeHalf:[-.56,-.02,1.4,.8,-.3,.42,.2],orangeSlice:[.58,.48,.6,.62,.25,-.5,.6]},ginger:{bottle:[0,.2,1.16,.07,-.1],level:.3,disc:2,color:"#f4b04a",ginger:[.54,-.02,1.4,.74,.1,.75,.3],gingerSmall:[-.58,.5,.6,.44,.3,.5,2.3]},about:{bottle:[1.1,.06,1.3,-.2,.2],level:.24,disc:0,orangeSlice:[-.95,-.6,-.6,.75,.3,.5,1.2]},reviews:{bottle:[1.52,-.1,1.3,-.1,-.2],level:.13,disc:0,lemonSlice:[-.98,-.6,-.3,.75,.25,.5,2]},order:{bottle:[.4,.08,1.06,-.12,0],level:0,disc:0},end:{bottle:[.4,2.5,1.06,.1,.3],level:0,disc:0,orangeSlice:[.98,.5,0,.85,.2,-.45,.9],lemonHalf:[-.95,-.4,.4,.75,-.25,.5,.7]}},Qn=Object.keys($h);function Zh(i){let e="#ffdf1f",t={};for(let[n,s]of Object.entries(i))e=s.color||e,t[n]={...$h,...s,color:e};return t}var Kh={desktop:Zh(og),mobile:Zh(lg)};var Ba=10,Qh=30,Sl=Ba/2/Math.tan(Qo.degToRad(Qh/2)),ji=-3,Fa={x:-.34,y:-.27},ks=i=>Math.min(1,Math.max(0,i)),Oa=i=>i*i*i*(i*(i*6-15)+10),bn=(i,e,t)=>i+(e-i)*t,cg={orangeHalf:"#ffb866",orangeSlice:"#ffb04f",lemonHalf:"#ffe27a",lemonSlice:"#ffe26b",ginger:"#e9cfa6",gingerSmall:"#e9cfa6"};async function jh({canvas:i,reduced:e,nextPaint:t}){let n=new Da({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=en,n.setClearColor(16777215,1),n.transmissionResolutionScale=.6;let s=new vn,r=new zt(Qh,1,1,60);r.position.z=Sl;let a=new Es("#fff6e0",1.1);a.position.set(5,6,7),s.add(a);let o=Uh(n);await t();let l=Yh();l.mesh.position.z=ji,s.add(l.mesh);let c=kh(o,await zh());s.add(c.root);let h=Gh(n,o);await t();let f=qh(o);await t();let u={orangeHalf:h.orange.half,orangeSlice:h.orange.slice,lemonHalf:h.lemon.half,lemonSlice:h.lemon.slice,ginger:f,gingerSmall:f.clone()};Qn.forEach((de,$e)=>{s.add(u[de]),l.uniforms.uBlobColor.value[$e].set(cg[de])});let d=new ln({roughness:0,transmission:1,ior:1.22,thickness:.9,attenuationColor:new Se("#ffd84d"),attenuationDistance:3.4,envMap:o.glass,envMapIntensity:.9}),_=new Ss(1,64,48),S={desktop:[[.2,.03,1.4,.58],[-.22,-.27,1.1,.3],[-.1,-.4,1.7,.15]],mobile:[[.82,.42,1.2,.27],[.2,.3,1,.13]]},m=S.desktop.map(()=>{let de=new nt(_,d);return s.add(de),{mesh:de,push:new Re,vel:new Re,wobble:0}}),p=1,y=1,A=1,b="desktop",w=[],T=[],g=Math.min(window.devicePixelRatio||1,1.5),M=de=>document.querySelector(de);function D(){let de=window.scrollY,$e=E=>E.getBoundingClientRect().top+de,We=M("#rasa"),je=M("#tentang"),N=M("#ulasan"),pt=M("#pesan"),Be=window.innerHeight,Xe=$e(We),se=We.offsetHeight-Be,it=$e(pt),Ae=Math.max(pt.offsetHeight-Be,0),Pe=(E,x)=>Xe+se*((E+x)/3);w=[{pose:"hero",from:0,to:Be*.08},{pose:"lemon",from:Xe-Be*.05,to:Pe(0,.78)},{pose:"orange",from:Pe(1,.2),to:Pe(1,.78)},{pose:"ginger",from:Pe(2,.2),to:Xe+se},{pose:"about",from:$e(je)-Be*.2,to:$e(N)-Be*.8},{pose:"reviews",from:$e(N)-Be*.1,to:it-Be*.75},{pose:"order",from:it-Be*.05,to:it+Ae},{pose:"end",from:it+Ae+Be*1.2,to:1e9}]}function I(){T.forEach(de=>de.texture.dispose()),T=[...document.querySelectorAll("[data-gl-heading]")].map(de=>({el:de,...Jh(de,Math.min(window.devicePixelRatio||1,2))}))}function L(){p=i.clientWidth,y=i.clientHeight,b=window.matchMedia("(max-width: 820px)").matches?"mobile":"desktop",n.setPixelRatio(g),n.setSize(p,y,!1),r.aspect=p/y,r.updateProjectionMatrix(),A=Ba/2*r.aspect;let de=Ba*(Sl-ji)/Sl;l.mesh.scale.set(de*r.aspect,de,1),l.uniforms.uView.value.set(de*r.aspect,de),l.uniforms.uPx.value.set(p,y),D(),I()}let U={bottle:[0,0,1,0,0],level:0,disc:0,color:new Se("#ffdf1f")};Qn.forEach(de=>U[de]=[0,0,0,1,0,0,0]);let V={bottle:[],level:0,disc:0,color:new Se};Qn.forEach(de=>V[de]=[]);let R=new Se,X=new Se,J=(de,$e,We)=>de.map((je,N)=>bn(je,$e[N],We));function H(de){let $e=Kh[b],We=w[0],je=w[0],N=0;for(let se=0;se<w.length;se++)de>=w[se].from&&(We=w[se],je=w[se+1]||We,N=je===We?0:ks((de-We.to)/Math.max(1,je.from-We.to)));let pt=$e[We.pose],Be=$e[je.pose],Xe=je.pose==="end"?N:Oa(N);V.bottle=J(pt.bottle,Be.bottle,Xe),V.level=bn(pt.level,Be.level,Xe),V.disc=bn(pt.disc,Be.disc,Xe),V.color.copy(R.set(pt.color)).lerp(X.set(Be.color),Xe);for(let se of Qn)V[se]=J(pt[se],Be[se],Xe);V.hero=We.pose==="hero"?1-Xe:0}let ee=0,G={x:0,y:0,sx:0,sy:0,active:!1};!e&&window.matchMedia("(hover: hover)").matches&&window.addEventListener("pointermove",de=>{G.x=de.clientX/p*2-1,G.y=1-de.clientY/y*2,G.active=!0,ee=performance.now()+900},{passive:!0});let K=new Re,j=new Re,xe=0,De=!1,Z=0,he=e?1:0,ye=0,Ce=0,pe=window.scrollY,Fe=!1;function dt(de,$e){Z+=e?0:de;let We=window.scrollY;H(We),he<1&&(he=Math.min(1,he+de/(We>y*.2?.6:1.9)));let je=$e?1:1-Math.exp(-de*7),N=$e?1:1-Math.exp(-de*(De?2.4:3.2));for(let F=0;F<5;F++)U.bottle[F]=bn(U.bottle[F],V.bottle[F],je);U.disc=bn(U.disc,V.disc,je),U.color.lerp(V.color,je);let pt=Oa(ks((he-.2)/.8)),Be=(De?.95:V.level)*pt;U.level=bn(U.level,Be,he<1?1:N),Qn.forEach(F=>{for(let W=0;W<7;W++)U[F][W]=bn(U[F][W],V[F][W],je)}),G.sx=bn(G.sx,G.x,1-Math.exp(-de*4)),G.sy=bn(G.sy,G.y,1-Math.exp(-de*4));let[Xe,se,it,Ae,Pe]=U.bottle,E=Math.sin(Z*.9)*.05,x=e?1:1-Math.pow(1-ks(he/.62),4),O=c.root;if(O.position.set(Xe*A,se*5+E-(1-x)*7,0),O.scale.setScalar(it),O.rotation.set(-G.sy*.06+.03,Pe+G.sx*.28,Ae+(1-x)*.5+Math.sin(Z*.7)*.012),!e&&!$e&&de>0){let F=(O.position.x-ye)/de,W=(O.rotation.z-Ce)/de,ie=(We-pe)/y/de,C=2;for(let Y=0;Y<C;Y++){let re=de/C;j.x+=(-46*K.x-2.6*j.x+F*1.1-W*5+Math.sin(Z*3)*ie*4)*re,j.y+=(-46*K.y-2.6*j.y+ie*3)*re,K.addScaledVector(j,re)}K.clampLength(0,.42);let $=Math.min(1,j.length()*.5+Math.abs(Be-U.level)*3);xe=bn(xe,$,1-Math.exp(-de*5))}ye=O.position.x,Ce=O.rotation.z,pe=We,c.setLiquid(U.level,K,xe,Z);let te=l.uniforms;Qn.forEach((F,W)=>{let[ie,C,$,Y,re,ae,oe]=U[F],ve=u[F],Ne=e?1:Oa(ks((he-.25-W*.06)/.4)),ne=Z*(.35+W*.07)+W*1.9;ve.position.set(ie*A+G.sx*(.1+$*.06),C*5+Math.sin(ne)*.09+G.sy*(.06+$*.04),$),ve.scale.setScalar(Math.max(Y*Ne,1e-4)),ve.rotation.set(re+Math.sin(ne*.8)*.06,ae+Math.cos(ne*.7)*.07,oe+Math.sin(ne*.5)*.08),ve.visible=Math.abs(ie)<1.45&&Math.abs(C)<1.5&&Ne>0,te.uBlob.value[W].set(ve.position.x+($-ji)*Fa.x,ve.position.y+($-ji)*Fa.y,Y*1.05,ve.visible?.62*Ne:0)});for(let F=Qn.length;F<mi;F++)te.uBlob.value[F].w=0;let Q=S[b],le=1-V.hero;m.forEach((F,W)=>{let ie=Q[W];if(F.mesh.visible=!!ie&&le<.98,!F.mesh.visible)return;let C=ie[0]*A+Math.sin(Z*.5+W*2)*.12,$=ie[1]*5+Math.cos(Z*.6+W)*.1+We/y*Ba*(1.1+W*.2);if(G.active){let ve=C+F.push.x-G.sx*A,Ne=$+F.push.y-G.sy*5,ne=Math.hypot(ve,Ne)||1,we=Math.max(0,1.7-ne)*22;F.vel.x+=ve/ne*we*de,F.vel.y+=Ne/ne*we*de}F.vel.x+=(-F.push.x*9-F.vel.x*3)*de,F.vel.y+=(-F.push.y*9-F.vel.y*3)*de,F.push.addScaledVector(F.vel,de);let Y=e?1:Oa(ks((he-.45-W*.1)/.35)),re=Math.min(.22,F.vel.length()*.06),ae=Math.sin(Z*1.7+W*3)*.035;F.mesh.position.set(C+F.push.x,$+F.push.y,ie[2]),F.mesh.rotation.z=Math.atan2(F.vel.y,F.vel.x)*Math.min(1,re*20);let oe=ie[3]*Math.max(Y,1e-4);F.mesh.scale.set(oe*(1+re+ae),oe*(1-re-ae),oe)}),te.uTime.value=Z,te.uLevel.value=U.level,te.uBottle.value.set(O.position.x*1.1-ji*Fa.x*2.1*Math.min(1,it/1.6),O.position.y-ji*Fa.y*1.5*Math.min(1,it/1.6),it*1.06,O.rotation.z),te.uDisc.value.set(O.position.x*1.1,(b==="mobile"?se*5:0)*1.16,Math.max(U.disc,0)*1.16,U.disc>.02?1:0),te.uDiscColor.value.copy(U.color);let ce=null;for(let F of T){let W=F.el.getBoundingClientRect();if(W.bottom>-60&&W.top<y+60){ce=F,te.uTextRect.value.set(W.left-F.pad,W.top-F.pad,F.w,F.h);break}}te.uTextOn.value=ce?1:0,ce&&(te.uText.value=ce.texture)}let Ie=0,Ze=0,Qe=0,ke=0,gt=!1;function ft(de){Ie=requestAnimationFrame(ft),(window.scrollY!==pe||he<1||xe>.03)&&(ee=de+900);let $e=de>ee;if($e&&!gt){gt=!0;return}gt=!1;let We=Ze?de-Ze:16;if(Ze=de,dt(Math.min(We/1e3,1/12),!1),n.render(s,r),We<200&&!$e&&(ke++,Qe+=We,ke===45)){let je=Qe/ke;je>20&&n.transmissionResolutionScale>.4?n.transmissionResolutionScale=.4:(je>20&&g>1||je>30&&g>.75)&&(g=Math.max(.75,g-.25),n.setPixelRatio(g),n.setSize(p,y,!1)),ke=0,Qe=0}}function vt(){dt(.016,!0),n.render(s,r)}function ct(){if(Fe)return;Fe=!0,L(),dt(0,!0),n.render(s,r),e?(vt(),window.addEventListener("scroll",()=>requestAnimationFrame(vt),{passive:!0})):(Ie=requestAnimationFrame(ft),document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(Ie),Ze=0,document.hidden||(Ie=requestAnimationFrame(ft))}));let de=0;new ResizeObserver(()=>{clearTimeout(de),de=setTimeout(()=>{L(),e&&vt()},80)}).observe(document.documentElement)}async function Kt(){let de=new It(4,4,{type:Vt});n.setRenderTarget(de);let $e=n.compileAsync(s,r);n.setRenderTarget(null);let We=n.compileAsync(s,r);await Promise.all([$e,We]),de.dispose()}return{start:ct,warmUp:Kt,setRefill(de){De=de,ee=performance.now()+2500,e&&vt()}}}var _i=window.BIWELL||{},Ml=document.documentElement,wt=(i,e=document)=>e.querySelector(i),Al=(i,e=document)=>[...e.querySelectorAll(i)],Rl=window.matchMedia("(prefers-reduced-motion: reduce)").matches,eu=i=>Math.min(1,Math.max(0,i)),bl=wt("[data-toast]"),tu=0;function hg(i){clearTimeout(tu),bl.hidden=!1,bl.textContent=i,tu=setTimeout(()=>bl.hidden=!0,5200)}var ug={order:"web pemesanan",whatsapp:"WhatsApp",instagram:"Instagram",email:"email"};for(let i of Al("[data-link]")){let e=i.dataset.link,t=_i.links?.[e];t?e==="email"?i.href=`mailto:${t}`:(i.href=t,i.target="_blank",i.rel="noopener"):i.addEventListener("click",n=>{n.preventDefault(),hg(`Tautan ${ug[e]} belum diisi. Tambahkan di site/content.js, bagian links.${e}.`)})}wt("[data-year]").textContent=new Date().getFullYear();var Ha=wt("[data-nav]"),Cl=wt(".menu-toggle");function Va(i){Ha.classList.toggle("is-open",i),Cl.setAttribute("aria-expanded",String(i))}Cl.addEventListener("click",()=>Va(!Ha.classList.contains("is-open")));wt("#menu").addEventListener("click",i=>i.target.closest("a")&&Va(!1));document.addEventListener("keydown",i=>{i.key==="Escape"&&Ha.classList.contains("is-open")&&(Va(!1),Cl.focus())});document.addEventListener("pointerdown",i=>!Ha.contains(i.target)&&Va(!1));var dg=new IntersectionObserver(i=>{for(let e of i){let t=wt(`.nav-links a[href="#${e.target.id}"]`);t&&(e.isIntersecting?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current"))}},{rootMargin:"-45% 0px -50% 0px"});["rasa","tentang","ulasan","saran"].forEach(i=>dg.observe(document.getElementById(i)));var za=wt("#rasa"),fg=Al(".step"),Tl=Al(".timer button"),nu=0;function Il(){let i=za.offsetHeight-window.innerHeight,e=eu(-za.getBoundingClientRect().top/i),t=Math.min(2,Math.floor(e*3));Tl.forEach((n,s)=>n.style.setProperty("--p",eu(e*3-s).toFixed(3))),t!==nu&&(nu=t,fg.forEach((n,s)=>n.classList.toggle("is-active",s===t)),Tl.forEach((n,s)=>n.setAttribute("aria-pressed",String(s===t))))}Tl.forEach((i,e)=>i.addEventListener("click",()=>{let t=za.offsetHeight-window.innerHeight,n=za.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:n+t*((e+.5)/3),behavior:Rl?"auto":"smooth"})}));window.addEventListener("scroll",Il,{passive:!0});window.addEventListener("resize",Il);Il();var ka=["Ringan","Hangat","Terasa","Pedas","Nendang"],gi=_i.reviews||[],pg=wt("[data-reviews]"),El=wt("[data-heat]"),mg=wt("[data-heat-status]"),gg='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.800l2.500 5.200 5.700.8-4.100 4 1 5.700L10 14.800l-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/></svg>';function pn(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n}function iu(i){let e=gi.filter(t=>!i||t.heat===i);pg.replaceChildren(...e.map(t=>{let n=pn("figure","review glass");n.style.viewTransitionName=`ulasan-${gi.indexOf(t)}`,n.dataset.size=t.text.length<24?"l":t.text.length<75?"m":"s",n.append(pn("blockquote","",t.text));let s=pn("figcaption"),r=pn("span","who",`${t.name}, ${t.city}`),a=pn("span","stars");return a.setAttribute("role","img"),a.setAttribute("aria-label",`Nilai ${t.rating} dari 5`),a.innerHTML=gg.repeat(5),[...a.children].forEach((o,l)=>o.classList.toggle("on",l<t.rating)),s.append(r,a,pn("span","heat-tag",`Pedasnya: ${ka[t.heat-1].toLowerCase()}`)),n.append(s),n})),mg.textContent=i?`${e.length} orang bilang ${ka[i-1].toLowerCase()}. Ketuk gelasnya lagi untuk melihat semua.`:"Ketuk satu gelas untuk membaca ulasan dengan tingkat pedas itu."}if(gi.length){let i=ka.map((r,a)=>gi.filter(o=>o.heat===a+1).length),e=Math.max(...i),t=0,n=ka.map((r,a)=>{let o=pn("button","heat-glass");o.type="button",o.disabled=i[a]===0,o.setAttribute("aria-pressed","false"),o.style.setProperty("--fill",.88*i[a]/e),o.style.setProperty("--i",a);let l=pn("span","tube");return l.append(pn("span","tube-juice"),pn("span","tube-count",i[a])),o.append(l,pn("span","heat-name",r)),o.setAttribute("aria-label",`${r}, ${i[a]} ulasan`),o.addEventListener("click",()=>{t=t===a+1?0:a+1,n.forEach((h,f)=>h.setAttribute("aria-pressed",String(t===f+1)));let c=()=>iu(t);document.startViewTransition&&!Rl?document.startViewTransition(c):c()}),o});El.append(...n);let s=gi.reduce((r,a)=>r+a.rating,0)/gi.length;wt("[data-score]").textContent=`Nilai rata-rata ${s.toFixed(1).replace(".",",")} dari 5, dari ${gi.length} ulasan.`,wt("[data-sample]").hidden=!_i.sampleReviews,iu(0),new IntersectionObserver((r,a)=>{r[0].isIntersecting&&(El.classList.add("is-poured"),a.disconnect())},{threshold:.4}).observe(El)}var Hs=wt("#saran"),es=wt("[data-form-status]"),ru={name:i=>i.trim()?"":"Isi namamu supaya kami tahu menyapa siapa.",email:i=>!i.trim()||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.trim())?"":"Alamat email ini belum lengkap. Contoh: nama@email.com",message:i=>i.trim().length>=5?"":"Tulis pesanmu, minimal beberapa kata."};function wl(i){let e=ru[i.name](i.value);return i.setAttribute("aria-invalid",String(!!e)),document.getElementById(`${i.id}-e`).textContent=e,!e}var au=Object.keys(ru).map(i=>Hs.elements[i]);au.forEach(i=>{i.addEventListener("blur",()=>i.value&&wl(i)),i.addEventListener("input",()=>i.getAttribute("aria-invalid")==="true"&&wl(i))});Hs.addEventListener("submit",async i=>{i.preventDefault(),es.textContent="";let e=au.filter(s=>!wl(s));if(e.length)return e[0].focus();let t=Object.fromEntries(new FormData(Hs)),n=wt("button[type=submit]",Hs);if(_i.feedbackEndpoint){n.disabled=!0,es.textContent="Mengirim\u2026";try{let s=await fetch(_i.feedbackEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(t)});if(!s.ok)throw new Error(s.status);Hs.reset(),es.textContent="Terkirim. Terima kasih sudah menulis."}catch{es.textContent="Belum terkirim. Periksa koneksimu, lalu tekan Kirim saran lagi. Tulisanmu masih ada."}n.disabled=!1}else if(_i.links?.email){let s=encodeURIComponent(`${t.kind} dari ${t.name}`),r=encodeURIComponent(`${t.message}

${t.name}${t.email?`
${t.email}`:""}`);window.location.href=`mailto:${_i.links.email}?subject=${s}&body=${r}`,es.textContent="Aplikasi emailmu terbuka. Tekan kirim di sana."}else es.textContent="Formulir belum terhubung. Isi feedbackEndpoint atau links.email di site/content.js."});var su=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function _g(){await su(),await document.fonts.load('700 100px "Geologica Sharp"',"biwell");try{let i=await jh({nextPaint:su,canvas:wt("#panggung"),reduced:Rl});await Promise.race([i.warmUp(),new Promise(t=>setTimeout(t,4e3))]),i.start(),Ml.classList.add("gl"),wt("#panggung").addEventListener("webglcontextlost",()=>Ml.classList.replace("gl","no-gl"));let e=wt("[data-refill]");for(let t of["pointerenter","focus"])e.addEventListener(t,()=>i.setRefill(!0));for(let t of["pointerleave","blur"])e.addEventListener(t,()=>i.setRefill(!1))}catch{Ml.classList.add("no-gl")}}_g();})();
