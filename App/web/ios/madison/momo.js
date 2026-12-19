var df=0,Uc=1,pf=2;var oo=1,mf=2,$i=3,ri=0,pn=1,mn=2,oi=0,ar=1,ao=2,Fc=3,Oc=4,gf=5;var xs=100,yf=101,xf=102,_f=103,vf=104,bf=200,Mf=201,wf=202,Sf=203,kc=204,Bc=205,Tf=206,Ef=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Nf=214,aa=0,la=1,ca=2,qs=3,ha=4,ua=5,fa=6,da=7,zc=0,Df=1,Uf=2,En=0,Vc=1,Hc=2,Gc=3,Wc=4,qc=5,Xc=6,Yc=7,wc="attached",Ff="detached",jc=300,Ji=301,_s=302,lr=303,Ia=304,lo=306,fn=1e3,Be=1001,ji=1002,De=1003,La=1004;var vs=1005;var le=1006,cr=1007;var sn=1008;var vn=1009,Kc=1010,Zc=1011,hr=1012,Na=1013,Xn=1014,Ke=1015,Ve=1016,Da=1017,Ua=1018,ur=1020,$c=35902,Jc=35899,Qc=1021,th=1022,He=1023,ti=1026,Qi=1027,Fa=1028,Oa=1029,ts=1030,ka=1031;var Ba=1033,co=33776,ho=33777,uo=33778,fo=33779,za=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,qa=37492,Xa=37496,Ya=37488,ja=37489,po=37490,Ka=37491,fr=37808,Za=37809,$a=37810,Ja=37811,Qa=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,mo=36285,pl=36286;var hs=2300,us=2301,sa=2302,Sc=2303,Tc=2400,Ec=2401,Ac=2402,Of=2500;var eh=0,go=1,dr=2,kf=3200;var ml=0,Bf=1,Yn="",Ne="srgb",Ie="srgb-linear",Br="linear",ye="srgb";var ra=7680;var zf=519,Vf=512,Hf=513,Gf=514,gl=515,Wf=516,qf=517,yl=518,Xf=519,nh=35044;var ih="300 es",Hn=2e3,Xs=2001;function wp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Sp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ys(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yf(){let r=Ys("canvas");return r.style.display="block",r}var Cu={},js=null;function zr(...r){let t="THREE."+r.shift();js?js("log",t,...r):console.log(t,...r)}function jf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=jf(r);let t="THREE."+r.shift();if(js)js("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=jf(r);let t="THREE."+r.shift();if(js)js("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function cs(...r){let t=r.join(" ");t in Cu||(Cu[t]=!0,Wt(...r))}function Kf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Zf={[aa]:la,[ca]:fa,[ha]:da,[qs]:ua,[la]:aa,[fa]:ca,[da]:ha,[ua]:qs},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Or=Math.PI/180,fs=180/Math.PI;function Gn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[r&255]+Qe[r>>8&255]+Qe[r>>16&255]+Qe[r>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function sh(r,t){return(r%t+t)%t}function Tp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ep(r,t,e){return r!==t?(e-r)/(t-r):0}function kr(r,t,e){return(1-e)*r+e*t}function Ap(r,t,e,n){return kr(r,t,1-Math.exp(-e*n))}function Rp(r,t=1){return t-Math.abs(sh(r,t*2)-t)}function Cp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Pp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Ip(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Lp(r,t){return r+Math.random()*(t-r)}function Np(r){return r*(.5-Math.random())}function Dp(r){r!==void 0&&(Pu=r);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Up(r){return r*Or}function Fp(r){return r*fs}function Op(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function kp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Bp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function zp(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),f=o((t+n)/2),u=s((t-n)/2),h=o((t-n)/2),d=s((n-t)/2),y=o((n-t)/2);switch(i){case"XYX":r.set(a*f,l*u,l*h,a*c);break;case"YZY":r.set(l*h,a*f,l*u,a*c);break;case"ZXZ":r.set(l*u,l*h,a*f,a*c);break;case"XZX":r.set(a*f,l*y,l*d,a*c);break;case"YXY":r.set(l*d,a*f,l*y,a*c);break;case"ZYZ":r.set(l*y,l*d,a*f,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _e(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var pr={DEG2RAD:Or,RAD2DEG:fs,generateUUID:Gn,clamp:se,euclideanModulo:sh,mapLinear:Tp,inverseLerp:Ep,lerp:kr,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Np,seededRandom:Dp,degToRad:Up,radToDeg:Fp,isPowerOfTwo:Op,ceilPowerOfTwo:kp,floorPowerOfTwo:Bp,setQuaternionFromProperEuler:zp,normalize:_e,denormalize:Vn},Jt=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3],h=s[o+0],d=s[o+1],y=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==y){let g=l*h+c*d+f*y+u*x;g<0&&(h=-h,d=-d,y=-y,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,a=Math.sin(a*_)/b,l=l*p+h*a,c=c*p+d*a,f=f*p+y*a,u=u*p+x*a}else{l=l*p+h*a,c=c*p+d*a,f=f*p+y*a,u=u*p+x*a;let _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=s[o],h=s[o+1],d=s[o+2],y=s[o+3];return t[e]=a*y+f*u+l*d-c*h,t[e+1]=l*y+f*h+c*u-a*d,t[e+2]=c*y+f*d+a*h-l*u,t[e+3]=f*y-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(s/2),h=l(n/2),d=l(i/2),y=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*y,this._y=c*d*u-h*f*y,this._z=c*f*y+h*d*u,this._w=c*f*u-h*d*y;break;case"YXZ":this._x=h*f*u+c*d*y,this._y=c*d*u-h*f*y,this._z=c*f*y-h*d*u,this._w=c*f*u+h*d*y;break;case"ZXY":this._x=h*f*u-c*d*y,this._y=c*d*u+h*f*y,this._z=c*f*y+h*d*u,this._w=c*f*u-h*d*y;break;case"ZYX":this._x=h*f*u-c*d*y,this._y=c*d*u+h*f*y,this._z=c*f*y-h*d*u,this._w=c*f*u+h*d*y;break;case"YZX":this._x=h*f*u+c*d*y,this._y=c*d*u+h*f*y,this._z=c*f*y-h*d*u,this._w=c*f*u-h*d*y;break;case"XZY":this._x=h*f*u-c*d*y,this._y=c*d*u-h*f*y,this._z=c*f*y+h*d*u,this._w=c*f*u+h*d*y;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-s*l,this._y=i*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=i+l*u+s*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new J,Iu=new ce,Qt=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],y=n[8],x=i[0],g=i[3],p=i[6],_=i[1],b=i[4],v=i[7],S=i[2],P=i[5],C=i[8];return s[0]=o*x+a*_+l*S,s[3]=o*g+a*b+l*P,s[6]=o*p+a*v+l*C,s[1]=c*x+f*_+u*S,s[4]=c*g+f*b+u*P,s[7]=c*p+f*v+u*C,s[2]=h*x+d*_+y*S,s[5]=h*g+d*b+y*P,s[8]=h*p+d*v+y*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*s*f+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,y=e*u+n*h+i*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return t[0]=u*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tc=new Qt,Lu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let r={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ie]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),r}var ie=Vp();function wi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ps,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Ys("canvas")),Ps.width=t.width,Ps.height=t.height;let i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=wi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ec(i[o].image)):s.push(ec(i[o]))}else s=ec(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ec(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Gp=0,nc=new J,ze=class r extends ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Be,i=Be,s=le,o=sn,a=He,l=vn,c=r.DEFAULT_ANISOTROPY,f=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Gn(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Be:t.x=t.x<0?0:1;break;case ji:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Be:t.y=t.y<0?0:1;break;case ji:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=jc;ze.DEFAULT_ANISOTROPY=1;var he=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],y=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(y-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(y+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,S=(p+1)/2,P=(f+h)/4,C=(u+x)/4,m=(y+g)/4;return b>v&&b>S?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=P/n,s=C/n):v>S?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=P/i,s=m/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=C/s,i=m/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-y)*(g-y)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(g-y)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new ze(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zs=class extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qt=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,f,u,h,d,y,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,f,u,h,d,y,x,g)}set(t,e,n,i,s,o,a,l,c,f,u,h,d,y,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=y,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Is.setFromMatrixColumn(t,0).length(),s=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*f,d=o*u,y=a*f,x=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+y*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=y+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,y=c*f,x=c*u;e[0]=h+x*a,e[4]=y*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-y,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,y=c*f,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,d=o*u,y=a*f,x=a*u;e[0]=l*f,e[4]=y*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-y,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,y=a*l,x=a*c;e[0]=l*f,e[4]=x-h*u,e[8]=y*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+y,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*l,d=o*c,y=a*l,x=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=o*f,e[9]=d*u-y,e[2]=y*u-d,e[6]=a*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,qp)}lookAt(t,e,n){let i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Vi.crossVectors(n,Mn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Vi.crossVectors(n,Mn)),Vi.normalize(),No.crossVectors(Mn,Vi),i[0]=Vi.x,i[4]=No.x,i[8]=Mn.x,i[1]=Vi.y,i[5]=No.y,i[9]=Mn.y,i[2]=Vi.z,i[6]=No.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],y=n[2],x=n[6],g=n[10],p=n[14],_=n[3],b=n[7],v=n[11],S=n[15],P=i[0],C=i[4],m=i[8],M=i[12],E=i[1],w=i[5],R=i[9],A=i[13],I=i[2],O=i[6],U=i[10],k=i[14],W=i[3],L=i[7],z=i[11],B=i[15];return s[0]=o*P+a*E+l*I+c*W,s[4]=o*C+a*w+l*O+c*L,s[8]=o*m+a*R+l*U+c*z,s[12]=o*M+a*A+l*k+c*B,s[1]=f*P+u*E+h*I+d*W,s[5]=f*C+u*w+h*O+d*L,s[9]=f*m+u*R+h*U+d*z,s[13]=f*M+u*A+h*k+d*B,s[2]=y*P+x*E+g*I+p*W,s[6]=y*C+x*w+g*O+p*L,s[10]=y*m+x*R+g*U+p*z,s[14]=y*M+x*A+g*k+p*B,s[3]=_*P+b*E+v*I+S*W,s[7]=_*C+b*w+v*O+S*L,s[11]=_*m+b*R+v*U+S*z,s[15]=_*M+b*A+v*k+S*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],y=t[3],x=t[7],g=t[11],p=t[15],_=l*d-c*h,b=a*d-c*u,v=a*h-l*u,S=o*d-c*f,P=o*h-l*f,C=o*u-a*f;return e*(x*_-g*b+p*v)-n*(y*_-g*S+p*P)+i*(y*b-x*S+p*C)-s*(y*v-x*P+g*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(s*f-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],y=t[12],x=t[13],g=t[14],p=t[15],_=e*a-n*o,b=e*l-i*o,v=e*c-s*o,S=n*l-i*a,P=n*c-s*a,C=i*c-s*l,m=f*x-u*y,M=f*g-h*y,E=f*p-d*y,w=u*g-h*x,R=u*p-d*x,A=h*p-d*g,I=_*A-b*R+v*w+S*E-P*M+C*m;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(a*A-l*R+c*w)*O,t[1]=(i*R-n*A-s*w)*O,t[2]=(x*C-g*P+p*S)*O,t[3]=(h*P-u*C-d*S)*O,t[4]=(l*E-o*A-c*M)*O,t[5]=(e*A-i*E+s*M)*O,t[6]=(g*v-y*C-p*b)*O,t[7]=(f*C-h*v+d*b)*O,t[8]=(o*R-a*E+c*m)*O,t[9]=(n*E-e*R-s*m)*O,t[10]=(y*P-x*v+p*_)*O,t[11]=(u*v-f*P-d*_)*O,t[12]=(a*M-o*w-l*m)*O,t[13]=(e*w-n*M+i*m)*O,t[14]=(x*b-y*S-g*_)*O,t[15]=(f*S-u*b+h*_)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,y=s*u,x=o*f,g=o*u,p=a*u,_=l*c,b=l*f,v=l*u,S=n.x,P=n.y,C=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+v)*S,i[2]=(y-b)*S,i[3]=0,i[4]=(d-v)*P,i[5]=(1-(h+p))*P,i[6]=(g+_)*P,i[7]=0,i[8]=(y+b)*C,i[9]=(g-_)*C,i[10]=(1-(h+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Is.set(i[0],i[1],i[2]).length(),a=Is.set(i[4],i[5],i[6]).length(),l=Is.set(i[8],i[9],i[10]).length();s<0&&(o=-o),On.copy(this);let c=1/o,f=1/a,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=f,On.elements[5]*=f,On.elements[6]*=f,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Hn,l=!1){let c=this.elements,f=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),y,x;if(l)y=s/(o-s),x=o*s/(o-s);else if(a===Hn)y=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Xs)y=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Hn,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),y,x;if(l)y=1/(o-s),x=o/(o-s);else if(a===Hn)y=-2/(o-s),x=-(o+s)/(o-s);else if(a===Xs)y=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new J,On=new qt,Wp=new J(0,0,0),qp=new J(1,1,1),Vi=new J,No=new J,Mn=new J,Du=new qt,Uu=new ce,dn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Fu=new J,Ls=new ce,gi=new qt,Do=new J,Cr=new J,Yp=new J,jp=new ce,Ou=new J(1,0,0),ku=new J(0,1,0),Bu=new J(0,0,1),zu={type:"added"},Kp={type:"removed"},Ns={type:"childadded",child:null},ic={type:"childremoved",child:null},Ce=class r extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new J,e=new dn,n=new ce,i=new J(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Qt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Cr,Do,this.up):gi.lookAt(Do,Cr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(gi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new J(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,y=.005;c.inputState.pinching&&h>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function sc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=sh(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=sc(o,s,t+1/3),this.g=sc(o,s,t),this.b=sc(o,s,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Ne){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ie.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(tn.copy(this),e);let n=tn.r,i=tn.g,s=tn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ne){ie.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,i=tn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Uo);let n=kr(Hi.h,Uo.h,e),i=kr(Hi.s,Uo.s,e),s=kr(Hi.l,Uo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Xt;Xt.NAMES=$f;var ds=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new J,yi=new J,rc=new J,xi=new J,Ds=new J,Us=new J,Vu=new J,oc=new J,ac=new J,lc=new J,cc=new he,hc=new he,uc=new he,Yi=class r{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),kn.subVectors(t,e),i.cross(kn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){kn.subVectors(i,e),yi.subVectors(n,e),rc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(yi),l=kn.dot(rc),c=yi.dot(yi),f=yi.dot(rc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,y=(o*f-a*l)*h;return s.set(1-d-y,y,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cc,s.x),o.addScaledVector(hc,s.y),o.addScaledVector(uc,s.z),o}static isFrontFacing(t,e,n,i){return kn.subVectors(n,e),yi.subVectors(t,e),kn.cross(yi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),kn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ds.subVectors(i,n),Us.subVectors(s,n),oc.subVectors(t,n);let l=Ds.dot(oc),c=Us.dot(oc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,i);let f=Ds.dot(ac),u=Us.dot(ac);if(f>=0&&u<=f)return e.copy(i);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Ds,o);lc.subVectors(t,s);let d=Ds.dot(lc),y=Us.dot(lc);if(y>=0&&d<=y)return e.copy(s);let x=d*c-l*y;if(x<=0&&c>=0&&y<=0)return a=c/(c-y),e.copy(n).addScaledVector(Us,a);let g=f*y-d*u;if(g<=0&&u-f>=0&&d-y>=0)return Vu.subVectors(s,i),a=(u-f)/(u-f+(d-y)),e.copy(i).addScaledVector(Vu,a);let p=1/(g+x+h);return o=x*p,a=h*p,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),Oo.subVectors(this.max,Pr),Fs.subVectors(t.a,Pr),Os.subVectors(t.b,Pr),ks.subVectors(t.c,Pr),Gi.subVectors(Os,Fs),Wi.subVectors(ks,Os),rs.subVectors(Fs,ks);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-rs.z,rs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,rs.z,0,-rs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-rs.y,rs.x,0];return!fc(e,Fs,Os,ks,Oo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Fs,Os,ks,Oo))?!1:(ko.crossVectors(Gi,Wi),e=[ko.x,ko.y,ko.z],fc(e,Fs,Os,ks,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new J,new J,new J,new J,new J,new J,new J,new J],Bn=new J,Fo=new Tn,Fs=new J,Os=new J,ks=new J,Gi=new J,Wi=new J,rs=new J,Pr=new J,Oo=new J,ko=new J,os=new J;function fc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){os.fromArray(r,s);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),f=n.dot(os);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Mi=$p();function $p(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Jp(r){Math.abs(r)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),r=se(r,-65504,65504),Mi.floatView[0]=r;let t=Mi.uint32View[0],e=t>>23&511;return Mi.baseTable[e]+((t&8388607)>>Mi.shiftTable[e])}function Qp(r){let t=r>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[t]+(r&1023)]+Mi.exponentTable[t],Mi.floatView[0]}var ni=class{static toHalfFloat(t){return Jp(t)}static fromHalfFloat(t){return Qp(t)}},Oe=new J,Bo=new Jt,tm=0,be=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Gr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var un=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=new Tn,Ir=new J,dc=new J,yn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(dc)),this.expandByPoint(Ir.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nm=0,Cn=new qt,pc=new Ce,Bs=new J,wn=new Tn,Lr=new Tn,qe=new J,nn=class r extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?Wr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new un(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(wn.min,Lr.min),wn.expandByPoint(qe),qe.addVectors(wn.max,Lr.max),wn.expandByPoint(qe)):(wn.expandByPoint(Lr.min),wn.expandByPoint(Lr.max))}wn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)qe.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),qe.add(Bs)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let m=0;m<n.count;m++)a[m]=new J,l[m]=new J;let c=new J,f=new J,u=new J,h=new Jt,d=new Jt,y=new Jt,x=new J,g=new J;function p(m,M,E){c.fromBufferAttribute(n,m),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),h.fromBufferAttribute(s,m),d.fromBufferAttribute(s,M),y.fromBufferAttribute(s,E),f.sub(c),u.sub(c),d.sub(h),y.sub(h);let w=1/(d.x*y.y-y.x*d.y);isFinite(w)&&(x.copy(f).multiplyScalar(y.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-y.x).multiplyScalar(w),a[m].add(x),a[M].add(x),a[E].add(x),l[m].add(g),l[M].add(g),l[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let m=0,M=_.length;m<M;++m){let E=_[m],w=E.start,R=E.count;for(let A=w,I=w+R;A<I;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let b=new J,v=new J,S=new J,P=new J;function C(m){S.fromBufferAttribute(i,m),P.copy(S);let M=a[m];b.copy(M),b.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(P,M);let w=v.dot(l[m])<0?-1:1;o.setXYZW(m,b.x,b.y,b.z,w)}for(let m=0,M=_.length;m<M;++m){let E=_[m],w=E.start,R=E.count;for(let A=w,I=w+R;A<I;A+=3)C(t.getX(A+0)),C(t.getX(A+1)),C(t.getX(A+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new J,s=new J,o=new J,a=new J,l=new J,c=new J,f=new J,u=new J;if(t)for(let h=0,d=t.count;h<d;h+=3){let y=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,y),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,y=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let p=0;p<f;p++)h[y++]=c[d++]}return new be(h,f,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let s=t.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},hn=new J,Qs=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mc=new J,im=new J,sm=new Qt,zn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mc.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),i=this.coplanarPoint(mc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rm=0,xn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ar,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Bc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new J,gc=new J,zo=new J,Vo=new J,Si=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Vo.copy(this.origin).sub(gc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Vo.dot(this.direction),l=-Vo.dot(zo),c=Vo.lengthSq(),f=Math.abs(1-o*o),u,h,d,y;if(f>0)if(u=o*l-a,h=o*a-l,y=s*f,u>=0)if(h>=-y)if(h<=y){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-y?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=y?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gc).addScaledVector(zo,h),d}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,y=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=n.x-o.x,_=n.y-o.y,b=n.z-o.z,v=Math.abs(l),S=Math.abs(c),P=Math.abs(f),C,m,M,E,w,R,A,I,O,U,k,W;if(v>=S&&v>=P?(M=l,R=u,O=y,W=p,l>=0?(C=c,m=f,E=h,w=d,A=x,I=g,U=_,k=b):(C=f,m=c,E=d,w=h,A=g,I=x,U=b,k=_)):S>=P?(M=c,R=h,O=x,W=_,c>=0?(C=f,m=l,E=d,w=u,A=g,I=y,U=b,k=p):(C=l,m=f,E=u,w=d,A=y,I=g,U=p,k=b)):(M=f,R=d,O=g,W=b,f>=0?(C=l,m=c,E=u,w=h,A=y,I=x,U=p,k=_):(C=c,m=l,E=h,w=u,A=x,I=y,U=_,k=p)),M===0)return null;let L=C/M,z=m/M,B=1/M,Z=E-L*R,it=w-z*R,yt=A-L*O,wt=I-z*O,St=U-L*W,Q=k-z*W,rt=St*wt-Q*yt,vt=Z*Q-it*St,Ct=yt*it-wt*Z;if(i){if(rt<0||vt<0||Ct<0)return null}else if((rt<0||vt<0||Ct<0)&&(rt>0||vt>0||Ct>0))return null;let Rt=rt+vt+Ct;if(Rt===0)return null;let dt=B*(rt*R+vt*O+Ct*W);return(Rt>0?dt<0:dt>0)?null:this.at(dt/Rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new qt,as=new Si,Ho=new yn,Gu=new J,Go=new J,Wo=new J,qo=new J,yc=new J,Xo=new J,Wu=new J,Yo=new J,Pe=class extends Ce{constructor(t=new nn,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Xo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(yc.fromBufferAttribute(u,t),o?Xo.addScaledVector(yc,f):Xo.addScaledVector(yc.sub(e),f))}e.add(Xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),as.copy(t.ray).recast(t.near),!(Ho.containsPoint(as.origin)===!1&&(as.intersectSphere(Ho,Gu)===null||as.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),as.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,x=h.length;y<x;y++){let g=h[y],p=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=b;v<S;v+=3){let P=a.getX(v),C=a.getX(v+1),m=a.getX(v+2);i=jo(this,p,t,n,c,f,u,P,C,m),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let y=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=y,p=x;g<p;g+=3){let _=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=jo(this,o,t,n,c,f,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,x=h.length;y<x;y++){let g=h[y],p=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=b;v<S;v+=3){let P=v,C=v+1,m=v+2;i=jo(this,p,t,n,c,f,u,P,C,m),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let y=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=y,p=x;g<p;g+=3){let _=g,b=g+1,v=g+2;i=jo(this,o,t,n,c,f,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function om(r,t,e,n,i,s,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ri,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:r}}function jo(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Go),r.getVertexPosition(l,Wo),r.getVertexPosition(c,qo);let f=om(r,t,e,n,Go,Wo,qo,Wu);if(f){let u=new J;Yi.getBarycoord(Wu,Go,Wo,qo,u),i&&(f.uv=Yi.getInterpolatedAttribute(i,a,l,c,u,new Jt)),s&&(f.uv1=Yi.getInterpolatedAttribute(s,a,l,c,u,new Jt)),o&&(f.normal=Yi.getInterpolatedAttribute(o,a,l,c,u,new J),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new J,materialIndex:0};Yi.getNormal(Go,Wo,qo,h.normal),f.face=h,f.barycoord=u}return f}var Nr=new he,qu=new he,Xu=new he,am=new he,Yu=new qt,Ko=new J,xc=new yn,ju=new qt,_c=new Si,qr=class extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(i),t.ray.intersectsSphere(xc)!==!1&&(ju.copy(i).invert(),_c.copy(t.ray).applyMatrix4(ju),!(this.boundingBox!==null&&_c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_c)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;qu.fromBufferAttribute(i.attributes.skinIndex,t),Xu.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Nr.copy(e),e.set(0,0,0,0)):(Nr.set(...e,1),e.set(0,0,0)),Nr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Xu.getComponent(s);if(o!==0){let a=qu.getComponent(s);Yu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(am.copy(Nr).applyMatrix4(Yu),o)}}return e.isVector4&&(e.w=Nr.w),e.applyMatrix4(this.bindMatrixInverse)}},tr=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pn=class extends ze{constructor(t=null,e=1,n=1,i,s,o,a,l,c=De,f=De,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ku=new qt,lm=new qt,ps=class r{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:lm;Ku.multiplyMatrices(a,e[s]),Ku.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Pn(e,t,t,He,Ke);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(Wt("Skeleton: No bone found with UUID:",s),o=new tr),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Ti=class extends be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new qt,Zu=new qt,Zo=[],$u=new Tn,cm=new qt,Dr=new Pe,Ur=new yn,Xr=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),$u.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Ur.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zs),Zu.multiplyMatrices(n,zs),Dr.matrixWorld=Zu,Dr.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=s,l.object=this,e.push(l)}Zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(i*this.count),i,this.count,Fa,Ke));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new yn,hm=new Jt(.5,.5),$o=new J,er=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,s=new zn,o=new zn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],y=s[8],x=s[9],g=s[10],p=s[11],_=s[12],b=s[13],v=s[14],S=s[15];if(i[0].setComponents(c-o,d-f,p-y,S-_).normalize(),i[1].setComponents(c+o,d+f,p+y,S+_).normalize(),i[2].setComponents(c+a,d+u,p+x,S+b).normalize(),i[3].setComponents(c-a,d-u,p-x,S-b).normalize(),n)i[4].setComponents(l,h,g,v).normalize(),i[5].setComponents(c-l,d-h,p-g,S-v).normalize();else if(i[4].setComponents(c-l,d-h,p-g,S-v).normalize(),e===Hn)i[5].setComponents(c+l,d+h,p+g,S+v).normalize();else if(e===Xs)i[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=hm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($o.x=i.normal.x>0?t.max.x:t.min.x,$o.y=i.normal.y>0?t.max.y:t.min.y,$o.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nr=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new J,ya=new J,Ju=new qt,Fr=new Si,Jo=new yn,vc=new J,Qu=new J,ms=class extends Ce{constructor(t=new nn,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ga.fromBufferAttribute(e,i-1),ya.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ga.distanceTo(ya);t.setAttribute("lineDistance",new un(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=s,t.ray.intersectsSphere(Jo)===!1)return;Ju.copy(i).invert(),Fr.copy(t.ray).applyMatrix4(Ju);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let x=d,g=y-1;x<g;x+=c){let p=f.getX(x),_=f.getX(x+1),b=Qo(this,t,Fr,l,p,_,x);b&&e.push(b)}if(this.isLineLoop){let x=f.getX(y-1),g=f.getX(d),p=Qo(this,t,Fr,l,x,g,y-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let x=d,g=y-1;x<g;x+=c){let p=Qo(this,t,Fr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Qo(this,t,Fr,l,y-1,d,y-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qo(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(ga.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,s),e.distanceSqToSegment(ga,ya,vc,Qu)>n)return;vc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(vc);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var tf=new J,ef=new J,Yr=class extends ms{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tf.fromBufferAttribute(e,i),ef.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tf.distanceTo(ef);t.setAttribute("lineDistance",new un(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends ms{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ir=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nf=new qt,Rc=new Si,ta=new yn,ea=new J,Kr=class extends Ce{constructor(t=new nn,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=s,t.ray.intersectsSphere(ta)===!1)return;nf.copy(i).invert(),Rc.copy(t.ray).applyMatrix4(nf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let y=h,x=d;y<x;y++){let g=c.getX(y);ea.fromBufferAttribute(u,g),sf(ea,g,l,i,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let y=h,x=d;y<x;y++)ea.fromBufferAttribute(u,y),sf(ea,y,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function sf(r,t,e,n,i,s,o){let a=Rc.distanceSqToPoint(r);if(a<e){let l=new J;Rc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zr=class extends ze{constructor(t,e,n,i,s,o,a,l,c,f,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var $r=class extends ze{constructor(t=[],e=Ji,n,i,s,o,a,l,c,f){super(t,e,n,i,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ki=class extends ze{constructor(t,e,n=Xn,i,s,o,a=De,l=De,c,f=ti,u=1){if(f!==ti&&f!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Ki{constructor(t,e=Xn,n=Ji,i,s,o=De,a=De,l,c=ti){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sr=class r extends nn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;y("z","y","x",-1,-1,n,e,t,o,s,0),y("z","y","x",1,-1,n,e,-t,o,s,1),y("x","z","y",1,1,t,n,e,i,o,2),y("x","z","y",1,-1,t,n,-e,i,o,3),y("x","y","z",1,-1,t,e,n,i,s,4),y("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(f,3)),this.setAttribute("uv",new un(u,2));function y(x,g,p,_,b,v,S,P,C,m,M){let E=v/C,w=S/m,R=v/2,A=S/2,I=P/2,O=C+1,U=m+1,k=0,W=0,L=new J;for(let z=0;z<U;z++){let B=z*w-A;for(let Z=0;Z<O;Z++){let it=Z*E-R;L[x]=it*_,L[g]=B*b,L[p]=I,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[p]=P>0?1:-1,f.push(L.x,L.y,L.z),u.push(Z/C),u.push(1-z/m),k+=1}}for(let z=0;z<m;z++)for(let B=0;B<C;B++){let Z=h+B+O*z,it=h+B+O*(z+1),yt=h+(B+1)+O*(z+1),wt=h+(B+1)+O*z;l.push(Z,it,wt),l.push(it,yt,wt),W+=6}a.addGroup(d,W,M),d+=W,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ei=class r extends nn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=t/a,h=e/l,d=[],y=[],x=[],g=[];for(let p=0;p<f;p++){let _=p*h-o;for(let b=0;b<c;b++){let v=b*u-s;y.push(v,-_,0),x.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let b=_+c*p,v=_+c*(p+1),S=_+1+c*(p+1),P=_+1+c*p;d.push(b,v,P),d.push(v,S,P)}this.setIndex(d),this.setAttribute("position",new un(y,3)),this.setAttribute("normal",new un(x,3)),this.setAttribute("uv",new un(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function bs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(rf(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(rf(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(r){let t={};for(let e=0;e<r.length;e++){let n=bs(r[e]);for(let i in n)t[i]=n[i]}return t}function rf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function um(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function rh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Jf={clone:bs,merge:rn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new he().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_a=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},je=class extends Ai{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function oa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function pm(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function of(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function mm(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var ii=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends ii{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:s=t,a=2*e-n;break;case Ac:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,l=2*n-e;break;case Ac:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,y=(n-e)/(i-e),x=y*y,g=x*y,p=-h*g+2*h*x-h*y,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*y+1,b=(-1-d)*g+(1.5+d)*x+.5*y,v=d*g-d*x;for(let S=0;S!==a;++S)s[S]=p*o[f+S]+_*o[c+S]+b*o[l+S]+v*o[u+S];return s}},wa=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},Sa=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends ii{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let y=(n-e)/(i-e),x=1-y;for(let g=0;g!==a;++g)s[g]=o[c+g]*x+o[l+g]*y;return s}let h=a*2,d=t-1;for(let y=0;y!==a;++y){let x=o[c+y],g=o[l+y],p=d*h+y*2,_=u[p],b=u[p+1],v=t*h+y*2,S=f[v],P=f[v+1],C=ym(n,e,_,S,i);s[y]=Qf(C,x,b,P,g)}return s}};function Qf(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function gm(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function ym(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Qf(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=gm(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var _n=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xi(e,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xi(t.times,Array),values:Xi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),oa(t.settings)&&(n.settings={inTangents:Xi(t.settings.inTangents,Array),outTangents:Xi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case us:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;oa(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Sp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let y=0;y!==n;++y){let x=e[u+y];if(x!==e[h+y]||x!==e[d+y]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,oa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function af(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=us;var Ri=class extends _n{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=hs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}};Qr.prototype.ValueTypeName="color";var Ci=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}};Ci.prototype.ValueTypeName="number";var Ea=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)ce.slerpFlat(s,0,o,c-a,o,c,l);return s}},Pi=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends _n{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=hs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}};Zi.prototype.ValueTypeName="vector";var to=class{constructor(t="",e=-1,n=[],i=Of){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(_m(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(_n.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let f=pm(l);l=of(l,1,f),c=of(c,1,f),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(s);if(f&&f.length>1){let u=f[1],h=i[u];h||(i[u]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function xm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return Qr;case"quaternion":return Pi;case"bool":case"boolean":return Ri;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function _m(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=xm(r.type);if(r.times===void 0){let n=[],i=[];mm(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),oa(r.settings)&&(e.settings={inTangents:Xi(r.settings.inTangents,Float32Array),outTangents:Xi(r.settings.outTangents,Float32Array)}),e}var Qn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(lf(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!lf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function lf(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Aa=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],y=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new Aa,qn=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},Cc=class extends Error{constructor(t,e){super(t),this.response=e}},gs=class extends qn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Qn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(bi[t]!==void 0){bi[t].push({onLoad:e,onProgress:n,onError:i});return}bi[t]=[],bi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=bi[t],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,y=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:y,loaded:x,total:d});for(let P=0,C=f.length;P<C;P++){let m=f[P];m.onProgress&&m.onProgress(S)}p.enqueue(v),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Cc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(y=>d.decode(y))}}}).then(c=>{Qn.add(`file:${t}`,c);let f=bi[t];delete bi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=bi[t];if(f===void 0)throw this.manager.itemError(t),c;delete bi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vs=new WeakMap,Ra=class extends qn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Qn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Vs.get(o);u===void 0&&(u=[],Vs.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Ys("img");function l(){f(),e&&e(this);let u=Vs.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Vs.delete(this),s.manager.itemEnd(t)}function c(u){f(),i&&i(u),Qn.remove(`image:${t}`);let h=Vs.get(this)||[];for(let d=0;d<h.length;d++){let y=h[d];y.onError&&y.onError(u)}Vs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var eo=class extends qn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new Pn,a=new gs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(f){i!==void 0?i(f):Zt(f);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new Pn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Be,t.wrapT=e.wrapT!==void 0?e.wrapT:Be,t.magFilter=e.magFilter!==void 0?e.magFilter:le,t.minFilter=e.minFilter!==void 0?e.minFilter:le,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=sn),e.mipmapCount===1&&(t.minFilter=le),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ys=class extends qn{constructor(t){super(t)}load(t,e,n,i){let s=new ze,o=new Ra(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},rr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var bc=new qt,cf=new J,hf=new J,or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new J,ia=new ce,Jn=new J,no=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(na,ia,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new J,uf=new Jt,ff=new Jt,ke=class extends no{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pc=class extends or{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=fs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},io=class extends rr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ic=class extends or{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends rr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},si=class extends no{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends or{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Mc=new WeakMap,ro=class extends qn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Wt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Wt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Qn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{Mc.has(o)===!0?(i&&i(Mc.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Mc.set(l,c),Qn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Qn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=-90,Gs=1,Ca=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(Hs,Gs,t,e);i.layers=this.layers,this.add(i);let s=new ke(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let o=new ke(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new ke(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new ke(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new ke(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Pa=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oh="\\[\\]\\.:\\/",vm=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",bm="[^"+oh.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",ah),wm=/(WCOD+)?/.source.replace("WCOD",bm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Em=new RegExp("^"+Mm+wm+Sm+Tm+"$"),Am=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=Em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Am.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Nc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var Dc=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function lh(r,t,e,n){let i=Rm(n);switch(e){case Qc:return r*t;case Fa:return r*t/i.components*i.byteLength;case Oa:return r*t/i.components*i.byteLength;case ts:return r*t*2/i.components*i.byteLength;case ka:return r*t*2/i.components*i.byteLength;case th:return r*t*3/i.components*i.byteLength;case He:return r*t*4/i.components*i.byteLength;case Ba:return r*t*4/i.components*i.byteLength;case co:case ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ga:return Math.max(r,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(r,8)*Math.max(t,8)/2;case Wa:case qa:case Ya:case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Xa:case po:case Ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(r/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case mo:case pl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rm(r){switch(r){case vn:case Kc:return{byteLength:1,components:1};case hr:case Zc:case Ve:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Xn:case Na:case Ke:return{byteLength:4,components:1};case $c:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Md(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Pm(r){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,f);else{u.sort((d,y)=>d.start-y.start);let h=0;for(let d=1;d<u.length;d++){let y=u[h],x=u[d];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,y=u.length;d<y;d++){let x=u[d];r.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,P0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Kg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,te={alphahash_fragment:Im,alphahash_pars_fragment:Lm,alphamap_fragment:Nm,alphamap_pars_fragment:Dm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:km,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:Vm,beginnormal_vertex:Hm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Km,color_fragment:Zm,color_pars_fragment:$m,color_pars_vertex:Jm,color_vertex:Qm,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:w0,envmap_vertex:d0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:y0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:b0,lights_pars_begin:M0,lights_toon_fragment:S0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:k0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:V0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:q0,morphnormal_vertex:X0,morphtarget_pars_vertex:Y0,morphtarget_vertex:j0,normal_fragment_begin:K0,normal_fragment_maps:Z0,normal_pars_fragment:$0,normal_pars_vertex:J0,normal_vertex:Q0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:yg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:vg,specularmap_fragment:bg,specularmap_pars_fragment:Mg,tonemapping_fragment:wg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Ng,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:kg,distance_vert:Bg,distance_frag:zg,equirect_vert:Vg,equirect_frag:Hg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:qg,meshbasic_frag:Xg,meshlambert_vert:Yg,meshlambert_frag:jg,meshmatcap_vert:Kg,meshmatcap_frag:Zg,meshnormal_vert:$g,meshnormal_frag:Jg,meshphong_vert:Qg,meshphong_frag:ty,meshphysical_vert:ey,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:oy,shadow_vert:ay,shadow_frag:ly,sprite_vert:cy,sprite_frag:hy},Dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},li={basic:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:rn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:rn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:rn([Dt.points,Dt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:rn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:rn([Dt.common,Dt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:rn([Dt.sprite,Dt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:rn([Dt.common,Dt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:rn([Dt.lights,Dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var xl={r:0,b:0,g:0},uy=new qt,wd=new Qt;wd.set(-1,0,0,0,1,0,0,0,1);function fy(r,t,e,n,i,s){let o=new Xt(0),a=i===!0?0:1,l,c,f=null,u=0,h=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let v=_.backgroundBlurriness>0;b=t.get(b,v)}return b}function y(_){let b=!1,v=d(_);v===null?g(o,a):v&&v.isColor&&(g(v,1),b=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(_,b){let v=d(b);v&&(v.isCubeTexture||v.mapping===lo)?(c===void 0&&(c=new Pe(new sr(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:bs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wd),c.material.toneMapped=ie.getTransfer(v.colorSpace)!==ye,(f!==v||u!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pe(new Ei(2,2),new Ye({name:"BackgroundMaterial",uniforms:bs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(xl,rh(r)),e.buffers.color.setClear(xl.r,xl.g,xl.b,b,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:y,addToRenderList:x,dispose:p}}function dy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(w,R,A,I,O){let U=!1,k=u(w,I,A,R);s!==k&&(s=k,c(s.object)),U=d(w,I,A,O),U&&y(w,I,A,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(w,R,A,I),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function f(w){return r.deleteVertexArray(w)}function u(w,R,A,I){let O=I.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let k=w.isInstancedMesh===!0?w.id:0,W=U[k];W===void 0&&(W={},U[k]=W);let L=W[A.id];L===void 0&&(L={},W[A.id]=L);let z=L[O];return z===void 0&&(z=h(l()),L[O]=z),z}function h(w){let R=[],A=[],I=[];for(let O=0;O<e;O++)R[O]=0,A[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:A,attributeDivisors:I,object:w,attributes:{},index:null}}function d(w,R,A,I){let O=s.attributes,U=R.attributes,k=0,W=A.getAttributes();for(let L in W)if(W[L].location>=0){let B=O[L],Z=U[L];if(Z===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function y(w,R,A,I){let O={},U=R.attributes,k=0,W=A.getAttributes();for(let L in W)if(W[L].location>=0){let B=U[L];B===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),O[L]=Z,k++}s.attributes=O,s.attributesNum=k,s.index=I}function x(){let w=s.newAttributes;for(let R=0,A=w.length;R<A;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let A=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;A[w]=1,I[w]===0&&(r.enableVertexAttribArray(w),I[w]=1),O[w]!==R&&(r.vertexAttribDivisor(w,R),O[w]=R)}function _(){let w=s.newAttributes,R=s.enabledAttributes;for(let A=0,I=R.length;A<I;A++)R[A]!==w[A]&&(r.disableVertexAttribArray(A),R[A]=0)}function b(w,R,A,I,O,U,k){k===!0?r.vertexAttribIPointer(w,R,A,O,U):r.vertexAttribPointer(w,R,A,I,O,U)}function v(w,R,A,I){x();let O=I.attributes,U=A.getAttributes(),k=R.defaultAttributeValues;for(let W in U){let L=U[W];if(L.location>=0){let z=O[W];if(z===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let B=z.normalized,Z=z.itemSize,it=t.get(z);if(it===void 0)continue;let yt=it.buffer,wt=it.type,St=it.bytesPerElement,Q=wt===r.INT||wt===r.UNSIGNED_INT||z.gpuType===Na;if(z.isInterleavedBufferAttribute){let rt=z.data,vt=rt.stride,Ct=z.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<L.locationSize;Rt++)p(L.location+Rt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<L.locationSize;Rt++)g(L.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let Rt=0;Rt<L.locationSize;Rt++)b(L.location+Rt,Z/L.locationSize,wt,B,vt*St,(Ct+Z/L.locationSize*Rt)*St,Q)}else{if(z.isInstancedBufferAttribute){for(let rt=0;rt<L.locationSize;rt++)p(L.location+rt,z.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let rt=0;rt<L.locationSize;rt++)g(L.location+rt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let rt=0;rt<L.locationSize;rt++)b(L.location+rt,Z/L.locationSize,wt,B,Z*St,Z/L.locationSize*rt*St,Q)}}else if(k!==void 0){let B=k[W];if(B!==void 0)switch(B.length){case 2:r.vertexAttrib2fv(L.location,B);break;case 3:r.vertexAttrib3fv(L.location,B);break;case 4:r.vertexAttrib4fv(L.location,B);break;default:r.vertexAttrib1fv(L.location,B)}}}}_()}function S(){M();for(let w in n){let R=n[w];for(let A in R){let I=R[A];for(let O in I){let U=I[O];for(let k in U)f(U[k].object),delete U[k];delete I[O]}}delete n[w]}}function P(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let A in R){let I=R[A];for(let O in I){let U=I[O];for(let k in U)f(U[k].object),delete U[k];delete I[O]}}delete n[w.id]}function C(w){for(let R in n){let A=n[R];for(let I in A){let O=A[I];if(O[w.id]===void 0)continue;let U=O[w.id];for(let k in U)f(U[k].object),delete U[k];delete O[w.id]}}}function m(w){for(let R in n){let A=n[R],I=w.isInstancedMesh===!0?w.id:0,O=A[I];if(O!==void 0){for(let U in O){let k=O[U];for(let W in k)f(k[W].object),delete k[W];delete O[U]}delete A[I],Object.keys(A).length===0&&delete n[R]}}}function M(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:P,releaseStatesOfObject:m,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function py(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(r.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function my(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==He&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let m=C===Ve&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vn&&C!==Ke&&!m&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),P=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:P}}function gy(r){let t=this,e=null,n=0,i=!1,s=!1,o=new zn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let y=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||y===null||y.length===0||s&&!g)s?f(null):c();else{let _=s?0:n,b=_*4,v=p.clippingState||null;l.value=v,v=f(y,h,b,d);for(let S=0;S!==b;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,y){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,y!==!0||g===null){let p=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var gr=4,yy=6,xy=20,_y=256,yo=new si,ed=new Xt,ch=null,hh=0,uh=0,fh=!1,vy=new J,Ms=new J,xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=vy}=s;ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=fh,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:le,minFilter:le,generateMipmaps:!1,type:Ve,format:He,colorSpace:Ie,depthBuffer:!1},i=nd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=by(s)),this._blurMaterial=wy(s,t,e),this._ggxMaterial=My(s,t,e)}return i}_compileMaterial(t){let e=new Pe(new nn,t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,i,s){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ed),u.toneMapping=En,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new sr,new Wn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(ed),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[b]));let S=this._cubeSize;mr(i,v*S,b>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ji||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=c*1.25,d=u*h,{_lodMax:y}=this,x=this._sizeLods[n],g=3*x*(n>y-gr?n-y+gr:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=y-e,mr(s,g,p,3*x,2*x),i.setRenderTarget(s),i.render(a,yo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=y-n,mr(t,g,p,3*x,2*x),i.setRenderTarget(t),i.render(a,yo)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,o=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,o),this._blurPass(s,t,n,n,o)}_blurPass(t,e,n,i,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[i];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let f=this._sizeLods[i],u=3*f*(i>this._lodMax-gr?i-this._lodMax+gr:0),h=4*(this._cubeSize-f);mr(e,u,h,3*f,2*f),o.setRenderTarget(e),o.render(l,yo)}};function by(r){let t=[],e=[],n=r,i=r-gr+1+yy;for(let s=0;s<i;s++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,d=3,y=new Float32Array(d*h*u),x=new Float32Array(d*h*u);for(let p=0;p<u;p++){let _=p%3*2/3-1,b=p>2?0:-1,v=[_,b,0,_+2/3,b,0,_+2/3,b+1,0,_,b,0,_+2/3,b+1,0,_,b+1,0];y.set(v,d*h*p);for(let S=0;S<h;S++){let P=f[S*2]*2-1,C=f[S*2+1]*2-1;p===0?Ms.set(1,C,P):p===1?Ms.set(-P,1,-C):p===2?Ms.set(-P,C,1):p===3?Ms.set(-1,C,-P):p===4?Ms.set(-P,-1,C):Ms.set(P,C,-1),Ms.toArray(x,(p*h+S)*d)}}let g=new nn;g.setAttribute("position",new be(y,d)),g.setAttribute("outputDirection",new be(x,d)),e.push(new Pe(g,null)),n>gr&&n--}return{lodMeshes:e,sizeLods:t}}function nd(r,t,e){let n=new en(r,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function My(r,t,e){return new Ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_y,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function wy(r,t,e){return new Ye({name:"SphericalGaussianBlur",defines:{SAMPLES:xy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function id(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function sd(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vl=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sr(5,5,5),s=new Ye({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:oi});s.uniforms.tEquirect.value=e;let o=new Pe(i,s),a=e.minFilter;return e.minFilter===sn&&(e.minFilter=le),new Ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}};function Sy(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===lr||d===Ia)if(t.has(h)){let y=t.get(h).texture;return a(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let x=new vl(y.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let d=h.mapping,y=d===lr||d===Ia,x=d===Ji||d===_s;if(y||x){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new xr(r)),g=y?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return y&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new xr(r)),g=y?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function a(h,d){return d===lr?h.mapping=Ji:d===Ia&&(h.mapping=_s),h}function l(h){let d=0,y=6;for(let x=0;x<y;x++)h[x]!==void 0&&d++;return d===y}function c(h){let d=h.target;d.removeEventListener("dispose",c);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Ty(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&cs("WebGLRenderer: "+n+" extension not supported."),i}}}function Ey(r,t,e,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let y in h.attributes)t.remove(h.attributes[y]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],r.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,y=u.attributes.position,x=0;if(y===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let b=0,v=_.length;b<v;b+=3){let S=_[b+0],P=_[b+1],C=_[b+2];h.push(S,P,P,C,C,S)}}else{let _=y.array;x=y.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let S=b+0,P=b+1,C=b+2;h.push(S,P,P,C,C,S)}}let g=new(y.count>=65535?Wr:Gr)(h,1);g.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function Ay(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){r.drawElements(n,h,s,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(r.drawElementsInstanced(n,h,s,u*o,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ry(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cy(r,t,e){let n=new WeakMap,i=new he;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let E=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),y===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Uint16Array(v*S*4*u),C=ni.toHalfFloat,m=new Vr(P,v,S,u);m.type=Ve,m.onUpdate=()=>{m.image.data=null,m.onUpdate=null},m.needsUpdate=!0;let M=b*4;for(let w=0;w<u;w++){let R=g[w],A=p[w],I=_[w],O=v*S*4*w;for(let U=0;U<R.count;U++){let k=U*M;d===!0&&(i.fromBufferAttribute(R,U),P[O+k+0]=C(i.x),P[O+k+1]=C(i.y),P[O+k+2]=C(i.z),P[O+k+3]=C(0)),y===!0&&(i.fromBufferAttribute(A,U),P[O+k+4]=C(i.x),P[O+k+5]=C(i.y),P[O+k+6]=C(i.z),P[O+k+7]=C(0)),x===!0&&(i.fromBufferAttribute(I,U),P[O+k+8]=C(i.x),P[O+k+9]=C(i.y),P[O+k+10]=i.z,P[O+k+11]=I.itemSize===4?i.w:1)}}h={count:u,texture:m,size:new Jt(v,S)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let y=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",y),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function Py(r,t,e,n,i){let s=new WeakMap;function o(c){let f=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Iy={[Vc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function Ly(r,t,e,n,i,s){let o=new en(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new nn;c.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new un([0,2,0,0,2,0],2));let f=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(c,f),h=new si(-1,1,1,-1,0,1),d=null,y=null,x=!1,g,p=null,_=[],b=!1;this.setSize=function(v,S){o.setSize(v,S),a!==null&&a.setSize(v,S),l!==null&&l.setSize(v,S);for(let P=0;P<_.length;P++){let C=_[P];C.setSize&&C.setSize(v,S)}},this.setEffects=function(v){_=v,b=_.length>0&&_[0].isRenderPass===!0;let S=o.width,P=o.height;_.length>0&&a===null&&(a=new en(S,P,{type:Ve,depthBuffer:!1,stencilBuffer:!1}),l=new en(S,P,{type:Ve,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<_.length;C++){let m=_[C];m.setSize&&m.setSize(S,P)}},this.begin=function(v,S){if(x||v.toneMapping===En&&_.length===0)return!1;if(p=S,S!==null){let P=S.width,C=S.height;(o.width!==P||o.height!==C)&&this.setSize(P,C)}return b===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=En,!0},this.hasRenderPass=function(){return b},this.end=function(v,S){v.toneMapping=g,x=!0;let P=o,C=a;for(let m=0;m<_.length;m++){let M=_[m];M.enabled!==!1&&(M.render(v,C,P,S),M.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(d!==v.outputColorSpace||y!==v.toneMapping){d=v.outputColorSpace,y=v.toneMapping,f.defines={},ie.getTransfer(d)===ye&&(f.defines.SRGB_TRANSFER="");let m=Iy[y];m&&(f.defines[m]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(p),v.render(u,h),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var Sd=new ze,mh=new Ki(1,1),Td=new Vr,Ed=new Zs,Ad=new $r,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function _r(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=rd[i];if(s===void 0&&(s=new Float32Array(i),rd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function wl(r,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ny(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Dy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function Uy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function Fy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function Oy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;cd.set(n),r.uniformMatrix2fv(this.addr,!1,cd),We(e,n)}}function ky(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ld.set(n),r.uniformMatrix3fv(this.addr,!1,ld),We(e,n)}}function By(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ad.set(n),r.uniformMatrix4fv(this.addr,!1,ad),We(e,n)}}function zy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Vy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function Hy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function Gy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function Wy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function qy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function Xy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function Yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function jy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(mh.compareFunction=e.isReversedDepthBuffer()?yl:gl,s=mh):s=Sd,e.setTexture2D(t||s,i)}function Ky(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ed,i)}function Zy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ad,i)}function $y(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Td,i)}function Jy(r){switch(r){case 5126:return Ny;case 35664:return Dy;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return ky;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}function Qy(r,t){r.uniform1fv(this.addr,t)}function tx(r,t){let e=_r(t,this.size,2);r.uniform2fv(this.addr,e)}function ex(r,t){let e=_r(t,this.size,3);r.uniform3fv(this.addr,e)}function nx(r,t){let e=_r(t,this.size,4);r.uniform4fv(this.addr,e)}function ix(r,t){let e=_r(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function sx(r,t){let e=_r(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function rx(r,t){let e=_r(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ox(r,t){r.uniform1iv(this.addr,t)}function ax(r,t){r.uniform2iv(this.addr,t)}function lx(r,t){r.uniform3iv(this.addr,t)}function cx(r,t){r.uniform4iv(this.addr,t)}function hx(r,t){r.uniform1uiv(this.addr,t)}function ux(r,t){r.uniform2uiv(this.addr,t)}function fx(r,t){r.uniform3uiv(this.addr,t)}function dx(r,t){r.uniform4uiv(this.addr,t)}function px(r,t,e){let n=this.cache,i=t.length,s=wl(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=mh:o=Sd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function mx(r,t,e){let n=this.cache,i=t.length,s=wl(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ed,s[o])}function gx(r,t,e){let n=this.cache,i=t.length,s=wl(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ad,s[o])}function yx(r,t,e){let n=this.cache,i=t.length,s=wl(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Td,s[o])}function xx(r){switch(r){case 5126:return Qy;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return yx}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jy(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function hd(r,t){r.seq.push(t),r.map[t.id]=t}function _x(r,t,e){let n=r.name,i=n.length;for(dh.lastIndex=0;;){let s=dh.exec(n),o=dh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){hd(e,c===void 0?new gh(a,r,t):new yh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new xh(a),hd(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);_x(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ud(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var vx=37297,bx=0;function Mx(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fd=new Qt;function wx(r){ie._getMatrix(fd,ie.workingColorSpace,r);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Br:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function dd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Mx(r.getShaderSource(t),a)}else return s}function Sx(r,t){let e=wx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Tx={[Vc]:"Linear",[Hc]:"Reinhard",[Gc]:"Cineon",[Wc]:"ACESFilmic",[Xc]:"AgX",[Yc]:"Neutral",[qc]:"Custom"};function Ex(r,t){let e=Tx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new J;function Ax(){ie.getLuminanceCoefficients(_l);let r=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Cx(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function _o(r){return r!==""}function pd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(r){return r.replace(Ix,Nx)}var Lx=new Map;function Nx(r,t){let e=te[t];if(e===void 0){let n=Lx.get(t);if(n!==void 0)e=te[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return _h(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(r){return r.replace(Dx,Ux)}function Ux(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function yd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Fx={[oo]:"SHADOWMAP_TYPE_PCF",[$i]:"SHADOWMAP_TYPE_VSM"};function Ox(r){return Fx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[Ji]:"ENVMAP_TYPE_CUBE",[_s]:"ENVMAP_TYPE_CUBE",[lo]:"ENVMAP_TYPE_CUBE_UV"};function Bx(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":kx[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var zx={[_s]:"ENVMAP_MODE_REFRACTION"};function Vx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function Gx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[r.combine]||"ENVMAP_BLENDING_NONE"}function Wx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qx(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ox(e),c=Bx(e),f=Vx(e),u=Gx(e),h=Wx(e),d=Rx(e),y=Cx(s),x=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(_o).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(g=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?te.tonemapping_pars_fragment:"",e.toneMapping!==En?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=_h(o),o=pd(o,e),o=md(o,e),a=_h(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+o,v=_+p+a,S=ud(i,i.VERTEX_SHADER,b),P=ud(i,i.FRAGMENT_SHADER,v);i.attachShader(x,S),i.attachShader(x,P),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(w){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",A=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(P)||"",O=R.trim(),U=A.trim(),k=I.trim(),W=!0,L=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,S,P);else{let z=dd(i,S,"vertex"),B=dd(i,P,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+z+`
`+B)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(U===""||k==="")&&(L=!1);L&&(w.diagnostics={runnable:W,programLog:O,vertexShader:{log:U,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(S),i.deleteShader(P),m=new yr(i,x),M=Px(i,x)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,vx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=P,this}var Xx=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function Yx(r){return r===ts||r===po||r===mo}function jx(r,t,e,n,i,s){let o=new Hr,a=new vh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,M,E,w,R,A){let I=w.fog,O=R.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=t.get(m.envMap||U,k),L=W&&W.mapping===lo?W.image.height:null,z=d[m.type];m.precision!==null&&(h=n.getMaxPrecision(m.precision),h!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",h,"instead."));let B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=B!==void 0?B.length:0,it=0;O.morphAttributes.position!==void 0&&(it=1),O.morphAttributes.normal!==void 0&&(it=2),O.morphAttributes.color!==void 0&&(it=3);let yt,wt,St,Q;if(z){let Se=li[z];yt=Se.vertexShader,wt=Se.fragmentShader}else{yt=m.vertexShader,wt=m.fragmentShader;let Se=a.getVertexShaderStage(m),me=a.getFragmentShaderStage(m);a.update(m,Se,me),St=Se.id,Q=me.id}let rt=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Ct=R.isInstancedMesh===!0,Rt=R.isBatchedMesh===!0,dt=!!m.map,pt=!!m.matcap,mt=!!W,V=!!m.aoMap,X=!!m.lightMap,K=!!m.bumpMap&&m.wireframe===!1,G=!!m.normalMap,st=!!m.displacementMap,j=!!m.emissiveMap,at=!!m.metalnessMap,Y=!!m.roughnessMap,D=m.anisotropy>0,ct=m.clearcoat>0,xt=m.dispersion>0,N=m.retroreflectivity>0,T=m.iridescence>0,q=m.sheen>0,$=m.transmission>0,H=D&&!!m.anisotropyMap,ot=ct&&!!m.clearcoatMap,ft=ct&&!!m.clearcoatNormalMap,nt=ct&&!!m.clearcoatRoughnessMap,lt=T&&!!m.iridescenceMap,_t=T&&!!m.iridescenceThicknessMap,bt=q&&!!m.sheenColorMap,Tt=q&&!!m.sheenRoughnessMap,Et=!!m.specularMap,Pt=!!m.specularColorMap,Nt=!!m.specularIntensityMap,jt=$&&!!m.transmissionMap,tt=$&&!!m.thicknessMap,It=!!m.gradientMap,Mt=!!m.alphaMap,Lt=m.alphaTest>0,Ft=!!m.alphaHash,At=!!m.extensions,Yt=En;m.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Yt=r.toneMapping);let Ht={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:yt,fragmentShader:wt,defines:m.defines,customVertexShaderID:St,customFragmentShaderID:Q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:h,batching:Rt,batchingColor:Rt&&R._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&R.instanceColor!==null,instancingMorph:Ct&&R.morphTexture!==null,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:dt,matcap:pt,envMap:mt,envMapMode:mt&&W.mapping,envMapCubeUVHeight:L,aoMap:V,lightMap:X,bumpMap:K,normalMap:G,displacementMap:st,emissiveMap:j,normalMapObjectSpace:G&&m.normalMapType===Bf,normalMapTangentSpace:G&&m.normalMapType===ml,packedNormalMap:G&&m.normalMapType===ml&&Yx(m.normalMap.format),metalnessMap:at,roughnessMap:Y,anisotropy:D,anisotropyMap:H,clearcoat:ct,clearcoatMap:ot,clearcoatNormalMap:ft,clearcoatRoughnessMap:nt,dispersion:xt,retroreflection:N,iridescence:T,iridescenceMap:lt,iridescenceThicknessMap:_t,sheen:q,sheenColorMap:bt,sheenRoughnessMap:Tt,specularMap:Et,specularColorMap:Pt,specularIntensityMap:Nt,transmission:$,transmissionMap:jt,thicknessMap:tt,gradientMap:It,opaque:m.transparent===!1&&m.blending===ar&&m.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:Ft,combine:m.combine,mapUv:dt&&y(m.map.channel),aoMapUv:V&&y(m.aoMap.channel),lightMapUv:X&&y(m.lightMap.channel),bumpMapUv:K&&y(m.bumpMap.channel),normalMapUv:G&&y(m.normalMap.channel),displacementMapUv:st&&y(m.displacementMap.channel),emissiveMapUv:j&&y(m.emissiveMap.channel),metalnessMapUv:at&&y(m.metalnessMap.channel),roughnessMapUv:Y&&y(m.roughnessMap.channel),anisotropyMapUv:H&&y(m.anisotropyMap.channel),clearcoatMapUv:ot&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:ft&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&y(m.sheenRoughnessMap.channel),specularMapUv:Et&&y(m.specularMap.channel),specularColorMapUv:Pt&&y(m.specularColorMap.channel),specularIntensityMapUv:Nt&&y(m.specularIntensityMap.channel),transmissionMapUv:jt&&y(m.transmissionMap.channel),thicknessMapUv:tt&&y(m.thicknessMap.channel),alphaMapUv:Mt&&y(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(G||D),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(dt||Mt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&G===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:A.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:Yt,decodeVideoTexture:dt&&m.map.isVideoTexture===!0&&ie.getTransfer(m.map.colorSpace)===ye,decodeVideoTextureEmissive:j&&m.emissiveMap.isVideoTexture===!0&&ie.getTransfer(m.emissiveMap.colorSpace)===ye,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:At&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&m.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function g(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)M.push(E),M.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(p(M,m),_(M,m),M.push(r.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapCubeUVHeight),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.morphAttributeCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function _(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let M=d[m.type],E;if(M){let w=li[M];E=Jf.clone(w.uniforms)}else E=m.uniforms;return E}function v(m,M){let E=f.get(M);return E!==void 0?++E.usedTimes:(E=new qx(r,M,m,i),c.push(E),f.set(M,E)),E}function S(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function P(m){a.remove(m)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:v,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:C}}function Kx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Zx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function xd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function _d(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,y,x,g,p){let _=r[t];return _===void 0?(_={id:h.id,object:h,geometry:d,material:y,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},r[t]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=y,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=p),t++,_}function l(h,d,y,x,g,p,_){_.reversedDepth===!0&&(g=-g);let b=a(h,d,y,x,g,p);y.transmission>0?n.push(b):y.transparent===!0?i.push(b):e.push(b)}function c(h,d,y,x,g,p){let _=a(h,d,y,x,g,p);y.transmission>0?n.unshift(_):y.transparent===!0?i.unshift(_):e.unshift(_)}function f(h,d){e.length>1&&e.sort(h||Zx),n.length>1&&n.sort(d||xd),i.length>1&&i.sort(d||xd)}function u(){for(let h=t,d=r.length;h<d;h++){let y=r[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:f}}function $x(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new _d,r.set(n,[o])):i>=s.length?(o=new _d,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Jx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Xt};break;case"SpotLight":e={position:new J,direction:new J,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=e,e}}}function Qx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var t_=0;function e_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function n_(r){let t=new Jx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let i=new J,s=new qt,o=new qt;function a(c){let f=0,u=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,y=0,x=0,g=0,p=0,_=0,b=0,v=0,S=0,P=0,C=0,m=0,M=0,E=0;c.sort(e_);for(let R=0,A=c.length;R<A;R++){let I=c[R],O=I.color,U=I.intensity,k=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ts?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=O.r*U,u+=O.g*U,h+=O.b*U;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],U);E++}else if(I.isSunLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,B=e.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[y]=B,n.sunShadowMap[y]=W;let Z=z.getViewportCount();for(let it=0;it<Z;it++)n.sunShadowMatrix[x+it]=z.getMatrix(it),n.sunShadowCascade[x+it]=z._cascadeData[it];x+=Z,y++}n.sun[d]=L,d++}else if(I.isDirectionalLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,B=e.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=I.shadow.matrix,S++}n.directional[g]=L,g++}else if(I.isSpotLight){let L=t.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(O).multiplyScalar(U),L.distance=k,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[_]=L;let z=I.shadow;if(I.map&&(n.spotLightMap[m]=I.map,m++,z.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[_]=z.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=W,C++}_++}else if(I.isRectAreaLight){let L=t.get(I);L.color.copy(O).multiplyScalar(U),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=L,b++}else if(I.isPointLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let z=I.shadow,B=e.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,P++}n.point[p]=L,p++}else if(I.isHemisphereLight){let L=t.get(I);L.skyColor.copy(I.color).multiplyScalar(U),L.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[v]=L,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==v||w.numSunShadows!==y||w.numDirectionalShadows!==S||w.numPointShadows!==P||w.numSpotShadows!==C||w.numSpotMaps!==m||w.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=v,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+m-M,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,w.sunLength=d,w.directionalLength=g,w.pointLength=p,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=v,w.numSunShadows=y,w.numDirectionalShadows=S,w.numPointShadows=P,w.numSpotShadows=C,w.numSpotMaps=m,w.numLightProbes=E,n.version=t_++)}function l(c,f){let u=0,h=0,d=0,y=0,x=0,g=0,p=f.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),h++}else if(v.isSpotLight){let S=n.spot[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),y++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function vd(r){let t=new n_(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function i_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new vd(r),t.set(i,[a])):s>=o.length?(a=new vd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,o_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],a_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],bd=new qt,xo=new J,ph=new J;function l_(r,t,e){let n=new er,i=new Jt,s=new Jt,o=new he,a=new va,l=new ba,c={},f=e.maxTextureSize,u={[ri]:pn,[pn]:ri,[mn]:mn},h=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let y=new nn;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(y,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let p=this.type;this.render=function(P,C,m){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;this.type===mf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let M=r.getRenderTarget(),E=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),R=r.state;R.setBlending(oi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=p!==this.type;A&&C.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=P.length;I<O;I++){let U=P[I],k=U.shadow;if(k===void 0){Wt("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let W=k.getFrameExtents();i.multiply(W),s.copy(k.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/W.x),i.x=s.x*W.x,k.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/W.y),i.y=s.y*W.y,k.mapSize.y=s.y));let L=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=L,k.map===null||A===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$i){if(U.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(i.x,i.y,{format:ts,type:Ve,minFilter:le,magFilter:le,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new Ki(i.x,i.y,Ke),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=ti,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else U.isPointLight?(k.map=new vl(i.x),k.map.depthTexture=new xa(i.x,Xn)):(k.map=new en(i.x,i.y),k.map.depthTexture=new Ki(i.x,i.y,Xn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=ti,this.type===oo?(k.map.depthTexture.compareFunction=L?yl:gl,k.map.depthTexture.minFilter=le,k.map.depthTexture.magFilter=le):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,m);for(let B=0;B<z;B++){let Z=k.getCamera(B);if(U.isPointLight){let it=k.camera,yt=k.matrix,wt=U.distance||it.far;wt!==it.far&&(it.far=wt,it.updateProjectionMatrix()),xo.setFromMatrixPosition(U.matrixWorld),it.position.copy(xo),ph.copy(it.position),ph.add(o_[B]),it.up.copy(a_[B]),it.lookAt(ph),it.updateMatrixWorld(),yt.makeTranslation(-xo.x,-xo.y,-xo.z),bd.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bd,it.coordinateSystem,it.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,B),r.clear();else{B===0&&(r.setRenderTarget(k.map),r.clear());let it=k.getViewport(B);o.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),R.viewport(o)}n=k.getFrustum(B),v(C,m,Z,U,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&_(k,m),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,E,w)};function _(P,C){let m=t.update(x);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new en(i.x,i.y,{format:ts,type:Ve}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),h.uniforms.shadow_pass.value=P.map.depthTexture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(C,null,m,h,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(C,null,m,d,x,null)}function b(P,C,m,M){let E=null,w=m.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)E=w;else if(E=m.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=E.uuid,A=C.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let O=I[A];O===void 0&&(O=E.clone(),I[A]=O,C.addEventListener("dispose",S)),E=O}if(E.visible=C.visible,E.wireframe=C.wireframe,M===$i?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:u[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,m.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=r.properties.get(E);R.light=m}return E}function v(P,C,m,M,E){if(P.visible===!1)return;if(P.layers.test(C.layers)&&P.layers.test(m.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&E===$i)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,P.matrixWorld);let A=t.update(P),I=P.material;if(Array.isArray(I)){let O=A.groups;for(let U=0,k=O.length;U<k;U++){let W=O[U],L=I[W.materialIndex];if(L&&L.visible){let z=b(P,L,M,E);P.onBeforeShadow(r,P,C,m,A,z,W),r.renderBufferDirect(m,null,A,z,P,W),P.onAfterShadow(r,P,C,m,A,z,W)}}}else if(I.visible){let O=b(P,I,M,E);P.onBeforeShadow(r,P,C,m,A,O,null),r.renderBufferDirect(m,null,A,O,P,null),P.onAfterShadow(r,P,C,m,A,O,null)}}let R=P.children;for(let A=0,I=R.length;A<I;A++)v(R[A],C,m,M,E)}function S(P){P.target.removeEventListener("dispose",S);for(let m in c){let M=c[m],E=P.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function c_(r,t){function e(){let tt=!1,It=new he,Mt=null,Lt=new he(0,0,0,0);return{setMask:function(Ft){Mt!==Ft&&!tt&&(r.colorMask(Ft,Ft,Ft,Ft),Mt=Ft)},setLocked:function(Ft){tt=Ft},setClear:function(Ft,At,Yt,Ht,Se){Se===!0&&(Ft*=Ht,At*=Ht,Yt*=Ht),It.set(Ft,At,Yt,Ht),Lt.equals(It)===!1&&(r.clearColor(Ft,At,Yt,Ht),Lt.copy(It))},reset:function(){tt=!1,Mt=null,Lt.set(-1,0,0,0)}}}function n(){let tt=!1,It=!1,Mt=null,Lt=null,Ft=null;return{setReversed:function(At){if(It!==At){let Yt=t.get("EXT_clip_control");At?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),It=At;let Ht=Ft;Ft=null,this.setClear(Ht)}},getReversed:function(){return It},setTest:function(At){At?rt(r.DEPTH_TEST):vt(r.DEPTH_TEST)},setMask:function(At){Mt!==At&&!tt&&(r.depthMask(At),Mt=At)},setFunc:function(At){if(It&&(At=Zf[At]),Lt!==At){switch(At){case aa:r.depthFunc(r.NEVER);break;case la:r.depthFunc(r.ALWAYS);break;case ca:r.depthFunc(r.LESS);break;case qs:r.depthFunc(r.LEQUAL);break;case ha:r.depthFunc(r.EQUAL);break;case ua:r.depthFunc(r.GEQUAL);break;case fa:r.depthFunc(r.GREATER);break;case da:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Lt=At}},setLocked:function(At){tt=At},setClear:function(At){Ft!==At&&(Ft=At,It&&(At=1-At),r.clearDepth(At))},reset:function(){tt=!1,Mt=null,Lt=null,Ft=null,It=!1}}}function i(){let tt=!1,It=null,Mt=null,Lt=null,Ft=null,At=null,Yt=null,Ht=null,Se=null;return{setTest:function(me){tt||(me?rt(r.STENCIL_TEST):vt(r.STENCIL_TEST))},setMask:function(me){It!==me&&!tt&&(r.stencilMask(me),It=me)},setFunc:function(me,Fn,Zn){(Mt!==me||Lt!==Fn||Ft!==Zn)&&(r.stencilFunc(me,Fn,Zn),Mt=me,Lt=Fn,Ft=Zn)},setOp:function(me,Fn,Zn){(At!==me||Yt!==Fn||Ht!==Zn)&&(r.stencilOp(me,Fn,Zn),At=me,Yt=Fn,Ht=Zn)},setLocked:function(me){tt=me},setClear:function(me){Se!==me&&(r.clearStencil(me),Se=me)},reset:function(){tt=!1,It=null,Mt=null,Lt=null,Ft=null,At=null,Yt=null,Ht=null,Se=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,y=[],x=null,g=!1,p=null,_=null,b=null,v=null,S=null,P=null,C=null,m=new Xt(0,0,0),M=0,E=!1,w=null,R=null,A=null,I=null,O=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,L=r.getParameter(r.VERSION);L.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(L)[1]),k=W>=1):L.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),k=W>=2);let z=null,B={},Z=r.getParameter(r.SCISSOR_BOX),it=r.getParameter(r.VIEWPORT),yt=new he().fromArray(Z),wt=new he().fromArray(it);function St(tt,It,Mt,Lt){let Ft=new Uint8Array(4),At=r.createTexture();r.bindTexture(tt,At),r.texParameteri(tt,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(tt,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Yt=0;Yt<Mt;Yt++)tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?r.texImage3D(It,0,r.RGBA,1,1,Lt,0,r.RGBA,r.UNSIGNED_BYTE,Ft):r.texImage2D(It+Yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ft);return At}let Q={};Q[r.TEXTURE_2D]=St(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=St(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=St(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=St(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(r.DEPTH_TEST),o.setFunc(qs),K(!1),G(Uc),rt(r.CULL_FACE),V(oi);function rt(tt){f[tt]!==!0&&(r.enable(tt),f[tt]=!0)}function vt(tt){f[tt]!==!1&&(r.disable(tt),f[tt]=!1)}function Ct(tt,It){return h[tt]!==It?(r.bindFramebuffer(tt,It),h[tt]=It,tt===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=It),tt===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=It),!0):!1}function Rt(tt,It){let Mt=y,Lt=!1;if(tt){Mt=d.get(It),Mt===void 0&&(Mt=[],d.set(It,Mt));let Ft=tt.textures;if(Mt.length!==Ft.length||Mt[0]!==r.COLOR_ATTACHMENT0){for(let At=0,Yt=Ft.length;At<Yt;At++)Mt[At]=r.COLOR_ATTACHMENT0+At;Mt.length=Ft.length,Lt=!0}}else Mt[0]!==r.BACK&&(Mt[0]=r.BACK,Lt=!0);Lt&&r.drawBuffers(Mt)}function dt(tt){return x!==tt?(r.useProgram(tt),x=tt,!0):!1}let pt={[xs]:r.FUNC_ADD,[yf]:r.FUNC_SUBTRACT,[xf]:r.FUNC_REVERSE_SUBTRACT};pt[_f]=r.MIN,pt[vf]=r.MAX;let mt={[bf]:r.ZERO,[Mf]:r.ONE,[wf]:r.SRC_COLOR,[kc]:r.SRC_ALPHA,[Cf]:r.SRC_ALPHA_SATURATE,[Af]:r.DST_COLOR,[Tf]:r.DST_ALPHA,[Sf]:r.ONE_MINUS_SRC_COLOR,[Bc]:r.ONE_MINUS_SRC_ALPHA,[Rf]:r.ONE_MINUS_DST_COLOR,[Ef]:r.ONE_MINUS_DST_ALPHA,[Pf]:r.CONSTANT_COLOR,[If]:r.ONE_MINUS_CONSTANT_COLOR,[Lf]:r.CONSTANT_ALPHA,[Nf]:r.ONE_MINUS_CONSTANT_ALPHA};function V(tt,It,Mt,Lt,Ft,At,Yt,Ht,Se,me){if(tt===oi){g===!0&&(vt(r.BLEND),g=!1);return}if(g===!1&&(rt(r.BLEND),g=!0),tt!==gf){if(tt!==p||me!==E){if((_!==xs||S!==xs)&&(r.blendEquation(r.FUNC_ADD),_=xs,S=xs),me)switch(tt){case ar:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ao:r.blendFunc(r.ONE,r.ONE);break;case Fc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",tt);break}else switch(tt){case ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ao:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Fc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",tt);break}b=null,v=null,P=null,C=null,m.set(0,0,0),M=0,p=tt,E=me}return}Ft=Ft||It,At=At||Mt,Yt=Yt||Lt,(It!==_||Ft!==S)&&(r.blendEquationSeparate(pt[It],pt[Ft]),_=It,S=Ft),(Mt!==b||Lt!==v||At!==P||Yt!==C)&&(r.blendFuncSeparate(mt[Mt],mt[Lt],mt[At],mt[Yt]),b=Mt,v=Lt,P=At,C=Yt),(Ht.equals(m)===!1||Se!==M)&&(r.blendColor(Ht.r,Ht.g,Ht.b,Se),m.copy(Ht),M=Se),p=tt,E=!1}function X(tt,It){tt.side===mn?vt(r.CULL_FACE):rt(r.CULL_FACE);let Mt=tt.side===pn;It&&(Mt=!Mt),K(Mt),tt.blending===ar&&tt.transparent===!1?V(oi):V(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),s.setMask(tt.colorWrite);let Lt=tt.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),j(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?rt(r.SAMPLE_ALPHA_TO_COVERAGE):vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function K(tt){w!==tt&&(tt?r.frontFace(r.CW):r.frontFace(r.CCW),w=tt)}function G(tt){tt!==df?(rt(r.CULL_FACE),tt!==R&&(tt===Uc?r.cullFace(r.BACK):tt===pf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):vt(r.CULL_FACE),R=tt}function st(tt){tt!==A&&(k&&r.lineWidth(tt),A=tt)}function j(tt,It,Mt){tt?(rt(r.POLYGON_OFFSET_FILL),(I!==It||O!==Mt)&&(I=It,O=Mt,o.getReversed()&&(It=-It),r.polygonOffset(It,Mt))):vt(r.POLYGON_OFFSET_FILL)}function at(tt){tt?rt(r.SCISSOR_TEST):vt(r.SCISSOR_TEST)}function Y(tt){tt===void 0&&(tt=r.TEXTURE0+U-1),z!==tt&&(r.activeTexture(tt),z=tt)}function D(tt,It,Mt){Mt===void 0&&(z===null?Mt=r.TEXTURE0+U-1:Mt=z);let Lt=B[Mt];Lt===void 0&&(Lt={type:void 0,texture:void 0},B[Mt]=Lt),(Lt.type!==tt||Lt.texture!==It)&&(z!==Mt&&(r.activeTexture(Mt),z=Mt),r.bindTexture(tt,It||Q[tt]),Lt.type=tt,Lt.texture=It)}function ct(){let tt=B[z];tt!==void 0&&tt.type!==void 0&&(r.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function xt(){try{r.compressedTexImage2D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function N(){try{r.compressedTexImage3D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function T(){try{r.texSubImage2D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function q(){try{r.texSubImage3D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function H(){try{r.compressedTexSubImage3D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function ot(){try{r.texStorage2D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function ft(){try{r.texStorage3D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function nt(){try{r.texImage2D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function lt(){try{r.texImage3D(...arguments)}catch(tt){Zt("WebGLState:",tt)}}function _t(tt){return u[tt]!==void 0?u[tt]:r.getParameter(tt)}function bt(tt,It){u[tt]!==It&&(r.pixelStorei(tt,It),u[tt]=It)}function Tt(tt){yt.equals(tt)===!1&&(r.scissor(tt.x,tt.y,tt.z,tt.w),yt.copy(tt))}function Et(tt){wt.equals(tt)===!1&&(r.viewport(tt.x,tt.y,tt.z,tt.w),wt.copy(tt))}function Pt(tt,It){let Mt=c.get(It);Mt===void 0&&(Mt=new WeakMap,c.set(It,Mt));let Lt=Mt.get(tt);Lt===void 0&&(Lt=r.getUniformBlockIndex(It,tt.name),Mt.set(tt,Lt))}function Nt(tt,It){let Lt=c.get(It).get(tt);l.get(It)!==Lt&&(r.uniformBlockBinding(It,Lt,tt.__bindingPointIndex),l.set(It,Lt))}function jt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},u={},z=null,B={},h={},d=new WeakMap,y=[],x=null,g=!1,p=null,_=null,b=null,v=null,S=null,P=null,C=null,m=new Xt(0,0,0),M=0,E=!1,w=null,R=null,A=null,I=null,O=null,yt.set(0,0,r.canvas.width,r.canvas.height),wt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:vt,bindFramebuffer:Ct,drawBuffers:Rt,useProgram:dt,setBlending:V,setMaterial:X,setFlipSided:K,setCullFace:G,setLineWidth:st,setPolygonOffset:j,setScissorTest:at,activeTexture:Y,bindTexture:D,unbindTexture:ct,compressedTexImage2D:xt,compressedTexImage3D:N,texImage2D:nt,texImage3D:lt,pixelStorei:bt,getParameter:_t,updateUBOMapping:Pt,uniformBlockBinding:Nt,texStorage2D:ot,texStorage3D:ft,texSubImage2D:T,texSubImage3D:q,compressedTexSubImage2D:$,compressedTexSubImage3D:H,scissor:Tt,viewport:Et,reset:jt}}function h_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,u=new Set,h,d=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return y?new OffscreenCanvas(N,T):Ys("canvas")}function g(N,T,q){let $=1,H=xt(N);if((H.width>q||H.height>q)&&($=q/Math.max(H.width,H.height)),$<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor($*H.width),ft=Math.floor($*H.height);h===void 0&&(h=x(ot,ft));let nt=T?x(ot,ft):h;return nt.width=ot,nt.height=ft,nt.getContext("2d").drawImage(N,0,0,ot,ft),Wt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+ot+"x"+ft+")."),nt}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),N;return N}function p(N){return N.generateMipmaps}function _(N){r.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(N,T,q,$,H,ot=!1){if(N!==null){if(r[N]!==void 0)return r[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft;$&&(ft=t.get("EXT_texture_norm16"),ft||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===r.RED&&(q===r.FLOAT&&(nt=r.R32F),q===r.HALF_FLOAT&&(nt=r.R16F),q===r.UNSIGNED_BYTE&&(nt=r.R8),q===r.UNSIGNED_SHORT&&ft&&(nt=ft.R16_EXT),q===r.SHORT&&ft&&(nt=ft.R16_SNORM_EXT)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.R8UI),q===r.UNSIGNED_SHORT&&(nt=r.R16UI),q===r.UNSIGNED_INT&&(nt=r.R32UI),q===r.BYTE&&(nt=r.R8I),q===r.SHORT&&(nt=r.R16I),q===r.INT&&(nt=r.R32I)),T===r.RG&&(q===r.FLOAT&&(nt=r.RG32F),q===r.HALF_FLOAT&&(nt=r.RG16F),q===r.UNSIGNED_BYTE&&(nt=r.RG8),q===r.UNSIGNED_SHORT&&ft&&(nt=ft.RG16_EXT),q===r.SHORT&&ft&&(nt=ft.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RG8UI),q===r.UNSIGNED_SHORT&&(nt=r.RG16UI),q===r.UNSIGNED_INT&&(nt=r.RG32UI),q===r.BYTE&&(nt=r.RG8I),q===r.SHORT&&(nt=r.RG16I),q===r.INT&&(nt=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),q===r.UNSIGNED_INT&&(nt=r.RGB32UI),q===r.BYTE&&(nt=r.RGB8I),q===r.SHORT&&(nt=r.RGB16I),q===r.INT&&(nt=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),q===r.UNSIGNED_INT&&(nt=r.RGBA32UI),q===r.BYTE&&(nt=r.RGBA8I),q===r.SHORT&&(nt=r.RGBA16I),q===r.INT&&(nt=r.RGBA32I)),T===r.RGB&&(q===r.UNSIGNED_SHORT&&ft&&(nt=ft.RGB16_EXT),q===r.SHORT&&ft&&(nt=ft.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),T===r.RGBA){let lt=ot?Br:ie.getTransfer(H);q===r.FLOAT&&(nt=r.RGBA32F),q===r.HALF_FLOAT&&(nt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(nt=lt===ye?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&ft&&(nt=ft.RGBA16_EXT),q===r.SHORT&&ft&&(nt=ft.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(N,T){let q;return N?T===null||T===Xn||T===ur?q=r.DEPTH24_STENCIL8:T===Ke?q=r.DEPTH32F_STENCIL8:T===hr&&(q=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xn||T===ur?q=r.DEPTH_COMPONENT24:T===Ke?q=r.DEPTH_COMPONENT32F:T===hr&&(q=r.DEPTH_COMPONENT16),q}function P(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==De&&N.minFilter!==le?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function C(N){let T=N.target;T.removeEventListener("dispose",C),M(T),T.isVideoTexture&&f.delete(T),T.isHTMLTexture&&u.delete(T)}function m(N){let T=N.target;T.removeEventListener("dispose",m),w(T)}function M(N){let T=n.get(N);if(T.__webglInit===void 0)return;let q=N.source,$=d.get(q);if($){let H=$[T.__cacheKey];H.usedTimes--,H.usedTimes===0&&E(N),Object.keys($).length===0&&d.delete(q)}n.remove(N)}function E(N){let T=n.get(N);r.deleteTexture(T.__webglTexture);let q=N.source,$=d.get(q);delete $[T.__cacheKey],o.memory.textures--}function w(N){let T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let H=0;H<T.__webglFramebuffer[$].length;H++)r.deleteFramebuffer(T.__webglFramebuffer[$][H]);else r.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)r.deleteFramebuffer(T.__webglFramebuffer[$]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=N.textures;for(let $=0,H=q.length;$<H;$++){let ot=n.get(q[$]);ot.__webglTexture&&(r.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(q[$])}n.remove(N)}let R=0;function A(){R=0}function I(){return R}function O(N){R=N}function U(){let N=R;return N>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),R+=1,N}function k(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function W(N,T){let q=n.get(N);if(N.isVideoTexture&&D(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let $=N.image;if($===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,N,T);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function L(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){vt(q,N,T);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function z(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){vt(q,N,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function B(N,T){let q=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&q.__version!==N.version){Ct(q,N,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let Z={[fn]:r.REPEAT,[Be]:r.CLAMP_TO_EDGE,[ji]:r.MIRRORED_REPEAT},it={[De]:r.NEAREST,[La]:r.NEAREST_MIPMAP_NEAREST,[vs]:r.NEAREST_MIPMAP_LINEAR,[le]:r.LINEAR,[cr]:r.LINEAR_MIPMAP_NEAREST,[sn]:r.LINEAR_MIPMAP_LINEAR},yt={[Vf]:r.NEVER,[Xf]:r.ALWAYS,[Hf]:r.LESS,[gl]:r.LEQUAL,[Gf]:r.EQUAL,[yl]:r.GEQUAL,[Wf]:r.GREATER,[qf]:r.NOTEQUAL};function wt(N,T){if(T.type===Ke&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===le||T.magFilter===cr||T.magFilter===vs||T.magFilter===sn||T.minFilter===le||T.minFilter===cr||T.minFilter===vs||T.minFilter===sn)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,Z[T.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Z[T.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Z[T.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,it[T.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==vs&&T.minFilter!==sn||T.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(N,T){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",C));let $=T.source,H=d.get($);H===void 0&&(H={},d.set($,H));let ot=k(T);if(ot!==N.__cacheKey){H[ot]===void 0&&(H[ot]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),H[ot].usedTimes++;let ft=H[N.__cacheKey];ft!==void 0&&(H[N.__cacheKey].usedTimes--,ft.usedTimes===0&&E(T)),N.__cacheKey=ot,N.__webglTexture=H[ot].texture}return q}function Q(N,T,q){return Math.floor(Math.floor(N/q)/T)}function rt(N,T,q,$){let ot=N.updateRanges;if(ot.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,q,$,T.data);else{ot.sort((bt,Tt)=>bt.start-Tt.start);let ft=0;for(let bt=1;bt<ot.length;bt++){let Tt=ot[ft],Et=ot[bt],Pt=Tt.start+Tt.count,Nt=Q(Et.start,T.width,4),jt=Q(Tt.start,T.width,4);Et.start<=Pt+1&&Nt===jt&&Q(Et.start+Et.count-1,T.width,4)===Nt?Tt.count=Math.max(Tt.count,Et.start+Et.count-Tt.start):(++ft,ot[ft]=Et)}ot.length=ft+1;let nt=e.getParameter(r.UNPACK_ROW_LENGTH),lt=e.getParameter(r.UNPACK_SKIP_PIXELS),_t=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let bt=0,Tt=ot.length;bt<Tt;bt++){let Et=ot[bt],Pt=Math.floor(Et.start/4),Nt=Math.ceil(Et.count/4),jt=Pt%T.width,tt=Math.floor(Pt/T.width),It=Nt,Mt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(r.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(r.TEXTURE_2D,0,jt,tt,It,Mt,q,$,T.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t)}}function vt(N,T,q){let $=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=r.TEXTURE_3D);let H=St(N,T),ot=T.source;e.bindTexture($,N.__webglTexture,r.TEXTURE0+q);let ft=n.get(ot);if(ot.version!==ft.__version||H===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=ie.getPrimaries(ie.workingColorSpace),Lt=T.colorSpace===Yn?null:ie.getPrimaries(T.colorSpace),Ft=T.colorSpace===Yn||Mt===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=g(T.image,!1,i.maxTextureSize);lt=ct(T,lt);let _t=s.convert(T.format,T.colorSpace),bt=s.convert(T.type),Tt=v(T.internalFormat,_t,bt,T.normalized,T.colorSpace,T.isVideoTexture);wt($,T);let Et,Pt=T.mipmaps,Nt=T.isVideoTexture!==!0,jt=ft.__version===void 0||H===!0,tt=ot.dataReady,It=P(T,lt);if(T.isDepthTexture)Tt=S(T.format===Qi,T.type),jt&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,Tt,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Tt,lt.width,lt.height,0,_t,bt,null));else if(T.isDataTexture)if(Pt.length>0){Nt&&jt&&e.texStorage2D(r.TEXTURE_2D,It,Tt,Pt[0].width,Pt[0].height);for(let Mt=0,Lt=Pt.length;Mt<Lt;Mt++)Et=Pt[Mt],Nt?tt&&e.texSubImage2D(r.TEXTURE_2D,Mt,0,0,Et.width,Et.height,_t,bt,Et.data):e.texImage2D(r.TEXTURE_2D,Mt,Tt,Et.width,Et.height,0,_t,bt,Et.data);T.generateMipmaps=!1}else Nt?(jt&&e.texStorage2D(r.TEXTURE_2D,It,Tt,lt.width,lt.height),tt&&rt(T,lt,_t,bt)):e.texImage2D(r.TEXTURE_2D,0,Tt,lt.width,lt.height,0,_t,bt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Nt&&jt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Tt,Pt[0].width,Pt[0].height,lt.depth);for(let Mt=0,Lt=Pt.length;Mt<Lt;Mt++)if(Et=Pt[Mt],T.format!==He)if(_t!==null)if(Nt){if(tt)if(T.layerUpdates.size>0){let Ft=lh(Et.width,Et.height,T.format,T.type);for(let At of T.layerUpdates){let Yt=Et.data.subarray(At*Ft/Et.data.BYTES_PER_ELEMENT,(At+1)*Ft/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,At,Et.width,Et.height,1,_t,Yt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,0,Et.width,Et.height,lt.depth,_t,Et.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Mt,Tt,Et.width,Et.height,lt.depth,0,Et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,0,Et.width,Et.height,lt.depth,_t,bt,Et.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Mt,Tt,Et.width,Et.height,lt.depth,0,_t,bt,Et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Nt&&jt&&e.texStorage2D(r.TEXTURE_2D,It,Tt,Pt[0].width,Pt[0].height);for(let Mt=0,Lt=Pt.length;Mt<Lt;Mt++)Et=Pt[Mt],T.format!==He?_t!==null?Nt?tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,Mt,0,0,Et.width,Et.height,_t,Et.data):e.compressedTexImage2D(r.TEXTURE_2D,Mt,Tt,Et.width,Et.height,0,Et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?tt&&e.texSubImage2D(r.TEXTURE_2D,Mt,0,0,Et.width,Et.height,_t,bt,Et.data):e.texImage2D(r.TEXTURE_2D,Mt,Tt,Et.width,Et.height,0,_t,bt,Et.data)}else if(T.isDataArrayTexture)if(Nt){if(jt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Tt,lt.width,lt.height,lt.depth),tt)if(T.layerUpdates.size>0){let Mt=lh(lt.width,lt.height,T.format,T.type);for(let Lt of T.layerUpdates){let Ft=lt.data.subarray(Lt*Mt/lt.data.BYTES_PER_ELEMENT,(Lt+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Lt,lt.width,lt.height,1,_t,bt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,bt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Tt,lt.width,lt.height,lt.depth,0,_t,bt,lt.data);else if(T.isData3DTexture)Nt?(jt&&e.texStorage3D(r.TEXTURE_3D,It,Tt,lt.width,lt.height,lt.depth),tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,bt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Tt,lt.width,lt.height,lt.depth,0,_t,bt,lt.data);else if(T.isFramebufferTexture){if(jt)if(Nt)e.texStorage2D(r.TEXTURE_2D,It,Tt,lt.width,lt.height);else{let Mt=lt.width,Lt=lt.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(r.TEXTURE_2D,Ft,Tt,Mt,Lt,0,_t,bt,null),Mt>>=1,Lt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let Mt=r.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),lt.parentNode!==Mt){Mt.appendChild(lt),u.add(T),Mt.onpaint=Lt=>{let Ft=Lt.changedElements;for(let At of u)Ft.includes(At.image)&&(At.needsUpdate=!0)},Mt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,lt);else{let Ft=r.RGBA,At=r.RGBA,Yt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ft,At,Yt,lt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Nt&&jt){let Mt=xt(Pt[0]);e.texStorage2D(r.TEXTURE_2D,It,Tt,Mt.width,Mt.height)}for(let Mt=0,Lt=Pt.length;Mt<Lt;Mt++)Et=Pt[Mt],Nt?tt&&e.texSubImage2D(r.TEXTURE_2D,Mt,0,0,_t,bt,Et):e.texImage2D(r.TEXTURE_2D,Mt,Tt,_t,bt,Et);T.generateMipmaps=!1}else if(Nt){if(jt){let Mt=xt(lt);e.texStorage2D(r.TEXTURE_2D,It,Tt,Mt.width,Mt.height)}tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,bt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Tt,_t,bt,lt);p(T)&&_($),ft.__version=ot.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ct(N,T,q){if(T.image.length!==6)return;let $=St(N,T),H=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+q);let ot=n.get(H);if(H.version!==ot.__version||$===!0){e.activeTexture(r.TEXTURE0+q);let ft=ie.getPrimaries(ie.workingColorSpace),nt=T.colorSpace===Yn?null:ie.getPrimaries(T.colorSpace),lt=T.colorSpace===Yn||ft===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let At=0;At<6;At++)!_t&&!bt?Tt[At]=g(T.image[At],!0,i.maxCubemapSize):Tt[At]=bt?T.image[At].image:T.image[At],Tt[At]=ct(T,Tt[At]);let Et=Tt[0],Pt=s.convert(T.format,T.colorSpace),Nt=s.convert(T.type),jt=v(T.internalFormat,Pt,Nt,T.normalized,T.colorSpace),tt=T.isVideoTexture!==!0,It=ot.__version===void 0||$===!0,Mt=H.dataReady,Lt=P(T,Et);wt(r.TEXTURE_CUBE_MAP,T);let Ft;if(_t){tt&&It&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,jt,Et.width,Et.height);for(let At=0;At<6;At++){Ft=Tt[At].mipmaps;for(let Yt=0;Yt<Ft.length;Yt++){let Ht=Ft[Yt];T.format!==He?Pt!==null?tt?Mt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,jt,Ht.width,Ht.height,0,Ht.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,Ht.width,Ht.height,Pt,Nt,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,jt,Ht.width,Ht.height,0,Pt,Nt,Ht.data)}}}else{if(Ft=T.mipmaps,tt&&It){Ft.length>0&&Lt++;let At=xt(Tt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,jt,At.width,At.height)}for(let At=0;At<6;At++)if(bt){tt?Mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Tt[At].width,Tt[At].height,Pt,Nt,Tt[At].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,jt,Tt[At].width,Tt[At].height,0,Pt,Nt,Tt[At].data);for(let Yt=0;Yt<Ft.length;Yt++){let Se=Ft[Yt].image[At].image;tt?Mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,Se.width,Se.height,Pt,Nt,Se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,jt,Se.width,Se.height,0,Pt,Nt,Se.data)}}else{tt?Mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Pt,Nt,Tt[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,jt,Pt,Nt,Tt[At]);for(let Yt=0;Yt<Ft.length;Yt++){let Ht=Ft[Yt];tt?Mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,Pt,Nt,Ht.image[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,jt,Pt,Nt,Ht.image[At])}}}p(T)&&_(r.TEXTURE_CUBE_MAP),ot.__version=H.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Rt(N,T,q,$,H,ot){let ft=s.convert(q.format,q.colorSpace),nt=s.convert(q.type),lt=v(q.internalFormat,ft,nt,q.normalized,q.colorSpace),_t=n.get(T),bt=n.get(q);if(bt.__renderTarget=T,!_t.__hasExternalTextures){let Tt=Math.max(1,T.width>>ot),Et=Math.max(1,T.height>>ot);H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?e.texImage3D(H,ot,lt,Tt,Et,T.depth,0,ft,nt,null):e.texImage2D(H,ot,lt,Tt,Et,0,ft,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),Y(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,H,bt.__webglTexture,0,at(T)):(H===r.TEXTURE_2D||H>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,H,bt.__webglTexture,ot),e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(N,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,N),T.depthBuffer){let $=T.depthTexture,H=$&&$.isDepthTexture?$.type:null,ot=S(T.stencilBuffer,H),ft=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Y(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),ot,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),ot,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ot,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,N)}else{let $=T.textures;for(let H=0;H<$.length;H++){let ot=$[H],ft=s.convert(ot.format,ot.colorSpace),nt=s.convert(ot.type),lt=v(ot.internalFormat,ft,nt,ot.normalized,ot.colorSpace);Y(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),lt,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),lt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,lt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function pt(N,T,q){let $=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(T.depthTexture);if(H.__renderTarget=T,(!H.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$){if(H.__webglInit===void 0&&(H.__webglInit=!0,T.depthTexture.addEventListener("dispose",C)),H.__webglTexture===void 0){H.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),wt(r.TEXTURE_CUBE_MAP,T.depthTexture);let _t=s.convert(T.depthTexture.format),bt=s.convert(T.depthTexture.type),Tt;T.depthTexture.format===ti?Tt=r.DEPTH_COMPONENT24:T.depthTexture.format===Qi&&(Tt=r.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,T.width,T.height,0,_t,bt,null)}}else W(T.depthTexture,0);let ot=H.__webglTexture,ft=at(T),nt=$?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,lt=T.depthTexture.format===Qi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===ti)Y(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,nt,ot,0,ft):r.framebufferTexture2D(r.FRAMEBUFFER,lt,nt,ot,0);else if(T.depthTexture.format===Qi)Y(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,nt,ot,0,ft):r.framebufferTexture2D(r.FRAMEBUFFER,lt,nt,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(N){let T=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let $=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let H=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",H)};$.addEventListener("dispose",H),T.__depthDisposeCallback=H}T.__boundDepthTexture=$}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let $=0;$<6;$++)pt(T.__webglFramebuffer[$],N,$);else{let $=N.texture.mipmaps;$&&$.length>0?pt(T.__webglFramebuffer[0],N,0):pt(T.__webglFramebuffer,N,0)}else if(q){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=r.createRenderbuffer(),dt(T.__webglDepthbuffer[$],N,!1);else{let H=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,ot)}}else{let $=N.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),dt(T.__webglDepthbuffer,N,!1);else{let H=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,ot)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function V(N,T,q){let $=n.get(N);T!==void 0&&Rt($.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&mt(N)}function X(N){let T=N.texture,q=n.get(N),$=n.get(T);N.addEventListener("dispose",m);let H=N.textures,ot=N.isWebGLCubeRenderTarget===!0,ft=H.length>1;if(ft||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=T.version,o.memory.textures++),ot){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let lt=0;lt<T.mipmaps.length;lt++)q.__webglFramebuffer[nt][lt]=r.createFramebuffer()}else q.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[nt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ft)for(let nt=0,lt=H.length;nt<lt;nt++){let _t=n.get(H[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&Y(N)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<H.length;nt++){let lt=H[nt];q.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let _t=s.convert(lt.format,lt.colorSpace),bt=s.convert(lt.type),Tt=v(lt.internalFormat,_t,bt,lt.normalized,lt.colorSpace,N.isXRRenderTarget===!0),Et=at(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,Tt,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ot){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),wt(r.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Rt(q.__webglFramebuffer[nt][lt],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt);else Rt(q.__webglFramebuffer[nt],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(T)&&_(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let nt=0,lt=H.length;nt<lt;nt++){let _t=H[nt],bt=n.get(_t),Tt=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,bt.__webglTexture),wt(Tt,_t),Rt(q.__webglFramebuffer,N,_t,r.COLOR_ATTACHMENT0+nt,Tt,0),p(_t)&&_(Tt)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,$.__webglTexture),wt(nt,T),T.mipmaps&&T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Rt(q.__webglFramebuffer[lt],N,T,r.COLOR_ATTACHMENT0,nt,lt);else Rt(q.__webglFramebuffer,N,T,r.COLOR_ATTACHMENT0,nt,0);p(T)&&_(nt),e.unbindTexture()}N.depthBuffer&&mt(N)}function K(N){let T=N.textures;for(let q=0,$=T.length;q<$;q++){let H=T[q];if(p(H)){let ot=b(N),ft=n.get(H).__webglTexture;e.bindTexture(ot,ft),_(ot),e.unbindTexture()}}}let G=[],st=[];function j(N){if(N.samples>0){if(Y(N)===!1){let T=N.textures,q=N.width,$=N.height,H=r.COLOR_BUFFER_BIT,ot=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=n.get(N),nt=T.length>1;if(nt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer);let lt=N.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(H|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(H|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ft.__webglColorRenderbuffer[_t]);let bt=n.get(T[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,q,$,0,0,q,$,H,r.NEAREST),l===!0&&(G.length=0,st.length=0,G.push(r.COLOR_ATTACHMENT0+_t),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(G.push(ot),st.push(ot),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,st)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,ft.__webglColorRenderbuffer[_t]);let bt=n.get(T[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function at(N){return Math.min(i.maxSamples,N.samples)}function Y(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function D(N){let T=o.render.frame;f.get(N)!==T&&(f.set(N,T),N.update())}function ct(N,T){let q=N.colorSpace,$=N.format,H=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Ie&&q!==Yn&&(ie.getTransfer(q)===ye?($!==He||H!==vn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),T}function xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=V,this.setupRenderTarget=X,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Y,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function u_(r,t){function e(n,i=Yn){let s,o=ie.getTransfer(i);if(n===vn)return r.UNSIGNED_BYTE;if(n===Da)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return r.BYTE;if(n===Zc)return r.SHORT;if(n===hr)return r.UNSIGNED_SHORT;if(n===Na)return r.INT;if(n===Xn)return r.UNSIGNED_INT;if(n===Ke)return r.FLOAT;if(n===Ve)return r.HALF_FLOAT;if(n===Qc)return r.ALPHA;if(n===th)return r.RGB;if(n===He)return r.RGBA;if(n===ti)return r.DEPTH_COMPONENT;if(n===Qi)return r.DEPTH_STENCIL;if(n===Fa)return r.RED;if(n===Oa)return r.RED_INTEGER;if(n===ts)return r.RG;if(n===ka)return r.RG_INTEGER;if(n===Ba)return r.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Va||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===qa||n===Xa||n===Ya||n===ja||n===po||n===Ka)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===qa)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return s.COMPRESSED_R11_EAC;if(n===ja)return s.COMPRESSED_SIGNED_R11_EAC;if(n===po)return s.COMPRESSED_RG11_EAC;if(n===Ka)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fr||n===Za||n===$a||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fr)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===cl)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===mo||n===pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends ei{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,y=null,x=typeof XRWebGLBinding<"u",g=new Mh,p={},_=e.getContextAttributes(),b=null,v=null,S=[],P=[],C=new Jt,m=null,M=null,E=new ke;E.viewport=new he;let w=new ke;w.viewport=new he;let R=[E,w],A=new Pa,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=S[Q];return rt===void 0&&(rt=new $s,S[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=S[Q];return rt===void 0&&(rt=new $s,S[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=S[Q];return rt===void 0&&(rt=new $s,S[Q]=rt),rt.getHandSpace()};function U(Q){let rt=P.indexOf(Q.inputSource);if(rt===-1)return;let vt=S[rt];vt!==void 0&&(vt.update(Q.inputSource,Q.frame,c||o),vt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let Q=0;Q<S.length;Q++){let rt=P[Q];rt!==null&&(P[Q]=null,S[Q].disconnect(rt))}I=null,O=null,g.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(b),d=null,h=null,u=null,i=null,v=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(C.width,C.height,!1),M!==null){let Q=M.camera;Q.fov=M.fov,Q.zoom=M.zoom,Q.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return y},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?Qi:ti,Ct=_.stencil?ur:Xn);let dt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(dt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new en(h.textureWidth,h.textureHeight,{format:He,type:vn,depthTexture:new Ki(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new en(d.framebufferWidth,d.framebufferHeight,{format:He,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Q){for(let rt=0;rt<Q.removed.length;rt++){let vt=Q.removed[rt],Ct=P.indexOf(vt);Ct>=0&&(P[Ct]=null,S[Ct].disconnect(vt))}for(let rt=0;rt<Q.added.length;rt++){let vt=Q.added[rt],Ct=P.indexOf(vt);if(Ct===-1){for(let dt=0;dt<S.length;dt++)if(dt>=P.length){P.push(vt),Ct=dt;break}else if(P[dt]===null){P[dt]=vt,Ct=dt;break}if(Ct===-1)break}let Rt=S[Ct];Rt&&Rt.connect(vt)}}let L=new J,z=new J;function B(Q,rt,vt){L.setFromMatrixPosition(rt.matrixWorld),z.setFromMatrixPosition(vt.matrixWorld);let Ct=L.distanceTo(z),Rt=rt.projectionMatrix.elements,dt=vt.projectionMatrix.elements,pt=Rt[14]/(Rt[10]-1),mt=Rt[14]/(Rt[10]+1),V=(Rt[9]+1)/Rt[5],X=(Rt[9]-1)/Rt[5],K=(Rt[8]-1)/Rt[0],G=(dt[8]+1)/dt[0],st=pt*K,j=pt*G,at=Ct/(-K+G),Y=at*-K;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Y),Q.translateZ(at),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Rt[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let D=pt+at,ct=mt+at,xt=st-Y,N=j+(Ct-Y),T=V*mt/ct*D,q=X*mt/ct*D;Q.projectionMatrix.makePerspective(xt,N,T,q,D,ct),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Z(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let rt=Q.near,vt=Q.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),A.near=w.near=E.near=rt,A.far=w.far=E.far=vt,(I!==A.near||O!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,O=A.far),A.layers.mask=Q.layers.mask|6,E.layers.mask=A.layers.mask&-5,w.layers.mask=A.layers.mask&-3;let Ct=Q.parent,Rt=A.cameras;Z(A,Ct);for(let dt=0;dt<Rt.length;dt++)Z(Rt[dt],Ct);Rt.length===2?B(A,E,w):A.projectionMatrix.copy(E.projectionMatrix),M===null&&Q.isPerspectiveCamera&&(M={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,A,Ct)};function it(Q,rt,vt){vt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(vt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Q){return p[Q]};let yt=null;function wt(Q,rt){if(f=rt.getViewerPose(c||o),y=rt,f!==null){let vt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ct=!1;vt.length!==A.cameras.length&&(A.cameras.length=0,Ct=!0);for(let mt=0;mt<vt.length;mt++){let V=vt[mt],X=null;if(d!==null)X=d.getViewport(V);else{let G=u.getViewSubImage(h,V);X=G.viewport,mt===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let K=R[mt];K===void 0&&(K=new ke,K.layers.enable(mt),K.viewport=new he,R[mt]=K),K.matrix.fromArray(V.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(V.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(X.x,X.y,X.width,X.height),mt===0&&(A.matrix.copy(K.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ct===!0&&A.cameras.push(K)}let Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let mt=u.getDepthInformation(vt[0]);mt&&mt.isValid&&mt.texture&&g.init(mt,i.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let mt=0;mt<vt.length;mt++){let V=vt[mt].camera;if(V){let X=p[V];X||(X=new Jr,p[V]=X);let K=u.getCameraImage(V);X.sourceTexture=K}}}}for(let vt=0;vt<S.length;vt++){let Ct=P[vt],Rt=S[vt];Ct!==null&&Rt!==void 0&&Rt.update(Ct,rt,c||o)}yt&&yt(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),y=null}let St=new Md;St.setAnimationLoop(wt),this.setAnimationLoop=function(Q){yt=Q},this.dispose=function(){}}},p_=new qt,Rd=new Qt;Rd.set(-1,0,0,0,1,0,0,0,1);function m_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),y(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let P=S.program;n.uniformBlockBinding(v,P)}function c(v,S){let P=i[v.id];P===void 0&&(g(v),P=f(v),i[v.id]=P,v.addEventListener("dispose",_));let C=S.program;n.updateUBOMapping(v,C);let m=t.render.frame;s[v.id]!==m&&(h(v),s[v.id]=m)}function f(v){let S=u();v.__bindingPointIndex=S;let P=r.createBuffer(),C=v.__size,m=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,P),r.bufferData(r.UNIFORM_BUFFER,C,m),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,P),P}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let S=i[v.id],P=v.uniforms,C=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let m=0,M=P.length;m<M;m++){let E=P[m];if(Array.isArray(E))for(let w=0,R=E.length;w<R;w++)d(E[w],m,w,C);else d(E,m,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,S,P,C){if(x(v,S,P,C)===!0){let m=v.__offset,M=v.value;if(Array.isArray(M)){let E=0;for(let w=0;w<M.length;w++){let R=M[w],A=p(R);y(R,v.__data,E),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(E+=A.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(M,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,m,v.__data)}}function y(v,S,P){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,P)}function x(v,S,P,C){let m=v.value,M=S+"_"+P;if(C[M]===void 0)return typeof m=="number"||typeof m=="boolean"?C[M]=m:ArrayBuffer.isView(m)?C[M]=m.slice():C[M]=m.clone(),!0;{let E=C[M];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return C[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(v){let S=v.uniforms,P=0,C=16;for(let M=0,E=S.length;M<E;M++){let w=Array.isArray(S[M])?S[M]:[S[M]];for(let R=0,A=w.length;R<A;R++){let I=w[R],O=Array.isArray(I.value)?I.value:[I.value];for(let U=0,k=O.length;U<k;U++){let W=O[U],L=p(W),z=P%C,B=z%L.boundary,Z=z+B;P+=B,Z!==0&&C-Z<L.storage&&(P+=C-Z),I.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=P,P+=L.storage}}}let m=P%C;return m>0&&(P+=C-m),v.__size=P,v.__cache={},this}function p(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),S}function _(v){let S=v.target;S.removeEventListener("dispose",_);let P=o.indexOf(S.__bindingPointIndex);o.splice(P,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function b(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:b}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function x_(){return ai===null&&(ai=new Pn(y_,16,16,ts,Ve),ai.name="DFG_LUT",ai.minFilter=le,ai.magFilter=le,ai.wrapS=Be,ai.wrapT=Be,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var bl=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let x=d,g=new Set([Ba,ka,Oa]),p=new Set([vn,Xn,hr,ur,Da,Ua]),_=new Uint32Array(4),b=new Int32Array(4),v=new J,S=null,P=null,C=[],m=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,w=!1,R=null,A=null,I=null,O=null;this._outputColorSpace=Ne;let U=0,k=0,W=null,L=-1,z=null,B=new he,Z=new he,it=null,yt=new Xt(0),wt=0,St=e.width,Q=e.height,rt=1,vt=null,Ct=null,Rt=new he(0,0,St,Q),dt=new he(0,0,St,Q),pt=!1,mt=new er,V=!1,X=!1,K=new qt,G=new J,st=new he,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Y(){return W===null?rt:1}let D=n;function ct(F,et){return e.getContext(F,et)}let xt,N,T,q,$,H,ot,ft,nt,lt,_t,bt,Tt,Et,Pt,Nt,jt,tt,It,Mt,Lt,Ft,At;try{let F={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Fn,!1),D===null){let et="webgl2";if(D=ct(et,F),D===null)throw ct(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(F){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),Zt("WebGLRenderer: "+F.message),F}function Yt(){xt=new Ty(D),xt.init(),Lt=new u_(D,xt),N=new my(D,xt,t,Lt),T=new c_(D,xt),N.reversedDepthBuffer&&h&&T.buffers.depth.setReversed(!0),A=D.createFramebuffer(),I=D.createFramebuffer(),O=D.createFramebuffer(),q=new Ry(D),$=new Kx,H=new h_(D,xt,T,$,N,Lt,q),ot=new Sy(E),ft=new Pm(D),Ft=new dy(D,ft),nt=new Ey(D,ft,q,Ft),lt=new Py(D,nt,ft,Ft,q),tt=new Cy(D,N,H),Pt=new gy($),_t=new jx(E,ot,xt,N,Ft,Pt),bt=new m_(E,$),Tt=new $x,Et=new i_(xt),jt=new fy(E,ot,T,lt,y,l),Nt=new l_(E,lt,N),At=new g_(D,q,N,T),It=new py(D,xt,q),Mt=new Ay(D,xt,q),q.programs=_t.programs,E.capabilities=N,E.extensions=xt,E.properties=$,E.renderLists=Tt,E.shadowMap=Nt,E.state=T,E.info=q}x!==vn&&(M=new Ly(x,e.width,e.height,a,i,s));let Ht=new wh(E,D);this.xr=Ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let F=xt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=xt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(F){F!==void 0&&(rt=F,this.setSize(St,Q,!1))},this.getSize=function(F){return F.set(St,Q)},this.setSize=function(F,et,gt=!0){if(Ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=F,Q=et,e.width=Math.floor(F*rt),e.height=Math.floor(et*rt),gt===!0&&(e.style.width=F+"px",e.style.height=et+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,F,et)},this.getDrawingBufferSize=function(F){return F.set(St*rt,Q*rt).floor()},this.setDrawingBufferSize=function(F,et,gt){St=F,Q=et,rt=gt,e.width=Math.floor(F*gt),e.height=Math.floor(et*gt),this.setViewport(0,0,F,et)},this.setEffects=function(F){if(x===vn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let et=0;et<F.length;et++)if(F[et].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(B)},this.getViewport=function(F){return F.copy(Rt)},this.setViewport=function(F,et,gt,ht){F.isVector4?Rt.set(F.x,F.y,F.z,F.w):Rt.set(F,et,gt,ht),T.viewport(B.copy(Rt).multiplyScalar(rt).round())},this.getScissor=function(F){return F.copy(dt)},this.setScissor=function(F,et,gt,ht){F.isVector4?dt.set(F.x,F.y,F.z,F.w):dt.set(F,et,gt,ht),T.scissor(Z.copy(dt).multiplyScalar(rt).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(F){T.setScissorTest(pt=F)},this.setOpaqueSort=function(F){vt=F},this.setTransparentSort=function(F){Ct=F},this.getClearColor=function(F){return F.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(F=!0,et=!0,gt=!0){let ht=0;if(F){let ut=!1;if(W!==null){let Ot=W.texture.format;ut=g.has(Ot)}if(ut){let Ot=W.texture.type,Bt=p.has(Ot),Ut=jt.getClearColor(),zt=jt.getClearAlpha(),Gt=Ut.r,ne=Ut.g,ae=Ut.b;Bt?(_[0]=Gt,_[1]=ne,_[2]=ae,_[3]=zt,D.clearBufferuiv(D.COLOR,0,_)):(b[0]=Gt,b[1]=ne,b[2]=ae,b[3]=zt,D.clearBufferiv(D.COLOR,0,b))}else ht|=D.COLOR_BUFFER_BIT}et&&(ht|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ht|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&D.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),R=F},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),jt.dispose(),Tt.dispose(),Et.dispose(),$.dispose(),ot.dispose(),lt.dispose(),Ft.dispose(),At.dispose(),_t.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",vu),Ht.removeEventListener("sessionend",bu),ss.stop()};function Se(F){F.preventDefault(),zr("WebGLRenderer: Context Lost."),w=!0}function me(){zr("WebGLRenderer: Context Restored."),w=!1;let F=q.autoReset,et=Nt.enabled,gt=Nt.autoUpdate,ht=Nt.needsUpdate,ut=Nt.type;Yt(),q.autoReset=F,Nt.enabled=et,Nt.autoUpdate=gt,Nt.needsUpdate=ht,Nt.type=ut}function Fn(F){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Zn(F){let et=F.target;et.removeEventListener("dispose",Zn),gp(et)}function gp(F){yp(F),$.remove(F)}function yp(F){let et=$.get(F).programs;et!==void 0&&(et.forEach(function(gt){_t.releaseProgram(gt)}),F.isShaderMaterial&&_t.releaseShaderCache(F))}this.renderBufferDirect=function(F,et,gt,ht,ut,Ot){et===null&&(et=j);let Bt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Ut=vp(F,et,gt,ht,ut);T.setMaterial(ht,Bt);let zt=gt.index,Gt=1;if(ht.wireframe===!0){if(zt=nt.getWireframeAttribute(gt),zt===void 0)return;Gt=2}let ne=gt.drawRange,ae=gt.attributes.position,Vt=ne.start*Gt,ge=(ne.start+ne.count)*Gt;Ot!==null&&(Vt=Math.max(Vt,Ot.start*Gt),ge=Math.min(ge,(Ot.start+Ot.count)*Gt)),zt!==null?(Vt=Math.max(Vt,0),ge=Math.min(ge,zt.count)):ae!=null&&(Vt=Math.max(Vt,0),ge=Math.min(ge,ae.count));let Fe=ge-Vt;if(Fe<0||Fe===1/0)return;Ft.setup(ut,ht,Ut,gt,zt);let Ee,Me=It;if(zt!==null&&(Ee=ft.get(zt),Me=Mt,Me.setIndex(Ee)),ut.isMesh)ht.wireframe===!0?(T.setLineWidth(ht.wireframeLinewidth*Y()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(ut.isLine){let Je=ht.linewidth;Je===void 0&&(Je=1),T.setLineWidth(Je*Y()),ut.isLineSegments?Me.setMode(D.LINES):ut.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else ut.isPoints?Me.setMode(D.POINTS):ut.isSprite&&Me.setMode(D.TRIANGLES);if(ut.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Me.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Je=ut._multiDrawStarts,kt=ut._multiDrawCounts,cn=ut._multiDrawCount,ue=zt?ft.get(zt).bytesPerElement:1,Rn=$.get(ht).currentProgram.getUniforms();for(let $n=0;$n<cn;$n++)Rn.setValue(D,"_gl_DrawID",$n),Me.render(Je[$n]/ue,kt[$n])}else if(ut.isInstancedMesh)Me.renderInstances(Vt,Fe,ut.count);else if(gt.isInstancedBufferGeometry){let Je=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,kt=Math.min(gt.instanceCount,Je);Me.renderInstances(Vt,Fe,kt)}else Me.render(Vt,Fe)};function _u(F,et,gt,ht){R!==null&&F.isNodeMaterial&&R.setObject(ht,F),V===!0&&Pt.setState(F,gt,!1),F.transparent===!0&&F.side===mn&&F.forceSinglePass===!1?(F.side=pn,F.needsUpdate=!0,Lo(F,et,ht),F.side=ri,F.needsUpdate=!0,Lo(F,et,ht),F.side=mn):Lo(F,et,ht)}this.compile=function(F,et,gt=null){gt===null&&(gt=F),R!==null&&R.renderStart(F,et,gt),P=Et.get(gt),P.init(et),m.push(P),gt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(et.layers)&&(P.pushLight(ut),ut.castShadow&&P.pushShadow(ut))}),F!==gt&&F.traverseVisible(function(ut){ut.isLight&&ut.layers.test(et.layers)&&(P.pushLight(ut),ut.castShadow&&P.pushShadow(ut))}),P.setupLights(),R!==null&&R.updateLights(P.state.lightsArray),X=this.localClippingEnabled,V=Pt.init(this.clippingPlanes,X),V===!0&&Pt.setGlobalState(this.clippingPlanes,et),R!==null&&Nt.render(P.state.shadowsArray,gt,et);let ht=new Set;return F.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Ot=ut.material;if(Ot)if(Array.isArray(Ot))for(let Bt=0;Bt<Ot.length;Bt++){let Ut=Ot[Bt];_u(Ut,gt,et,ut),ht.add(Ut)}else _u(Ot,gt,et,ut),ht.add(Ot)}),P=m.pop(),R!==null&&R.renderEnd(),ht},this.compileAsync=function(F,et,gt=null){let ht=this.compile(F,et,gt);return new Promise(ut=>{function Ot(){if(ht.forEach(function(Bt){let zt=$.get(Bt).currentProgram;(zt===void 0||zt.isReady())&&ht.delete(Bt)}),ht.size===0){ut(F);return}setTimeout(Ot,10)}xt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let $l=null;function xp(F){$l&&$l(F)}function vu(){ss.stop()}function bu(){ss.start()}let ss=new Md;ss.setAnimationLoop(xp),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(F){$l=F,Ht.setAnimationLoop(F),F===null?ss.stop():ss.start()},Ht.addEventListener("sessionstart",vu),Ht.addEventListener("sessionend",bu),this.render=function(F,et){if(et!==void 0&&et.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(F,et);let gt=Ht.enabled===!0&&Ht.isPresenting===!0,ht=M!==null&&(W===null||gt)&&M.begin(E,W);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(et),et=Ht.getCamera()),F.isScene===!0&&F.onBeforeRender(E,F,et,W),P=Et.get(F,m.length),P.init(et),P.state.textureUnits=H.getTextureUnits(),m.push(P),K.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),mt.setFromProjectionMatrix(K,Hn,et.reversedDepth),X=this.localClippingEnabled,V=Pt.init(this.clippingPlanes,X),S=Tt.get(F,C.length),S.init(),C.push(S),Ht.enabled===!0&&Ht.isPresenting===!0){let Bt=E.xr.getDepthSensingMesh();Bt!==null&&Jl(Bt,et,-1/0,E.sortObjects)}Jl(F,et,0,E.sortObjects),S.finish(),R!==null&&R.updateLights(P.state.lightsArray),E.sortObjects===!0&&S.sort(vt,Ct),at=Ht.enabled===!1||Ht.isPresenting===!1||Ht.hasDepthSensing()===!1,at&&jt.addToRenderList(S,F),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),V===!0&&Pt.beginShadows();let ut=P.state.shadowsArray;if(Nt.render(ut,F,et),V===!0&&Pt.endShadows(),(ht&&M.hasRenderPass())===!1){let Bt=S.opaque,Ut=S.transmissive;if(P.setupLights(),et.isArrayCamera){let zt=et.cameras;if(Ut.length>0)for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ae=zt[Gt];wu(Bt,Ut,F,ae)}at&&jt.render(F);for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ae=zt[Gt];Mu(S,F,ae,ae.viewport)}}else Ut.length>0&&wu(Bt,Ut,F,et),at&&jt.render(F),Mu(S,F,et)}W!==null&&k===0&&(H.updateMultisampleRenderTarget(W),H.updateRenderTargetMipmap(W)),ht&&M.end(E),F.isScene===!0&&F.onAfterRender(E,F,et),Ft.resetDefaultState(),L=-1,z=null,m.pop(),m.length>0?(P=m[m.length-1],H.setTextureUnits(P.state.textureUnits),V===!0&&Pt.setGlobalState(E.clippingPlanes,P.state.camera)):P=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,R!==null&&R.renderEnd()};function Jl(F,et,gt,ht){if(F.visible===!1)return;if(F.layers.test(et.layers)){if(F.isGroup)gt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(et);else if(F.isLightProbeGrid)P.pushLightProbeGrid(F);else if(F.isLight)P.pushLight(F),F.castShadow&&P.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||F.intersectsFrustum(mt)){ht&&st.setFromMatrixPosition(F.matrixWorld).applyMatrix4(K);let Bt=lt.update(F),Ut=F.material;Ut.visible&&S.push(F,Bt,Ut,gt,st.z,null,et)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||F.intersectsFrustum(mt))){let Bt=lt.update(F),Ut=F.material;if(ht&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),st.copy(F.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),st.copy(Bt.boundingSphere.center)),st.applyMatrix4(F.matrixWorld).applyMatrix4(K)),Array.isArray(Ut)){let zt=Bt.groups;for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ae=zt[Gt],Vt=Ut[ae.materialIndex];Vt&&Vt.visible&&S.push(F,Bt,Vt,gt,st.z,ae,et)}}else Ut.visible&&S.push(F,Bt,Ut,gt,st.z,null,et)}}let Ot=F.children;for(let Bt=0,Ut=Ot.length;Bt<Ut;Bt++)Jl(Ot[Bt],et,gt,ht)}function Mu(F,et,gt,ht){let{opaque:ut,transmissive:Ot,transparent:Bt}=F;P.setupLightsView(gt),V===!0&&Pt.setGlobalState(E.clippingPlanes,gt),ht&&T.viewport(B.copy(ht)),ut.length>0&&Io(ut,et,gt),Ot.length>0&&Io(Ot,et,gt),Bt.length>0&&Io(Bt,et,gt),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function wu(F,et,gt,ht){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ht.id]===void 0){let Vt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ht.id]=new en(1,1,{generateMipmaps:!0,type:Vt?Ve:vn,minFilter:sn,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let Ot=P.state.transmissionRenderTarget[ht.id],Bt=ht.viewport||B;Ot.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),zt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Ot),E.getClearColor(yt),wt=E.getClearAlpha(),wt<1&&E.setClearColor(16777215,.5),E.clear(),at&&jt.render(gt);let ne=E.toneMapping;E.toneMapping=En;let ae=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),P.setupLightsView(ht),V===!0&&Pt.setGlobalState(E.clippingPlanes,ht),Io(F,gt,ht),H.updateMultisampleRenderTarget(Ot),H.updateRenderTargetMipmap(Ot),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ge=0,Fe=et.length;ge<Fe;ge++){let Ee=et[ge],{object:Me,geometry:Je,material:kt,group:cn}=Ee;if(kt.side===mn&&Me.layers.test(ht.layers)){let ue=kt.side;kt.side=pn,kt.needsUpdate=!0,Su(Me,gt,ht,Je,kt,cn),kt.side=ue,kt.needsUpdate=!0,Vt=!0}}Vt===!0&&(H.updateMultisampleRenderTarget(Ot),H.updateRenderTargetMipmap(Ot))}E.setRenderTarget(Ut,zt,Gt),E.setClearColor(yt,wt),ae!==void 0&&(ht.viewport=ae),E.toneMapping=ne}function Io(F,et,gt){let ht=et.isScene===!0?et.overrideMaterial:null;for(let ut=0,Ot=F.length;ut<Ot;ut++){let Bt=F[ut],{object:Ut,geometry:zt,group:Gt}=Bt,ne=Bt.material;ne.allowOverride===!0&&ht!==null&&(ne=ht),Ut.layers.test(gt.layers)&&Su(Ut,et,gt,zt,ne,Gt)}}function Su(F,et,gt,ht,ut,Ot){R!==null&&ut.isNodeMaterial&&R.setObject(F,ut),F.onBeforeRender(E,et,gt,ht,ut,Ot),F.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(E,et,gt,ht,F,Ot),ut.transparent===!0&&ut.side===mn&&ut.forceSinglePass===!1?(ut.side=pn,ut.needsUpdate=!0,E.renderBufferDirect(gt,et,ht,ut,F,Ot),ut.side=ri,ut.needsUpdate=!0,E.renderBufferDirect(gt,et,ht,ut,F,Ot),ut.side=mn):E.renderBufferDirect(gt,et,ht,ut,F,Ot),F.onAfterRender(E,et,gt,ht,ut,Ot)}function Lo(F,et,gt){et.isScene!==!0&&(et=j);let ht=$.get(F),ut=P.state.lights,Ot=P.state.shadowsArray,Bt=ut.state.version,Ut=_t.getParameters(F,ut.state,Ot,et,gt,P.state.lightProbeGridArray),zt=_t.getProgramCacheKey(Ut),Gt=ht.programs;ht.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?et.environment:null,ht.fog=et.fog;let ne=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ht.envMap=ot.get(F.envMap||ht.environment,ne),ht.envMapRotation=ht.environment!==null&&F.envMap===null?et.environmentRotation:F.envMapRotation,Gt===void 0&&(F.addEventListener("dispose",Zn),Gt=new Map,ht.programs=Gt);let ae=Gt.get(zt);if(ae!==void 0){if(ht.currentProgram===ae&&ht.lightsStateVersion===Bt)return Eu(F,Ut),ae}else Ut.uniforms=_t.getUniforms(F),R!==null&&F.isNodeMaterial&&R.build(F,gt,Ut),F.onBeforeCompile(Ut,E),ae=_t.acquireProgram(Ut,zt),Gt.set(zt,ae),ht.uniforms=Ut.uniforms;let Vt=ht.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Vt.clippingPlanes=Pt.uniform),Eu(F,Ut),ht.needsLights=Mp(F),ht.lightsStateVersion=Bt,ht.needsLights&&(Vt.ambientLightColor.value=ut.state.ambient,Vt.lightProbe.value=ut.state.probe,Vt.sunLights.value=ut.state.sun,Vt.sunLightShadows.value=ut.state.sunShadow,Vt.directionalLights.value=ut.state.directional,Vt.directionalLightShadows.value=ut.state.directionalShadow,Vt.spotLights.value=ut.state.spot,Vt.spotLightShadows.value=ut.state.spotShadow,Vt.rectAreaLights.value=ut.state.rectArea,Vt.ltc_1.value=ut.state.rectAreaLTC1,Vt.ltc_2.value=ut.state.rectAreaLTC2,Vt.pointLights.value=ut.state.point,Vt.pointLightShadows.value=ut.state.pointShadow,Vt.hemisphereLights.value=ut.state.hemi,Vt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Vt.sunShadowCascade.value=ut.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ut.state.spotLightMatrix,Vt.spotLightMap.value=ut.state.spotLightMap,Vt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.lightProbeGrid=P.state.lightProbeGridArray.length>0,ht.currentProgram=ae,ht.uniformsList=null,ae}function Tu(F){if(F.uniformsList===null){let et=F.currentProgram.getUniforms();F.uniformsList=yr.seqWithValue(et.seq,F.uniforms)}return F.uniformsList}function Eu(F,et){let gt=$.get(F);gt.outputColorSpace=et.outputColorSpace,gt.batching=et.batching,gt.batchingColor=et.batchingColor,gt.instancing=et.instancing,gt.instancingColor=et.instancingColor,gt.instancingMorph=et.instancingMorph,gt.skinning=et.skinning,gt.morphTargets=et.morphTargets,gt.morphNormals=et.morphNormals,gt.morphColors=et.morphColors,gt.morphTargetsCount=et.morphTargetsCount,gt.numClippingPlanes=et.numClippingPlanes,gt.numIntersection=et.numClipIntersection,gt.vertexAlphas=et.vertexAlphas,gt.vertexTangents=et.vertexTangents,gt.toneMapping=et.toneMapping}function _p(F,et){if(F.length===0)return null;if(F.length===1)return F[0].texture!==null?F[0]:null;v.setFromMatrixPosition(et.matrixWorld);for(let gt=0,ht=F.length;gt<ht;gt++){let ut=F[gt];if(ut.texture!==null&&ut.boundingBox.containsPoint(v))return ut}return null}function vp(F,et,gt,ht,ut){et.isScene!==!0&&(et=j),H.resetTextureUnits();let Ot=et.fog,Bt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?et.environment:null,Ut=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ie.workingColorSpace,zt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,Gt=ot.get(ht.envMap||Bt,zt),ne=ht.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ae=!!gt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Vt=!!gt.morphAttributes.position,ge=!!gt.morphAttributes.normal,Fe=!!gt.morphAttributes.color,Ee=En;ht.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ee=E.toneMapping);let Me=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Je=Me!==void 0?Me.length:0,kt=$.get(ht),cn=P.state.lights;if(V===!0&&(X===!0||F!==z)){let Te=F===z&&ht.id===L;Pt.setState(ht,F,Te)}let ue=!1;ht.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==cn.state.version||kt.outputColorSpace!==Ut||ut.isBatchedMesh&&kt.batching===!1||!ut.isBatchedMesh&&kt.batching===!0||ut.isBatchedMesh&&kt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&kt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&kt.instancing===!1||!ut.isInstancedMesh&&kt.instancing===!0||ut.isSkinnedMesh&&kt.skinning===!1||!ut.isSkinnedMesh&&kt.skinning===!0||ut.isInstancedMesh&&kt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&kt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&kt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&kt.instancingMorph===!1&&ut.morphTexture!==null||kt.envMap!==Gt||ht.fog===!0&&kt.fog!==Ot||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Pt.numPlanes||kt.numIntersection!==Pt.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==ae||kt.morphTargets!==Vt||kt.morphNormals!==ge||kt.morphColors!==Fe||kt.toneMapping!==Ee||kt.morphTargetsCount!==Je||!!kt.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(ue=!0):(ue=!0,kt.__version=ht.version);let Rn=kt.currentProgram;ue===!0&&(Rn=Lo(ht,et,ut),R&&ht.isNodeMaterial&&R.onUpdateProgram(ht,Rn,kt));let $n=!1,ki=!1,Rs=!1,ve=Rn.getUniforms(),Le=kt.uniforms;if(T.useProgram(Rn.program)&&($n=!0,ki=!0,Rs=!0),ht.id!==L&&(L=ht.id,ki=!0),kt.needsLights){let Te=_p(P.state.lightProbeGridArray,ut);kt.lightProbeGrid!==Te&&(kt.lightProbeGrid=Te,ki=!0)}if($n||z!==F){T.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),ve.setValue(D,"projectionMatrix",F.projectionMatrix),ve.setValue(D,"viewMatrix",F.matrixWorldInverse);let zi=ve.map.cameraPosition;zi!==void 0&&zi.setValue(D,G.setFromMatrixPosition(F.matrixWorld)),N.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ve.setValue(D,"isOrthographic",F.isOrthographicCamera===!0),z!==F&&(z=F,ki=!0,Rs=!0)}if(kt.needsLights&&(cn.state.sunShadowMap.length>0&&ve.setValue(D,"sunShadowMap",cn.state.sunShadowMap,H),cn.state.directionalShadowMap.length>0&&ve.setValue(D,"directionalShadowMap",cn.state.directionalShadowMap,H),cn.state.spotShadowMap.length>0&&ve.setValue(D,"spotShadowMap",cn.state.spotShadowMap,H),cn.state.pointShadowMap.length>0&&ve.setValue(D,"pointShadowMap",cn.state.pointShadowMap,H)),ut.isSkinnedMesh){ve.setOptional(D,ut,"bindMatrix"),ve.setOptional(D,ut,"bindMatrixInverse");let Te=ut.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ve.setValue(D,"boneTexture",Te.boneTexture,H))}ut.isBatchedMesh&&(ve.setOptional(D,ut,"batchingTexture"),ve.setValue(D,"batchingTexture",ut._matricesTexture,H),ve.setOptional(D,ut,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",ut._indirectTexture,H),ve.setOptional(D,ut,"batchingColorTexture"),ut._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",ut._colorsTexture,H));let Bi=gt.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&tt.update(ut,gt,Rn),(ki||kt.receiveShadow!==ut.receiveShadow)&&(kt.receiveShadow=ut.receiveShadow,ve.setValue(D,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&et.environment!==null&&(Le.envMapIntensity.value=et.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=x_()),ki){if(ve.setValue(D,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&bp(Le,Rs),Ot&&ht.fog===!0&&bt.refreshFogUniforms(Le,Ot),bt.refreshMaterialUniforms(Le,ht,rt,Q,P.state.transmissionRenderTarget[F.id]),kt.needsLights&&kt.lightProbeGrid){let Te=kt.lightProbeGrid;Le.probesSH.value=Te.texture,Le.probesMin.value.copy(Te.boundingBox.min),Le.probesMax.value.copy(Te.boundingBox.max),Le.probesResolution.value.copy(Te.resolution)}yr.upload(D,Tu(kt),Le,H)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(yr.upload(D,Tu(kt),Le,H),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ve.setValue(D,"center",ut.center),ve.setValue(D,"modelViewMatrix",ut.modelViewMatrix),ve.setValue(D,"normalMatrix",ut.normalMatrix),ve.setValue(D,"modelMatrix",ut.matrixWorld),ht.uniformsGroups!==void 0){let Te=ht.uniformsGroups;for(let zi=0,Cs=Te.length;zi<Cs;zi++){let Ru=Te[zi];At.update(Ru,Rn),At.bind(Ru,Rn)}}return Rn}function bp(F,et){F.ambientLightColor.needsUpdate=et,F.lightProbe.needsUpdate=et,F.sunLights.needsUpdate=et,F.sunLightShadows.needsUpdate=et,F.directionalLights.needsUpdate=et,F.directionalLightShadows.needsUpdate=et,F.pointLights.needsUpdate=et,F.pointLightShadows.needsUpdate=et,F.spotLights.needsUpdate=et,F.spotLightShadows.needsUpdate=et,F.rectAreaLights.needsUpdate=et,F.hemisphereLights.needsUpdate=et}function Mp(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(F,et,gt){let ht=$.get(F);ht.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),$.get(F.texture).__webglTexture=et,$.get(F.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:gt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,et){let gt=$.get(F);gt.__webglFramebuffer=et,gt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(F,et=0,gt=0){W=F,U=et,k=gt;let ht=null,ut=!1,Ot=!1;if(F){let Ut=$.get(F);if(Ut.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(D.FRAMEBUFFER,Ut.__webglFramebuffer),B.copy(F.viewport),Z.copy(F.scissor),it=F.scissorTest,T.viewport(B),T.scissor(Z),T.setScissorTest(it),L=-1;return}else if(Ut.__webglFramebuffer===void 0)H.setupRenderTarget(F);else if(Ut.__hasExternalTextures)H.rebindTextures(F,$.get(F.texture).__webglTexture,$.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ne=F.depthTexture;if(Ut.__boundDepthTexture!==ne){if(ne!==null&&$.has(ne)&&(F.width!==ne.image.width||F.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(F)}}let zt=F.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ot=!0);let Gt=$.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Gt[et])?ht=Gt[et][gt]:ht=Gt[et],ut=!0):F.samples>0&&H.useMultisampledRTT(F)===!1?ht=$.get(F).__webglMultisampledFramebuffer:Array.isArray(Gt)?ht=Gt[gt]:ht=Gt,B.copy(F.viewport),Z.copy(F.scissor),it=F.scissorTest}else B.copy(Rt).multiplyScalar(rt).floor(),Z.copy(dt).multiplyScalar(rt).floor(),it=pt;if(gt!==0&&(ht=A),T.bindFramebuffer(D.FRAMEBUFFER,ht)&&T.drawBuffers(F,ht),T.viewport(B),T.scissor(Z),T.setScissorTest(it),ut){let Ut=$.get(F.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut.__webglTexture,gt)}else if(Ot){let Ut=et;for(let zt=0;zt<F.textures.length;zt++){let Gt=$.get(F.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,gt,Ut)}}else if(F!==null&&gt!==0){let Ut=$.get(F.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,gt)}L=-1};function Au(F){let et=$.get(F);return(et.__readFormat!==F.format||et.__readType!==F.type)&&(et.__readFormat=F.format,et.__readType=F.type,et.__formatReadable=N.textureFormatReadable(F.format),et.__typeReadable=N.textureTypeReadable(F.type)),et}this.readRenderTargetPixels=function(F,et,gt,ht,ut,Ot,Bt,Ut=0){if(!(F&&F.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt){T.bindFramebuffer(D.FRAMEBUFFER,zt);try{let Gt=F.textures[Ut],ne=Gt.format,ae=Gt.type;F.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut);let Vt=Au(Gt);if(Vt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=F.width-ht&&gt>=0&&gt<=F.height-ut&&D.readPixels(et,gt,ht,ut,Lt.convert(ne),Lt.convert(ae),Ot)}finally{let Gt=W!==null?$.get(W).__webglFramebuffer:null;T.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(F,et,gt,ht,ut,Ot,Bt,Ut=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt)if(et>=0&&et<=F.width-ht&&gt>=0&&gt<=F.height-ut){T.bindFramebuffer(D.FRAMEBUFFER,zt);let Gt=F.textures[Ut],ne=Gt.format,ae=Gt.type;F.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut);let Vt=Au(Gt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.bufferData(D.PIXEL_PACK_BUFFER,Ot.byteLength,D.STREAM_READ),D.readPixels(et,gt,ht,ut,Lt.convert(ne),Lt.convert(ae),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Fe=W!==null?$.get(W).__webglFramebuffer:null;T.bindFramebuffer(D.FRAMEBUFFER,Fe);let Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kf(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ot),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ge),D.deleteSync(Ee),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,et=null,gt=0){let ht=Math.pow(2,-gt),ut=Math.floor(F.image.width*ht),Ot=Math.floor(F.image.height*ht),Bt=et!==null?et.x:0,Ut=et!==null?et.y:0;H.setTexture2D(F,0),D.copyTexSubImage2D(D.TEXTURE_2D,gt,0,0,Bt,Ut,ut,Ot),T.unbindTexture()},this.copyTextureToTexture=function(F,et,gt=null,ht=null,ut=0,Ot=0){let Bt,Ut,zt,Gt,ne,ae,Vt,ge,Fe,Ee=F.isCompressedTexture?F.mipmaps[Ot]:F.image;if(gt!==null)Bt=gt.max.x-gt.min.x,Ut=gt.max.y-gt.min.y,zt=gt.isBox3?gt.max.z-gt.min.z:1,Gt=gt.min.x,ne=gt.min.y,ae=gt.isBox3?gt.min.z:0;else{let Le=Math.pow(2,-ut);Bt=Math.floor(Ee.width*Le),Ut=Math.floor(Ee.height*Le),F.isDataArrayTexture?zt=Ee.depth:F.isData3DTexture?zt=Math.floor(Ee.depth*Le):zt=1,Gt=0,ne=0,ae=0}ht!==null?(Vt=ht.x,ge=ht.y,Fe=ht.z):(Vt=0,ge=0,Fe=0);let Me=Lt.convert(et.format),Je=Lt.convert(et.type),kt;et.isData3DTexture?(H.setTexture3D(et,0),kt=D.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(H.setTexture2DArray(et,0),kt=D.TEXTURE_2D_ARRAY):(H.setTexture2D(et,0),kt=D.TEXTURE_2D),T.activeTexture(D.TEXTURE0),T.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,et.flipY),T.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),T.pixelStorei(D.UNPACK_ALIGNMENT,et.unpackAlignment);let cn=T.getParameter(D.UNPACK_ROW_LENGTH),ue=T.getParameter(D.UNPACK_IMAGE_HEIGHT),Rn=T.getParameter(D.UNPACK_SKIP_PIXELS),$n=T.getParameter(D.UNPACK_SKIP_ROWS),ki=T.getParameter(D.UNPACK_SKIP_IMAGES);T.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),T.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),T.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(D.UNPACK_SKIP_ROWS,ne),T.pixelStorei(D.UNPACK_SKIP_IMAGES,ae);let Rs=F.isDataArrayTexture||F.isData3DTexture,ve=et.isDataArrayTexture||et.isData3DTexture;if(F.isDepthTexture){let Le=$.get(F),Bi=$.get(et),Te=$.get(Le.__renderTarget),zi=$.get(Bi.__renderTarget);T.bindFramebuffer(D.READ_FRAMEBUFFER,Te.__webglFramebuffer),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Cs=0;Cs<zt;Cs++)Rs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(F).__webglTexture,ut,ae+Cs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(et).__webglTexture,Ot,Fe+Cs)),D.blitFramebuffer(Gt,ne,Bt,Ut,Vt,ge,Bt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);T.bindFramebuffer(D.READ_FRAMEBUFFER,null),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ut!==0||F.isRenderTargetTexture||$.has(F)){let Le=$.get(F),Bi=$.get(et);T.bindFramebuffer(D.READ_FRAMEBUFFER,I),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,O);for(let Te=0;Te<zt;Te++)Rs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,ut,ae+Te):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,ut),ve?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bi.__webglTexture,Ot,Fe+Te):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bi.__webglTexture,Ot),ut!==0?D.blitFramebuffer(Gt,ne,Bt,Ut,Vt,ge,Bt,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):ve?D.copyTexSubImage3D(kt,Ot,Vt,ge,Fe+Te,Gt,ne,Bt,Ut):D.copyTexSubImage2D(kt,Ot,Vt,ge,Gt,ne,Bt,Ut);T.bindFramebuffer(D.READ_FRAMEBUFFER,null),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?F.isDataTexture||F.isData3DTexture?D.texSubImage3D(kt,Ot,Vt,ge,Fe,Bt,Ut,zt,Me,Je,Ee.data):et.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,Ot,Vt,ge,Fe,Bt,Ut,zt,Me,Ee.data):D.texSubImage3D(kt,Ot,Vt,ge,Fe,Bt,Ut,zt,Me,Je,Ee):F.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ot,Vt,ge,Bt,Ut,Me,Je,Ee.data):F.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ot,Vt,ge,Ee.width,Ee.height,Me,Ee.data):D.texSubImage2D(D.TEXTURE_2D,Ot,Vt,ge,Bt,Ut,Me,Je,Ee);T.pixelStorei(D.UNPACK_ROW_LENGTH,cn),T.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue),T.pixelStorei(D.UNPACK_SKIP_PIXELS,Rn),T.pixelStorei(D.UNPACK_SKIP_ROWS,$n),T.pixelStorei(D.UNPACK_SKIP_IMAGES,ki),Ot===0&&et.generateMipmaps&&D.generateMipmap(kt),T.unbindTexture()},this.initRenderTarget=function(F){$.get(F).__webglFramebuffer===void 0&&H.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?H.setTextureCube(F,0):F.isData3DTexture?H.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?H.setTexture2DArray(F,0):H.setTexture2D(F,0),T.unbindTexture()},this.resetState=function(){U=0,k=0,W=null,T.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function Sh(r,t){if(t===eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===dr||t===go){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===dr)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function Cd(r){let t=new Map,e=new Map,n=r.clone();return Pd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Pd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)Pd(r.children[n],t.children[n],e)}var Sl=class extends qn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ih(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new Hh(e)}),this.register(function(e){return new Gh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new Bh(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Tl(e,re.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Tl(e,re.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wh(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(t);o=Ni.resolveURL(c,this.path)}else o=Ni.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new gs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(f){e(f),s.manager.itemEnd(t)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ud){try{o[re.KHR_BINARY_GLTF]=new qh(t)}catch(u){i&&i(u);return}s=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jh(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new Ch;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xh(s,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new Yh;break;case re.KHR_MESH_QUANTIZATION:o[u]=new jh;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function __(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Ue(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,f=new Xt(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Ie);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new so(f),c.distance=u;break;case"spot":c=new io(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Ch=class{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return Wn}extendParams(t,e,n){let i=[];t.color=new Xt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ie),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ne))}return Promise.all(i)}},Ph=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ih=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(s,s)}return Promise.all(i)}},Lh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Nh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Dh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Ie)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ne)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Uh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Fh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(s[0],s[1],s[2],Ie),Promise.all(i)}},Oh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},kh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(s[0],s[1],s[2],Ie),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ne)),Promise.all(i)}},Bh=class{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},zh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ue(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Vh=class{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Hh=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Gh=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Tl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,u=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(d),f,u,h,i.mode,i.filter),d})})}else return null}},Wh=class{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let y of u){let x=new qt,g=new J,p=new ce,_=new J(1,1,1),b=new Xr(y.geometry,y.material,h);for(let S=0;S<h;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),b.setMatrixAt(S,x.compose(g,p,_));let v=null;for(let S in l)if(S==="_COLOR_0"){let P=l[S];b.instanceColor=new Ti(P.array,P.itemSize,P.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let C=b.geometry;v=new nn,v.name=C.name;for(let m in C.attributes)v.setAttribute(m,C.attributes[m]);for(let m in C.morphAttributes)v.morphAttributes[m]=C.morphAttributes[m];C.index!==null&&v.setIndex(C.index),v.morphTargetsRelative=C.morphTargetsRelative;for(let m of C.groups)v.addGroup(m.start,m.count,m.materialIndex);C.boundingBox!==null&&(v.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(v.boundingSphere=C.boundingSphere.clone()),v.drawRange.start=C.drawRange.start,v.drawRange.count=C.drawRange.count,v.userData=Object.assign({},C.userData),b.geometry=v}let P=l[S];v.setAttribute(S,new Ti(P.array,P.itemSize,P.normalized))}Ce.prototype.copy.call(b,y),this.parser.assignFinalMaterial(b),d.push(b)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Ud="glTF",vo=12,Id={JSON:1313821514,BIN:5130562},qh=class{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ud)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,s=new DataView(t,vo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Id.JSON){let c=new Uint8Array(t,vo+o,a);this.content=n.decode(c)}else if(l===Id.BIN){let c=vo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let u=Zh[f]||f.toLowerCase();a[u]=o[f]}for(let f in t.attributes){let u=Zh[f]||f.toLowerCase();if(o[f]!==void 0){let h=n.accessors[t.attributes[f]],d=vr[h.componentType];c[u]=d.name,l[u]=h.normalized===!0}}return e.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){i.decodeDracoFile(f,function(d){for(let y in d.attributes){let x=d.attributes[y],g=l[y];g!==void 0&&(x.normalized=g)}u(d)},a,c,Ie,h)})})}},Yh=class{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},jh=class{constructor(){this.name=re.KHR_MESH_QUANTIZATION}},El=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-e,u=(n-e)/f,h=u*u,d=h*u,y=t*c,x=y-c,g=-2*d+3*h,p=d-h,_=1-g,b=p-h+u;for(let v=0;v!==a;v++){let S=o[x+v+a],P=o[x+v+l]*f,C=o[y+v+a],m=o[y+v]*f;s[v]=_*S+b*P+g*C+p*m}return s}},v_=new ce,Kh=class extends El{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return v_.fromArray(s).normalize().toArray(s),s}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ld={9728:De,9729:le,9984:La,9985:cr,9986:vs,9987:sn},Nd={33071:Be,33648:ji,10497:fn},Th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b_={CUBICSPLINE:void 0,LINEAR:us,STEP:hs},Eh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),r.DefaultMaterial}function ws(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ci(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function w_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,f=t.length;c<f;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,f=t.length;c<f;c++){let u=t[c];if(n){let h=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function S_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function T_(r){let t,e=r.extensions&&r.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ah(e.attributes):t=r.indices+":"+Ah(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ah(r.targets[n]);return t}function Ah(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function $h(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var A_=new qt,Jh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new __,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ys(this.options.manager):this.textureLoader=new ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ws(s,a,i),ci(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())s(f,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ni.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Th[i.type],a=vr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new be(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Th[i.type],c=vr[i.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,y=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(h/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=e.cache.get(_);b||(x=new c(a,p*d,i.count*d/f),b=new Js(x,d/f),e.cache.add(_,b)),g=new Qs(b,l,h%d/f,y)}else a===null?x=new c(i.count*l):x=new c(a,h,i.count*l),g=new be(x,l,y);if(i.sparse!==void 0){let p=Th.SCALAR,_=vr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new _(o[1],b,i.sparse.count*p),P=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new be(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,m=S.length;C<m;C++){let M=S[C];if(g.setX(M,P[C*l]),l>=2&&g.setY(M,P[C*l+1]),l>=3&&g.setZ(M,P[C*l+2]),l>=4&&g.setW(M,P[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=y}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return f.magFilter=Ld[h.magFilter]||le,f.minFilter=Ld[h.minFilter]||sn,f.wrapS=Nd[h.wrapS]||fn,f.wrapT=Nd[h.wrapT]||fn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==De&&f.minFilter!==le,i.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(h,d){let y=h;e.isImageBitmapLoader===!0&&(y=function(x){let g=new ze(x);g.needsUpdate=!0,h(g)}),e.load(Ni.resolveURL(u,s.path),y,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ci(u,o),u.userData.mimeType=o.mimeType||E_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[re.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ir,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new nr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ai}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){let u=i[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Ie),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ne)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=mn);let f=s.alphaMode||Eh.OPAQUE;if(f===Eh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Eh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Wn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Jt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Wn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Wn){let u=s.emissiveFactor;a.emissive=new Xt().setRGB(u[0],u[1],u[2],Ie)}return s.emissiveTexture!==void 0&&o!==Wn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ne)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),ci(u,s),e.associations.set(u,{materials:t}),s.extensions&&ws(i,u,s),u})}createUniqueName(t){let e=we.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Dd(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],f=T_(c),u=i[f];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Dd(new nn,c,e),c.mode===In.TRIANGLE_STRIP?h=h.then(d=>Sh(d,go)):c.mode===In.TRIANGLE_FAN&&(h=h.then(d=>Sh(d,dr))),i[f]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?M_(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let d=0,y=f.length;d<y;d++){let x=f[d],g=o[d],p,_=c[d];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0){let b=s.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=b&&v?new qr(x,_):new Pe(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===In.LINES)p=new Yr(x,_);else if(g.mode===In.LINE_STRIP)p=new ms(x,_);else if(g.mode===In.LINE_LOOP)p=new jr(x,_);else if(g.mode===In.POINTS)p=new Kr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&S_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),ci(p,s),g.extensions&&ws(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,y=u.length;d<y;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&ws(i,u[0],s),u[0];let h=new Sn;s.extensions&&ws(i,h,s),e.associations.set(h,{meshes:t});for(let d=0,y=u.length;d<y;d++)h.add(u[d]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ke(pr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new si(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ci(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let u=o[c];if(u){a.push(u);let h=new qt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ps(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],f=[];for(let u=0,h=i.channels.length;u<h;u++){let d=i.channels[u],y=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[y.input]:y.input,_=i.parameters!==void 0?i.parameters[y.output]:y.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(y),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],y=u[2],x=u[3],g=u[4],p=[];for(let b=0,v=h.length;b<v;b++){let S=h[b],P=d[b],C=y[b],m=x[b],M=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let E=n._createAnimationTracks(S,P,C,m,M);if(E)for(let w=0;w<E.length;w++)p.push(E[w])}let _=new to(s,void 0,p);return ci(_,i),_})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,A_)});for(let d=0,y=u.length;d<y;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,y=u[0];f.pivot=new J().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],y.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let f;if(s.isBone===!0?f=new tr:c.length>1?f=new Sn:c.length===1?f=c[0]:f=new Ce,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=o),ci(f,s),s.extensions&&ws(n,f,s),s.matrix!==void 0){let u=new qt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Sn;n.name&&(s.name=i.createUniqueName(n.name)),ci(s,n),n.extensions&&ws(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?s.add(Cd(h)):s.add(h)}let c=f=>{let u=new Map;for(let[h,d]of i.associations)(h instanceof xn||h instanceof ze)&&u.set(h,d);return f.traverse(h=>{let d=i.associations.get(h);d!=null&&u.set(h,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}es[s.path]===es.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let f;switch(es[s.path]){case es.weights:f=Ci;break;case es.rotation:f=Pi;break;case es.translation:case es.scale:f=Zi;break;default:n.itemSize===1?f=Ci:f=Zi;break}let u=i.interpolation!==void 0?b_[i.interpolation]:us,h=this._getArrayFromAccessor(n);for(let d=0,y=l.length;d<y;d++){let x=new f(l[d]+"."+es[s.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=$h(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Pi?Kh:El;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function R_(r,t,e){let n=t.attributes,i=new Tn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new J(l[0],l[1],l[2]),new J(c[0],c[1],c[2])),a.normalized){let f=$h(vr[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new J,l=new J;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let h=e.json.accessors[u.POSITION],d=h.min,y=h.max;if(d!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(y[2]))),h.normalized){let x=$h(vr[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Dd(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Zh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ie.workingColorSpace!==Ie&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),ci(r,t),R_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?w_(r,t.targets,e):r})}var Al=class extends eo{constructor(t){super(t),this.type=Ve}parse(t){let o=function(m,M){switch(m){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(m,M,E){M=M||1024;let R=m.pos,A=-1,I=0,O="",U=String.fromCharCode.apply(null,new Uint16Array(m.subarray(R,R+128)));for(;0>(A=U.indexOf(`
`))&&I<M&&R<m.byteLength;)O+=U,I+=U.length,R+=128,U=String.fromCharCode.apply(null,new Uint16Array(m.subarray(R,R+128)));return-1<A?(E!==!1&&(m.pos+=I+A+1),O+U.slice(0,A)):!1},h=function(m){let M=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,A=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,U;for((m.pos>=m.byteLength||!(O=u(m)))&&o(1,"no header found"),(U=O.match(M))||o(3,"bad initial token"),I.valid|=1,I.programtype=U[1],I.string+=O+`
`;O=u(m),O!==!1;){if(I.string+=O+`
`,O.charAt(0)==="#"){I.comments+=O+`
`;continue}if((U=O.match(E))&&(I.gamma=parseFloat(U[1])),(U=O.match(w))&&(I.exposure=parseFloat(U[1])),(U=O.match(R))&&(I.valid|=2,I.format=U[1]),(U=O.match(A))&&(I.valid|=4,I.height=parseInt(U[1],10),I.width=parseInt(U[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(m,M,E){let w=M;if(w<8||w>32767||m[0]!==2||m[1]!==2||m[2]&128)return new Uint8Array(m);w!==(m[2]<<8|m[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*M*E);R.length||o(4,"unable to allocate buffer space");let A=0,I=0,O=4*w,U=new Uint8Array(4),k=new Uint8Array(O),W=E;for(;W>0&&I<m.byteLength;){I+4>m.byteLength&&o(1),U[0]=m[I++],U[1]=m[I++],U[2]=m[I++],U[3]=m[I++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=w)&&o(3,"bad rgbe scanline format");let L=0,z;for(;L<O&&I<m.byteLength;){z=m[I++];let Z=z>128;if(Z&&(z-=128),(z===0||L+z>O)&&o(3,"bad scanline data"),Z){let it=m[I++];for(let yt=0;yt<z;yt++)k[L++]=it}else k.set(m.subarray(I,I+z),L),L+=z,I+=z}let B=w;for(let Z=0;Z<B;Z++){let it=0;R[A]=k[Z+it],it+=w,R[A+1]=k[Z+it],it+=w,R[A+2]=k[Z+it],it+=w,R[A+3]=k[Z+it],A+=4}W--}return R},y=function(m,M,E,w){let R=m[M+3],A=Math.pow(2,R-128)/255;E[w+0]=m[M+0]*A,E[w+1]=m[M+1]*A,E[w+2]=m[M+2]*A,E[w+3]=1},x=function(m,M,E,w){let R=m[M+3],A=Math.pow(2,R-128)/255;E[w+0]=ni.toHalfFloat(Math.min(m[M+0]*A,65504)),E[w+1]=ni.toHalfFloat(Math.min(m[M+1]*A,65504)),E[w+2]=ni.toHalfFloat(Math.min(m[M+2]*A,65504)),E[w+3]=ni.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let p=h(g),_=p.width,b=p.height,v=d(g.subarray(g.pos),_,b),S,P,C;switch(this.type){case Ke:C=v.length/4;let m=new Float32Array(C*4);for(let E=0;E<C;E++)y(v,E*4,m,E*4);S=m,P=Ke;break;case Ve:C=v.length/4;let M=new Uint16Array(C*4);for(let E=0;E<C;E++)x(v,E*4,M,E*4);S=M,P=Ve;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:b,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:P,colorSpace:Ie,minFilter:le,magFilter:le,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var An=Uint8Array,br=Uint16Array,C_=Int32Array,Fd=new An([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Od=new An([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),P_=new An([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kd=function(r,t){for(var e=new br(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new C_(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Bd=kd(Fd,2),zd=Bd.b,I_=Bd.r;zd[28]=258,I_[258]=28;var Vd=kd(Od,0),L_=Vd.b,yw=Vd.r,eu=new br(32768);for(pe=0;pe<32768;++pe)Ui=(pe&43690)>>1|(pe&21845)<<1,Ui=(Ui&52428)>>2|(Ui&13107)<<2,Ui=(Ui&61680)>>4|(Ui&3855)<<4,eu[pe]=((Ui&65280)>>8|(Ui&255)<<8)>>1;var Ui,pe,bo=(function(r,t,e){for(var n=r.length,i=0,s=new br(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new br(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new br(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],f=t-r[i],u=o[r[i]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)a[eu[u]>>l]=c}else for(a=new br(n),i=0;i<n;++i)r[i]&&(a[i]=eu[o[r[i]-1]++]>>15-r[i]);return a}),Mo=new An(288);for(pe=0;pe<144;++pe)Mo[pe]=8;var pe;for(pe=144;pe<256;++pe)Mo[pe]=9;var pe;for(pe=256;pe<280;++pe)Mo[pe]=7;var pe;for(pe=280;pe<288;++pe)Mo[pe]=8;var pe,Hd=new An(32);for(pe=0;pe<32;++pe)Hd[pe]=5;var pe;var N_=bo(Mo,9,1);var D_=bo(Hd,5,1),Qh=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},jn=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},tu=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},U_=function(r){return(r+7)/8|0},F_=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new An(r.subarray(t,e))};var O_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Kn=function(r,t,e){var n=new Error(t||O_[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Kn),!e)throw n;return n},k_=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new An(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new An(i*3));var c=function(Rt){var dt=e.length;if(Rt>dt){var pt=new An(Math.max(dt*2,Rt));pt.set(e),e=pt}},f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,y=t.d,x=t.m,g=t.n,p=i*8;do{if(!d){f=jn(r,u,1);var _=jn(r,u+1,3);if(u+=3,_)if(_==1)d=N_,y=D_,x=9,g=5;else if(_==2){var P=jn(r,u,31)+257,C=jn(r,u+10,15)+4,m=P+jn(r,u+5,31)+1;u+=14;for(var M=new An(m),E=new An(19),w=0;w<C;++w)E[P_[w]]=jn(r,u+w*3,7);u+=C*3;for(var R=Qh(E),A=(1<<R)-1,I=bo(E,R,1),w=0;w<m;){var O=I[jn(r,u,A)];u+=O&15;var b=O>>4;if(b<16)M[w++]=b;else{var U=0,k=0;for(b==16?(k=3+jn(r,u,3),u+=2,U=M[w-1]):b==17?(k=3+jn(r,u,7),u+=3):b==18&&(k=11+jn(r,u,127),u+=7);k--;)M[w++]=U}}var W=M.subarray(0,P),L=M.subarray(P);x=Qh(W),g=Qh(L),d=bo(W,x,1),y=bo(L,g,1)}else Kn(1);else{var b=U_(u)+4,v=r[b-4]|r[b-3]<<8,S=b+v;if(S>i){l&&Kn(0);break}a&&c(h+v),e.set(r.subarray(b,S),h),t.b=h+=v,t.p=u=S*8,t.f=f;continue}if(u>p){l&&Kn(0);break}}a&&c(h+131072);for(var z=(1<<x)-1,B=(1<<g)-1,Z=u;;Z=u){var U=d[tu(r,u)&z],it=U>>4;if(u+=U&15,u>p){l&&Kn(0);break}if(U||Kn(2),it<256)e[h++]=it;else if(it==256){Z=u,d=null;break}else{var yt=it-254;if(it>264){var w=it-257,wt=Fd[w];yt=jn(r,u,(1<<wt)-1)+zd[w],u+=wt}var St=y[tu(r,u)&B],Q=St>>4;St||Kn(3),u+=St&15;var L=L_[Q];if(Q>3){var wt=Od[Q];L+=tu(r,u)&(1<<wt)-1,u+=wt}if(u>p){l&&Kn(0);break}a&&c(h+131072);var rt=h+yt;if(h<L){var vt=s-L,Ct=Math.min(L,rt);for(vt+h<0&&Kn(3);h<Ct;++h)e[h]=n[vt+h]}for(;h<rt;++h)e[h]=e[h-L]}}t.l=d,t.p=Z,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=y,t.n=g)}while(!f);return h!=e.length&&o?F_(e,0,h):e.subarray(0,h)};var B_=new An(0);var z_=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Kn(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},V_=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Gd(r,t){var e=z_(r);return e+8>r.length&&Kn(6,"invalid gzip data"),k_(r.subarray(e,-8),{i:2},t&&t.out||new An(V_(r)),t&&t.dictionary)}var H_=typeof TextDecoder<"u"&&new TextDecoder,G_=0;try{H_.decode(B_,{stream:!0}),G_=1}catch{}var Ae={soft:[.35,.2,"warm"],happy:[.7,.5,"warm"],love:[.8,.35,"warm"],shy:[.45,.45,"warm"],playful:[.6,.6,"warm"],excited:[.8,.85,"warm"],surprised:[.2,.8,"open"],tired:[0,.1,"low"],worried:[-.4,.5,"low"],sad:[-.6,.25,"sad"],hurt:[-.6,.5,"sad"],crying:[-.85,.6,"sad"],pouty:[-.2,.4,"cross"],annoyed:[-.45,.6,"cross"],angry:[-.75,.85,"cross"]},W_=[["soft","happy"],["soft","love"],["soft","shy"],["soft","playful"],["soft","worried"],["soft","sad"],["soft","tired"],["soft","surprised"],["soft","pouty"],["happy","love"],["happy","playful"],["happy","excited"],["happy","shy"],["happy","surprised"],["love","shy"],["playful","shy"],["playful","excited"],["playful","pouty"],["excited","surprised"],["surprised","worried"],["worried","sad"],["worried","hurt"],["worried","annoyed"],["worried","tired"],["tired","sad"],["sad","hurt"],["sad","crying"],["sad","pouty"],["hurt","crying"],["hurt","annoyed"],["hurt","angry"],["hurt","pouty"],["pouty","annoyed"],["annoyed","angry"]],Rl={};for(let r of Object.keys(Ae))Rl[r]=new Set;for(let[r,t]of W_)Rl[r].add(t),Rl[t].add(r);var Mr={grin:2.5,smile:3,giggle:1.2,laugh:1.8,smirk:1.5,wink:.5,sigh:3.5,gasp:.8,eyeroll:1,sniffle:.6},nu={grin:{cross:"smirk",sad:"smile",low:"smile"},giggle:{cross:"smirk",sad:"smile",low:"smile"},laugh:{cross:"smirk"},wink:{cross:null,sad:null,low:null,open:null},smirk:{sad:null},eyeroll:{sad:null,low:null}},Wd={grin:"happy",smile:"soft",giggle:"playful",laugh:"happy",smirk:"playful",wink:"playful",gasp:"surprised",sniffle:"sad",blush:"shy"},q_={smiling:"smile",smiles:"smile",grins:"grin",grinning:"grin",giggles:"giggle",giggling:"giggle",laughs:"laugh",laughing:"laugh",smirks:"smirk",smirking:"smirk",winks:"wink",winking:"wink",sighs:"sigh",sighing:"sigh",gasps:"gasp","eye roll":"eyeroll","eye-roll":"eyeroll","rolls eyes":"eyeroll",sniff:"sniffle",sniffles:"sniffle",blushes:"blush",blushing:"blush",teary:"crying",tearful:"crying",tears:"crying",cry:"crying",cries:"crying",sobbing:"crying",weeping:"crying",warm:"soft",calm:"soft",gentle:"soft",neutral:"soft",serious:"soft",tender:"love",loving:"love",cheeky:"playful",teasing:"playful",naughty:"playful",pout:"pouty",pouting:"pouty",sulky:"pouty",naraz:"pouty",irritated:"annoyed",cross:"annoyed",mad:"angry",furious:"angry",upset:"hurt",low:"sad",concerned:"worried",sleepy:"tired",shocked:"surprised"},Xd=new Set([...Object.keys(Ae),...Object.keys(Mr),"blush"]);function Yd(r){let t=String(r||"").toLowerCase().split(/\s+/).filter(Boolean).join(" ");return t=q_[t]||t,Xd.has(t)?t:null}var Cl=1.5,jd=.6,X_=20,Y_=90,iu=.6,j_=.3,K_={sad:45,cross:30},Pl={tears:{attack:4,half:90},redness:{attack:12,half:360},blush:{attack:8,half:60},flush:{attack:5,half:60}},So=Object.keys(Pl),Z_={surprised:.55,annoyed:.75,angry:.8,excited:.8,sad:.93,hurt:.92,crying:.88},$_={crying:{tears:1,redness:.8},hurt:{tears:.35,redness:.25},sad:{tears:.2},shy:{blush:.6},love:{blush:.25},angry:{flush:.7},annoyed:{flush:.3}},J_={loving:"love",playful:"playful",caring:"soft",excited:"excited",pouty:"pouty",tired:"tired",thoughtful:"soft",low:"sad"},Q_={playful:"playful",pouty:"pouty",low:"sad",excited:"excited",caring:"soft",loving:"love",thoughtful:"soft"},tv=/(?<=[.!?।…])\s+|\n+/u,ev=[["laugh",/\b(?:haha+\w*|lol|lmao)\b|हाहा|😂|🤣/iu],["giggle",/\b(?:hehe+|hihi+)\b|हेहे|🤭/iu],["sigh",/^\W*(?:uff+|haye|hmm+)\b|^\W*(?:उफ़्फ़|उफ़|हाय|हम्म)/iu],["wink",/😉|😜/u],["blush",/\bsharma\w*|शर्मा|😳|☺|🙈/iu],["gasp",/^\W*(?:omg|oh my god)\b|हे भगवान|😱/iu],["crying",/😭|\bro (?:rahi|padi|di)\b|रो (?:रही|पड़ी|दी)/iu],["pouty",/\bhmph\b|😤|😒|\bkutti\b/iu],["sad",/😢|😔|🥺/u]];function su(r){return String(r||"").split(tv).map(t=>(t||"").trim()).filter(Boolean)}function Il(r){return ev.filter(([,t])=>t.test(r||"")).map(([t])=>t)}var qd=r=>String(r).toLowerCase().replace(/[^\p{L}\p{N}\p{M}_]/gu,"");function nv(r,t){let e=(i,s,o,a)=>{let l=0,c=0,f=0,u={};for(let h=i;h<s;h++){let d={};for(let y=o;y<a;y++)if(r[h]===t[y]){let x=(u[y-1]||0)+1;d[y]=x,x>l&&(l=x,c=h-x+1,f=y-x+1)}Object.assign(u,{});for(let y in u)delete u[y];Object.assign(u,d)}return l?l+e(i,c,o,f)+e(c+l,s,f+l,a):0},n=r.length+t.length;return n?2*e(0,r.length,0,t.length)/n:0}var iv=(r,t)=>Math.hypot(Ae[r][0]-Ae[t][0],Ae[r][1]-Ae[t][1]);function wo(r,t){if(r===t)return[r];let e={[r]:[0,[r]]},n=[[0,[r]]];for(;n.length;){n.sort((a,l)=>a[0]-l[0]);let[i,s]=n.shift(),o=s[s.length-1];if(o===t)return s;if(!(i>e[o][0]))for(let a of[...Rl[o]].sort()){let l=i+1e3+iv(o,a)+([Ae[r][2],Ae[t][2]].includes(Ae[a][2])?0:.5);(!(a in e)||l<e[a][0])&&(e[a]=[l,[...s,a]],n.push([l,[...s,a]]))}}return[r,t]}function Kd(r){let t=r||{},e=parseInt(t.level||1,10)||1;return[J_[t.mood]||"soft",Math.round((.25+.1*Math.min(3,Math.max(1,e)))*100)/100,!!t.residue]}function Zd(r=["soft",.35]){return{t:0,emotion:r[0],intensity:r[1],body:Object.fromEntries(So.map(t=>[t,0]))}}var ns=r=>Math.round(r*1e3)/1e3;function ru(r,t,e=["soft",.35]){if(!r)return Zd(e);let n=Math.max(0,Number(t)-Number(r.t||0)),i={};for(let c of So)i[c]=ns(Number((r.body||{})[c]||0)*Math.pow(.5,n/Pl[c].half));let s=r.emotion in Ae?r.emotion:e[0],o=wo(s,e[0]),a=K_[Ae[s][2]]||X_;s=o[Math.min(o.length-1,Math.floor(n/a))];let l=Number(r.intensity||e[1]);return l=e[1]+(l-e[1])*Math.pow(.5,n/Y_),{t:Number(t),emotion:s,intensity:ns(l),body:i}}function sv(r){let t=(r.toLowerCase().match(/[aeiouy]+/g)||[]).length,e=(r.match(/[अ-औा-ौ]/g)||[]).length+(r.match(/[क-ह](?![ा-्])/g)||[]).length;return t+e}function ou(r){return Math.round((Math.max(.8,sv(r)/3.95)+.45)*100)/100}function Ll(r,t,e=!1){let n=Object.fromEntries(So.map(i=>[i,0]));for(let[i,s]of Object.entries($_[r]||{}))n[i]=s*t;return e&&(n.blush=Math.max(n.blush,.8)),n}function au(r,t,e){let n={};for(let i of So){let s=r[i]||0,o=t[i]||0;i==="redness"&&(o=Math.max(o,.7*(r.tears||0))),o>s?s=o+(s-o)*Math.exp(-e/Pl[i].attack):s=o+(s-o)*Math.pow(.5,e/Pl[i].half),n[i]=s}return n}function rv(r,t,e,n=.1){let i={...r},s=Math.max(1,Math.round(e/n));for(let o=0;o<s;o++){let a=o/s,l=t.beats.filter(c=>c.at<=a).pop();i=au(i,Ll(l.emotion,l.intensity,t.blush),n)}return i}function $d(r,{prev:t=null,now:e=null,base:n=["soft",.35],residue:i=!1,fallbackMood:s=null,durs:o=null,step:a=Cl}={}){e=e===null?Date.now()/1e3:Number(e);let l=t?ru(t,e,n):Zd(n),c=JSON.parse(JSON.stringify(l)),f=l.emotion,u=Number(l.intensity),h=[];r.forEach((x,g)=>{let p=(x.cues||[]).filter(A=>Xd.has(A)),_="tag";if(!p.length&&(p=Il(x.text),_="text",s&&!p.some(A=>A in Ae))){let A=Q_[s(x.text)||""];A&&A!==n[0]&&p.push(A)}let b=p.find(A=>A in Ae)||null,v=p.filter(A=>A in Mr),S,P;b?(S=b,P={crying:.8,angry:.75}[b]??(_==="tag"?.65:.45),x.want&&(P=x.want),b===f&&(P=Math.min(1,Math.max(P,u+.1)))):v.length&&Wd[v[0]]||p.includes("blush")?(S=v.length?Wd[v[0]]:"shy",P=.5):(P=Math.max(Math.min(n[1],u),u*(Z_[f]??.85)),S=P<j_&&f!==n[0]?wo(f,n[0])[1]:f),i&&Ae[S][0]>.3&&(P=Math.min(P,.5));let C=Number(o&&g<o.length?o[g]:ou(x.text)),m=wo(f,S).slice(1),M=(m.length?m:[f]).slice(0,Math.max(1,Math.floor(C/a))),E=M.map((A,I)=>({at:ns(a<Cl?Math.min(I/M.length,I*.85/C):I/M.length),emotion:A,intensity:ns(A===S?P:Math.max(.45,Math.min(P,u)))}));f=E[E.length-1].emotion,u=E[E.length-1].intensity;let w=Ae[E[0].emotion][2],R=[];for(let A of v){let I=nu[A]||{},O=w in I?I[w]:A;O===null||O==="sniffle"&&w!=="sad"&&(l.body.tears||0)<.15||R.push({name:O,peak:O==="laugh"&&w==="sad"?.6:1,was:O!==A?A:null})}h.push({text:x.text,cues:p,how:_,dur:C,beats:E,accents:R,blush:p.includes("blush")&&w!=="cross"}),l.body=rv(l.body,h[h.length-1],C)});let d=h.reduce((x,g)=>x+g.dur,0),y={t:ns(e+d),emotion:f,intensity:ns(u),body:Object.fromEntries(So.map(x=>[x,ns(l.body[x])]))};return{v:1,t:ns(e),rest:[...n],residue:!!i,start:c,sentences:h,end:y}}function Jd(r,t,e=0){let n=t.map(qd),i=[],s=e;for(let o of su(r)){let a=qd(o),l=0,c=-1;for(let f=s;f<t.length;f++){let u=a&&n[f]?nv(a,n[f]):0;u>l&&(l=u,c=f)}c>=0&&l>=.5&&(i.push(c),s=c+1)}return i}var $t=(r,t)=>new RegExp(`(?<![\\p{L}\\p{M}])(?:${r})(?![\\p{L}\\p{M}])${t?"|"+t:""}`,"iu"),ov=[[["namaste"],$t("namaste?y?|namaskar|pranaam|pranam","\u0928\u092E\u0938\u094D\u0924\u0947|\u0928\u092E\u0938\u094D\u0915\u093E\u0930|\u092A\u094D\u0930\u0923\u093E\u092E"),{every:60}],[["wave"],$t("bye+|bye bye|good ?night|see you|see ya|ta-?ta|phir milte|milte hain|shubh raatri","\u092C\u093E\u092F|\u0917\u0941\u0921 ?\u0928\u093E\u0907\u091F|\u0936\u0941\u092D \u0930\u093E\u0924\u094D\u0930\u093F|\u092B\u093F\u0930 \u092E\u093F\u0932\u0924\u0947|\u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902"),{every:20,low:1}],[["wave"],/^\W*(?:hi+|hey+ (?:you|there|jaan|baby|babe)|hello+|good (?:morning|evening|afternoon))(?![\p{L}])|^\W*(?:हेलो|हैलो|हाय|गुड मॉर्निंग)/iu,{every:150}],[["kiss"],$t("mu+a+h+|kiss(?:es)?|chumm?[aiy]+|pappi","\u092E\u0941\u0906\u0939|\u091A\u0941\u092E\u094D\u092E\u0940|\u091A\u0941\u092E\u094D\u092E\u093E|\u0915\u093F\u0938 \u0926\u0947|\u{1F618}|\u{1F48B}"),{every:40}],[["clap","yay"],$t("congrat\\w*|well done|shaa?baa?sh|badhai|mubarak|proud of you|you did it|bravo|good job","\u092C\u0927\u093E\u0908|\u0936\u093E\u092C\u093E\u0936|\u092E\u0941\u092C\u093E\u0930\u0915"),{every:25}],[["luck"],$t("good luck|all the best|fingers crossed|best of luck","\u0911\u0932 \u0926 \u092C\u0947\u0938\u094D\u091F|\u0917\u0941\u0921 \u0932\u0915"),{every:30}],[["please"],$t("sorry|maaf\\w*|forgive me|my bad|galti ho gayi","\u0938\u0949\u0930\u0940|\u092E\u093E\u092B\u093C|\u092E\u093E\u092B"),{low:1,every:30}],[["please"],$t("please+|plea?se|plz+|pretty please|maan jao|maan ja na","\u092A\u094D\u0932\u0940\u091C\u093C|\u092A\u094D\u0932\u0940\u091C|\u092E\u093E\u0928 \u091C\u093E\u0913|\u092E\u093E\u0928 \u091C\u093E"),{low:1,every:30}],[["touched"],$t("(?:love|miss(?:ed)?|missing|adore) (?:you|u)|aww+|so sweet|pya+r|yaad aa\\w*|dil se|means a lot|meri jaan|mere paas","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906|\u0926\u093F\u0932 \u0938\u0947|\u0906\u0908 \u0932\u0935|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928"),{low:1,every:22}],[["cheeks","shy"],$t("sharma\\w*|blush\\w*|embarrass\\w*|sharam|you'?re making me|aise mat dekh\\w*|stop teasing|chhedo mat|chhed rahe","\u0936\u0930\u094D\u092E|\u0910\u0938\u0947 \u092E\u0924 \u0926\u0947\u0916|\u091B\u0947\u0921\u093C"),{every:22}],[["touched","cheeks"],$t("so cute|handsome|you'?re (?:so |really |the )?(?:cute|sweet|best|amazing)|kitne (?:cute|pyaa?re|acche|achhe)|cutie|cute ho","\u0915\u093F\u0924\u0928\u0947 \u092A\u094D\u092F\u093E\u0930\u0947|\u0915\u093F\u0924\u0928\u0947 \u0905\u091A\u094D\u091B\u0947|\u0939\u0948\u0902\u0921\u0938\u092E|\u0915\u094D\u092F\u0942\u091F"),{every:25}],[["shh"],$t("shh+|secret|kisi ko mat|don'?t tell|between us|raaz|chupke","\u0915\u093F\u0938\u0940 \u0915\u094B \u092E\u0924|\u0930\u093E\u091C\u093C|\u0938\u0940\u0915\u094D\u0930\u0947\u091F|\u091A\u0941\u092A\u0915\u0947"),{every:30}],[["yay","clap"],$t("ya+y+|wo+hoo+|hurray|finally|let'?s go|maza aa\\w*|khush (?:ho gayi|hoon|hu)|so happy|can'?t wait|party","\u092E\u091C\u093C\u093E \u0906|\u0916\u0941\u0936 \u0939\u094B \u0917\u0908|\u0916\u0941\u0936 \u0939\u0942\u0901|\u092B\u093E\u0907\u0928\u0932\u0940|\u092A\u093E\u0930\u094D\u091F\u0940"),{every:18}],[["wow"],$t("wo+w+|omg|oh my god|arr?e+ wa+h|wa+h|kya baat|unbelievable|no way|amazing|incredible|itna sab|mind ?blow\\w*","\u0905\u0930\u0947 \u0935\u093E\u0939|\u0935\u093E\u0939|\u0915\u094D\u092F\u093E \u092C\u093E\u0924|\u0913\u090F\u092E\u091C\u0940"),{every:16}],[["facepalm"],$t("oh god|hey bhagwan|uff+o?|not again|seriously|buddhu|pagal ho|hadd hai","\u0939\u0947 \u092D\u0917\u0935\u093E\u0928|\u0909\u092B\u093C|\u0909\u092B|\u092C\u0941\u0926\u094D\u0927\u0942|\u092A\u093E\u0917\u0932 \u0939\u094B|\u0939\u0926 \u0939\u0948"),{every:35}],[["hear"],$t("kya bola|kya kaha|say (?:that |it )?again|didn'?t (?:hear|catch)|come again|phir se bolo|sunai nahin?","\u0915\u094D\u092F\u093E \u092C\u094B\u0932\u093E|\u0915\u094D\u092F\u093E \u0915\u0939\u093E|\u0938\u0941\u0928\u093E\u0908 \u0928\u0939\u0940\u0902|\u092B\u093F\u0930 \u0938\u0947 \u092C\u094B\u0932"),{low:1,every:12}],[["nono"],$t("no no|nahin? nahin?|na na|never|bilkul nahin?|kabhi nahin?|not at all|aisa nahin?|mat kar\\w*|mat socho|no way","\u0928\u0939\u0940\u0902 \u0928\u0939\u0940\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902|\u0915\u092D\u0940 \u0928\u0939\u0940\u0902|\u092E\u0924 \u0915\u0930\u094B|\u092E\u0924 \u0938\u094B\u091A\u094B|\u0910\u0938\u093E \u0928\u0939\u0940\u0902"),{low:1,every:16}],[["wait"],$t("wait|ruk(?:o|iye)?|ruk ja\\w*|ek (?:min(?:ute)?|sec(?:ond)?)|hold on|one (?:sec(?:ond)?|minute)|hang on|slow down","\u0930\u0941\u0915\u094B|\u0930\u0941\u0915 \u091C\u093E|\u090F\u0915 \u092E\u093F\u0928\u091F|\u090F\u0915 \u0938\u0947\u0915\u0902\u0921"),{every:18}],[["shrug"],$t("no idea|(?:i )?don'?t know|not sure|who knows|pata nahin?|kya pata|idk|koi na|whatever|jo bhi","\u092A\u0924\u093E \u0928\u0939\u0940\u0902|\u0915\u094D\u092F\u093E \u092A\u0924\u093E|\u091C\u094B \u092D\u0940"),{low:1,every:12}],[["hmm","think"],/^\W*(?:hm+|umm*|let me (?:think|see)|sochne do|so+ch(?:ti|ne)?)(?![\p{L}])|(?<![\p{L}])(?:soch rahi|maybe|shayad|i wonder)(?![\p{L}])|^\W*हम्म|सोच रही|शायद/iu,{low:1,every:16}],[["idea"],$t("idea|i know|pata hai(?: kya)?|guess what|suno na|sun na|by the way|ek baat|you know what","\u092A\u0924\u093E \u0939\u0948|\u0938\u0941\u0928\u094B \u0928\u093E|\u0938\u0941\u0928 \u0928\u093E|\u090F\u0915 \u092C\u093E\u0924|\u0906\u0907\u0921\u093F\u092F\u093E"),{every:16}],[["little"],$t("thod[aiy]+(?: s[aie])?|a (?:little|bit)|little bit|just a (?:bit|little)|zara(?: s[aie])?|chhot[aiu]\\w*|tiny|slightly","\u0925\u094B\u0921\u093C|\u091C\u093C\u0930\u093E|\u091C\u0930\u093E|\u091B\u094B\u091F\u093E|\u091B\u094B\u091F\u0940"),{every:16}],[["phone"],$t("call (?:me|you|karo|karna|kar|karungi|back)|phone (?:kar\\w*|pe)","\u0915\u0949\u0932 \u0915\u0930|\u092B\u093C\u094B\u0928 \u0915\u0930|\u092B\u094B\u0928 \u0915\u0930"),{every:30}],[["eat"],$t("eat(?:ing|en)?|food|khana+|kha(?:ya|o|le|liya|ye|yi)|lunch|dinner|breakfast|nashta|hungry|bhook\\w*|pizza|biryani|momos","\u0916\u093E\u0928\u093E|\u0916\u093E\u092F\u093E|\u0916\u093E\u0913|\u0916\u093E \u0932\u0947|\u0916\u093E \u0932\u094B|\u092D\u0942\u0916|\u0928\u093E\u0936\u094D\u0924\u093E|\u0932\u0902\u091A|\u0921\u093F\u0928\u0930"),{every:30,p:.8}],[["hot"],$t("garmi|so hot|hot (?:today|day|weather)|spicy|mirchi|pasina","\u0917\u0930\u094D\u092E\u0940|\u092E\u093F\u0930\u094D\u091A\u0940|\u092A\u0938\u0940\u0928\u093E"),{every:40}],[["yawn"],$t("(?:mujhe|i'?m|so|bahut) (?:neend|sleepy|tired)|neend aa\\w*|sleepy|yawn\\w*","\u0928\u0940\u0902\u0926 \u0906|\u092E\u0941\u091D\u0947 \u0928\u0940\u0902\u0926"),{low:1,every:60}],[["touched"],$t("so ja(?:o|na)|sleep well|rest kar\\w*|take rest|aaram|sweet dreams|soya karo","\u0938\u094B \u091C\u093E\u0913|\u0906\u0930\u093E\u092E|\u0938\u094D\u0935\u0940\u091F \u0921\u094D\u0930\u0940\u092E"),{low:1,every:40}],[["type"],$t("typing|cod(?:e|ing)|laptop|email|office|slack|meeting\\w*|deadline|kaam (?:kar|hai|kaisa|khatam)\\w*","\u0932\u0948\u092A\u091F\u0949\u092A|\u0911\u092B\u093F\u0938|\u092E\u0940\u091F\u093F\u0902\u0917|\u0915\u093E\u092E \u0915\u0930|\u0915\u093E\u092E \u0915\u0948\u0938\u093E"),{every:45,p:.6}],[["write"],$t("note (?:kar|down)\\w*|likh\\w*|write|list|remind\\w*","\u0932\u093F\u0916|\u0928\u094B\u091F \u0915\u0930"),{every:45,p:.6}],[["thumbs","okay"],/^\W*(?:perfect|great|done|nice|sure|deal|got it|ho gaya|set hai|mast|badhiya|superb?|awesome)(?![\p{L}])|^\W*(?:हो गया|बढ़िया|मस्त)/iu,{every:14}],[["okay","thumbs"],/^\W*(?:ok(?:ay)?|okie|theek hai|thik hai|sahi hai|no problem|koi baat nahin?)(?![\p{L}])|^\W*(?:ठीक है|सही है|कोई बात नहीं|ओके)/iu,{every:14,p:.6}],[["come"],$t("batao(?: na)?|bata(?: na)?|bolo(?: na)?|tell me|come (?:here|on|to me)|idhar aa\\w*|aa ?jao|share karo|i'?m listening","\u092C\u0924\u093E\u0913|\u092C\u094B\u0932\u094B|\u0907\u0927\u0930 \u0906|\u0906 \u091C\u093E\u0913|\u0906\u0913 \u0928\u093E"),{low:1,every:9,p:.75}],[["both"],$t("ya phir|either|or maybe|dono|both|this or that|on (?:the|one) (?:other )?hand","\u092F\u093E \u092B\u093F\u0930|\u0926\u094B\u0928\u094B\u0902"),{every:12}]],av=$t("i(?:'?m| am| was| will|'?ll| feel| think| really| want| just|'?ve)|main|maine|mujhe|mera|meri|mere|myself","\u092E\u0948\u0902|\u092E\u0948\u0902\u0928\u0947|\u092E\u0941\u091D\u0947|\u092E\u0947\u0930\u093E|\u092E\u0947\u0930\u0940|\u092E\u0947\u0930\u0947"),lv=$t("you(?:'?re| are| did| can| will| should| have)|tum|tumne|tumhara|tumhari|tumhare|tumhe|tumse|aap|aapne|aapka|aapki","\u0924\u0941\u092E|\u0906\u092A"),cv=/[?？]\s*["'”’)]*\s*$|^\W*(?:what|how|when|who|why|where|which|kya|kaise|kaisa|kaisi|kab|kaun|kitn\w*|kyun?|kahan?)(?![\p{L}])|क्या|कैसे|कैसा|कब |कौन|कितन|क्यों|कहाँ|कहां/iu,hv=/^\W*(?:ha+n+(?: ?ha+n+)*|yes+|yeah|yep|yup|ji|bilkul|exactly|of course|absolutely|right|sahi|sach|true)(?![\p{L}])|^\W*(?:हाँ|हां|जी|बिल्कुल|सही|सच)/iu,uv=/^\W*(?:no+|nope|nah+i?n?|not really|na)(?![\p{L}])|^\W*(?:नहीं|ना )/iu,fv=$t("so|very|really|too|always|never|every|best|most|bahu?t|bohot|sabse|itn[aie]|kitn[aie]|hamesha|sirf|only|sach mein|pakka|promise","\u092C\u0939\u0941\u0924|\u0938\u092C\u0938\u0947|\u0907\u0924\u0928\u093E|\u0907\u0924\u0928\u0940|\u0907\u0924\u0928\u0947|\u0939\u092E\u0947\u0936\u093E|\u0938\u093F\u0930\u094D\u092B\u093C|\u0938\u093F\u0930\u094D\u092B|\u092A\u0915\u094D\u0915\u093E|\u0938\u091A \u092E\u0947\u0902"),dv=[["love",$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)|meri? jaan|mere jaan|adore","\u092A\u094D\u092F\u093E\u0930|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928|\u092F\u093E\u0926 \u0906")],["excited",$t("ya+y+|wo+w+|amazing|congrat\\w*|badhai|can'?t wait|wa+h|maza aa\\w*|finally|party","\u0935\u093E\u0939|\u092C\u0927\u093E\u0908|\u092E\u091C\u093C\u093E \u0906")],["shy",$t("sharma\\w*|blush\\w*|aww+|aise mat dekh\\w*|sharam","\u0936\u0930\u094D\u092E")],["playful",$t("ha(?:ha)+h?|he(?:he)+|lol|teas\\w*|pagal|buddhu|shaitan|naughty|dramebaaz|chalu|hmph","\u0939\u093E\u0939\u093E|\u0939\u0947\u0939\u0947|\u092A\u093E\u0917\u0932|\u092C\u0941\u0926\u094D\u0927\u0942|\u0936\u0948\u0924\u093E\u0928")],["worried",$t("worr\\w*|darr?\\w*|scared|not (?:okay|ok|well|feeling)|theek nahin?|hospital|tension|fikar|careful|dhyaa?n|are you ok(?:ay)?|kya hua|theek ho|sab theek|stress\\w*|bimar|sick|hurt","\u091A\u093F\u0902\u0924\u093E|\u0921\u0930 |\u0921\u0930 \u0932|\u0920\u0940\u0915 \u0928\u0939\u0940\u0902|\u0924\u092C\u0940\u092F\u0924|\u091F\u0947\u0902\u0936\u0928|\u092B\u093C\u093F\u0915\u094D\u0930|\u0927\u094D\u092F\u093E\u0928|\u0915\u094D\u092F\u093E \u0939\u0941\u0906|\u0920\u0940\u0915 \u0939\u094B|\u092C\u0940\u092E\u093E\u0930")],["sad",$t("sad|udaa?s|dukh\\w*|sorry|bura laga|akel\\w*|lonely|cry\\w*|rona","\u0909\u0926\u093E\u0938|\u0926\u0941\u0916|\u0938\u0949\u0930\u0940|\u092C\u0941\u0930\u093E \u0932\u0917\u093E|\u0905\u0915\u0947\u0932")],["tired",$t("sleepy|neend|tired|thak\\w*|yawn","\u0928\u0940\u0902\u0926|\u0925\u0915")],["pouty",$t("naraz|gussa|kutti|ignor\\w*|bhool gaye|forgot me|jao main","\u0928\u093E\u0930\u093E\u091C\u093C|\u0928\u093E\u0930\u093E\u091C|\u0917\u0941\u0938\u094D\u0938\u093E|\u092D\u0942\u0932 \u0917\u090F")],["happy",$t("happy|khush\\w*|great|mast|accha laga|achha laga|badhiya|proud|glad|nice|perfect|maza","\u0916\u0941\u0936|\u0905\u091A\u094D\u091B\u093E \u0932\u0917\u093E|\u092C\u0922\u093C\u093F\u092F\u093E|\u092E\u0938\u094D\u0924|\u092E\u091C\u093C\u093E")],["surprised",/(?<![\p{L}])(?:no way|omg)(?![\p{L}])|^\W*(?:arr?e+|what|kya|really|seriously|sach ?(?:mein|me|i)?|sacchi|अरे|सच(?: में)?|सच्ची|क्या)\s*[!?？]/iu]],tp=r=>{let t=dv.find(([,e])=>e.test(r));return t?[t[0]]:[]},fu=new Set(["sad","hurt","crying","tired","worried"]),cu=new Set(["annoyed","angry","pouty"]),pv=r=>fu.has(r)?4.5:["excited","happy","playful"].includes(r)?1.5:2.4,mv={warm:[["tell",3],["tell1",4],["low",3],["both",1.5],["me",.6],["clasp",1]],low:[["clasp",4],["tell1",2],["low",1]],cross:[["tell",2],["both",2],["ask",1],["tell1",2]]},gv={warm:[["ask1",4],["ask",3],["come",1.5]],low:[["ask1",3],["clasp",1]],cross:[["ask",4],["ask1",1]]},Qd={soft:["easy","hip","clasp"],happy:["hip","easy","hips"],love:["clasp","behind","easy"],shy:["behind","clasp"],playful:["hip","hips"],excited:["easy","hip"],surprised:["easy"],tired:["easy","clasp"],worried:["clasp","easy"],sad:["clasp","easy"],hurt:["clasp","cross"],crying:["clasp"],pouty:["cross","hips"],annoyed:["cross","hips"],angry:["cross","hips"]},hu={laugh:"laugh",giggle:"laugh",wink:"peace"},yv={think:"think",soft:"soft",ack:"nod",hello:"wave",quiet:"hear",unclear:"hear",language:"hear",night:"wave",bye:"wave"},xv=[[$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906"),"love","touched"],[$t("beautiful|pretty|cute|gorgeous|sundar|khoobsurat|hot|sexy|lovely","\u0938\u0941\u0902\u0926\u0930|\u0916\u0942\u092C\u0938\u0942\u0930\u0924|\u092A\u094D\u092F\u093E\u0930\u0940|\u0915\u094D\u092F\u0942\u091F"),"shy","shy"],[$t("got (?:the |a )?(?:job|promotion)|promoted|i won|we won|passed|good news|it worked|ho gaya|selected","\u0939\u094B \u0917\u092F\u093E|\u091C\u0940\u0924 \u0917\u092F\u093E|\u092A\u093E\u0938 \u0939\u094B"),"excited","yay"],[$t("ha(?:ha)+h?|lol|joke|funny","\u0939\u093E\u0939\u093E|\u092E\u091C\u093C\u093E\u0915"),"playful","laugh"],[$t("sad|upset|tired|stressed|lonely|hurt|sick|thak\\w*|udaa?s|bimar|pareshan|bad day|rough day|headache|dard","\u0925\u0915|\u0909\u0926\u093E\u0938|\u092A\u0930\u0947\u0936\u093E\u0928|\u092C\u0940\u092E\u093E\u0930|\u0926\u0930\u094D\u0926|\u0905\u0915\u0947\u0932"),"worried","touched"],[$t("guess what|no way|really|pata hai","\u092A\u0924\u093E \u0939\u0948"),"surprised",null],[$t("hello|hi+|hey+|good morning|namaste","\u0939\u0947\u0932\u094B|\u0939\u093E\u092F|\u0928\u092E\u0938\u094D\u0924\u0947"),"happy","wave"]],_v={soft:[["smile",3,2],["brows",2,1.1],["glance",1,1.3]],happy:[["grin",3,1.9],["scrunch",2,1],["brows",2,1.1]],love:[["melt",3,2],["smile",2,2.2],["bite",1,1.3]],playful:[["scrunch",3,1.1],["smirk",3,1.6],["onebrow",2,1.4],["wink",1,.5],["glance",1,1.2]],excited:[["grin",3,1.8],["brows",2,1],["scrunch",1.5,1]],shy:[["bite",3,1.5],["glance",2,1.4],["melt",1,1.8]],surprised:[["brows",3,1.1],["onebrow",2,1.3]],pouty:[["puff",2,1.2],["glance",2,1.5],["eyeroll",1,1]],annoyed:[["eyeroll",2,1],["onebrow",2,1.4],["puff",1,1.1]],worried:[["press",2,1.3],["melt",1,1.6]],sad:[["press",2,1.5],["melt",1,1.8]],tired:[["melt",1,2]]},uu=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},Nl=class{constructor(t=Math.random){this.rnd=t,this.seg=null,this.plan=[],this.last={},this.recent=[],this.free=0,this.bits=[],this.state="",this.since=0,this.hello=!1,this.stanceAt=-1e9,this.head=[0,0,0],this.face={},this.gaze=null,this.lean=0,this.leanTo=0,this.nodAt=0,this.log=[]}bit(t,e,n={}){this.bits.push({kind:t,t0:e,dur:{nod:520,nods:950,shake:1e3,tilt:1600,lift:700,flash:520,beat:560,away:1100,dip:900}[t]||800,amp:1,...n})}bitsNow(t){let e=this.head=[0,0,0],n=this.face={},i=(s,o)=>{n[s]=(n[s]||0)+o};this.gaze=null,this.push=0,this.bits=this.bits.filter(s=>t<s.t0+s.dur);for(let s of this.bits){let o=(t-s.t0)/s.dur;if(o<0)continue;let a=hi(Math.min(1,o/.25))*hi(Math.min(1,(1-o)/.35)),l=s.amp,c=Math.sin(Math.PI*o);s.kind==="nod"?e[0]+=6*l*c*c-1.2*l*Math.sin(2*Math.PI*o)*a:s.kind==="nods"?e[0]+=5.5*l*Math.max(0,Math.sin(Math.PI*2*o))+3.6*l*Math.max(0,-Math.sin(Math.PI*2*o))*.9+0:s.kind==="shake"?e[1]+=9*l*Math.sin(2*Math.PI*1.75*o)*(1-o)*a*1.3:s.kind==="tilt"?(e[2]+=5.5*l*a*(s.side||1),e[0]+=.8*l*a):s.kind==="lift"?e[0]-=3*l*a:s.kind==="dip"?e[0]+=5*l*a:s.kind==="beat"?(s.how==="lift"?e[0]-=4.6*l*c:s.how==="turn"?(e[1]+=4.4*l*a*s.side,e[2]+=2.6*l*a*s.side,e[0]+=1.6*l*c):e[0]+=6.4*l*c*c,this.push+=l*c,s.fam==="cross"?(i("browDown",.34*l*a),i("noseSneer",.1*l*a)):s.fam==="low"?i("browInnerUp",.34*l*a):(i("browInnerUp",.24*l*a),i(s.side>0?"browOuterUpLeft":"browOuterUpRight",.4*l*a),i(s.side>0?"browOuterUpRight":"browOuterUpLeft",.26*l*a),i("eyeWide",.16*l*a))):s.kind==="glow"&&(i("mouthSmile",.24*l*a),i("cheekSquint",.24*l*a),i("eyeSquint",.06*l*a)),s.brow&&(n.browOuterUp=(n.browOuterUp||0)+.34*s.brow*a,n.browInnerUp=(n.browInnerUp||0)+.22*s.brow*a),s.look&&(this.gaze=[s.look[0]*a,s.look[1]*a])}return e}family(t){return fu.has(t)?"low":cu.has(t)?"cross":"warm"}ok(t,e,n){return e-(this.last[t]??-1e9)>=n*1e3}play(t,e,n,{size:i=1,mirror:s}={}){let o=t.D.emotes[e];return o?(s===void 0&&(s=!(o.use.L&&o.use.R)&&this.rnd()<.35),t.play(e,{size:i,mirror:s}),this.last[e]=n,this.recent=[e,...this.recent].slice(0,4),this.free=n+t.em.dur*1e3,this.log.push([Math.round(n),e]),this.log.length>60&&this.log.shift(),!0):!1}stance(t,e,n,i=!1){if(!i&&n-this.stanceAt<11e3)return;let s=(Qd[e]||Qd.soft).filter(o=>o!==t.st?.name);!s.length||!t.D.stances[s[0]]||(this.stanceAt=n,t.stance(s[Math.floor(this.rnd()*s.length)],{mirror:this.rnd()<.4,time:2.2}))}read(t,e,n,i){let s=t.seg,o=s.tr;if(this.plan=[],!o)return;let a=s.sum||1,l=s.exact?s.read:null,c=s.read?.how.lean||[],f=(s.read?.T||0)/100,u=f?a/f:1,h=0,d=Math.max(0,(this.free-n)/1e3-.5),y=0;o.sentences.forEach((g,p)=>{let _=s.est[p],b=h,v=g.text||"";h+=_;let S=g.beats?.at(-1)||{},P=S.emotion||t.e,C=this.family(P),m=v.split(/\s+/).filter(Boolean).length,M=B=>(l&&B?i.when(l,p,v,B.index):null)??b+fe((B&&B.index||0)/Math.max(1,v.length),0,.92)*Math.max(.2,_-.35),E=(B,Z,it=0)=>this.plan.push({at:B,lead:it,f:Z}),w=cv.test(v),R=hv.exec(v),A=!R&&uv.exec(v),I=fv.exec(v);R?E(M(R),B=>this.bit("nods",B,{amp:C==="low"?.6:1}),.1):A?E(M(A),B=>this.bit("shake",B,{amp:.85}),.1):!c.length&&(b>0||y)&&E(b,B=>this.bit("lift",B,{amp:.6+.5*this.rnd()}),.15),w&&E(b+_*.55,B=>this.bit("tilt",B,{side:this.rnd()<.5?1:-1,amp:1,brow:1.1,dur:Math.max(1200,_*700)})),c.length||(I&&!(R&&I.index<4)?E(M(I),B=>this.bit("nod",B,{amp:.7,brow:C==="low"?.3:.8}),.12):!w&&m>4&&E(b+_*(.4+.3*this.rnd()),B=>this.bit("nod",B,{amp:.5}))),m>7&&this.rnd()<.45&&E(b+.1,B=>this.bit("away",B,{look:[(this.rnd()<.5?-1:1)*(6+4*this.rnd()),2+3*this.rnd()],dur:700+500*this.rnd()}));let O=(.72+.5*Ae[P][1])*(C==="low"?.75:1)*(1+.12*(s.act?.[p]||0)),U=c.filter(B=>B[0]/100*u>=b-.05&&B[0]/100*u<b+_-.05),k=this.rnd()<.5?1:-1;U.forEach((B,Z)=>{k=-k;let it=this.rnd(),yt=k;E(B[0]/100*u,wt=>this.bit("beat",wt,{amp:O*B[1],how:R&&Z===0||it<.5?"nod":it<.72||B&&_<1.2?"lift":"turn",side:yt,fam:C,dur:470+190*this.rnd()}),.2)});let W=(_v[P]||[]).filter(([B])=>B!==this.small&&(B!=="wink"||this.ok("wink",n+b*1e3,40)));if(W.length&&!(g.accents||[]).length&&b-(this.smallAt??-9)>2.6&&this.rnd()<.8){let B=uu(W,this.rnd),Z=W.find(yt=>yt[0]===B)[2],it=U.length?U.at(-1)[0]/100*u:b+_*.6;this.small=B,this.smallAt=it,B==="wink"&&(this.last.wink=n+b*1e3),E(it,yt=>{B==="glance"&&this.bit("away",yt,{look:[(this.rnd()<.5?-1:1)*(9+4*this.rnd()),-2+5*this.rnd()],dur:Z*1e3}),t.acc.push({name:B,t0:yt,dur:Z*1e3*(.85+.3*this.rnd()),peak:.85+.2*this.rnd()})},.15)}let L=[],z=null;for(let[B,Z,it]of ov){let yt=Z.exec(v);if(!yt||C==="low"&&!it.low||this.rnd()>(it.p??1))continue;let wt=B.filter(St=>e.D.emotes[St]&&this.ok(St,n+b*1e3,it.every));if(wt.length){z=[wt[0]===this.recent[0]&&wt[1]||wt[0],M(yt),1];break}}if(!z){for(let B of g.accents||[])if(hu[B.name]&&this.ok(hu[B.name],n,18)&&this.rnd()<.7){z=[hu[B.name],b+.2,1];break}}if(z)L.push(z);else{let B=w?gv:mv,Z=(w?.72:m<4?.18:.66)*(C==="low"?.6:1),it=lv.exec(v),yt=av.exec(v);if(this.rnd()<Z){let wt=.86+.14*this.rnd();if(!w&&it&&it.index<14&&this.ok("you",n,14)&&this.rnd()<.5&&C!=="low")L.push(["you",M(it),wt]);else if(!w&&yt&&yt.index<14&&this.ok("me",n,14)&&this.rnd()<.45)L.push(["me",M(yt),wt]);else{let St=B[C].filter(([Q])=>e.D.emotes[Q]&&!this.recent.slice(0,2).includes(Q));St.length&&L.push([uu(St,this.rnd),b+Math.min(.55,_*.3),C==="low"?.85:wt])}}_>5.2&&!w&&L.push([uu(B[C],this.rnd),b+_*.62,.9])}for(let[B,Z,it]of L){let yt=e.D.emotes[B];if(!yt)continue;let wt=Math.min(.9,yt.keys[0].t*.85),St=Math.max(0,Z-wt),Q=yt.keys.at(-1).t;St<d&&!(z&&St>d-.9)&&(!z||d-St>1.4)||(d=Math.max(St,0)+Q-.55+pv(P)*(z?.4:1),y++,this.recent=[B,...this.recent].slice(0,4),this.plan.push({at:Z,lead:wt,hand:B,f:(rt,vt)=>this.play(vt,B,rt,{size:it})}))}});let x=s.read?.how.ph||[];this.smallAt=-9,x.forEach((g,p)=>{let _=g[1]/100*u,b=((x[p+1]?.[0]??s.read.T+60)-g[1])/100,v=this.family(t.e);this.rnd()<.7&&this.plan.push({at:_,lead:.03,f:(S,P)=>P._blink()}),b>.25&&this.plan.push({at:_,lead:.05,f:S=>{!fu.has(t.e)&&!cu.has(t.e)&&this.bit("glow",S,{amp:.9+.3*this.rnd(),dur:700+Math.min(900,b*900)}),this.rnd()<.4&&this.bit("tilt",S,{amp:.7,side:this.rnd()<.5?1:-1,dur:1500})}}),g[2]>2.2&&v!=="cross"&&this.plan.push({at:_,lead:.3,f:S=>this.bit("lift",S,{amp:.7,brow:.9,dur:760})})}),this.plan.forEach(g=>{g.u=g.at/a,g.by=g.at}),this.plan.sort((g,p)=>g.by-g.lead-(p.by-p.lead))}heard(t,e,n,i){let s=String(t||""),o=xv.find(([a])=>a.test(s));this.said=null,o&&(e.goal={e:o[1],x:.55,until:i+7e3},o[2]&&this.ok(o[2],i,25)&&!n.busy&&(this.play(n,o[2],i+1),this.took=i)),this.bit("nod",i+120,{amp:.8})}turn(t,e,n,i){let s=this.state;if(this.state=t,this.since=i,this.did=0,t==="listening")n.busy&&!["wave","namaste"].includes(n.em.name)&&n.ease(),this.bit("tilt",i,{amp:.5,side:this.rnd()<.5?1:-1,dur:2400,brow:.4}),this.nodAt=i+1800+1200*this.rnd(),(["cross","behind"].includes(n.st?.name)||this.rnd()<.3)&&this.stance(n,"soft",i,!cu.has(e.e));else if(t==="thinking"){let o=this.side=this.rnd()<.5?-1:1;this.bit("away",i+260,{look:[9*o,8],dur:1500}),this.bit("tilt",i+260,{side:o,amp:.7,dur:1900,brow:.5})}else t==="speaking"&&n.busy&&["hmm","think","clasp"].includes(n.em.name)?n.ease():t==="idle"&&s==="speaking"&&(this.nodAt=i+2500)}tick(t,e,{F:n,M:i,audio:s,state:o,quiet:a,lips:l}){let c=s&&!s.paused&&!s.ended,f=c?"speaking":o==="opening"?"listening":o==="speaking"?this.state==="speaking"||!this.state?"speaking":"thinking":o||"idle";f!==this.state&&this.turn(f,n,i,t),this.note&&(this.heard(this.note,n,i,t),this.note=null);let u=t-this.since;if(c&&n.seg&&!n.seg.hold&&n.seg!==this.seg){this.seg=n.seg;let h=/desk-prompts\/([a-z]+)-/.exec(n.seg.src||s.currentSrc||s.src||"")?.[1],d=yv[h];!this.hello&&h!=="think"&&h!=="soft"&&h!=="ack"?(this.hello=!0,/namast|नमस्/i.test(n.seg.tr?.sentences?.[0]?.text||"")||this.play(i,"wave",t)):d==="wave"&&this.ok("wave",t,8)?this.play(i,"wave",t):d==="hear"&&this.ok("hear",t,8)?this.play(i,"hear",t):d==="think"?i.busy||this.play(i,"hmm",t):d==="soft"?this.bit("tilt",t,{amp:1,dur:1800,side:1}):d==="nod"&&this.bit("nods",t,{amp:.8}),a||this.stance(i,n.e,t),this.read(n,i,t,l),a&&(this.plan=this.plan.filter(y=>!y.hand))}if(c&&this.plan.length&&this.seg===n.seg){let h=isFinite(s.duration)&&s.duration>0?s.duration:this.seg.sum,d=s.currentTime;for(;this.plan.length;){let y=this.plan[0],x=y.u*h-y.lead;if(d<x)break;this.plan.shift(),d-x<.7&&(!y.hand||!i.busy||i.em.t>i.em.dur-.9||["_rest","hmm","clasp"].includes(i.em.name))&&y.f(t,i)}}f==="listening"?t>this.nodAt&&(this.bit(this.rnd()<.3?"nods":"nod",t,{amp:.45+.35*this.rnd(),brow:this.rnd()<.35?.5:0}),this.nodAt=t+2100+2600*this.rnd(),this.rnd()<.22&&this.bit("tilt",t+300,{side:this.rnd()<.5?1:-1,amp:.7,dur:2600})):f==="thinking"&&!a&&(!this.did&&u>1300&&!i.busy?(this.did=1,this.play(i,this.rnd()<.7?"hmm":"think",t)):this.did===1&&u>8e3&&!i.busy&&(this.did=2,this.play(i,"hair",t))),this.leanTo=f==="listening"?2.6:f==="thinking"?-.8:0,this.lean+=(this.leanTo-this.lean)*(1-Math.exp(-e/.6)),i.auto=!a&&f==="idle"&&u>6e3,i.auto||(i.nextStance=Math.max(i.nextStance,i.t+5),i.nextFidget=Math.max(i.nextFidget,i.t+4)),this.bitsNow(t)}};var Mw=Math.PI/180,fe=(r,t,e)=>Math.min(e,Math.max(t,r)),hi=r=>(r=fe(r,0,1),r*r*(3-2*r)),wr=(r,t,e)=>r<t?hi(r/t):r>1-e?hi((1-r)/e):1,du={sad:.6,hurt:.55,crying:.45,tired:.6,worried:.8,shy:.8},ep={giggle:(r,t)=>({h:[-1.2*Math.sin(r*Math.PI*6)*t,0,1.5*t],c:.6*t*Math.abs(Math.sin(r*Math.PI*6))}),laugh:(r,t)=>{let e=Math.abs(Math.sin(r*Math.PI*7));return{h:[(-3-1.2*e)*t,0,2*t],c:1.2*t*e}},smirk:(r,t)=>({h:[0,1.5*t,2*t]}),wink:(r,t)=>({h:[0,0,3*t]}),sigh:(r,t)=>({h:[(r<.4?-1.5*r/.4:-1.5+5*(r-.4)/.6)*t,0,0],c:(r<.4?1.6*r/.4:1.6*(1-(r-.4)/.6))*t}),gasp:(r,t)=>({h:[-2.5*t,0,0],c:.9*t}),eyeroll:(r,t)=>({h:[0,-2.5*t,-2.5*t]}),sniffle:(r,t)=>({h:[-1.5*t,0,0],c:.35*t})},np={happy:[0,1],love:[0,-2],shy:[2.5,-3],playful:[0,2.5],tired:[0,1.5],sad:[0,1],hurt:[0,-1],crying:[0,1.5],pouty:[-3,-1.5],annoyed:[-1.5,0]},vv={relieved:"soft",thinking:"soft",celebrate:"excited",sleepy:"tired",confused:"worried",dizzy:"surprised",listening:"soft",idle:"soft",serious:"soft"},bv={excited:"excited",happy:"happy",sad:"sad"},Mv=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},Dl=class{constructor(t=Math.random){this.rnd=t,this.past=[],this.base=["soft",.35],this.residue=!1,this.e=this.from="soft",this.tc=-1e9,this.x=.35,this.w=1,this.lastStep=0,this.body={tears:0,redness:0,blush:0,flush:0},this.seg=null,this.acc=[],this.clips=new Map,this.final=null,this.goal=null,this.idleSince=performance.now(),this.home=null}setMood(t){let e=Kd(t);this.base=[e[0],e[1]],this.residue=e[2]}state(t){return{t,emotion:this.e,intensity:this.x,body:{...this.body}}}event(t){if(t.type==="audio"&&t.url){try{this.clips.set(new URL(t.url,location.href).href,{text:t.text||"",face:t.face||null,mood:t.mood||""})}catch{}this.clips.size>30&&this.clips.delete(this.clips.keys().next().value)}else t.type==="final"&&(this.final={text:t.text||"",face:t.face||null})}parsed(t,e){if(e&&e.length)return e.map(([i,s])=>({text:i,cues:s||[]}));let n=this.final?.face;if(n&&n.length){let i=Jd(t,n.map(s=>s[0]));if(i.length)return i.map(s=>({text:n[s][0],cues:n[s][1]||[]}))}return su(t).map(i=>({text:i,cues:Il(i).length?[]:tp(i)}))}colour(t,e,n,i,s){let o=n.slice(0,e).reverse().find(c=>c.e)?.e||(this.x>.4?this.e:"soft"),a=Ae[o][2],l=bv[i];if(!l){let c=o==="worried"&&e>0;if(i==="serious"||a!=="warm"&&a!=="open"&&!c||Ae[this.base[0]][2]!=="warm")return;let f=/[?？]/.test(t.text),u=/!/.test(t.text),h=this.past.slice(0,2),d=c?{love:3,soft:2}:s>.8?{happy:3,playful:2.4,excited:u||s>1.6?2:.5}:s<-.8?{love:3,soft:2,shy:.5}:{soft:2,happy:2+(u?2:0),love:f?.8:1.8,playful:f?2:1.4};l=Mv(Object.entries(d).map(([y,x])=>[y,h.includes(y)?x*.3:x]),this.rnd)}t.cues=[l,...t.cues||[]],t.e=l,t.want=fe(.5+.09*s+(/!/.test(t.text)?.06:0),.4,.75),this.past.unshift(l),this.past.length=Math.min(3,this.past.length)}clip(t,e,n){let i=this.clips.get(t.currentSrc||t.src)||{text:""},s=this.parsed(i.text,i.face);if(!s.length){this.seg={audio:t,tr:null};return}let o=n?.read(t)||null,a=isFinite(t.duration)&&t.duration>0?t.duration:o?o.T/100:0,l=o&&a?n.starts(o,s.map(x=>x.text)):null,c=l&&l.every(x=>x!==null)&&l.every((x,g)=>!g||x>l[g-1])&&l.at(-1)<a?l.map((x,g)=>(l[g+1]??a)-x):null,f=c||s.map(x=>ou(x.text)),u=f.reduce((x,g)=>x+g,0)||1,h=0;s.forEach((x,g)=>{let p=h/u*(a||u)*100,_=p+f[g]/u*(a||u)*100,b=(o?.how.ph||[]).filter(S=>S[1]>p+8&&S[0]<_-8),v=b.reduce((S,P)=>S+P[1]-P[0],0);h+=f[g],x.act=v?b.reduce((S,P)=>S+P[3]*(P[1]-P[0]),0)/v:0,x.e=x.cues.find(S=>S in Ae)||Il(x.text).find(S=>S in Ae)||null,x.e?x.act>.3&&(x.want=x.cues.includes(x.e)?fe(.65+.08*x.act,.6,.85):void 0):this.colour(x,g,s,i.mood,x.act)});let d=$d(s,{step:.75,durs:c,prev:this.state(e/1e3),now:e/1e3,base:this.base,residue:this.residue}),y=d.sentences.map(x=>x.dur);this.seg={audio:t,tr:d,est:y,sum:y.reduce((x,g)=>x+g,0)||1,i:-1,read:o,exact:!!c,act:s.map(x=>x.act)}}cue(t,e){let n=Yd(vv[t]||t);n&&(n in Mr?this.accent(n,1,e):n==="blush"?this.goal={e:"shy",x:.5,until:e+5e3,blush:!0}:this.seg?.tr||(this.goal={e:n,x:.5,until:e+6e3}))}accent(t,e,n){let i=Ae[this.e][2],s=nu[t]||{},o=i in s?s[i]:t;o&&this.acc.push({name:o,t0:n,dur:(Mr[o]||1)*1e3,peak:e})}tick(t,e,n,i=null){if(n&&!n.paused&&!n.ended&&(!this.seg||this.seg.audio!==n||(n.currentSrc||n.src)!==this.seg.src)&&(this.seg={audio:n,tr:null,hold:!0,src:n.currentSrc||n.src}),this.seg?.hold&&!(i&&i.waiting(this.seg.audio))){let u=this.seg.src;this.clip(this.seg.audio,e,i),this.seg.src=u}let s=this.e,o=this.x,a=!1,l=this.seg?.audio,c=l&&!l.paused&&!l.ended;if(c&&this.seg.tr){let u=this.seg,h=isFinite(l.duration)&&l.duration>0?l.duration:u.sum,d=l.currentTime/h*u.sum,y=0,x=0;for(;y<u.est.length-1&&x+u.est[y]<=d;)x+=u.est[y],y++;let g=u.tr.sentences[y],p=fe((d-x)/(u.est[y]||1),0,1),_=g.beats.filter(b=>b.at<=p).pop()||g.beats[0];if(y!==u.i){u.i=y;for(let b of g.accents)this.acc.push({name:b.name,t0:e,dur:(Mr[b.name]||1)*1e3,peak:b.peak})}s=_.emotion,o=_.intensity,a=!!g.blush,this.idleSince=e,this.home=null,this.goal=null}else{if(this.seg&&!c&&e-this.idleSince>600&&(this.seg=null),c&&(this.idleSince=e),!this.home&&e-this.idleSince>1500&&(this.home=this.state(e/1e3)),this.goal&&e<this.goal.until)s=this.goal.e,o=this.goal.x,a=!!this.goal.blush;else if(this.home){let u=ru(this.home,e/1e3,this.base);s=u.emotion,o=u.intensity,this.goal=null}s!==this.e&&(s=e-this.lastStep>=Cl*1e3?wo(this.e,s)[1]:this.e)}s!==this.e&&(this.from=this.e,this.tc=e,this.e=s,this.lastStep=e),this.x+=fe(o-this.x,-iu*t,iu*t),this.w=hi((e-this.tc)/(jd*1e3));let f=Ll(this.e,this.x,a);if(this.from!==this.e&&this.w<1){let u=Ll(this.from,this.x);for(let h in f)f[h]=this.w*f[h]+(1-this.w)*u[h]}this.body=au(this.body,f,t),this.acc=this.acc.filter(u=>e-u.t0<u.dur)}};var ui=Math.PI*2,pu=r=>r-ui*Math.round(r/ui),Ul={face:{V:.66,top:.075},waist:{V:1.16,top:.1},full:{V:0,top:0}},Fl=class{constructor(t){this.K=t,this.v=this.read(),this.s=null,this.pts=new Map,this.spin=0,this.room=null,this.taps=[]}read(){let t={};try{t=JSON.parse(this.K.get("kosmos.momo.view")||"{}")||{}}catch{}let e=(s,o,a,l=0)=>Number.isFinite(s)?fe(s,o,a):l,n=e(t.z,.4,6,1),i=Math.max(0,1-1/n);return{m:Ul[t.m]?t.m:"waist",z:n,x:e(t.x,-.3*i,.3*i),y:e(t.y,-1.2*i,1.2*i),t:e(t.t,-Math.PI,Math.PI)}}keep(){clearTimeout(this.saving),this.saving=setTimeout(()=>{this.room||this.K.set("kosmos.momo.view",JSON.stringify({...this.v,t:pu(this.v.t)})),this.K.tell?.()},400)}pick(t){Ul[t]&&(this.spin=0,this.v={m:t,z:1,x:0,y:0,t:ui*Math.round(this.v.t/ui)},this.keep())}reset(){this.pick(this.v.m)}enter(t=.36){this.room||(this.room={back:{...this.v},low:t,at:null}),this.v={m:"room",z:1,x:0,y:0,t:ui*Math.round(this.v.t/ui)},this.spin=0}leave(){if(!this.room)return;let t=this.room.back;this.room=null,this.spin=0,this.v={...t,t:t.t+ui*Math.round((this.v.t-t.t)/ui)}}toward(t){this.room&&(this.room.at=t,Object.assign(this.v,{z:1,x:0,y:0}),t&&t.t!==void 0&&(this.v.t=t.t+ui*Math.round((this.v.t-t.t)/ui)),this.spin=0)}base(t,e){if(this.v.m==="room"){let s=this.room?.at,o=this.room?.low||0,a=Math.max(t+.17,.95/e*(1-o)),l=s?Math.max(s.V,s.W/e*(1-o)):a,c=l/(1-o);return[c,(s?s.floor?l/2-s.floor:s.y:t/2+.03)-c*o/2]}let n=Ul[this.v.m]||Ul.waist;if(this.v.m==="full"){let s=Math.max((t+.02)*1.12,.86/e);return[s,s*.45]}let i=Math.max(n.V,n.V*.46/e*.9);return[i,t+n.top-i/2]}frame(t,e,n,i,s=!1){let o=t.aspect||.46,a=this.v,l=this.pts.size>0,[c,f]=this.base(n,o);!l&&Math.abs(this.spin)>.02&&(a.t+=this.spin*i,this.spin*=Math.exp(-i/.45),Math.abs(this.spin)<=.02&&this.keep());let u=c/a.z,h=hi((1.3-u)/.7),d={V:u,px:a.x,cy:f+a.y,t:a.t},y=this.s||(this.s={x:e.x*.6,...d}),x=s?1:1-Math.exp(-i/(l?.045:.16));y.x+=(e.x*(.35+.5*h)-y.x)*(s?1:1-Math.exp(-i/.9));for(let S in d)y[S]+=(d[S]-y[S])*x;let g=y.V/2/Math.tan(t.fov*Math.PI/360),p=Math.cos(y.t),_=Math.sin(y.t),b=y.x+p*y.px,v=-_*y.px;t.position.set(b+_*g,y.cy+g*.02,v+p*g),t.lookAt(b,y.cy,v),this.now={V:y.V,asp:o,t:pu(y.t)}}hold(t){let e=this.v,n=this.now?.asp||.46,[i,s]=this.base(t,n);e.z=fe(e.z,i/2.9,i/.24);let o=i/e.z,a=Math.max(.12,.3-o*n*.12);if(e.x=fe(e.x,-a,a),e.y=fe(s+e.y,Math.min(.35,s),Math.max(t-.03,s))-s,!this.room){let l=Math.max(0,i-o)/2;e.x=fe(e.x,-l*n,l*n),e.y=fe(e.y,-l,l)}}bind({on:t,top:e,tap:n,twice:i,down:s}){let o=()=>this.now?this.now.V/innerHeight:.001,a=this.pts,l=()=>{let[h,d]=[...a.values()];return{d:Math.hypot(h.x-d.x,h.y-d.y)||1,a:Math.atan2(d.y-h.y,d.x-h.x),x:(h.x+d.x)/2,y:(h.y+d.y)/2}},c=h=>h.isTrusted!==!1&&t(h),f=h=>{h.stopImmediatePropagation(),h.preventDefault()};addEventListener("pointerdown",h=>{!c(h)||h.button!==void 0&&h.button>0||(f(h),!(a.size>=2)&&(s?.(),a.set(h.pointerId,{x:h.clientX,y:h.clientY}),this.spin=0,a.size===1?this.one={id:h.pointerId,x:h.clientX,y:h.clientY,at:h.timeStamp||performance.now(),moved:!1,vx:0,t:performance.now()}:(this.g={...l(),turn:0,slide:0,mode:""},this.one&&(this.one.moved=!0))))},!0),addEventListener("pointermove",h=>{let d=a.get(h.pointerId);if(!d)return;f(h);let y=h.clientX-d.x,x=h.clientY-d.y;d.x=h.clientX,d.y=h.clientY;let g=this.v,p=o(),_=e();if(a.size===1){let I=this.one;if(!I||I.id!==h.pointerId)return;if(!I.moved){if(Math.hypot(d.x-I.x,d.y-I.y)<9)return;I.moved=!0;return}let O=performance.now(),U=Math.max(4,O-I.t);I.t=O,g.t-=y*.0105,I.vx+=(-y*.0105/U*1e3-I.vx)*.4,this.room&&(g.y+=x*p,this.hold(_));return}let b=this.g,v=l();if(!b)return;let S=g.z,P=!this.room,C=P?0:pu(v.a-b.a),m=v.d/b.d,M=P?0:v.x-b.x,E=P?0:v.y-b.y;b.turn+=C,b.slide+=M,b.grow=(b.grow||1)*m,!b.mode&&(Math.abs(b.turn)>.14||Math.abs(b.slide)>26)?b.mode=Math.abs(Math.log(b.grow))>.16?"zoom":"turn":!b.mode&&Math.abs(Math.log(b.grow))>.1&&(b.mode="zoom"),g.z*=m,this.hold(_);let w=p*innerHeight,R=w*S/g.z,A=(w-R)/innerHeight;b.mode!=="turn"?(g.x+=(v.x-innerWidth/2)*A-M*p,g.y+=-(v.y-innerHeight/2)*A+E*p):(g.t+=-C*1.15-M*.0075,g.y+=E*p),this.hold(_),Object.assign(b,v)},!0);let u=h=>{if(!a.delete(h.pointerId))return;f(h);let d=this.one;if(a.size){this.g=null;let[y,x]=[...a.entries()][0];this.one={id:y,x:x.x,y:x.y,at:0,moved:!0,vx:0,t:performance.now()}}else{if(d&&!d.moved&&h.type==="pointerup"){let y=h.timeStamp||performance.now(),x=this.last,g=this.room?300:320;if(this.last={t:y,x:h.clientX,y:h.clientY},x&&y-x.t<g&&Math.hypot(x.x-h.clientX,x.y-h.clientY)<40)this.last=null,clearTimeout(this.wait),i();else{clearTimeout(this.wait);let p=h.clientX,_=h.clientY,b=y-d.at>600;this.wait=setTimeout(()=>n(p,_,b),g+10)}}else d&&Math.abs(d.vx)>.6&&performance.now()-d.t<60&&(this.spin=fe(d.vx,-9,9));this.one=this.g=null,this.keep()}};for(let h of["pointerup","pointercancel"])addEventListener(h,u,!0);for(let h of["blur","pagehide"])addEventListener(h,()=>{a.clear(),this.one=this.g=null})}};var wv={tops:{V:.92,top:-.42,W:.78},bottoms:{V:1.24,floor:.05,W:.84},feet:{V:.62,floor:.07,W:.74,t:.35},necklace:{V:.5,top:-.38,W:.38},earrings:{V:.34,top:-.19,W:.32,t:.75},head:{V:.36,top:-.15,W:.34},bracelet:{V:.58,top:-.66,W:.56},nails:{V:.5,top:-.66,W:.5}},Sv={bracelet:1,nails:1},Tv=["top","over","low","belt"],Ev={top:["redtop","croptop"],low:["jeans","pants"],off:[["croptop","jeans"],["croptop","pants"],["redtop","pants"]]},Av={sets:["down","peace","hair"],tops:["down","peace"],bottoms:["down"],feet:["down"],necklace:["touched"],earrings:["hair"],head:["cheeks","hair"]},Ol=r=>r[Math.floor(Math.random()*r.length)],To=class{constructor(t,e){Object.assign(this,{m:t,K:e,shelves:[],P:null,on:new Set,nails:t.wr.choice.nails||"none",tab:"sets",busy:null,old:[],seq:0,acts:0,acting:null,open:!1,why:"",top:"redtop",low:"jeans"})}static last(t,e){let n={};try{n=JSON.parse(t.get("kosmos.momo.wear")||"{}")||{}}catch{}let i=e.nails?.[n.nails]?n.nails:"none";if(Array.isArray(n.items)){let a=n.items.filter(c=>Object.hasOwn(e.items,c)),l=Array.isArray(n.hide)?n.hide:[];if(a.length||n.items.length===0)return{items:a,hide:l,nails:i}}let s={...e.default},o=[];if(!n.items)for(let a of e.slots)a.options.some(l=>l.key===n[a.key])&&!(n[a.key]==="none"&&a.key==="outfit")&&(s[a.key]=n[a.key]);["a","a2"].includes(s.outfit)||(s.inner=e.default.inner);for(let a of e.slots)for(let l of a.options.find(c=>c.key===s[a.key])?.items||[])e.items[l]&&!o.includes(l)&&o.push(l);return{items:o,hide:[],nails:i}}async learn(){if(this.P)return;let t=JSON.parse(new TextDecoder().decode(await this.m.file("momo-pieces.json"))),e=this.m.cfg.wardrobe;if(this.P)return;this.shelves=t.shelves.map(o=>({...o,options:o.options.filter(a=>!a.items||a.items.every(l=>e.items[l]))})),this.P=new Map(this.shelves.filter(o=>o.key!=="sets"&&o.key!=="nails").flatMap(o=>o.options.map(a=>[a.key,a]))),this.K.post?.({thumbs:t.thumbs});let n=this.m.wr.choice,i=this.m.wr.worn(),s=n.items&&n.hide||[];this.on=new Set([...this.P.values()].filter(o=>o.items.every(a=>i.includes(a))&&!s.includes(o.mesh)).map(o=>o.key)),this.keep()}keep(){for(let t of this.on){let e=this.P.get(t).has||[];e.includes("top")&&!e.includes("low")&&(this.top=t),e.includes("low")&&!e.includes("top")&&(this.low=t)}this.worn({key:"sets",options:this.shelves.find(t=>t.key==="sets")?.options||[]}).length||(this.mix=this.body(this.on))}body(t){return[...t].filter(e=>this.P.get(e).at.some(n=>Tv.includes(n)))}worn(t){if(t.key==="nails")return[this.nails];if(t.key!=="sets")return t.options.filter(n=>this.on.has(n.key)).map(n=>n.key);let e=this.body(this.on).sort().join();return t.options.filter(n=>[...n.on].sort().join()===e).map(n=>n.key)}state(){let t=this.shelves.map(n=>({key:n.key,name:n.name,need:!1,on:this.worn(n),options:n.options.map(i=>({key:i.key,name:i.name,color:i.color}))})),e=this.emotes();return e.length&&t.push({key:"emotes",name:"Emotes",need:!1,on:this.acting?[this.acting]:[],options:e}),{open:this.open,bare:!!this.bare,tab:this.tab,busy:this.busy,why:this.why,slots:t}}emotes(){return Object.entries(this.m.moves?.D?.emotes||{}).filter(([t,e])=>!t.startsWith("_")&&e?.label&&e.keys?.length).map(([t,e])=>({key:t,name:e.label}))}act(t){let e=this.m;if(!e.ready||!e.moves?.D?.emotes?.[t]||t.startsWith("_")||(this.tab!=="emotes"&&this.go("emotes"),!e.talk.play(e.moves,t,performance.now())))return;let n=++this.acts;this.acting=t,this.K.tell?.(),setTimeout(()=>{n===this.acts&&(this.acting=null,this.K.tell?.())},(e.moves.em?.dur||2)*1e3+200)}enter(t){let e=this.m;this.open=!0,this.bare=!1,this.why="",e.stage.enter(t),e.moves.ease(),this.go(this.tab="sets"),this.learn().catch(n=>{console.warn("Momo: wardrobe",n),this.why="Her clothes didn't load. Is Moo on?"}).then(()=>this.K.tell?.())}clear(t=!this.bare){this.bare=t,this.K.tell?.()}leave(){this.open&&(this.open=this.bare=!1,this.m.stage.leave(),this.m.moves.st?.name==="clasp"&&this.m.moves.stance("easy",{time:1.8}),this.free(2),this.K.tell?.())}go(t){let e=wv[t],n=this.m,i=n.box.top+n.wr.lift;this.tab=t,this.why="",n.stage.toward(e?{V:e.V,W:e.W,y:e.floor?null:i+e.top,floor:e.floor,t:e.t||0}:null),e||(n.stage.v.t=Math.PI*2*Math.round(n.stage.v.t/(Math.PI*2))),n.moves.stance(Sv[t]?"clasp":"easy",{time:1.6}),this.K.tell?.()}has(t,e){return[...t].some(n=>this.P.get(n).has?.includes(e))}add(t,e){let n=this.P.get(e);for(let i of t)i!==e&&this.P.get(i).at.some(s=>n.at.includes(s))&&t.delete(i);return t.add(e),t}whole(t,e=[]){for(let n of["top","low"])this.has(t,n)||this.add(t,e.includes(this[n])?Ev[n].find(i=>!e.includes(i)):this[n]);return this.has(t,"legs")||t.add("inner"),t}no(t){this.why=t,this.K.tell?.()}async wear(t,e){let n=this.shelves.find(a=>a.key===t),i=n?.options.find(a=>a.key===e);if(!n||!i&&e!=="none")return;let s=new Set(this.on),o=this.nails;if(t==="nails")o=e===o?"none":e;else if(t==="sets"){let a=this.worn(n);if(!i&&!a.length)return;for(let l of this.body(s))s.delete(l);if(i&&!a.includes(e))for(let l of i.on)this.add(s,l)}else if(i&&!s.has(e))this.add(s,e);else for(let a of i?[i]:n.options)s.delete(a.key);await this.put(s,o,t,e)}build(t,e){let n=[...t].map(s=>this.P.get(s)),i=[...new Set(n.flatMap(s=>s.items))];return{items:i,hide:[...this.P.values()].filter(s=>s.mesh&&!t.has(s.key)&&i.includes(s.items[0])).map(s=>s.mesh),nails:e}}async put(t,e=this.nails,n="",i=""){let s=this.m,o=s.wr,a=++this.seq,l=[this.on,this.nails],c=[...t].some(u=>!this.on.has(u)),f=this.build(t,e);this.on=t,this.nails=e,this.busy=n+"."+i,this.why="",this.K.tell?.();try{if(await Promise.all(f.items.map(h=>o.load(h))),a!==this.seq||s.wr!==o)return;await o.wear(f),s.contact.dress(),s.nodes.dress(),s.moves.solid?.dress(o),s.shine=performance.now(),s.settle?.(),this.keep(),this.K.set("kosmos.momo.wear",JSON.stringify(f));let u=(Av[n]||[]).filter(h=>s.talk.ok(h,performance.now(),9));s.feel.accent("smile",1,performance.now()+250),c&&u.length&&!s.moves.busy&&setTimeout(()=>{a===this.seq&&s.ready&&s.talk.play(s.moves,Ol(u),performance.now())},350),this.old=[...o.worn(),...this.old].filter((h,d,y)=>y.indexOf(h)===d),this.free(6)}catch(u){console.warn("Momo: wardrobe",u),a===this.seq&&([this.on,this.nails]=l,this.why="That one didn't load. Is Moo on?")}a===this.seq&&(this.busy=null,this.K.tell?.())}free(t){let e=this.m.wr,n=e.worn(),i=this.old.filter(s=>!n.includes(s)&&s!=="jeans");for(let s of i.slice(t))e.drop(s),this.m.nodes.forget(s);this.old=this.old.filter(s=>e.got[s])}shuffle(){if(!this.P)return;let t=o=>this.shelves.find(a=>a.key===o)?.options||[],e=new Set,n=Math.random()<.25,i=(o,a,l=.7)=>{let c=t(o).filter(a);c.length&&Math.random()<l&&this.add(e,Ol(c).key)};if(Math.random()<.5)for(let o of Ol(t("sets").filter(a=>!this.worn({key:"sets",options:t("sets")}).includes(a.key))).on)this.add(e,o);else i("tops",()=>!0,1),this.has(e,"low")||i("bottoms",o=>o.has?.includes("low"),1);e.add("inner");let s=o=>{for(let a of t(o))a.desi&&e.add(a.key)};if(n){s("necklace"),s("earrings"),s("bracelet"),e.add("tikka");for(let o of t("feet"))o.desi&&e.add(o.key)}else i("necklace",o=>!o.desi),i("earrings",o=>!o.desi,.85),i("bracelet",o=>!o.desi),i("feet",o=>o.at.includes("footL")&&!o.desi,1);for(let o of e)this.P.has(o)||e.delete(o);return this.go("sets"),this.put(this.whole(e),Ol([...t("nails").map(o=>o.key),"none"]),"sets","")}reset(){if(!this.P)return;let t=this.m.cfg.wardrobe,e=t.slots.flatMap(n=>n.options.find(i=>i.key===t.default[n.key])?.items||[]);return this.go("sets"),this.put(new Set([...this.P.values()].filter(n=>n.items.every(i=>e.includes(i))).map(n=>n.key)),"none","sets","")}tick(){}};function Fi(){let r="_aAxeEiIoOuURpbmfvwTDtdnlrszSJckgNhy",t=r.length,e=Object.fromEntries([...r].map((dt,pt)=>[dt,pt])),n={AA:"a",AE:"A",AH:"x",AO:"O",AW:"aU",AY:"aI",B:"b",CH:"c",D:"d",DH:"D",EH:"E",ER:"R",EY:"e",F:"f",G:"g",HH:"h",IH:"I",IY:"i",JH:"J",K:"k",L:"l",M:"m",N:"n",NG:"N",OW:"o",OY:"OI",P:"p",R:"r",S:"s",SH:"S",T:"t",TH:"T",UH:"U",UW:"u",V:"v",W:"w",Y:"y",Z:"z",ZH:"J"},i=new Set("aAxeEiIoOuUR"),s="",o=dt=>{let pt=s.indexOf(`
`+dt+" ");return pt<0?null:s.slice(pt+dt.length+2,s.indexOf(`
`,pt+1))},a={\u0915:"k",\u0916:"k",\u0917:"g",\u0918:"g",\u0919:"N",\u091A:"c",\u091B:"c",\u091C:"J",\u091D:"J",\u091E:"n",\u091F:"t",\u0920:"t",\u0921:"d",\u0922:"d",\u0923:"n",\u0924:"T",\u0925:"T",\u0926:"D",\u0927:"D",\u0928:"n",\u092A:"p",\u092B:"f",\u092C:"b",\u092D:"b",\u092E:"m",\u092F:"y",\u0930:"r",\u0932:"l",\u0933:"l",\u0935:"v",\u0936:"S",\u0937:"S",\u0938:"s",\u0939:"h",\u0915\u093C:"k",\u0916\u093C:"k",\u0917\u093C:"g",\u091C\u093C:"z",\u0921\u093C:"r",\u0922\u093C:"r",\u092B\u093C:"f",\u0929:"n",\u0931:"r"},l={"\u093E":"a","\u093F":"I","\u0940":"i","\u0941":"U","\u0942":"u","\u0943":"rI","\u0947":"e","\u0948":"E","\u094B":"o","\u094C":"O","\u0949":"O","\u0945":"A","\u0946":"e","\u094A":"o"},c={\u0905:"x",\u0906:"a",\u0907:"I",\u0908:"i",\u0909:"U",\u090A:"u",\u090B:"rI",\u090F:"e",\u0910:"E",\u0913:"o",\u0914:"O",\u0911:"O",\u090D:"A",\u0912:"o",\u090E:"e"};function f(dt){let pt=dt.normalize("NFC").replace(/([कखगजडढफनर])़/g,(st,j)=>({\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C",\u0928:"\u0929",\u0930:"\u0931"})[j]).replace(/[‌‍]/g,""),mt=[];for(let st=0;st<pt.length;st++){let j=pt[st];pt[st+1]==="\u093C"&&(j={\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C"}[j]?j+"\u093C":j,st++);let at=j.length>1?{\u0921:"r",\u0922:"r",\u091C:"z",\u092B:"f",\u0915:"k",\u0916:"k",\u0917:"g"}[j[0]]:a[j];if(at){mt.push([at,0]);let Y=pt[st+1];Y==="\u094D"?st++:Y in l?(mt.push([l[Y],0]),st++):mt.push(["x",1])}else if(j in c)mt.push([c[j],0]);else if(j==="\u0902"){let Y=a[pt[st+1]];if(!Y)continue;mt.push([/[pbmf]/.test(Y)?"m":/[kg]/.test(Y)?"N":"n",0])}else j==="\u0903"&&mt.push(["h",0])}let V=st=>i.has(st[0][st[0].length-1]),X=st=>st.map(j=>j[0]).join(""),K=mt.slice();K.length>2&&K.at(-1)[1]&&K.pop();let G=K.slice();for(let st=G.length-2;st>1;st--)G[st][1]&&st+2<G.length&&!V(G[st-1])&&V(G[st-2])&&!V(G[st+1])&&V(G[st+2])&&G.splice(st,1);return[...new Set([X(G),X(K)])]}let u=[["chh","c"],["tion","Sxn"],["sion","Jxn"],["igh","aI"],["aa","a"],["ai","E"],["au","O"],["aw","O"],["ay","e"],["ee","i"],["ea","i"],["ei","e"],["ey","e"],["ii","i"],["oo","u"],["uu","u"],["ou","aU"],["ow","aU"],["oy","OI"],["oi","OI"],["ch","c"],["ck","k"],["kh","k"],["gh","g"],["jh","J"],["th","T"],["dh","D"],["ph","f"],["bh","b"],["sh","S"],["zh","J"],["ng","Ng"],["qu","kv"],["wh","v"]];function h(dt,pt){let mt="",V=0;for(pt&&(dt=dt.replace(/([^aeiou])e$/,"$1").replace(/([^aeiou])\1/g,"$1"));V<dt.length;){let X=u.find(([j])=>dt.startsWith(j,V));if(X){mt+=X[1],V+=X[0].length;continue}let K=dt[V],G=V===dt.length-1,st=dt[V+1];mt+=K==="a"?G||dt.length<3?"a":pt?"A":"x":K==="e"?pt?"E":"e":K==="i"?G?"i":"I":K==="o"?pt?"O":"o":K==="u"?G?"u":pt?"x":"U":K==="y"?G?"i":"y":K==="t"?pt?"t":"T":K==="d"?pt?"d":"D":K==="c"?/[eiy]/.test(st||"")?"s":"k":K==="w"?pt?"w":"v":K==="q"?"k":K==="x"?"ks":K==="j"?"J":/[bfghklmnprsvz]/.test(K)?K:"",V++}return mt.replace(/(.)\1+/g,"$1")}let d={a:"e",b:"bi",c:"si",d:"di",e:"i",f:"Ef",g:"Ji",h:"ec",i:"aI",j:"Je",k:"ke",l:"El",m:"Em",n:"En",o:"o",p:"pi",q:"kyu",r:"ar",s:"Es",t:"ti",u:"yu",v:"vi",w:"dxblyu",x:"Eks",y:"vaI",z:"zEd"},y={hmm:"hm",hm:"hm",hmmm:"hm",mm:"m",mmm:"m",mhm:"mhm",umm:"xm",um:"xm",uh:"x",uhh:"x",ugh:"xg",aww:"O",aw:"O",awww:"O",ooh:"u",oh:"o",ohh:"o",ohhh:"o",ah:"a",ahh:"a",haha:"haha",hahaha:"hahaha",hehe:"hehe",hehehe:"hehehe",hihi:"hihi",shh:"S",shhh:"S",psst:"pst",boo:"bu",moo:"mu",na:"na",naa:"na",yaar:"yar",uff:"xf",arre:"are",arrey:"are",haan:"ha",han:"ha",nahi:"nxhi",nahin:"nxhi",hai:"hE",main:"mE",mein:"me",kya:"kya",kyun:"kyu",kyu:"kyu",toh:"To",woh:"vo",yeh:"ye",hoon:"hu",hun:"hu",hu:"hu",aur:"Or",bhi:"bi",hi:"hi",ho:"ho",ka:"ka",ki:"ki",ke:"ke",ko:"ko",se:"se",me:"me",mai:"mE"},x=new Set(["hi","me","ho","hu","ki","oh","ah","mm","um","na","main","han","hun","boo","moo"]);function g(dt){if(/[ऀ-ॿ]/.test(dt))return f(dt);let pt=dt.toLowerCase().replace(/[’`]/g,"'").replace(/^'+|'+$/g,"");if(!pt)return[];let mt=[],V=o(pt);if(!V&&/'s$|s'$/.test(pt)){let G=o(pt.replace(/'s$|'$/,""));G&&(V=G+(/[ptkfT]$/.test(G)?"s":"z"))}if(!V){for(let[G,st]of[[/s$/,"z"],[/ed$/,"d"],[/d$/,"d"],[/ing$/,"IN"],[/in'?$/,"In"],[/er$/,"R"],[/ly$/,"li"]])if(G.test(pt)&&pt.length>4){let j=o(pt.replace(G,""))||G.source!=="s$"&&o(pt.replace(G,"e"));if(j){V=j+st;break}}}let X=pt.replace(/'/g,""),K=X.replace(/(.)\1{2,}/g,"$1$1");return V&&mt.push(V),X in y&&(x.has(X)?mt.push(y[X]):mt.unshift(y[X])),/^[A-Z]{2,4}$/.test(dt)&&mt.push([...pt].map(G=>d[G]||"").join("")),!V&&K!==X&&o(K.replace(/(.)\1/g,"$1"))&&mt.push(o(K.replace(/(.)\1/g,"$1"))),X in y&&!x.has(X)||(mt.push(h(K,!1)),V||mt.push(h(K,!0))),[...new Set(mt)].filter(Boolean)}let p="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),_="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" "),b=dt=>dt<20?p[dt]:dt<100?_[dt/10|0]+(dt%10?" "+p[dt%10]:""):dt<1e3?p[dt/100|0]+" hundred"+(dt%100?" "+b(dt%100):""):dt<1e5?b(dt/1e3|0)+" thousand"+(dt%1e3?" "+b(dt%1e3):""):"";function v(dt){let pt=String(dt||"").normalize("NFC").replace(/(\d),(?=\d)/g,"$1").replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*|https?:\S+/g," "),mt=[];for(let V of pt.matchAll(/[ऀ-ॣ॰-ॿ‌‍]+|[A-Za-z][A-Za-z'’]*|\d+|[%&+]/g)){let X=V[0];if(/^\d+$/.test(X)){let G=+X,st=G<1e5?b(G).split(" ").map(j=>g(j)[0]||"").join(""):"";mt.push(st?[st,"*"]:["*"]);continue}if(/^[%&+]$/.test(X)){mt.push([X==="&"?"And":X==="%"?"pRsEnt":"plxs","*"]);continue}let K=g(X);K.length&&mt.push(K)}return mt}let S=16e3,P=160,C=400,m=512,M=40,E=null;function w(){if(E)return E;let dt=new Float32Array(C),pt=new Float32Array(m/2),mt=new Float32Array(m/2),V=new Uint16Array(m),X=[];for(let at=0;at<C;at++)dt[at]=.5-.5*Math.cos(2*Math.PI*at/(C-1));for(let at=0;at<m/2;at++)pt[at]=Math.cos(2*Math.PI*at/m),mt[at]=Math.sin(2*Math.PI*at/m);for(let at=0,Y=9;at<m;at++){let D=0;for(let ct=0;ct<Y;ct++)at>>ct&1&&(D|=1<<Y-1-ct);V[at]=D}let K=at=>1127*Math.log(1+at/700),G=K(60),st=K(7600),j=[];for(let at=0;at<M+2;at++)j.push(700*(Math.exp((G+(st-G)*at/(M+1))/1127)-1)*m/S);for(let at=0;at<M;at++){let[Y,D,ct]=j.slice(at,at+3),xt=[];for(let N=Math.ceil(Y);N<=ct;N++){let T=N<=D?(N-Y)/(D-Y):(ct-N)/(ct-D);T>0&&xt.push(N,T)}xt.length||xt.push(Math.round(D),1),X.push(xt)}return E={win:dt,cs:pt,sn:mt,rev:V,bank:X}}function R(dt){let{win:pt,cs:mt,sn:V,rev:X,bank:K}=w(),G=Math.max(1,Math.ceil(dt.length/P)),st=new Float32Array(G*M),j=new Float32Array(G),at=new Float32Array(m),Y=new Float32Array(m),D=new Float32Array(m/2+1);for(let T=0;T<G;T++){let q=T*P-C/2,$=0;at.fill(0),Y.fill(0);for(let H=0;H<C;H++){let ot=q+H,ft=ot>0&&ot<dt.length?dt[ot]-.97*dt[ot-1]:0,nt=ot>=0&&ot<dt.length?dt[ot]:0;$+=nt*nt,at[X[H]]=ft*pt[H]}for(let H=2;H<=m;H<<=1){let ot=H>>1,ft=m/H;for(let nt=0;nt<m;nt+=H)for(let lt=0;lt<ot;lt++){let _t=nt+lt,bt=_t+ot,Tt=mt[lt*ft],Et=V[lt*ft],Pt=at[bt]*Tt+Y[bt]*Et,Nt=Y[bt]*Tt-at[bt]*Et;at[bt]=at[_t]-Pt,Y[bt]=Y[_t]-Nt,at[_t]+=Pt,Y[_t]+=Nt}}for(let H=0;H<=m/2;H++)D[H]=at[H]*at[H]+Y[H]*Y[H];for(let H=0;H<M;H++){let ot=K[H],ft=0;for(let nt=0;nt<ot.length;nt+=2)ft+=D[ot[nt]]*ot[nt+1];st[T*M+H]=Math.log(ft+1e-7)}j[T]=Math.sqrt($/C)}let ct=new Float32Array(G);for(let T=0;T<G;T++){let q=0;for(let $=0;$<M;$++)q+=st[T*M+$];ct[T]=q/M}let xt=[...ct].sort((T,q)=>q-T),N=xt[Math.min(G-1,G*.15|0)];for(let T=0;T<st.length;T++)st[T]=Math.max(-3,(st[T]-N)/4+.5);return{F:st,L:j,T:G}}let A=null;function I(dt){let pt=atob(dt),mt=pt.length>>1,V=new Float32Array(mt);for(let X=0;X<mt;X++){let K=pt.charCodeAt(2*X)|pt.charCodeAt(2*X+1)<<8;K>32767&&(K-=65536),V[X]=K}return V}function O(dt){dt.her&&(St=dt.her),dt.dict&&(s=`
`+dt.dict+`
`),dt.net&&(A={layers:dt.net.layers.map(pt=>{let mt=I(pt.w),V=I(pt.b);for(let X=0;X<mt.length;X++)mt[X]*=pt.ws;for(let X=0;X<V.length;X++)V[X]*=pt.bs;return{...pt,w:mt,b:V}}),prior:dt.net.prior})}function U({F:dt,T:pt}){let mt=dt,V=M;A.layers.forEach((X,K)=>{let{out:G,k:st,d:j,w:at,b:Y}=X,D=new Float32Array(pt*G),ct=st>>1;for(let N=0;N<pt;N++)for(let T=0;T<st;T++){let q=Math.min(pt-1,Math.max(0,N+(T-ct)*j))*V,$=T*G*V;for(let H=0;H<G;H++){let ot=0,ft=$+H*V;for(let nt=0;nt<V;nt++)ot+=at[ft+nt]*mt[q+nt];D[N*G+H]+=ot}}let xt=K===A.layers.length-1;for(let N=0;N<pt;N++)for(let T=0;T<G;T++){let q=D[N*G+T]+Y[T];D[N*G+T]=xt||q>0?q:.05*q}if(X.skip)for(let N=0;N<D.length;N++)D[N]+=mt[N];mt=D,V=G});for(let X=0;X<pt;X++){let K=-1e9,G=0;for(let st=0;st<t;st++)K=Math.max(K,mt[X*t+st]);for(let st=0;st<t;st++)G+=Math.exp(mt[X*t+st]-K);G=K+Math.log(G);for(let st=0;st<t;st++)mt[X*t+st]-=G}return mt}function k(dt,pt,mt,{prior:V=A?.prior,scale:X=.7}={}){let K=new Float32Array(pt*(t+1));for(let bt=0;bt<pt;bt++){let Tt=-1e9;for(let Et=0;Et<t;Et++){let Pt=Math.max(-9,dt[bt*t+Et]-X*(V?V[Et]:0));K[bt*(t+1)+Et]=Pt,Et&&(Tt=Math.max(Tt,Pt))}K[bt*(t+1)+t]=Tt-.9}let G=[],st=(bt,Tt,Et,Pt=0)=>(G.push({p:bt,from:Tt,w:Et,cost:Pt}),G.length-1),j=[],at=st(0,[[-1,0]],-1),D=[[at,0],[-1,0]];mt.forEach((bt,Tt)=>{j=[],bt.forEach((Nt,jt)=>{let tt=Nt==="*",It=D.map(([Mt,Lt])=>[Mt,Lt+(tt?6:jt?1.2:0)]);for(let Mt of tt?"*":Nt){let Lt=tt?t:e[Mt],Ft=st(Lt,It,Tt),At=st(Lt,[[Ft,0]],Tt);G[At].stay=!0,tt&&(G[At].stay=!0),It=[[At,0]]}j.push(...It)}),at=st(0,j.map(([Nt])=>[Nt,1]),-1),G[at].stay=!0;let Et=st(t,[...j.map(([Nt])=>[Nt,14]),[at,14]],-2),Pt=st(t,[[Et,0]],-2);G[Pt].stay=!0,D=[...j,[at,0],[Pt,1]]}),G[0].stay=!0;let ct=G.length,xt=new Set(D.map(([bt])=>bt));if(pt<mt.length)return null;let N=new Float32Array(ct).fill(-1e9),T=new Float32Array(ct),q=new Int32Array(pt*ct),$=bt=>(Tt,Et)=>Et+K[bt*(t+1)+G[Tt].p];for(let bt=0;bt<ct;bt++)for(let[Tt,Et]of G[bt].from)Tt===-1&&(N[bt]=$(0)(bt,-Et),q[bt]=-1);for(let bt=1;bt<pt;bt++){let Tt=$(bt),Et=bt*ct;for(let Pt=0;Pt<ct;Pt++){let Nt=-1e9,jt=Pt,tt=G[Pt];tt.stay&&(Nt=N[Pt]);for(let[It,Mt]of tt.from)It>=0&&N[It]-Mt>Nt&&(Nt=N[It]-Mt,jt=It);T[Pt]=Nt<=-1e8?-1e9:Tt(Pt,Nt),q[Et+Pt]=jt}[N,T]=[T,N]}let H=-1,ot=-1e9;for(let bt of xt)bt>=0&&N[bt]>ot&&(ot=N[bt],H=bt);if(H<0||ot<=-1e8)return null;let ft=new Int32Array(pt);for(let bt=pt-1;bt>=0;bt--)ft[bt]=H,H=q[bt*ct+H];let nt=[],lt=0,_t=0;for(let bt=0;bt<pt;bt++){let Tt=G[ft[bt]],Et=nt.at(-1);if(Et&&(ft[bt]===ft[bt-1]||G[ft[bt]].from.some(([Nt])=>Nt===ft[bt-1])&&Tt.p===Et.p&&Tt.w===Et.w&&Tt.stay)?Et.e=bt+1:nt.push({p:Tt.p,s:bt,e:bt+1,w:Tt.w}),Tt.p&&Tt.p<t){let Nt=-1e9;for(let jt=0;jt<t;jt++)Nt=Math.max(Nt,K[bt*(t+1)+jt]);lt+=K[bt*(t+1)+Tt.p]-Nt,_t++}else Tt.p===t&&(lt-=1.5,_t++)}return{seg:nt,fit:_t?lt/_t:0}}function W(dt,pt,{prior:mt=A?.prior,scale:V=.5,sw:X=3.2}={}){let K=new Float32Array(t),G=new Float32Array(t),st=new Int8Array(pt*t),j=(ct,xt)=>Math.max(-9,dt[ct*t+xt]-V*(mt?mt[xt]:0));for(let ct=0;ct<t;ct++)K[ct]=j(0,ct);for(let ct=1;ct<pt;ct++){let xt=0;for(let N=1;N<t;N++)K[N]>K[xt]&&(xt=N);for(let N=0;N<t;N++){let T=K[xt]-X>K[N];G[N]=(T?K[xt]-X:K[N])+j(ct,N),st[ct*t+N]=T?xt:N}[K,G]=[G,K]}let at=0;for(let ct=1;ct<t;ct++)K[ct]>K[at]&&(at=ct);let Y=new Int8Array(pt);for(let ct=pt-1;ct>=0;ct--)Y[ct]=at,at=st[ct*t+at];let D=[];for(let ct=0;ct<pt;ct++){let xt=D.at(-1);xt&&xt.p===Y[ct]?xt.e=ct+1:D.push({p:Y[ct],s:ct,e:ct+1,w:-1})}return{seg:D,fit:0}}function L(dt,pt,mt){if(!dt.seg.some(X=>X.p===t))return dt;let V=[];for(let X of dt.seg)if(X.p!==t)V.push(X);else{let K=X.e-X.s,G=W(pt.subarray(X.s*t,X.e*t),K);for(let st of G.seg)V.push({p:st.p,s:st.s+X.s,e:st.e+X.s,w:X.w})}return{...dt,seg:V}}let z=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"],B=z.length,Z={_:[0,0,0,0,0,0,0,0,.55,.3],a:[.31,.06,.13,.02,0,0,0,0,1,.75],A:[.26,.07,.16,.14,0,0,0,0,1,.8],x:[.15,.05,.1,.04,0,0,0,0,.62,.35],e:[.16,.08,.15,.24,0,0,0,0,.9,.8],E:[.2,.07,.14,.15,0,0,0,0,.95,.75],i:[.07,.1,.15,.32,0,0,0,0,.9,.9],I:[.11,.08,.13,.18,0,0,0,0,.75,.6],o:[.15,.03,.03,0,.2,.46,0,0,.95,1],O:[.23,.04,.05,0,.18,.3,0,0,1,.9],u:[.05,.02,0,0,.12,.74,0,0,.95,1.15],U:[.09,.04,.02,0,.14,.48,0,0,.8,.9],R:[.11,.04,.06,0,.13,.26,.3,0,.8,.6],p:[.05,0,0,0,0,0,0,0,.45,.1],b:[.05,0,0,0,0,0,0,0,.45,.1],m:[.04,0,0,0,0,0,0,0,.5,.1],f:[.04,0,0,.04,0,0,0,0,.75,.35],v:[.05,0,0,.03,0,0,0,0,.65,.25],w:[.05,.01,0,0,.06,.78,0,0,.8,1.2],T:[.085,.08,.1,.05,0,0,0,.9,.75,.15],D:[.08,.08,.1,.05,0,0,0,.8,.65,.12],t:[.045,.13,.07,.09,0,0,1,0,.8,.14],d:[.05,.13,.07,.08,0,0,1,0,.75,.14],n:[.055,.11,.06,.07,0,0,1,0,.7,.12],l:[.1,.11,.06,.05,0,0,1,0,.6,.14],r:[.085,.06,.04,0,.1,.16,.5,0,.6,.28],s:[.025,.17,.11,.17,0,0,.3,0,1,.4],z:[.03,.16,.1,.15,0,0,.3,0,.95,.35],S:[.04,.05,.05,0,.3,.24,0,0,1,.7],c:[.04,.06,.05,0,.26,.2,.5,0,.95,.6],J:[.045,.06,.05,0,.24,.18,.5,0,.9,.55],k:[.09,.07,.05,.03,0,0,0,0,.35,.08],g:[.09,.07,.05,.03,0,0,0,0,.35,.08],N:[.08,.06,.04,.03,0,0,0,0,.35,.08],h:[.1,.05,.03,0,0,0,0,0,.12,.04],y:[.07,.12,.08,.24,0,0,0,0,.6,.5]},it=[0,0,0,1,1,1,0,0];function yt(dt,pt,mt){let V=new Float32Array(pt*B),X=dt.map(([Y,D,ct])=>({c:Y,s:D,e:ct,m:Z[Y],v:i.has(Y)})),K=new Float32Array(pt),G=[];for(let Y=0;Y<pt;Y++)K[Y]=20*Math.log10((mt[Y]||0)+1e-5);for(let Y of X){Y.p=-100;for(let D=Y.s;D<Y.e;D++)Y.p=Math.max(Y.p,K[D]);Y.v&&G.push(Y.p)}G.sort((Y,D)=>Y-D);let st=G.length?G[G.length>>1]:-20;for(let Y of X)Y.g=Y.v?Math.min(1.38,Math.max(.66,1.1+(Y.p-st)*.045+Math.min(.12,(Y.e-Y.s-9)*.012))):1;for(let Y=0,D=0;Y<pt;Y++){for(;D<X.length-1&&X[D].e<Y-34;)D++;let ct=new Float32Array(8),xt=new Float32Array(8);for(let N=D;N<X.length&&X[N].s<=Y+34;N++){let T=X[N],q=T.e-T.s,$=Math.min(3,q*.22),H=T.s+$,ot=T.e-1-$,ft=Y<H?H-Y:Y>ot?Y-ot:0,nt=Y<H;for(let lt=0;lt<8;lt++){let _t=it[lt],bt=_t?nt?6.5:5:nt?3.9:3.5,Tt=T.m[_t?9:8]*Math.exp(-Math.pow(ft/bt,1.35));if(Tt<1e-4)continue;let Et=T.m[lt];T.c==="_"&&lt===0&&q<22&&(Et=.035),ct[lt]+=Tt*Et*(lt<4||lt===4?T.g:1),xt[lt]+=Tt}}for(let N=0;N<8;N++)V[Y*B+N]=xt[N]?ct[N]/Math.max(xt[N],.18):0}X.forEach((Y,D)=>{let ct="pbm".includes(Y.c),xt="fv".includes(Y.c);if(!ct&&!xt)return;let N=ct?8:9,T=Y.s-.8,q=Y.e-(ct&&Y.c!=="m"?1.2:.6),$=ct?4.6:4.2;if(q-T<$){let nt=(T+q)/2;T=nt-$/2,q=nt+$/2}let H=ct?4.6:5,ot=ct?4.2:4.6,ft=ct?1:Y.c==="v"?.8:1;for(let nt=Math.max(0,Math.floor(T-H));nt<Math.min(pt,q+ot+1);nt++){let lt=nt<T?1-(T-nt)/H:nt>q?1-(nt-q)/ot:1;lt>0&&(V[nt*B+N]=Math.max(V[nt*B+N],ft*lt*lt*(3-2*lt)))}});let j=new Float32Array(pt*B),at=[.06,.24,.4,.24,.06];for(let Y=0;Y<pt;Y++)for(let D=0;D<B;D++){if(D>7){j[Y*B+D]=V[Y*B+D];continue}let ct=0;for(let xt=-2;xt<=2;xt++)ct+=at[xt+2]*V[Math.min(pt-1,Math.max(0,Y+xt))*B+D];j[Y*B+D]=ct}return j}function wt(dt,pt){let mt=dt.length>>1,V=new Float32Array(mt);for(let ct=0;ct<mt;ct++)V[ct]=(dt[2*ct]+dt[2*ct+1])/2;let X=pt.length,K=new Float32Array(X),G=[...pt].sort((ct,xt)=>xt-ct)[X*.1|0]||0,st=280,j=16,at=62,Y=new Float32Array(at+2);for(let ct=0;ct<X;ct++){if(pt[ct]<G*.12)continue;let xt=ct*80-st/2;if(xt<0||xt+st+at+2>mt)continue;let N=1e-9;for(let _t=0;_t<st;_t++)N+=V[xt+_t]*V[xt+_t];let T=0,q=0,$=N;for(let _t=1;_t<at+2;_t++){if($+=V[xt+st+_t-1]**2-V[xt+_t-1]**2,_t<j-1)continue;let bt=0;for(let Tt=0;Tt<st;Tt++)bt+=V[xt+Tt]*V[xt+Tt+_t];Y[_t]=bt/Math.sqrt(N*Math.max($,1e-9))}for(let _t=j;_t<=at;_t++)Y[_t]>Y[_t-1]&&Y[_t]>=Y[_t+1]&&Y[_t]>T+.04&&(T=Y[_t],q=_t);if(T<.55)continue;let H=Y[q-1],ot=Y[q],ft=Y[q+1],nt=H-2*ot+ft,lt=q+(nt?.5*(H-ft)/nt:0);K[ct]=12*Math.log2(8e3/lt/100)}let D=K.slice();for(let ct=2;ct<X-2;ct++)if(K[ct]){let xt=[K[ct-2],K[ct-1],K[ct],K[ct+1],K[ct+2]].filter(Boolean).sort((N,T)=>N-T);D[ct]=xt.length>2?xt[xt.length>>1]:0}return D}let St={st:14,sd:2.5,range:6,rsd:2.5},Q=dt=>{let pt=dt.filter(mt=>mt).sort((mt,V)=>mt-V);return pt.length?pt[pt.length>>1]:0},rt=(dt,pt)=>{let mt=dt.filter(V=>V).sort((V,X)=>V-X);return mt.length?mt[Math.min(mt.length-1,mt.length*pt|0)]:0};function vt(dt,pt,mt,V){let X=H=>20*Math.log10((mt[H]||0)+1e-5),K=[],G=null,st=0;dt.forEach(([H,ot,ft,nt])=>{if(H==="_"){G=null;return}nt>=0&&(st=Math.max(st,nt+1)),(!G||nt!==G.w||nt<0&&i.has(H))&&K.push(G={w:nt,s:ot,e:ft,v:[],n:0}),G.e=ft,G.n++,i.has(H)&&G.v.push([ot,ft])});let j=[];dt.forEach(([H,ot,ft])=>{let nt=j.at(-1);if(H==="_"){ft-ot>=14&&j.push(null);return}nt?nt.e=ft:(j.length&&j.pop(),j.push({s:ot,e:ft}))});let at=j.filter(Boolean),Y=Q([...V]);for(let H of at){let ot=[...V.slice(H.s,H.e)],ft=Q(ot),nt=[...V.slice(Math.max(H.s,H.e-22),H.e)];H.rise=Q(nt)&&ft?Q(nt)-ft:0,H.st=ft,H.range=rt(ot,.92)-rt(ot,.08),H.act=ft?Math.max(-2.5,Math.min(2.5,(ft-St.st)/St.sd*.6+(H.range-St.range)/St.rsd*.5)):0}for(let H of K){let ot=null;for(let[ft,nt]of H.v){let lt=-99,_t=0,bt=ft;for(let Et=ft;Et<nt;Et++){let Pt=X(Et);Pt>lt&&(lt=Pt,bt=Et),V[Et]>_t&&(_t=V[Et])}let Tt=lt+(nt-ft)*.5;(!ot||Tt>ot.z)&&(ot={z:Tt,L:lt,p:_t,at:bt,n:nt-ft})}H.b=ot}let D=K.filter(H=>H.b),ct=H=>{let ot=D.map(H),ft=ot.reduce((lt,_t)=>lt+_t,0)/(ot.length||1),nt=Math.sqrt(ot.reduce((lt,_t)=>lt+(_t-ft)**2,0)/(ot.length||1))||1;return lt=>(lt-ft)/Math.max(nt,.001)},xt=ct(H=>H.b.p||Y),N=ct(H=>H.b.L),T=ct(H=>H.b.n);for(let H of D)H.k=.6*xt(H.b.p||Y)+.45*N(H.b.L)+.2*T(H.b.n)-(H.e-H.s<16||H.n<3?.35:0);let q=[];for(let H of D)H.k<.15&&D.length>2||D.some(ot=>ot!==H&&Math.abs(ot.b.at-H.b.at)<38&&ot.k>H.k)||q.push([H.b.at,Math.min(1,Math.max(.25,.35+H.k*.4)),H.w]);let $=Array.from({length:st},()=>null);for(let H of K)H.w>=0&&($[H.w]=$[H.w]?[$[H.w][0],H.e]:[H.s,H.e]);return{words:$,lean:q,ph:at.map(H=>[H.s,H.e,+H.rise.toFixed(1),+H.act.toFixed(2),+H.st.toFixed(1),+H.range.toFixed(1)])}}function Ct(dt,pt){let mt=new Float32Array(pt);for(let[K,G,st]of dt)if(K!=="_"||st-G<14)for(let j=G;j<st;j++)mt[j]=1;let V=new Float32Array(pt),X=0;for(let K=0;K<pt;K++){let G=mt[Math.min(pt-1,K+7)];X+=(G-X)*(G>X?.22:.09),V[K]=X}return V}function Rt(dt,pt){let mt=R(dt),V=U(mt),X=v(pt),K=X.length?k(V,mt.T,X):null,G=K?K.fit<-1.1?"heard":"words":"heard",st=K?K.fit:null;return G==="heard"?K=W(V,mt.T):K=L(K,V,mt.T),{way:G,fit:st,T:mt.T,loud:mt.L,seg:K.seg.map(j=>[r[j.p],j.s,j.e,j.w]),tune:wt(dt,mt.L)}}return{PH:r,N:t,MEL:M,CH:z,NC:B,SHAPES:Z,mouth:yt,tune:wt,how:vt,busy:Ct,ID:e,ARPA:n,load:O,words:v,word:g,hindi:f,roman:h,bands:R,hear:U,lay:k,free:W,fill:L,read:Rt,setDict:dt=>{s=`
`+dt+`
`}}}var Sr=(r,t,e)=>Math.min(e,Math.max(t,r)),Rv=.03,Cv=`(${Fi.toString()})`,Pv=`const L = ${Cv}(); onmessage = e => { const m = e.data; try { if (m.J) { L.load(JSON.parse(m.J)); return postMessage({ ready: true }); } const r = L.read(m.x, m.text); postMessage({ id: m.id, T: r.T, way: r.way, fit: r.fit, seg: r.seg, loud: r.loud, Y: L.mouth(r.seg, r.T, r.loud), how: L.how(r.seg, r.T, r.loud, r.tune), busy: L.busy(r.seg, r.T) }); } catch (err) { postMessage({ id: m.id, no: String(err && err.message || err) }); } };`,kl=class{constructor(t){this.K=t,this.clips=new Map,this.n=0,this.wait=[],this.lag=0,this.late=0,this.heard=[],this.mix=0,this.o={}}async start(t){if(!this.went){this.went=!0;try{let e=new TextDecoder().decode(await t("momo-lips.json")),n=()=>{let i=this.L=Fi();i.load(JSON.parse(e)),this.ask=s=>setTimeout(()=>{try{let o=i.read(s.x,s.text);this.got({id:s.id,...o,Y:i.mouth(o.seg,o.T,o.loud),how:i.how(o.seg,o.T,o.loud,o.tune),busy:i.busy(o.seg,o.T)})}catch(o){this.got({id:s.id,no:String(o)})}},0),this.go()};try{let i=this.w=new Worker(URL.createObjectURL(new Blob([Pv],{type:"text/javascript"})));i.onmessage=s=>{s.data.ready?(this.ask=o=>i.postMessage(o,[o.x.buffer]),this.go()):this.got(s.data)},i.onerror=s=>{s.preventDefault?.(),this.ask||n()},i.postMessage({J:e})}catch{n()}}catch(e){this.went=!1,console.warn("Momo: her lips go by loudness",e)}}}go(){for(let t of this.wait.splice(0))this.ask(t)}event(t){t.type==="final"?this.final=t.text||"":t.type==="audio"&&t.url&&this.want(t.url,t.text||this.final||"")}want(t,e){let n;try{n=new URL(t,location.href).href}catch{return null}let i=this.clips.get(n);if(i)return i;let s={u:n,text:e,at:performance.now()};for(this.clips.set(n,s);this.clips.size>24;)this.clips.delete(this.clips.keys().next().value);return(async()=>{let o=await fetch(n);if(!o.ok)throw new Error("clip "+o.status);let a=await o.arrayBuffer(),l,c,f=window.OfflineAudioContext||window.webkitOfflineAudioContext,u=g=>{let p=new f(1,1,g);return new Promise((_,b)=>{p.decodeAudioData(a.slice(0),_,b)?.then?.(_,b)})};try{l=await u(16e3)}catch{l=await u(44100)}let h=l.length,d=l.getChannelData(0),y=l.numberOfChannels>1?l.getChannelData(1):null;c=new Float32Array(h);for(let g=0;g<h;g++)c[g]=y?(d[g]+y[g])/2:d[g];if(l.sampleRate!==16e3){let g=l.sampleRate/16e3,p=Math.floor(h/g),_=new Float32Array(p),b=Math.ceil(g);for(let v=0;v<p;v++){let S=v*g,P=0,C=0;for(let m=Math.max(0,Math.floor(S-b));m<=Math.min(h-1,S+b);m++){let M=Math.max(0,1-Math.abs(m-S)/b);P+=c[m]*M,C+=M}_[v]=C?P/C:0}c=_}s.id=++this.n;let x={id:s.id,x:c,text:e};this.ask?this.ask(x):this.wait.push(x),this.wait.length>6&&this.wait.shift()})().catch(o=>{s.no=String(o&&o.message||o)}),s}got(t){for(let e of this.clips.values())e.id===t.id&&(t.no?e.no=t.no:(Object.assign(e,{Y:t.Y,T:t.T,loud:t.loud,seg:t.seg,how:t.how,busy:t.busy,way:t.way,fit:t.fit,took:Math.round(performance.now()-e.at)}),this.last=e))}read(t){let e=t&&this.clips.get(t.currentSrc||t.src);return e?.Y?e:null}waiting(t){let e=this.want(t.currentSrc||t.src,"");return!!e&&!e.Y&&!e.no&&!!(this.ask||this.went)&&t.currentTime<.35}count(t){return(this.plain||(this.plain=Fi())).words(t).length}starts(t,e){let n=t.how?.words;if(t.way!=="words"||!n?.length)return null;let i=e.map(a=>this.count(a)),s=i.reduce((a,l)=>a+l,0);if(Math.abs(s-n.length)>1)return null;let o=0;return t.first=[],i.map((a,l)=>{t.first.push(o);let c=n.slice(o,o+a).find(Boolean);return o+=a,l&&c?Math.max(0,c[0]/100-.1):l?null:0})}when(t,e,n,i){let s=t?.first&&t.how.words[t.first[e]+this.count(n.slice(0,i))];return s?s[0]/100:null}clock(t,e){let n=t.currentTime,i=this.p;if(!i||i.a!==t||i.src!==t.currentSrc)return this.p={a:t,src:t.currentSrc,t:n,now:e,last:n,seen:[[e,n]]},this.heard=[],this.K.post?.({lag:1}),n;let s=t.playbackRate||1,o=(e-i.now)/1e3*s,a=i.t+o;if(i.now=e,n<i.last-.05)return i.last=i.t=n,i.seen=[[e,n]],n;for(i.last=n,i.seen.push([e,n]);i.seen.length>2&&e-i.seen[0][0]>400;)i.seen.shift();let l=-1e9;for(let[f,u]of i.seen)l=Math.max(l,u+(e-f)/1e3*s);let c=l-a;return i.t=c>.3?l:Math.max(i.t,a+Sr(c*.08,-o*.5,o*.5)),i.t}meter(t){let e=this.p;e&&this.cur?.loud&&this.heard.length<400&&this.heard.push(e.t+(performance.now()-e.now)/1e3*(e.a.playbackRate||1),t)}sync(t){let e=this.heard,n=e.length/2;if(n<45||n-(t.synced||0)<45)return;t.synced=n;let i=0,s=0,o=new Float32Array(n),a=0;for(let c=0;c<n;c++)a+=e[2*c+1];a/=n;let l=0;for(let c=0;c<n;c++)l+=(e[2*c+1]-a)**2;if(!(l/n<.002)){for(let c=-.26;c<=.2601;c+=.01){let f=0,u=0;for(let x=0;x<n;x++){let g=Sr((e[2*x]+c-.006)*100,0,t.T-1.001),p=g|0,_=Math.min(1,(t.loud[p]+(t.loud[p+1]-t.loud[p])*(g-p))*5.5);f+=(_-f)*(_>f?.5:.23),o[x]=f,u+=f}u/=n;let h=0,d=0;for(let x=0;x<n;x++)h+=(o[x]-u)*(e[2*x+1]-a),d+=(o[x]-u)**2;let y=d?h/Math.sqrt(d*l):0;y>i&&(i=y,s=c)}i>.86&&(this.lag+=(s-this.lag)*(this.known?.5:1),this.known=!0),this.fitted=[+i.toFixed(3),+s.toFixed(2)]}}at(t,e,n){let i=!!t&&!t.paused&&!t.ended,s=this.o,o=null;if(i){o=this.want(t.currentSrc||t.src,""),this.cur=o;let l=this.clock(t,e);if(o?.Y){this.sync(o);let c=this.lag-(this.K.outLag||0);this.late=this.mix>0?this.late+Sr(c-this.late,-n*.5,n*.5):c,s.t=l+this.late+Rv}}let a=o?.Y?1:0;if(this.mix+=Sr(a-this.mix,-n/.12,n/.1),this.mix<=0)return null;if(o?.Y){let l=Fi.NC,c=Sr(s.t*100,0,o.T-1.001),f=c|0,u=c-f,h=o.Y;for(let y=0;y<l;y++)s[Fi.CH[y]]=h[f*l+y]*(1-u)+h[(f+1)*l+y]*u;let d=[o.T-c,c+12].reduce((y,x)=>Math.min(y,x));s.talk=Sr(d/12,0,1)*(o.busy?.25+.75*o.busy[f]:1)}else for(let l of Fi.CH)s[l]*=Math.exp(-n/.06);return s.beat=(s.beat||0)+(s.jaw-(s.beat||0))*(1-Math.exp(-n/.09)),s.on=this.mix,s}};Fi.CH=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"];Fi.NC=10;var Iv=(r,t)=>Math.max(0,r<=t?r/t:(1-r)/(1-t)),Oi=r=>Math.min(1,Math.max(0,r)),Bl=class r{constructor(t,e){let n=e?.looks?.face||{};this.names=new Set([...n.arkit||[],...n.extra||[]]),this.slots=[],t.traverse(i=>{if(!(!i.isMesh||!i.morphTargetDictionary))for(let[s,o]of Object.entries(i.morphTargetDictionary))this.slots.push([i,o,r.rule(s)])}),this.eyes=[],t.traverse(i=>{let s=i.isBone&&/^(l|r)_eye$/.exec(i.name);s&&this.eyes.push([i,i.rotation.clone(),s[1]==="l"?1:-1])}),this.w={},this.look={yaw:0,pitch:0},this.dirty=!0}static rule(t){if(t.includes("*")){let[e,n]=t.split("*");return i=>Oi(i[e]||0)*Oi(i[n]||0)}if(t.includes("@")){let[e,n]=t.split("@");return i=>i[e]?Iv(Oi(i[e]),+n):0}return e=>Oi(e[t]||0)}set(t){return this.w={...t},this.dirty=!0,this}gaze(t=0,e=0){return this.look={yaw:+t||0,pitch:+e||0},this.dirty=!0,this}update(){if(!this.dirty)return;this.dirty=!1;let{yaw:t,pitch:e}=this.look,n={...this.w},i=Oi(e/20),s=Oi(-e/20),o=Oi(t/20),a=Oi(-t/20),l=(c,f)=>{f&&(n[c]=Oi((n[c]||0)+f))};l("eyeLookUpLeft",i),l("eyeLookUpRight",i),l("eyeLookDownLeft",s),l("eyeLookDownRight",s),l("eyeLookOutLeft",o),l("eyeLookInRight",o),l("eyeLookInLeft",a),l("eyeLookOutRight",a);for(let[c,f,u]of this.slots)c.morphTargetInfluences[f]=u(n);for(let[c,f]of this.eyes)c.rotation.set(f.x-e*Math.PI/180,f.y,f.z+t*Math.PI/180,f.order)}missing(){let t=new Set(this.slots.map(([e,n])=>Object.keys(e.morphTargetDictionary).find(i=>e.morphTargetDictionary[i]===n).split(/[@*]/)[0]));return[...this.names].filter(e=>!t.has(e))}};var ip={lit:1,wrap:1,ao:1,menv:.15,msharp:!0,hspec:1,henv:2.4,hsat:.5,hcol:1.2,hrough:null,cspec:!0,mrough:.35,menvm:.15,aniso:8};function bn(r,t,e){let n=r.userData.momoHooks||=[];return n.some(i=>i.key===t)||(n.push({key:t,fn:e}),r.onBeforeCompile=i=>{for(let s of n)s.fn(i)},r.customProgramCacheKey=()=>n.map(i=>i.key).join("|"),r.needsUpdate=!0),r}function Lv(r){bn(r,"momo-dxl",t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
#define MOMO_DXL
vec3 momoAlbedo;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 momoAlbedo = diffuseColor.rgb;
 totalEmissiveRadiance *= diffuseColor.rgb;
 diffuseColor.rgb = vec3( 0.0 );`)})}var Nv=new Set(["phone_Teeth","phone_Mouth","phone_Mouth Cavity"]);function mu(r,t,e){r.envMap=t.environment,r.envMapRotation.copy(t.environmentRotation),r.envMapIntensity=t.environmentIntensity*e}function Dv(r,t){bn(r,"momo-skin-"+t,e=>{let n=te.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );",`float nlS = dot( momoSoftN, directLight.direction );
       vec3 w = vec3( 0.50, 0.24, 0.16 ) * ${t.toFixed(3)};
       vec3 lit = vec3( saturate( nlS ) );
       vec3 wr = saturate( ( vec3( nlS ) + w ) / ( 1.0 + w ) );
       vec3 irrD = ( lit + ( wr - lit ) * vec3( 1.0, 0.55, 0.40 ) ) * directLight.color;
       reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );`);e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`vec3 momoSoftN;
`+n).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 momoSoftN = normalize( mix( normal, nonPerturbedNormal, 0.55 ) );`)})}function zl(r,t,e,n={}){let i={...ip,...n},s=t.looks,o=s.lit_mode==="DxL",a=new Set(Object.keys(s.skin)),l=new Set(s.moist),c=new Set(Object.keys(s.hair));return r.traverse(f=>{if(!f.isMesh)return;f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let u=f.material,h=u.name,d=(s.lit||{})[h],y=d!==void 0&&i.lit>0&&u.emissiveMap;d!==void 0&&(y&&o?(u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):y?(u.color.setScalar(0),u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):(u.emissive.setScalar(0),u.emissiveMap=null),u.needsUpdate=!0);for(let _ of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"])u[_]&&(u[_].anisotropy=i.aniso);a.has(h)&&!y&&Dv(u,i.wrap),u.aoMap&&(u.aoMapIntensity=i.ao),l.has(h)&&(f.castShadow=!1,Object.assign(u,{transparent:!0,blending:ao,depthWrite:!1}),u.color.set(0),u.roughness=.04,mu(u,e,i.menv),i.msharp&&bn(u,"momo-moist-sharp",_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_physical_fragment>",te.lights_physical_fragment.replace("material.roughness += geometryRoughness;",""))})),Nv.has(h)&&(u.roughnessMap=null,u.roughness=i.mrough,mu(u,e,i.menvm),u.needsUpdate=!0),(c.has(h)||s.cloth.includes(h))&&(u.side=mn);let x=(s.alpha||{})[h];x==="clip"&&Object.assign(u,{transparent:!1,alphaTest:.5,depthWrite:!0}),x==="cover"&&Object.assign(u,{transparent:!1,alphaTest:.15,alphaToCoverage:!0,depthWrite:!0}),x==="blend"&&(Object.assign(u,{transparent:!0,depthWrite:!1}),f.castShadow=!1);let g=(s.hair_shine||{})[h];if(g){let _=new je({name:h,color:u.color.clone(),side:mn,roughness:h==="phone_Hair"&&i.hrough!=null?i.hrough:g[0],specularIntensity:Math.min(1,g[1]/.5)*i.hspec});mu(_,e,i.henv);let b=i.hsat,v=_.color.r*.2126+_.color.g*.7152+_.color.b*.0722;_.color.setRGB(v+(_.color.r-v)*b,v+(_.color.g-v)*b,v+(_.color.b-v)*b),h==="phone_Hair"&&_.color.multiplyScalar(i.hcol),f.material=_,u.dispose();return}let p=(s.spec||{})[h];if(p!==void 0&&i.cspec){let _=new je;Ai.prototype.copy.call(_,u),_.defines={STANDARD:"",PHYSICAL:""},_.specularIntensity=Math.min(1,p/.5),f.material=_}y&&o&&Lv(f.material)}),r}var Uv={k:.25,lit:.7};async function sp(r,t,e={}){let n={...Uv,...e},i="normal = normalize( tbn * mapN );",s=te.normal_fragment_maps;if(!t?.jpg||!t.rep||!s.includes(i))return null;let o=URL.createObjectURL(new Blob([Uint8Array.from(atob(t.jpg),l=>l.charCodeAt(0))],{type:"image/jpeg"})),a;try{a=await new ys().loadAsync(o)}finally{URL.revokeObjectURL(o)}return Object.assign(a,{flipY:!1,colorSpace:Yn,wrapS:fn,wrapT:fn,anisotropy:n.aniso||ip.aniso,minFilter:sn,needsUpdate:!0}),r.traverse(l=>{let c=l.isMesh&&t.rep[l.material.name];if(!c||!l.material.normalMap)return;let f=l.material.userData.pores={momoPoreMap:{value:a},momoPoreRep:{value:c},momoPoreK:{value:n.k},momoPoreLit:{value:n.lit}};bn(l.material,"momo-pores",u=>{Object.assign(u.uniforms,f),u.fragmentShader=u.fragmentShader.replace("void main() {",`uniform sampler2D momoPoreMap;
uniform float momoPoreRep, momoPoreK, momoPoreLit;
vec3 momoN0;
void main() {`).replace("#include <normal_fragment_maps>",s.replace(i,`momoN0 = normalize( tbn * mapN );
          mapN.xy += ( texture2D( momoPoreMap, vNormalMapUv * momoPoreRep ).xy * 2.0 - 1.0 ) * normalScale * momoPoreK;
          ${i}`)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          #if NUM_DIR_LIGHTS > 0
            totalEmissiveRadiance *= clamp( 1.0 + momoPoreLit * ( dot( normal, directionalLights[ 0 ].direction ) - dot( momoN0, directionalLights[ 0 ].direction ) ), 0.75, 1.25 );
          #endif`)})}),a}async function rp(r,t,e=65){let n=typeof t=="string"?await fetch(t).then(u=>u.arrayBuffer()):t,i=new Zs(new Uint16Array(n),e,e,e);Object.assign(i,{format:He,type:Ve,minFilter:le,magFilter:le,wrapS:Be,wrapT:Be,wrapR:Be,unpackAlignment:1,generateMipmaps:!1}),i.needsUpdate=!0,r.toneMapping=En;let s=r.getDrawingBufferSize(new Jt),o=new en(s.x,s.y,{type:Ve,samples:4}),a=new Ye({uniforms:{src:{value:o.texture},lut:{value:i},exposure:{value:1},N:{value:e},bg:{value:new Xt(0,0,0)},bg2:{value:new Xt(0,0,0)},useBg:{value:0},tint:{value:new J(1,1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`precision highp float; precision highp sampler3D;
      uniform sampler2D src; uniform sampler3D lut; uniform float exposure, N, useBg; uniform vec3 bg, bg2, tint; varying vec2 vUv;
      vec3 agx( vec3 c ) {
        vec3 s = clamp( ( log2( max( c, vec3( 1e-10 ) ) ) + 12.47393 ) / 16.5, 0.0, 1.0 );
        return texture( lut, s * ( ( N - 1.0 ) / N ) + 0.5 / N ).rgb;
      }
      void main() {
        vec4 t = texture2D( src, vUv );
        float a = useBg > 0.5 ? clamp( t.a, 0.0, 1.0 ) : 1.0;
        vec3 o = agx( max( t.rgb / max( a, 1e-4 ), vec3( 0.0 ) ) * exposure * tint ) * a + mix( bg2, bg, vUv.y ) * ( 1.0 - a ) * useBg;
        gl_FragColor = vec4( o, 1.0 );
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new Pe(new Ei(2,2),a);l.frustumCulled=!1;let c=new ds,f=new si(-1,1,1,-1,0,1);return c.add(l),{exposure(u){return a.uniforms.exposure.value=u,this},tint(u,h,d){return a.uniforms.tint.value.set(u,h,d),this},dispose(){o.dispose(),i.dispose(),a.dispose()},background(u,h=u){return a.uniforms.bg.value.copy(u),a.uniforms.bg2.value.copy(h),a.uniforms.useBg.value=1,this},setSize(u,h){return o.setSize(u,h),this},render(u,h){let d=new Xt,y=r.getClearAlpha();r.getClearColor(d),r.setRenderTarget(o),a.uniforms.useBg.value&&r.setClearColor(0,0),r.render(u,h),r.setRenderTarget(null),r.setClearColor(d,y),r.render(c,f)}}}var op=7;function Fv(r){r.userData.cover={value:0},bn(r,"momo-cover",t=>{t.uniforms.momoCover=r.userData.cover,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float _mh;
uniform float momoCover;
varying float vMomoHide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMomoHide = ( ( int( _mh + 0.5 ) & int( momoCover + 0.5 ) ) != 0 ) ? 1.0 : 0.0;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoHide;`).replace("#include <clipping_planes_fragment>",`if ( vMomoHide > 0.5 ) discard;
#include <clipping_planes_fragment>`)})}var Vl=[0,6e-4,.0018,.003,.0035,.0035,.004];function Ov(r,t){r.userData.lift={value:Vl[Math.min(t||0,Vl.length-1)]},bn(r,"momo-lift",e=>{e.uniforms.momoLift=r.userData.lift,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float momoLift;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 q = projectionMatrix * vec4( mvPosition.xy, mvPosition.z + momoLift, 1.0 ); gl_Position.z = q.z / q.w * gl_Position.w; }`)})}var kv=new Set(["sdbelt","sdpant","mscheer","oliheels"]),Bv={mscheer:{Wear_cc06_0:"Wear_mscheer_1",Wear_cc06_1:"Wear_mscheer_0"}};var Hl=class{constructor({root:t,wardrobe:e,base:n="/av/",loader:i,scene:s,look:o={}}){Object.assign(this,{root:t,W:e,base:n,loader:i,scene:s,look:o}),this.bones={},t.traverse(a=>{a.isBone&&(this.bones[a.name]=a)}),this.rest={};for(let a of e.shoe_bones||[])this.bones[a]&&(this.rest[a]=this.bones[a].quaternion.clone());this.y0=t.position.y,this.lift=0,this.pending={},this.got={},this.choice=structuredClone(e.choice||e.default||{}),this.share={value:.6},this.nails=[],t.traverse(a=>{if(a.isMesh&&(e.nail_materials||[]).includes(a.material.name)&&!this.nails.includes(a.material)){let l=a.material;l.userData.natural={map:l.map,color:l.color.clone(),rough:l.roughness,rmap:l.roughnessMap},this.nails.push(l)}})}slots(){return this.W.slots}worn(t=this.choice){if(t.items)return t.items.filter(n=>this.W.items[n]);let e=[];for(let n of this.W.slots){let i=n.options.find(s=>s.key===t[n.key]);for(let s of i?i.items:[])this.W.items[s]&&!e.includes(s)&&e.push(s)}return e}load(t){return this.pending[t]||=this.loader.loadAsync(this.base+this.W.items[t].glb).then(e=>this.got[t]=this.#t(t,e)).catch(e=>{throw delete this.pending[t],e})}#t(t,e){let n=this.W.items[t],i={};return e.scene.traverse(s=>{if(s.isSkinnedMesh){let o=s.skeleton;s.bind(new ps(o.bones.map(a=>this.bones[a.name]||a),o.boneInverses),s.bindMatrix)}if(s.isMesh){let o=s;for(;o&&!n.meshes[o.name];)o=o.parent;(i[o?o.name:s.name]||=[]).push(s)}}),zl(e.scene,{looks:{skin:{},moist:[],hair:{},cloth:[],...n.looks,lit_mode:"DxL"}},this.scene,this.look),e.scene.traverse(s=>{s.isMesh&&(/^ij/.test(t)?s.castShadow=s.receiveShadow=!1:(this.W.slots.find(o=>o.key==="bracelet")?.options||[]).some(o=>o.items.includes(t))||s.layers.enable(op),s.geometry.attributes._mh&&Fv(s.material),Ov(s.material,n.layer),kv.has(t)&&(s.material.alphaTest=0))}),e.scene.visible=!1,this.root.add(e.scene),{scene:e.scene,meshes:i}}async wear(t={}){let e={...this.choice,...t};!t.items&&this.W.slots.some(h=>h.key in t)&&(delete e.items,delete e.hide),this.choice=e;let n=new Set(e.items&&e.hide||[]),i=this.worn();await Promise.all(i.map(h=>this.load(h)));let s=this.W.items,o=(h,d)=>!n.has(Bv[h]?.[d]),a=new Set(i.flatMap(h=>(s[h].replaces||[]).filter(d=>o(h,d)))),l=h=>{let d=(this.W.cover_bits||[]).indexOf(h);return d<0?0:2**d},c=0,f={};for(let[h,d]of Object.entries(this.got)){let y=i.includes(h);if(d.scene.visible=y,!!y){if(/neck|curb|deco|twist/.test(h))for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=i.includes("mscheer")&&!n.has("Wear_mscheer_1")?.016:Vl[6];if(h==="mbshirt"&&i.some(x=>["sdbody","egdress","olitop","mscheer"].includes(x)&&o(x,"Wear_cc06_0")))for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=i.includes("sdbelt")?.036:.03;else if(h==="mbshirt")for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=i.includes("sdbelt")?.03:Vl[3];for(let[x,g]of Object.entries(d.meshes))for(let p of g){let _=0;for(let b of i)s[b].layer>s[h].layer&&o(b,x)&&(_|=l(b));p.visible=!a.has(x)&&!n.has(x),p.material.userData.cover&&(p.material.userData.cover.value=_);for(let[b,v]of Object.entries(p.morphTargetDictionary||{}))b.startsWith("over:")&&(p.morphTargetInfluences[v]=i.includes(b.slice(5))&&(h!=="sdbelt"||o(b.slice(5),"Wear_cc06_1"))?1:0)}Object.assign(f,s[h].pose||{}),c=Math.max(c,s[h].lift||0)}}for(let[h,d]of Object.entries(this.rest)){let y=this.bones[h];y.quaternion.copy(d),f[h]&&y.quaternion.multiply(new ce(...f[h]))}this.lift=c,this.shoePose=f,this.root.position.y=this.y0+c;let u=(this.W.nails||{})[this.choice.nails];for(let h of this.nails){let d=h.userData.natural;u?(Object.assign(h,{map:null,roughnessMap:null,roughness:.2}),h.color.setRGB(...u,Ie)):(Object.assign(h,{map:d.map,roughnessMap:d.rmap,roughness:d.rough}),h.color.copy(d.color)),h.needsUpdate=!0}return i}barefoot(){let t=Object.keys(this.rest).map(n=>[this.bones[n],this.bones[n].quaternion.clone(),this.rest[n]]),e=this.root.position.y;for(let[n,,i]of t)n.quaternion.copy(i);return this.root.position.y=this.y0,this.root.updateMatrixWorld(!0),()=>{for(let[n,i]of t)n.quaternion.copy(i);this.root.position.y=e,this.root.updateMatrixWorld(!0)}}drop(t){let e=this.got[t];!e||this.worn().includes(t)||(delete this.got[t],delete this.pending[t],this.root.remove(e.scene),e.scene.traverse(n=>{if(n.isMesh){n.geometry.dispose(),n.skeleton?.dispose?.();for(let i of Object.values(n.material))i?.isTexture&&i.dispose();n.material.dispose()}}))}coverLight(t,{size:e=2048,index:n=1}={}){let i=new Li(0,0);i.position.copy(t.position),i.target=t.target,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.camera.copy(t.shadow.camera),i.shadow.camera.layers.set(op),Object.assign(i.shadow,{radius:t.shadow.radius,blurSamples:t.shadow.blurSamples,bias:t.shadow.bias,normalBias:t.shadow.normalBias}),t.parent.add(i),this.cover=i;let s=this.share;return this.root.traverse(o=>{let a=o.isMesh&&o.material;!a||!a.userData.momoHooks?.some(l=>l.key==="momo-dxl")||bn(a,"momo-covershade-"+n,l=>{l.uniforms.momoCoverShare=s,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float momoCoverShare;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > ${n}
  {
    DirectionalLightShadow cs = directionalLightShadows[ ${n} ];
    float s = getShadow( directionalShadowMap[ ${n} ], cs.shadowMapSize, cs.shadowIntensity, cs.shadowBias, cs.shadowRadius, vDirectionalShadowCoord[ ${n} ] );
    totalEmissiveRadiance *= mix( 1.0, s, momoCoverShare );
  }
#endif`)})}),i}};var zv={pectoral:{stiff:85,damp:4.2,limit:.38,gain:1.35,grav:.22,soft:.45},glute:{stiff:120,damp:5.5,limit:.26,gain:1.2,grav:.12,soft:.35}},Vv={skirt:{pullRoot:.3,pullTip:.012,keep:.985,grav:1,margin:.012},hair:{pullRoot:.2,pullTip:.006,keep:.982,grav:1,margin:.01}},Ln=new J,Nn=new J,Tr=new ce,Eo=new ce,Gl=new qt,fi=new J,Wl=new J,ql=new J,Ss=new J,Er=new J,Ts=new ce,Ao=new J,ap=new ce,Hv=new J,lp=new ce,Xl=class{constructor(t,e={},n={}){this.root=t,this.strength=1,this.step=1/120,this.acc=0,this.springs=[],this.chains=[],this.gravity=new J(0,-9.8,0),this.push=new J,t.updateMatrixWorld(!0);let i={};for(let[s,o]of Object.entries(e)){let a=t.getObjectByName(s);if(!a||!a.isBone)continue;let l=o.kind||(s.includes("glute")?"glute":"pectoral");if(l==="skirt"||l==="hair"){i[s]={b:a,kind:l,tip:new J(...o.tip),parent:o.parent};continue}this.springs.push({b:a,rest:a.quaternion.clone(),tip:new J(...o.tip),cfg:{...zv[l],...n[l]||{}},pos:new J,vel:new J,ready:!1,q0:a.parent.getWorldQuaternion(new ce).invert(),dg:new J})}for(let[s,o]of Object.entries(i)){if(i[o.parent])continue;let a=[],l=s;for(;l;){let f=i[l];a.push({b:f.b,rest:f.b.quaternion.clone(),tip:f.tip}),l=Object.keys(i).find(u=>i[u].parent===l)}let c=a.length;this.chains.push({kind:o.kind,cfg:{...Vv[o.kind],...n[o.kind]||{}},bones:a,dg:new J,q0:a[0].b.parent.getWorldQuaternion(new ce).invert(),p:Array.from({length:c+1},()=>new J),o:Array.from({length:c+1},()=>new J),T:Array.from({length:c+1},()=>new J),len:new Float32Array(c),ready:!1})}if(this.contact=n.contact||null,this.press=n.press??190,this.contact)for(let s of this.springs)/pectoral/.test(s.b.name)&&(s.pts=this.contact.points(s.b),s.hit=new J);this.colliders=[];for(let s of n.colliders||[]){let o=t.getObjectByName(s.bone);o&&this.colliders.push({b:o,a:new J(...s.a),e:new J(...s.b),r:s.r,A:new J,B:new J,R:s.r})}}reset(){for(let t of this.springs)t.ready=!1,t.b.quaternion.copy(t.rest);for(let t of this.chains){t.ready=!1;for(let e of t.bones)e.b.quaternion.copy(e.rest)}}#t(t,e){let n=t.b;return Gl.compose(n.position,t.rest,n.scale),Gl.premultiply(n.parent.matrixWorld),e.copy(t.tip).applyMatrix4(Gl)}#i(t){let e=null;for(let n=0;n<t.bones.length;n++){let i=t.bones[n],s=new qt().compose(i.b.position,i.rest,i.b.scale);e=n===0?s.premultiply(i.b.parent.matrixWorld):s.premultiply(e),n===0&&t.T[0].setFromMatrixPosition(e),t.T[n+1].copy(i.tip).applyMatrix4(e)}}#e(t,e,n){return t.getWorldQuaternion(lp).multiply(e),n.copy(this.gravity).add(this.push).sub(Hv.copy(this.gravity).applyQuaternion(lp))}#n(t,e){Wl.subVectors(t.B,t.A);let n=pr.clamp(ql.subVectors(e,t.A).dot(Wl)/Math.max(Wl.lengthSq(),1e-9),0,1);return Ao.copy(t.A).addScaledVector(Wl,n),ql.subVectors(e,Ao),ql.length()}#s(t,e,n){for(let i=0;i<this.colliders.length;i++){let s=this.colliders[i],o=e[i]*n,a=this.#n(s,t);a<o&&a>1e-6&&t.addScaledVector(ql,(o-a)/a)}}#r(t,e,n){let i=0,s=0;Nn.set(0,0,0),Ao.setFromMatrixPosition(t.b.matrixWorld);for(let o of t.pts){Ln.copy(o).applyMatrix4(t.b.matrixWorld);let a=this.contact.depth(Ln,fi)+.006*e;a>0&&(Nn.addScaledVector(Ln.sub(Ao).cross(fi),a),s+=a,i=Math.max(i,a))}if(s>0){Nn.divideScalar(s);let o=Nn.lengthSq();Nn.multiplyScalar(Math.min(i,.03*e)/(o+(.03*e)**2)),Ln.copy(t.tip).applyMatrix4(t.b.matrixWorld).sub(Ao),Nn.cross(Ln).multiplyScalar(this.press)}t.hit.lerp(Nn,1-Math.exp(-n/.03))}update(t){if(!this.springs.length&&!this.chains.length)return;let e=this.strength;if(this.root.updateMatrixWorld(!0),this.contact&&this.contact.update(),e<=0){this.reset();return}let n=this.root.getWorldScale(fi).y;for(let o of this.colliders)o.A.copy(o.a).applyMatrix4(o.b.matrixWorld),o.B.copy(o.e).applyMatrix4(o.b.matrixWorld),o.R=o.r*n;for(let o of this.springs)this.#e(o.b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n);for(let o of this.chains){for(let a of o.bones)a.b.quaternion.copy(a.rest);if(this.#e(o.bones[0].b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n),this.#i(o),!o.ready){for(let a=0;a<o.p.length;a++)o.p[a].copy(o.T[a]),o.o[a].copy(o.T[a]);for(let a=0;a<o.len.length;a++)o.len[a]=o.T[a].distanceTo(o.T[a+1]);o.rad=o.rad||o.T.map(a=>this.colliders.map(l=>Math.min(l.R+o.cfg.margin*n,this.#n(l,a))/n)),o.ready=!0}}if(this.contact)for(let o of this.springs)o.pts&&this.#r(o,n,t);this.acc=Math.min(this.acc+t,.1);let i=Math.floor(this.acc/this.step),s=this.step;for(let o=0;o<i;o++){this.acc-=s;for(let a of this.springs){let l=this.#t(a,Ln);if(!a.ready){a.pos.copy(l),a.vel.set(0,0,0),a.ready=!0;continue}let c=a.cfg,f=c.damp/Math.sqrt(Math.max(.3,e));Nn.subVectors(l,a.pos);let u=Math.min(1,Nn.length()/(.02*n)),h=c.stiff/Math.max(.3,e)*(1-c.soft*(1-u));Nn.multiplyScalar(h).addScaledVector(a.vel,-f).add(a.dg),a.hit&&Nn.add(a.hit),a.vel.addScaledVector(Nn,s),a.pos.addScaledVector(a.vel,s)}for(let a of this.chains){let l=a.cfg,c=a.p.length-1,f=Math.min(1,1/Math.max(.4,e));a.p[0].copy(a.T[0]),a.o[0].copy(a.T[0]);for(let u=1;u<=c;u++){let h=a.p[u],d=a.o[u];Ln.subVectors(h,d).multiplyScalar(l.keep),d.copy(h),h.add(Ln).addScaledVector(a.dg,s*s);let y=u/c,x=(l.pullRoot+(l.pullTip-l.pullRoot)*y)*f;h.lerp(a.T[u],x)}for(let u=0;u<2;u++)for(let h=1;h<=c;h++){Ln.subVectors(a.p[h],a.p[h-1]);let d=Ln.length()||1e-9;a.p[h].copy(a.p[h-1]).addScaledVector(Ln,a.len[h-1]/d),this.#s(a.p[h],a.rad[h],n)}}}for(let o of this.springs){let a=this.#t(o,Ln);fi.setFromMatrixPosition(Gl.compose(o.b.position,o.rest,o.b.scale).premultiply(o.b.parent.matrixWorld));let l=Ss.subVectors(a,fi).length();if(l<1e-6)continue;Ss.divideScalar(l);let c=Er.subVectors(o.pos,fi).length();if(c<1e-6)continue;Er.divideScalar(c);let f=Math.acos(pr.clamp(Ss.dot(Er),-1,1));if(f<1e-6){o.b.quaternion.copy(o.rest);continue}Ts.setFromUnitVectors(Ss,Er);let u=o.cfg.limit*Math.max(1,e),h=u*Math.tanh(f*o.cfg.gain/u)/f;f*o.cfg.gain>2*u&&(Tr.slerpQuaternions(ap,Ts,2*u/o.cfg.gain/f),o.pos.copy(Ss).applyQuaternion(Tr).multiplyScalar(l).add(fi),o.vel.multiplyScalar(.6)),Tr.slerpQuaternions(ap,Ts,h),o.b.parent.getWorldQuaternion(Eo),Ts.copy(Eo).invert().multiply(Tr).multiply(Eo),o.b.quaternion.copy(Ts.multiply(o.rest))}for(let o of this.chains)for(let a=0;a<o.bones.length;a++){let l=o.bones[a];l.b.quaternion.copy(l.rest),l.b.updateMatrixWorld(!0),fi.setFromMatrixPosition(l.b.matrixWorld),Ss.copy(l.tip).applyMatrix4(l.b.matrixWorld).sub(fi).normalize(),Er.subVectors(o.p[a+1],fi).normalize(),Tr.setFromUnitVectors(Ss,Er),l.b.getWorldQuaternion(Ts),l.b.parent.getWorldQuaternion(Eo),l.b.quaternion.copy(Eo.invert().multiply(Tr).multiply(Ts)),l.b.updateMatrixWorld(!0)}}};var on=Math.PI/180,Re=ce,Kt=J,ee=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Ze=r=>(r=ee(r),ee(r*r*r*(r*(6*r-15)+10))),di=r=>{let t=Ze(r);return 1-Math.pow(1-t,1.25)},Es=r=>r<=0||r>=1?0:Math.sin(Math.PI*r)**2,an=(r,t,e=1)=>(Math.sin(r*.61*e+t*1.7)+.6*Math.sin(r*1.13*e+t*3.1)+.35*Math.sin(r*2.03*e+t*5.3))/1.95,Gv=[[/^(hip|pelvis)$/,"hips",0],[/^spine1/,"torso",.02],[/^spine2/,"torso",.04],[/^spine3/,"torso",.06],[/^spine4/,"torso",.08],[/^neck/,"head",.08],[/^head$/,"head",.1],[/_shoulder$/,"arm",.05],[/_upperarm/,"arm",.07],[/_forearm/,"arm",.12],[/_hand$/,"arm",.18],[/metacarpal|thumb|index|mid|ring|pinky/,"fingers",.22]],Ro=.24,Yl={clasp:"R",cross:"R"},jl=r=>/^[lr]_/.test(r)?(r[0]==="l"?"r":"l")+r.slice(1):r,Kl=class{constructor(t,e,{face:n=null,skeleton:i=null,contact:s=null,seed:o=7}={}){this.root=t,this.D=e,this.face=n,this.give=s?.006:0,this.bust=s&&s.surface(),this.contact=s,this.thick=s&&s.caps.filter(u=>u.side==="L"),i||t.traverse(u=>{!i&&u.isSkinnedMesh&&/Body/.test(u.name)&&(i=u.skeleton)});let a={};for(let u of i.bones)a[u.name]=u;let l=Object.keys(e.rest).filter(u=>a[u]),c=["l_thigh","l_shin","l_foot","r_thigh","r_shin","r_foot"].filter(u=>a[u]),f=u=>{let h=0;for(;u.parent;)u=u.parent,h++;return h};this.order=[...l,...c].sort((u,h)=>f(a[u])-f(a[h])),this.B={};for(let u of this.order){let h=a[u],d=Gv.find(y=>y[0].test(u))||[0,"leg",0];this.B[u]={n:u,b:h,par:h.parent.name,part:d[1],lag:d[2],side:/^l_/.test(u)?"L":/^r_/.test(u)?"R":"",rest:e.rest[u]?new Re(...e.rest[u]).normalize():h.quaternion.clone(),t:h.position.clone(),q:new Re,w:new Re,p:new Kt,R:new Re,P:new Kt}}this.poses={};for(let[u,h]of Object.entries(e.poses)){let d={};for(let y of l)d[y]=new Re(...h[y]).normalize();this.poses[u]=d}for(let u of this.order){let h=this.B[u],d=this.B[h.par];h.q.copy(h.rest),this._fk(h,d),h.R.copy(h.w),h.P.copy(h.p)}this.leg={};for(let u of["l","r"]){let h=this.B[u+"_thigh"].P,d=this.B[u+"_shin"].P,y=this.B[u+"_foot"].P,x={a:h.distanceTo(d),b:d.distanceTo(y),foot:y.clone(),reach:h.distanceTo(y)*.9995};x.f0=this._legFrames(h,y,new Kt(0,0,1),x),this.leg[u]=x}if(s){this.skinH={};for(let u of["l","r"])this.skinH[u]=s.hand(u).map(([h,d])=>{if(!this.B[d]){let y=/^[lr]_(index|mid|ring|pinky)(metacarpal|\d)/.exec(d),x=y&&u+"_"+y[1]+y[2];d=this.B[x]?x:u+"_hand"}return[h,d]})}this.hipY=this.B.hip.P.y,this.rel={},this._torso(),this.rnd=(()=>{let u=o>>>0;return()=>{u=u+1831565813>>>0;let h=Math.imul(u^u>>>15,1|u);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296}})(),this.t=0,this.eye=null,this.shoes={},this.auto=!0,this.energy=1,this.mood="soft",this.extraFace={},this.extraTurn={},this.look=[0,0],this.talk=0,this.em=null,this.queue=[],this.w={},this.blinkAt=1.4,this.blinkT=-1,this.gz={yaw:0,pitch:0,ty:0,tp:0,next:4,hy:0,hp:0,vy:0,vp:0,k:1},this.lookNow=1,this.offNow=[0,0],this.st=null,this._setStance("easy",!1,0),this.nextStance=16,this.nextFidget=11}_torso(){let s=new Float32Array(1080),o=new Float32Array(30).fill(9),a=new Float32Array(30).fill(-9),l=[],c=new Kt;this.root.updateMatrixWorld(!0);let f=this.root.matrixWorld.clone().invert(),u=new qt;this.root.traverse(d=>{if(!d.isSkinnedMesh||!/Body/.test(d.name))return;let y=d.skeleton.bones.map(p=>/shoulder|arm|hand|carpal|thumb|index|mid|ring|pinky|neck|head|shin|foot|toe/.test(p.name)),x=d.geometry.attributes.skinIndex,g=d.geometry.attributes.skinWeight;u.multiplyMatrices(f,d.matrixWorld);for(let p=0;p<x.count;p++){let _=0;for(let v=0;v<4;v++)y[x.getComponent(p,v)]&&(_+=g.getComponent(p,v));if(_>.45)continue;d.getVertexPosition(p,c),c.applyMatrix4(u);let b=Math.floor((c.y-.8)/.02);b<0||b>=30||(l.push([b,c.x,c.z]),o[b]=Math.min(o[b],c.z),a[b]=Math.max(a[b],c.z))}});let h=Array.from(o,(d,y)=>d<9?(d+a[y])/2:0);for(let[d,y,x]of l){let g=Math.atan2(y,x-h[d]),p=(Math.round(g/(2*Math.PI)*36)%36+36)%36,_=d*36+p;s[_]=Math.max(s[_],Math.hypot(y,x-h[d]))}for(let d=0;d<4;d++)for(let y=0;y<s.length;y++)if(!s[y]){let x=Math.floor(y/36),g=y%36,p=[s[x*36+(g+1)%36],s[x*36+(g+36-1)%36]].filter(Boolean);p.length&&(s[y]=p.reduce((_,b)=>_+b)/p.length)}this.tor={Y0:.8,DY:.02,NY:30,NA:36,r:s,cz:h,top:1.38}}_round(t,e){let n=this.tor,i=ee((t-n.Y0)/n.DY-.5,0,n.NY-1.001),s=Math.floor(i),o=i-s,a=(e/(2*Math.PI)*n.NA%n.NA+n.NA)%n.NA,l=Math.floor(a),c=a-l,f=(u,h)=>n.r[u*n.NA+h%n.NA];return[(f(s,l)*(1-c)+f(s,l+1)*c)*(1-o)+(f(s+1,l)*(1-c)+f(s+1,l+1)*c)*o,n.cz[s]*(1-o)+n.cz[s+1]*o]}_around(t,e,n){let i=this.B.spine4,s=t.a[2]+(t.e[2]-t.a[2])*n,o=t.a[0]+(t.e[0]-t.a[0])*n,[a,l]=this._round(s,o),c=.055*Es(n*.5+0)+.03*n,f=Math.max(t.a[1]+(t.e[1]-t.a[1])*n,(a+.03+c)*Math.min(1,n*6)),u=i.w.clone().multiply(i.R.clone().invert());return{p:new Kt(Math.sin(o)*f,s,Math.cos(o)*f+l).sub(i.P).applyQuaternion(u).add(i.p),q:u.multiply(new Re().setFromAxisAngle(new Kt(0,1,0),o-t.a[0])).multiply(i.R).multiply(t.q)}}_turn(t,e,n,i){let s=e.clone().multiply(t.clone().invert());s.w<0&&s.set(-s.x,-s.y,-s.z,-s.w),s.w<.8&&s.y*i<0&&s.set(-s.x,-s.y,-s.z,-s.w);let o=new Kt(s.x,s.y,s.z),a=o.length();return a<1e-5||n<=0?t.clone():new Re().setFromAxisAngle(o.divideScalar(a),2*Math.atan2(a,s.w)*n).multiply(t)}_way(t,e,n){let i=this.B.spine4,s=(o,a)=>{let l=this._touch(o,e,"spine4",a).p.clone().applyQuaternion(i.R).add(i.P),c=this._round(l.y,0)[1],f=Math.atan2(l.x,l.z-c);return e==="R"&&f>Math.PI/2&&(f-=2*Math.PI),e==="L"&&f<-Math.PI/2&&(f+=2*Math.PI),[f,Math.hypot(l.x,l.z-c),l.y]};return{a:s(t,n),e:s("easy",!1),q:this._touch(t,e,"spine4",n).q.clone()}}_inside(t,e,n){let i=this.tor,s=0,o=0;n.set(0,0,0);for(let[a,l,c]of[["spine4",1.2,9],["spine2",1.06,1.2],["pelvis",-9,1.06]]){let f=this.B[a],u=t.clone().sub(f.p).applyQuaternion(f.w.clone().invert()).applyQuaternion(f.R).add(f.P),h=ee((u.y-l)/.05+.5)*ee((c-u.y)/.05+.5);if(h<=0)continue;o+=h;let d=ee((u.y-i.Y0)/i.DY-.5,0,i.NY-1.001),y=Math.floor(d),x=d-y,g=i.cz[y]*(1-x)+i.cz[y+1]*x,p=u.x,_=u.z-g,b=(Math.atan2(p,_)/(2*Math.PI)*i.NA+i.NA)%i.NA,v=Math.floor(b),S=b-v,P=(E,w)=>i.r[E*i.NA+w%i.NA],C=(P(y,v)*(1-S)+P(y,v+1)*S)*(1-x)+(P(y+1,v)*(1-S)+P(y+1,v+1)*S)*x,m=Math.hypot(p,_)||1e-4,M=(C+e-m)*ee((i.top-u.y)/.06)*ee((u.y-i.Y0)/.04);M<=0||(s+=M*h,n.addScaledVector(new Kt(p/m,0,_/m).applyQuaternion(f.R.clone().invert()).applyQuaternion(f.w),M*h))}return o>0&&(s/=o,n.divideScalar(o)),s}_swing(t,e){let n=this.B[t+"_upperarm"],i=this.B[t+"_forearm"],s=this.B[t+"_hand"],o=new Re().setFromAxisAngle(s.p.clone().sub(n.p).normalize(),e),a=s.w.clone(),l=o.clone().multiply(i.w);n.q.copy(this.B[n.par].w.clone().invert().multiply(o.multiply(n.w)));let c=!1;for(let f of this.order){let u=this.B[f];u===n&&(c=!0),!(!c||u.side!==n.side||u.part!=="arm"&&u.part!=="fingers")&&(u===i&&u.q.copy(this.B[u.par].w.clone().invert().multiply(l)),u===s&&u.q.copy(this.B[u.par].w.clone().invert().multiply(a)),this._fk(u,this.B[u.par]))}}_skirt(t){let e=t==="L"?"l":"r",n=this.B,i=n[e+"_hand"],s=n[e+"_mid1"],o=n[e+"_mid3"],a=n[e+"_forearm"],l=new Kt,c=new Kt,f=new Kt,u=[[i,s,0,.022],[i,s,1,.016],[o,o,0,.01],[a,i,.7,.026],[a,i,.4,.03]],h=new Kt,d=n.pelvis,y=d.w.clone().multiply(d.R.clone().invert()).invert(),x=this.contact&&this.contact.pants||[0,0];for(let g=0;g<4;g++){let p=0,_=0;h.set(0,0,0);for(let[b,v,S,P]of u){c.lerpVectors(b.p,v.p,S);let C=x[0]&&f.copy(c).sub(d.p).applyQuaternion(y).y+d.P.y,m=P+x[0]*ee((x[1]+.01-C)/.03),M=this._inside(c,m+.012,l)-.012;if(l.lengthSq()<1e-10)continue;let E=M-.004,w=.006,R=E<=-w?0:E>=w?E:(E+w)*(E+w)/(4*w);R<=0||(l.normalize(),h.addScaledVector(l,R*R),_+=R*R,p=Math.max(p,R))}if(p<5e-4)break;h.divideScalar(_),h.normalize().multiplyScalar(p),this._reach(t,{to:i.p.clone().add(h),hw:i.w.clone(),w:1},1)}}_clear(t,e=0){let n=t==="L"?"l":"r",i=this.B,s=i[n+"_upperarm"],o=i[n+"_hand"],a=i[n+"_forearm"],l=i[n+"_mid1"],c=i[n+"_mid3"],f=new Kt,u=new Kt,h=new Kt,d=new Kt,y=new Kt,x=i.spine4,g=x.w.clone().multiply(x.R.clone().invert()),p=(this.off||(this.off={L:{p:new Kt,a:0},R:{p:new Kt,a:0}}))[t],_=o.p.clone(),b=this.order.map(W=>i[W]).filter(W=>W.side===t&&(W.part==="arm"||W.part==="fingers")),v=b.map(W=>W.q.clone()),S=(W,L)=>{b.forEach((z,B)=>{z.q.copy(v[B]),this._fk(z,i[z.par])}),W.lengthSq()>1e-9&&this._reach(t,{to:_.clone().add(W),w:1},1),Math.abs(L)>1e-4&&this._swing(n,L)},P=p.p.clone().applyQuaternion(g),C=this.give,m=p.a,M=0,E=[[s,a,.5,.041,.5],[s,a,.72,.04,.72],[s,a,.92,.038,.92],[a,o,.12,.038,.88],[a,o,.3,.036,.7],[a,o,.5,.032,.5],[a,o,.72,.027,.28]],w=[[o,l,0,.024],[o,l,1,.018],[c,c,0,.012]],R=this.bust,A=R&&R.c&&R.c.distanceTo(a.p)<.42,I=(W,L,z,B,Z,it,yt,wt,St)=>({x:W,y:L,a:z,b:B,r0:Z,r1:it,k0:yt,k1:wt,lim:St}),O=this.thick,U=A?[I(s,a,.34,1,O[0].r0,O[0].r1,.34,1,C),I(a,o,0,.5,O[1].r0,O[1].r1,1,.5,C),I(a,o,.5,1,O[2].r0,O[2].r1,.5,0,C),I(o,l,0,1,.017,.0125,0,0,.002),I(l,c,0,1,.0095,.006,0,0,.001)]:[];P.multiplyScalar(.5),m*=.5;for(let W=0;W<6;W++){S(P,m),M=0,h.subVectors(o.p,s.p).normalize(),d.subVectors(a.p,s.p),d.addScaledVector(h,-d.dot(h));let L=d.length();y.crossVectors(h,d).divideScalar(L||1);let z=0,B=0,Z=0,it=new Kt;for(let[yt,wt,St,Q,rt]of E){let vt=this._inside(u.lerpVectors(yt.p,wt.p,St),Q,f)-C;vt>0&&(M=Math.max(M,vt),z+=vt*vt*f.dot(y)*rt,B+=vt*rt*rt,it.addScaledVector(f,vt*vt*(2-rt)),Z+=vt)}for(let[yt,wt,St,Q]of w){let rt=this._inside(u.lerpVectors(yt.p,wt.p,St),Q,f);rt>0&&(M=Math.max(M,rt),it.addScaledVector(f,rt*rt),Z+=rt)}for(let yt of U){let wt=yt.x.p,St=yt.y.p.x-wt.x,Q=yt.y.p.y-wt.y,rt=yt.y.p.z-wt.z,vt=St*St+Q*Q+rt*rt,Ct=0,Rt=0,dt=0;f.set(0,0,0);for(let pt of R.pts){let mt=pt.w.x-wt.x,V=pt.w.y-wt.y,X=pt.w.z-wt.z,K=ee((mt*St+V*Q+X*rt)/vt,yt.a,yt.b),G=(K-yt.a)/(yt.b-yt.a),st=mt-St*K,j=V-Q*K,at=X-rt*K,Y=yt.r0+(yt.r1-yt.r0)*G-Math.sqrt(st*st+j*j+at*at)-yt.lim;Y<=0||(Ct=Math.max(Ct,Y),f.addScaledVector(pt.m,Y*Y),Rt+=Y*Y*(yt.k0+(yt.k1-yt.k0)*G),dt+=Y*Y)}Ct&&(f.normalize(),Rt/=dt,M=Math.max(M,Ct),z+=Ct*Ct*f.dot(y)*Rt,B+=Ct*Rt*Rt,it.addScaledVector(f,Ct*Ct*(2-Rt)),Z+=Ct)}if(M<8e-4)break;L>.05&&B>0&&(m=ee(m+ee(z/B/L*1.3,-.25,.25),-.85,.85)),Z>0&&P.addScaledVector(it,(W<2&&L>.05?.5:1.1)*(1-e)/Z)}P.applyQuaternion(g.clone().invert());let k=1-Math.exp(-this.dt/.07);p.p.add(P.sub(p.p).multiplyScalar(k).clampLength(0,.9*this.dt)),p.a+=ee((m-p.a)*k,-4*this.dt,4*this.dt),S(p.p.clone().applyQuaternion(g),p.a)}_apart(){let t=this.B;if(!this.contact)return;let e=this.arms||(this.arms=this.contact.caps.filter(x=>t[x.b.name]).map(x=>{let g=t[x.b.name],p=g.R.clone().invert();return{n:x.b.name,side:x.side,r0:x.r0,r1:x.r1,a:x.lo.clone().sub(g.P).applyQuaternion(p),e:x.hi.clone().sub(g.P).applyQuaternion(p),A:new Kt,E:new Kt}})),n=t.spine4,i=n.w.clone().multiply(n.R.clone().invert()),s=i.clone().invert(),o=this.gone||(this.gone={L:new Kt,R:new Kt}),a={L:o.L.clone().applyQuaternion(i).multiplyScalar(.6),R:o.R.clone().applyQuaternion(i).multiplyScalar(.6)},l={};for(let x of["L","R"]){let g=x==="L"?"l":"r";l[x]={h:t[g+"_hand"].p.clone(),m:this.order.map(p=>t[p]).filter(p=>p.side===x&&(p.part==="arm"||p.part==="fingers"))},l[x].q=l[x].m.map(p=>p.q.clone())}let c=(x,g)=>{let p=l[x];p.m.forEach((_,b)=>{_.q.copy(p.q[b]),this._fk(_,t[_.par])}),g.lengthSq()>1e-9&&this._reach(x,{to:p.h.clone().add(g),w:1},1)},f=new Kt,u=new Kt,h=new Kt,d=new Kt;for(let x=0;x<6;x++){c("L",a.L),c("R",a.R);for(let b of e){let v=t[b.n];b.A.copy(b.a).applyQuaternion(v.w).add(v.p),b.E.copy(b.e).applyQuaternion(v.w).add(v.p)}let g=0,p={L:new Kt,R:new Kt},_={L:0,R:0};for(let b of e)if(b.side==="L"){for(let v of e)if(v.side==="R"){f.subVectors(b.E,b.A),u.subVectors(v.E,v.A),h.subVectors(b.A,v.A);let S=f.dot(f),P=u.dot(u),C=u.dot(h),m=f.dot(h),M=f.dot(u),E=S*P-M*M,w=E>1e-12?ee((M*C-m*P)/E):0,R=(M*w+C)/P;R<0?(R=0,w=ee(-m/S)):R>1&&(R=1,w=ee((M-m)/S)),d.copy(h).addScaledVector(f,w).addScaledVector(u,-R);let A=d.length(),I=b.r0+(b.r1-b.r0)*w+v.r0+(v.r1-v.r0)*R-A-.004;if(I<=0)continue;g=Math.max(g,I),d.divideScalar(A||1);let O=b.n.includes("upper")?0:1,U=v.n.includes("upper")?0:1;if(!O&&!U)continue;let k=b.A.clone().addScaledVector(f,w).sub(n.p).applyQuaternion(s),W=v.A.clone().addScaledVector(u,R).sub(n.p).applyQuaternion(s),L=d.clone().applyQuaternion(s).dot(new Kt(k.x*.3,0,k.z).normalize()),z=O&&U?ee(.5+.6*L,.15,.85):O;p.L.addScaledVector(d,I*I*z),_.L+=I,p.R.addScaledVector(d,-I*I*(1-z)),_.R+=I}}if(g<8e-4)break;for(let b of["L","R"])_[b]>0&&a[b].addScaledVector(p[b],1.15/_[b])}let y=1-Math.exp(-this.dt/.07);for(let x of["L","R"])o[x].add(a[x].applyQuaternion(s).sub(o[x]).multiplyScalar(y).clampLength(0,.6*this.dt)),c(x,o[x].clone().applyQuaternion(i))}_palm(t){let e=this.B,n=e[t+"_hand"],i=n.w.clone().invert(),s=M=>M.p.clone().sub(n.p).applyQuaternion(i),o=s(e[t+"_mid1"]),a=s(e[t+"_index1"]).sub(s(e[t+"_pinky1"])).normalize(),l=new Kt().crossVectors(o,a).normalize();t==="r"&&l.negate();let c=this.skinH[t],f=c.map(([M,E])=>{let w=e[E];return[M.clone().sub(w.P).applyQuaternion(w.R.clone().invert()).applyQuaternion(w.w).add(w.p).sub(n.p).applyQuaternion(i),E]}),u=o.clone().normalize(),h=o.length(),d=l.clone(),y=new Kt().crossVectors(u,l),x=[],g=[],p=[],_=[],b=[];for(let[M,E]of f){let w=M.dot(u)/h;w<.12||(b.push([M,E]),w<.5&&/hand|meta/.test(E)&&x.push(M),/(mid|ring)3$/.test(E)&&g.push(M),/index[12]$/.test(E)&&p.push(M),/(ring|pinky)[12]$/.test(E)&&_.push(M))}for(let[M,E]of[[x,/hand|meta/],[g,/(mid|ring)3$/],[p,/index[12]$/],[_,/(ring|pinky)[12]$/]])if(!M.length)for(let[w,R]of f)E.test(R)&&M.push(w);b.length||b.push(...f);let v=M=>M.reduce((E,w)=>w.dot(l)>E.dot(l)?w:E);for(let M=0;M<3;M++)for(let[E,w,R]of[[x,g,u],[p,_,y]]){let A=v(w).clone().sub(v(E)),I=A.dot(R);Math.abs(I)<.01||l.addScaledVector(R,-ee(A.dot(l)/I,-.3,.3)).normalize()}let S=l.clone(),P=S.angleTo(d);P>.5&&l.copy(d).lerp(S,.5/P).normalize();let C=v(x).clone().lerp(v(g),.5),m=Math.max(...b.map(([M])=>M.dot(l)));if(this.solid)for(let M of this.solid.arm[t==="l"?"L":"R"].skin)!M.fore&&M.f!==4&&(m=Math.max(m,M.l.clone().applyQuaternion(M.b.w).add(M.b.p).sub(n.p).applyQuaternion(i).dot(l)-8e-4));return C.addScaledVector(y,o.dot(y)*.5-C.dot(y)),C.addScaledVector(l,m-C.dot(l)),u.addScaledVector(l,-u.dot(l)).normalize(),{n:l,f:u,c:C,gaps:b.map(([M,E])=>[m-M.dot(l),E])}}_palms(t,e,n=0){let i=this.B,s=i.spine4,o=s.w.clone().multiply(s.R.clone().invert()),a=o.clone().invert(),l={};for(let u of this.order){let h=i[u];if(h.side!=="L"||h.part!=="fingers")continue;let d=i[jl(u)].q;h.q.slerp(new Re(d.x,-d.y,-d.z,d.w),t),this._fk(h,i[h.par])}for(let u of["l","r"]){let h=this._palm(u),d=i[u+"_hand"];l[u]={P:h,H:d,c:h.c.clone().applyQuaternion(d.w).add(d.p).sub(s.p).applyQuaternion(a),f:h.f.clone().applyQuaternion(d.w).applyQuaternion(a)}}let c=l.l.c.clone().add(l.r.c).multiplyScalar(.5),f=l.l.f.clone().add(l.r.f);f.x=0,f.normalize();for(let[u,h]of[["l",1],["r",-1]]){let d=l[u],y=new Kt(-h,0,0),x=f.clone().applyAxisAngle(new Kt(1,0,0),h*n*on/2),g=(b,v)=>new Re().setFromRotationMatrix(new qt().makeBasis(b,v,new Kt().crossVectors(b,v))),p=o.clone().multiply(g(y,x)).multiply(g(d.P.n,d.P.f).invert()),_=new Kt(h*(e/2-.0012),c.y,c.z).applyQuaternion(o).add(s.p).sub(d.P.c.clone().applyQuaternion(p));this._reach(u==="l"?"L":"R",{to:d.H.p.clone().lerp(_,t),hw:d.H.w.clone().slerp(p,t),w:1},1)}}play(t,{mirror:e=!1,size:n=1}={}){if(!this.D.emotes[t])return!1;let i=this.D.emotes[t],s=this.st;if(s&&!this.em&&s.to.far.length===1&&!(i.use.L&&i.use.R)){let l=i.use.R?"R":"L",c=e?l==="L"?"R":"L":l;s.to.far[0]===c&&(e=!e)}let o=this.em?this._snap():null,a=this.em&&this.em.name==="stretch"?this.B.head.p.y+.1:99;return o&&(o.over={L:this.B.l_hand.p.y>a,R:this.B.r_hand.p.y>a}),this.em={name:t,e:this.D.emotes[t],mirror:e,size:n,t:0,snap:o,dur:Math.max(this.D.emotes[t].keys.at(-1).t,o?1.15:0)},this.nextFidget=this.t+this.em.dur+8+8*this.rnd(),this.nextStance=Math.max(this.nextStance,this.t+this.em.dur+5),!0}stance(t,{mirror:e=!1,time:n=2.3}={}){this.D.stances[t]&&this._setStance(t,e,n)}_far(t){let e=this.st,n=this.D.stances[e.name];return[...Object.keys(n.touch||{}),...n.far||[]].map(s=>e.mirror?s==="L"?"R":"L":s).some(s=>t.e.use[t.mirror?s==="L"?"R":"L":s]&&!(t.snap&&t.snap.arm[s]>.5))}get busy(){return!!this.em}ease(){this.em&&this.em.name!=="_rest"&&(this.D.emotes._rest||={use:{},keys:[{t:1.05,p:null}],face:[],look:[]},this.play("_rest"))}release(){for(let t of this.order)/foot$/.test(t)||this.B[t].b.quaternion.copy(this.B[t].rest);this.B.hip.b.position.copy(this.B.hip.P),this.face&&this.face.set({}).gaze(0,0)}_touch(t,e,n,i){let s=[t,e,n,i].join(),o=this.rel[s];if(o)return o;let a=this.poses[t];for(let d of this.order){let y=this.B[d];y.part!=="leg"&&(y.q.copy(a[d]?this._pose(a,d,i):y.rest),d==="hip"&&y.t.copy(y.P),this._fk(y,this.B[y.par]))}let l=this.B[n],c=this.B[(e==="L"?"l":"r")+"_hand"],f=l.w.clone().invert(),u=this.B.spine4,h=u.w.clone().invert();return this.rel[s]={anchor:n,p:c.p.clone().sub(l.p).applyQuaternion(f),q:f.multiply(c.w),cq:h.multiply(c.w)}}_touches(t,e,n){let i={};for(let[s,o]of Object.entries(t||{})){let a=n?s==="L"?"R":"L":s;i[a]=this._touch(e,a,o,n)}return i}_reach(t,e,n){let i=t==="L"?"l":"r",s=this.B[i+"_upperarm"],o=this.B[i+"_forearm"],a=this.B[i+"_hand"],l=this.B[e.anchor],c=e.to||a.p.clone().lerp(e.p.clone().applyQuaternion(l.w).add(l.p),n),f=e.hw||a.w.clone();if(l){let C=l.w.clone().multiply(e.q),m=C.clone().multiply(this.B.spine4.w.clone().multiply(e.cq).invert());f=new Re().slerp(m,n).multiply(a.w).slerp(C,Ze((n-.8)/.2))}let u=o.p.clone().sub(s.p),h=a.p.clone().sub(o.p),d=u.length(),y=h.length(),x=ee(c.distanceTo(s.p),Math.abs(d-y)+.01,(d+y)*.999),g=u.clone().cross(h).normalize(),p=u.angleTo(h),_=Math.PI-Math.acos(ee((d*d+y*y-x*x)/(2*d*y),-1,1)),b=new Re().setFromAxisAngle(g,_-p),v=h.applyQuaternion(b).add(o.p).sub(s.p).normalize(),S=new Re().setFromUnitVectors(v,c.sub(s.p).normalize());o.q.copy(s.w.clone().invert().multiply(b).multiply(o.w)),s.q.copy(this.B[s.par].w.clone().invert().multiply(S).multiply(s.w));let P=!1;for(let C of this.order){let m=this.B[C];m.side!==t||m.part!=="arm"&&m.part!=="fingers"||m===this.B[i+"_shoulder"]||(m===a&&m.q.copy(this.B[m.par].w.clone().invert().multiply(f)),this._fk(m,this.B[m.par]),P=!0)}return P}_setStance(t,e,n){this.then=null,n&&this.st&&Yl[t]&&Yl[this.st.name]&&this.st.name!==t&&(this.then={name:t,mirror:e,time:n},t="easy",e=!1,n*=.8);let i=this.D.stances[t],s=this.poses[i.p],o={q:{},feet:{},hips:e?[-i.hips[0],i.hips[1]]:[...i.hips],add:this._add(i.add,e),touch:this._touches(i.touch,i.p,e),far:(i.far||[]).map(g=>e?g==="L"?"R":"L":g)};for(let g in s){let p=this.B[g],_=this._pose(s,g,e).clone();(p.part==="hips"||p.part==="torso"||p.part==="head")&&i.torso<1&&_.copy(p.rest.clone().slerp(_,i.torso)),o.q[g]=_}for(let g of["l","r"]){let p=i.feet[e?g==="l"?"r":"l":g];o.feet[g]=e?[-p[0],p[1],-p[2]]:[...p]}o.front=!!i.front,o.way={};for(let g of o.far)o.way[g]=this._way(i.p,g,e);let a=this.st?this._stanceNow():o;if(this.st)for(let g of["l","r"]){let p=a.feet[g],_=o.feet[g];Math.hypot(p[0]-_[0],p[1]-_[1])<.018&&Math.abs(p[2]-_[2])<5&&(o.feet[g]=[...p])}let l=g=>Math.hypot(a.feet[g][0]-o.feet[g][0],a.feet[g][1]-o.feet[g][1])+Math.abs(a.feet[g][2]-o.feet[g][2])*.002,c=a.hips[0]-(a.feet.l[0]+a.feet.r[0])/2>0?"r":"l",f={},u=[c,c==="l"?"r":"l"].filter(g=>l(g)>.001);u.forEach((g,p)=>{f[g]=u.length===1?[.22,.66]:[.1+.42*p,.5+.42*p]});let h=(g,p)=>{let _=Yl[g];return _&&(p?_==="L"?"R":"L":_)},d=h(t,e),y=this.st&&h(this.st.name,this.st.mirror),x=d?d==="L"?"R":"L":y||"";this.st={name:t,mirror:e,from:a,to:o,t:n?0:1,T:n||1,steps:f,late:x,turn:!!(d||y)},n&&(this.nextStance=this.t+15+13*this.rnd())}_stanceNow(){let t=this.st,e=ee(t.t/t.T),n={q:{},feet:{},hips:[0,0],add:{},touch:{},front:e<.5?t.from.front:t.to.front,far:e<.5?t.from.far:t.to.far,way:e<.5?t.from.way:t.to.way,out:{L:null,R:null},lift:{l:0,r:0},pitch:{l:0,r:0}};for(let s in t.to.q){let o=this.B[s],a=t.turn&&o.part==="arm"?ee((e-(o.side===t.late?.26:0))/.74):e,l=di((a-o.lag)/(1-Ro));n.q[s]=o.part==="arm"&&t.from.far.includes(o.side)!==t.to.far.includes(o.side)?this._drop(t.from.q[s],this.poses.easy[s],t.to.q[s],l):o.part==="arm"&&t.from.front!==t.to.front&&(t.from.touch[o.side]||t.to.touch[o.side])?this._drop(t.from.q[s],this._pose(this.poses.via,s,o.side==="L"),t.to.q[s],l):t.from.q[s].clone().slerp(t.to.q[s],l)}{let s=di((e-.18)/(1-Ro)),o=[];for(let[a,l]of Object.entries(t.from.touch)){let c=l.w===void 0?1:l.w;c*(1-s)>.001&&o.push([a,l,c*(1-s)])}for(let[a,l]of Object.entries(t.to.touch))s>.001&&o.push([a,l,s]);n.list=o;for(let[a,l,c]of o)(!n.touch[a]||c>n.touch[a].w)&&(n.touch[a]={...l,w:c})}for(let s of["L","R"])if(t.from.far.includes(s)!==t.to.far.includes(s)){let o=di((e-.12)/(1-Ro)),a=t.from.far.includes(s);n.out[s]=[(a?t.from:t.to).way[s],a?o:1-o]}let i=Ze(e);for(let s of new Set([...Object.keys(t.from.add),...Object.keys(t.to.add)])){let o=t.from.add[s]||[0,0,0],a=t.to.add[s]||[0,0,0];n.add[s]=o.map((l,c)=>l+(a[c]-l)*i)}n.hips=t.from.hips.map((s,o)=>s+(t.to.hips[o]-s)*i);for(let s of["l","r"]){let o=t.steps[s],a=t.from.feet[s],l=t.to.feet[s];if(!o){n.feet[s]=[...l];continue}let c=ee((e-o[0])/(o[1]-o[0])),f=Ze(c),u=Math.hypot(a[0]-l[0],a[1]-l[1]);n.feet[s]=a.map((h,d)=>h+(l[d]-h)*f),n.lift[s]=Es(c)*ee(.014+u*.16,0,.035),n.pitch[s]=11*Math.sin(Math.PI*Math.min(1,c*1.15))*(c<.87?1:0)*Es(Math.min(1,c*1.15)),n.hips[0]+=(s==="l"?-1:1)*.022*Es((e-o[0]+.12)/(o[1]-o[0]+.2))}return n}_drop(t,e,n,i){let s=(l,c)=>l.clone().slerp(c,i),o=s(t,e),a=s(e,n);return s(s(o,e),s(e,a))}_pose(t,e,n){if(!n)return t[e];let i=t[jl(e)];return new Re(i.x,-i.y,-i.z,i.w)}_add(t,e){let n={};for(let[i,s]of Object.entries(t||{}))n[e?jl(i):i]=e?[s[0],-s[1],-s[2]]:s;return n}_target(t,e,n){return t&&!Array.isArray(t)&&typeof t=="object"&&(t=e.part==="fingers"?t.fingers:t.arm),t?Array.isArray(t)?this._pose(this.poses[t[0]],e.n,n).clone().slerp(this._pose(this.poses[t[1]],e.n,n),t[2]):this._pose(this.poses[t],e.n,n):null}_emoteAt(t){let e=this.em,n=e.e,i=n.keys,s=e.t,o={},a={},l=0,c=C=>(n.use[e.mirror&&C==="L"?"R":e.mirror&&C==="R"?"L":C]||0)*e.size,f=Yl[e.name],u=f&&(e.mirror?f==="L"?"R":"L":f),h=(C,m)=>{let M=null,E=0;for(let w of i){let R=w.t-E,A=Math.min(R,.9),I=u&&m&&!(M&&M.p&&w.p)?.3:0,O=(C+(m===u==!w.p?I:0))*A,U=(s-E-O)/Math.max(.05,R-(Ro+I)*A);if(U<1)return[M,w,Math.max(0,U)];M=w,E=w.t+(w.hold||0)}return[i.at(-1),i.at(-1),1]},d={},y={L:!!e.snap&&!c("L"),R:!!e.snap&&!c("R")},x=C=>di((s/1.15-C)/(1-Ro));for(let C in t.q){let m=this.B[C];if(y[m.side]&&(m.part==="arm"||m.part==="fingers")){o[C]=m.part==="arm"&&t.far.includes(m.side)&&e.snap.arm[m.side]>.5?this._drop(e.snap.q[C],this.poses.easy[C],t.q[C],x(m.lag)):e.snap.q[C].clone().slerp(t.q[C],x(m.lag)),d[m.lag]=d[m.lag]||h(m.lag);continue}let M=u&&m.part==="arm"?m.side:"",E=d[M+m.lag]||(d[M+m.lag]=h(m.lag,M)),[w,R,A]=E,I=m.part==="arm"||m.part==="fingers"?c(m.side):m.part==="torso"?c("torso"):m.part==="head"?c("head"):0,O=B=>{let Z=t.q[C];if(!B)return e.snap?e.snap.q[C]:Z;let it=I?this._target(B.p,m,e.mirror):null;return it?m.part==="arm"||m.part==="fingers"?I>=1?it:Z.clone().slerp(it,I):Z.clone().multiply(new Re().slerp(m.rest.clone().invert().multiply(it),I)):Z},U=di(A);R.over&&m.part==="arm"&&(U+=R.over*Es(ee((A-.6)/.4))*1.2);let k=O(w),W=O(R),L=m.part==="arm"||m.part==="fingers",z=B=>!!(B?B.p:e.snap&&e.snap.arm[m.side]>.5);if(k===W)o[C]=k.clone();else if(L&&m.part==="arm"&&I&&(z(w)!==z(R)||!w&&R.p&&e.snap&&e.snap.over[m.side])){let B=this._pose(this.poses.via,C,m.side==="L"),Z=ee(U),it=k,yt=W;if(t.far.includes(m.side)){let wt=this.poses.easy[C];z(R)?it=k.clone().slerp(wt,Ze(Z*2.2)):yt=W.clone().slerp(wt,Ze((1-Z)*2.2))}o[C]=it.clone().slerp(B,Z).slerp(B.clone().slerp(yt,Z),Z),U>1&&o[C].slerp(new Re().slerpQuaternions(k,W,U),1)}else o[C]=new Re().slerpQuaternions(k,W,U)}let g=new Set;for(let C of i)for(let m in C.add||{})g.add(m);for(let C of g){let m=e.mirror?jl(C):C,M=this.B[m];if(!M)continue;let[E,w,R]=d[M.lag]||h(M.lag),A=di(R),I=E&&E.add&&E.add[C]||[0,0,0],O=w.add&&w.add[C]||[0,0,0],U=I.map((k,W)=>k+(O[W]-k)*A);a[m]=e.mirror?[U[0],-U[1],-U[2]]:U}if(e.snap)for(let C in e.snap.add){let[m,,M]=h(this.B[C].lag);if(!m){let E=1-di(M),w=a[C]||[0,0,0];a[C]=w.map((R,A)=>R+e.snap.add[C][A]*E)}}let p={},_={},b={L:0,R:0},v={L:null,R:null},S=this._mirTouch(e);for(let C of["L","R"]){let[m,M,E]=h(.18),w=di(E),R=U=>U?U.p?c(C):0:e.snap?e.snap.arm[C]:0,A=e.snap&&e.snap.out[C];if(y[C]){let U=x(.18);p[C]=e.snap.arm[C]*(1-U),b[C]=e.snap.arm[C]*Es(U),A?v[C]=[A[0],A[1]*(1-U)]:t.far.includes(C)&&e.snap.arm[C]>.5&&(v[C]=[t.way[C],1-U]),_[C]=(e.snap.touch[C]||[]).map(([k,W])=>[k,W*(1-U)]).filter(k=>k[1]>.001);continue}p[C]=R(m)*(1-w)+R(M)*w,b[C]=(!m&&M.p&&e.snap&&e.snap.over[C]?1:Math.abs(R(m)-R(M)))*Es(w),b[C]&&t.far.includes(C)&&!(e.snap&&!m&&e.snap.arm[C]>.02)?v[C]=[t.way[C],R(M)>R(m)?w:1-w]:A&&!m&&(v[C]=[A[0],R(M)?A[1]+(1-A[1])*w:A[1]*(1-w)]);let I=U=>U&&U.p&&!U.free&&S[C]?1:0,O=I(m)*(1-w)+I(M)*w;if(O>.001?_[C]=[[S[C],O]]:_[C]=[],!m&&e.snap&&e.snap.touch[C])for(let[U,k]of e.snap.touch[C])k*(1-w)>.001&&_[C].unshift([U,k*(1-w)])}let P=null;if(this.contact){let[C,m,M]=h(.18),E=A=>!!A&&A.palms!==void 0,w=E(C),R=E(m);if(w||R){let A=R?m.palms:C.palms+.12,I=w?C.palms:m.palms+.12;P=[(w?1:0)+((R?1:0)-(w?1:0))*di(M),I+(A-I)*(A<I&&w?Math.pow(M,1.7):di(M)),n.twist||0]}}{let[C,m,M]=h(0),E=Ze(M);l=(C&&C.dip||0)*(1-E)+(m.dip||0)*E}if(n.shake){let[C,m,M,E]=n.shake,w=ee((s-C)/.25)*ee((m-s)/.9),R=Math.sin(2*Math.PI*M*(s-C))*w*E,A=(I,O,U)=>{let k=[...a[I]||[0,0,0]];k[O]+=U,a[I]=k};A("spine3",0,R*.8),A("neck1",0,-R*.5),A("l_shoulder",2,R),A("r_shoulder",2,-R),l+=.0025*Math.abs(R)}return{q:o,add:a,dip:l,arm:p,touch:_,arc:b,out:v,palms:P}}_mirTouch(t){return t.tk||(t.tk=t.e.touch?this._touches(t.e.touch,t.e.touchPose||t.e.keys[0].p,t.mirror):{})}_even(t,e){let n=this.was||(this.was={}),i=n[e]||(n[e]={}),s=t>.09,o=e==="hand",a=o?.16:.4,l=Math.max(t,1/60)*60*(o?38:21)*Math.PI/180,c=this._er||(this._er=new Re),f=!1;for(let u of this.order){let h=this.B[u];if(h.part!=="arm")continue;let d=h.q,y=i[u];if(!y){i[u]={raw:d.clone(),out:d.clone(),res:new Re,t:9};continue}let x=2*Math.acos(Math.min(1,Math.abs(d.dot(y.raw))));y.raw.copy(d),y.t+=t,s?y.t=9:x>l&&(y.res.copy(y.out).multiply(c.copy(d).invert()),y.t=0),y.t<a&&(c.identity().slerp(y.res,1-Ze(y.t/a)),d.premultiply(c),f=!0),y.out.copy(d)}if(f)for(let u of this.order){let h=this.B[u];(h.part==="arm"||h.part==="fingers")&&this._fk(h,this.B[h.par])}}_snap(){let t=this._stanceNow(),e=this._emoteAt(t);return{q:e.q,add:e.add,arm:e.arm,touch:e.touch,out:e.out}}_track(t,e,n){let i=n;for(let s of t||[])e>=s[0]&&(i=s);return i}_fk(t,e){t.q.normalize(),e?(t.w.copy(e.w).multiply(t.q),t.p.copy(t.t).applyQuaternion(e.w).add(e.p)):(t.w.copy(t.q),t.p.copy(t.t)),t.w.normalize()}_frame(t,e,n){let i=new Kt().crossVectors(t,e).normalize(),s=new Kt().crossVectors(i,t);return n.setFromRotationMatrix(new qt().makeBasis(t,s,i))}_legFrames(t,e,n,i){let s=e.clone().sub(t),o=Math.min(s.length(),(i.a+i.b)*.99999);s.normalize();let a=ee((i.a*i.a+o*o-i.b*i.b)/(2*i.a*o),-1,1),l=Math.sqrt(1-a*a),c=n.clone().addScaledVector(s,-n.dot(s)).normalize(),f=new Kt().crossVectors(c,s).normalize(),u=t.clone().addScaledVector(s,i.a*a).addScaledVector(c,i.a*l);return{t:this._frame(u.clone().sub(t).normalize(),f,new Re),s:this._frame(e.clone().sub(u).normalize(),f,new Re)}}update(t){if(this.dt=t,this.t+=t,this.then&&this.st.t>this.st.T*.8){let V=this.then;this._setStance(V.name,V.mirror,V.time)}let e=this.t,n=this.st;if(n.t+=t,this.em){let V=this.em,X=V.e.keys,K=this._far(V),G=X.length>1&&(V.t<X[0].t||V.t>X.at(-2).t+(X.at(-2).hold||0));V.t+=t*(K&&G?n.to.far.length?.55:.7:1),V.t>=V.dur&&(this.em=null)}if(this.auto&&!this.em)if(e>this.nextStance){let V=Object.keys(this.D.stances).filter(K=>K!==n.name),X=V[Math.floor(this.rnd()*V.length)];this.rnd()<.35&&(X="easy"),X===n.name&&(X="hip"),this._setStance(X,this.rnd()<.35,2.1+.6*this.rnd())}else e>this.nextFidget&&n.t>n.T+1&&(["hair","shift","shift"][Math.floor(this.rnd()*3)]==="hair"?this.play("hair"):(this.shiftT=e,this.shiftS=this.rnd()<.5?-1:1),this.nextFidget=e+14+14*this.rnd());let i=this._stanceNow(),s=this.em?this._emoteAt(i):{q:i.q,add:{},dip:0,arm:{L:0,R:0},touch:{L:[],R:[]},arc:{L:0,R:0},out:{L:null,R:null}},o=this.B,a=this.energy,l={},c=(V,X,K,G)=>{let st=l[V]||(l[V]=[0,0,0]);st[0]+=X,st[1]+=K,st[2]+=G},f={};for(let[V,X]of Object.entries(i.add))c(V,...X.map(K=>K*(1-(o[V].part==="arm"?s.arm[o[V].side]:0))));for(let[V,X]of Object.entries(s.add))o[V].part==="head"?f[V]=X:c(V,...X);for(let[V,X]of Object.entries(this.extraTurn))if(o[V])o[V].part==="head"?f[V]=f[V]?f[V].map((K,G)=>K+X[G]):X:c(V,...X);else continue;let u=e*14/60%1,h=(u<.4?Ze(u/.4):1-Ze((u-.4)/.6))*a;c("spine2",-.35*h,0,0),c("spine3",-.75*h,0,0),c("spine4",-.7*h,0,0),c("neck1",.9*h,0,0),c("head",.75*h,0,0),c("l_shoulder",0,0,.9*h),c("r_shoulder",0,0,-.9*h),c("l_upperarm",0,0,-.7*h),c("r_upperarm",0,0,.7*h);let d=an(e,1,.55)*a,y=an(e,2,.5)*a,x=i.hips[0]+.007*d,g=i.hips[1]+.004*y;if(this.shiftT){let V=(e-this.shiftT)/3.6;if(V>=1)this.shiftT=0;else{let X=Ze(V/.35)*(1-Ze((V-.6)/.4));x+=.018*X*this.shiftS,c("hip",0,0,-1.6*X*this.shiftS),c("spine2",0,0,2*X*this.shiftS)}}c("hip",0,.8*an(e,3,.4)*a,-.5*d),c("spine2",.4*an(e,4,.6)*a,0,.45*d),c("spine4",0,-.7*an(e,3,.4)*a,.3*an(e,5,.5)*a),c("neck2",.5*an(e,6,.9)*a,.9*an(e,7,.7)*a,.5*an(e,8,.6)*a),c("head",.6*an(e,9,.8)*a,1*an(e,10,.75)*a,.8*an(e,11,.55)*a);for(let V of["l","r"]){let X=V==="l"?1:-1;c(V+"_forearm",.7*an(e,12+X,.6)*a,0,.4*an(e,15+X,.5)*a),c(V+"_hand",.9*an(e,18+X,.8)*a,0,.6*an(e,21+X,.7)*a)}let p=o.hip,_=V=>{let X=l[V];return X?new Re().setFromEuler(new dn(X[0]*on,X[1]*on,X[2]*on,"YXZ")):null},b=V=>{let X=o[V.par],K=_(V.n);if(V.q.copy(s.q[V.n]||V.rest),K){let G=X?X.w:new Re,st=K.multiply(G.clone().multiply(V.q));V.q.copy(G.clone().invert().multiply(st))}this._fk(V,X)},v={};for(let V of["l","r"]){let X=i.feet[V],K=(this.shoes||{})[V+"_foot"];v[V]={a:new Kt(X[0],this.leg[V].foot.y+i.lift[V],this.leg[V].foot.z+X[1]),yaw:X[2]*on,pitch:i.pitch[V]*on,sh:K}}p.t.set(x,this.hipY,g),b(p),b(o.pelvis);let S=[];for(let V of["l","r"]){let X=o[V+"_thigh"];X.p.copy(X.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);let K=v[V].a,G=X.p.x-K.x,st=X.p.z-K.z,j=this.leg[V].reach;S.push(K.y-i.lift[V]+Math.sqrt(Math.max(.2,j*j-G*G-st*st))-(X.p.y-this.hipY))}let P=.008,C=ee(.5+.5*(S[1]-S[0])/P),m=S[1]+(S[0]-S[1])*C-P*C*(1-C);p.t.y=m-.001-s.dip,this._fk(p,null),this._fk(o.pelvis,p);let M=new Kt(0,0,1).applyQuaternion(p.w.clone().multiply(p.R.clone().invert())),E=Math.atan2(M.x,M.z);for(let V of["l","r"]){let X=o[V+"_thigh"],K=o[V+"_shin"],G=o[V+"_foot"],st=this.leg[V],j=v[V],at=E*.45+j.yaw*.55,Y=new Kt(Math.sin(at),0,Math.cos(at)),D=j.a.clone();X.p.copy(X.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);for(let xt=0;xt<3;xt++){let N=this._legFrames(X.p,D,Y,st);X.w.copy(N.t).multiply(st.f0.t.clone().invert()).multiply(X.R),K.p.copy(K.t).applyQuaternion(X.w).add(X.p),K.w.copy(N.s).multiply(st.f0.s.clone().invert()).multiply(K.R),G.p.copy(G.t).applyQuaternion(K.w).add(K.p),D.add(j.a).sub(G.p)}let ct=o[X.par].w;X.q.copy(ct.clone().invert().multiply(X.w)),K.q.copy(X.w.clone().invert().multiply(K.w)),G.w.setFromEuler(new dn(j.pitch,j.yaw,0,"YXZ")).multiply(G.R),j.sh&&G.w.multiply(new Re(...j.sh)),G.q.copy(K.w.clone().invert().multiply(G.w)).normalize(),X.q.normalize(),K.q.normalize()}let w=this.gz,R=this.em,A=R?this._track(R.e.look,R.t,[0,1,0,0]):[0,1,0,0],I=R&&R.mirror?-1:1,O=(V,X,K)=>V+(X-V)*(1-Math.exp(-t/K));!R&&e>w.next?(w.away?(w.away=0,w.ty=w.tp=0,w.next=e+3.5+5*this.rnd()):(w.away=1,w.ty=(this.rnd()<.5?-1:1)*(10+14*this.rnd()),w.tp=-9+14*this.rnd(),w.next=e+.7+1.3*this.rnd()),this.rnd()<.6&&this._blink()):R&&(w.away=0,w.ty=w.tp=0,w.next=e+2.5+3*this.rnd()),this.lookNow=O(this.lookNow,A[1],.22);let U=w.ty+A[2]*I+this.look[0],k=w.tp+A[3]+this.look[1];for(let V of this.order.map(X=>o[X]))V.part==="torso"&&b(V);let W=["neck1","neck2","head"].map(V=>o[V]),L=o.head;for(let V of W)b(V);let z=0,B=0;if(this.eye){let V=this.root.worldToLocal(this.eye.clone()),X=L.p.clone().add(new Kt(0,.075,.08).applyQuaternion(L.w)),K=V.sub(X);z=ee(Math.atan2(K.x,K.z)/on,-70,70),B=ee(Math.atan2(K.y,Math.hypot(K.x,K.z))/on,-35,35)}let Z=new Kt(0,0,1).applyQuaternion(L.w.clone().multiply(L.R.clone().invert())),it=Math.atan2(Z.x,Z.z)/on,yt=Math.asin(ee(Z.y,-1,1))/on,wt=ee((z+w.ty*.45-it)*.72,-38,38)*this.lookNow,St=ee((B+w.tp*.4-yt)*.6,-16,16)*this.lookNow,Q=(V,X,K,G)=>{let st=G*G*(X-V)-2*G*K;return[V+(K+st*t)*t,K+st*t]};[w.hy,w.vy]=Q(w.hy,wt,w.vy,6.5),[w.hp,w.vp]=Q(w.hp,St,w.vp,6.5),W.forEach((V,X)=>{let K=[.22,.26,.52][X];c(V.n,-w.hp*K,w.hy*K,w.hy*K*-.06),f[V.n]&&c(V.n,...f[V.n]),b(V)});let rt=new Kt(0,0,1).applyQuaternion(L.w.clone().multiply(L.R.clone().invert())),vt=L.w.clone().multiply(L.R.clone().invert()).invert(),Ct=(z*this.lookNow+(1-this.lookNow)*Math.atan2(rt.x,rt.z)/on+U)*on,Rt=(B*this.lookNow+(1-this.lookNow)*Math.asin(ee(rt.y,-1,1))/on+k)*on,dt=new Kt(Math.sin(Ct)*Math.cos(Rt),Math.sin(Rt),Math.cos(Ct)*Math.cos(Rt)).applyQuaternion(vt),pt=ee(Math.atan2(dt.x,dt.z)/on,-24,24),mt=ee(Math.asin(ee(dt.y,-1,1))/on,-16,13);w.yaw=O(w.yaw,pt,.035),w.pitch=O(w.pitch,mt,.035);for(let V of this.order.map(X=>o[X]))(V.part==="arm"||V.part==="fingers")&&b(V);for(let V of["L","R"]){let X=s.arc[V],K=s.out[V]||i.out[V];if(X<.002&&!K)continue;let G=o[(V==="L"?"l":"r")+"_hand"],st=o.spine4,j=V==="L"?1:-1,at=new Kt(G.p.x-st.p.x,0,G.p.z-st.p.z).length(),Y=ee((.34-at)/.16),D=new Kt(j*.04,-.02,.12).multiplyScalar(X*Y);if(this._reach(V,{to:G.p.clone().add(D.applyQuaternion(st.R.clone().invert()).applyQuaternion(st.w)),w:1},1),K&&K[0]&&K[1]>0&&K[1]<.8){let ct=this._around(K[0],V,Ze(K[1]*1.9)),xt=1-Ze((K[1]-.45)/.35);this._reach(V,{to:G.p.clone().lerp(ct.p,xt),hw:this._turn(G.w,ct.q,1-Ze((K[1]-.12)/.5),Math.sign(K[0].e[0]-K[0].a[0])),w:1},1)}}for(let[V,X,K]of i.list)K*(1-s.arm[V])>.002&&this._reach(V,X,K*(1-s.arm[V]));for(let V of["L","R"])for(let[X,K]of s.touch[V])this._reach(V,X,K);if(s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.bust){let V=o[this.bust.par],X=V.w.clone().multiply(V.R.clone().invert()),K=this.bust.c||(this.bust.c=new Kt);K.set(0,0,0);for(let G of this.bust.pts)G.w.copy(G.p).sub(V.P).applyQuaternion(X).add(V.p),G.m.copy(G.n).applyQuaternion(X),K.add(G.w);K.divideScalar(this.bust.pts.length)}if(this.clear!==!1)for(let V of["L","R"])this._skirt(V);if(this.clear!==!1)for(let V of["L","R"])this._clear(V,Math.max(0,...s.touch[V].map(X=>X[1]),...i.list.filter(X=>X[0]===V).map(X=>X[2]*(1-s.arm[V]))));if(this.clear!==!1&&!(s.palms&&s.palms[0]>.5)&&this._apart(),s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.clear!==!1&&s.palms&&s.palms[0]>.002&&s.palms[0]<.97)for(let V of["L","R"])this._skirt(V);this._even(t,"pose"),this.solid&&(this.solid.solve(t,s),this._even(t,"hand"));for(let V of this.order)o[V].b.quaternion.copy(o[V].q);if(p.b.position.copy(p.t),this.face){let V=R?this._track(R.e.face,R.t,null):null,X=V?V[1]:this.D.faces[this.mood]||{};if(R&&R.mirror){let G={};for(let[st,j]of Object.entries(X))G[st.endsWith("Left")?st.slice(0,-4)+"Right":st.endsWith("Right")?st.slice(0,-5)+"Left":st]=j;X=G}for(let G of new Set([...Object.keys(this.w),...Object.keys(X)])){let st=X[G]||0,j=G.startsWith("eyeBlink");this.w[G]=O(this.w[G]||0,st,j?.045:R?.11:.28),!st&&this.w[G]<.002&&delete this.w[G]}e>this.blinkAt&&this._blink();let K={...this.w};if(this.talk>0)for(let G in K)/^(jaw|mouth(Upper|Lower|Pucker|Funnel|Shrug|Press|Roll|Close))/.test(G)&&(K[G]*=1-this.talk);for(let[G,st]of Object.entries(this.extraFace))K[G]=ee((K[G]||0)+st);if(this.blinkT>=0){let G=e-this.blinkT,st=G<.075?Ze(G/.075):G<.11?1:1-Ze((G-.11)/.17);if(G>.28)this.blinkT=-1;else for(let j of["eyeBlinkLeft","eyeBlinkRight"])K[j]=Math.max(K[j]||0,st)}this.face.set(K).gaze(w.yaw,w.pitch)}}_blink(){this.blinkT<0&&(this.blinkT=this.t),this.blinkAt=this.t+(this.rnd()<.14?.35:2+3.6*this.rnd())}};var $e=J,Wv=[["upperarm",.17,"forearm",0,1,/_upperarm/],["forearm",0,"hand",.5,1,/_forearm/],["forearm",.5,"hand",0,1,/_forearm/],["hand",.12,"index1",0,1,/_hand|index_meta|mid_meta/],["hand",.12,"pinky1",0,1,/_hand|ring_meta|pinky_meta/],["index1",0,"index3",0,1.35,/_index/],["mid1",0,"mid3",0,1.35,/_mid\d/],["ring1",0,"ring3",0,1.35,/_ring\d/],["thumb1",.3,"thumb3",0,1.35,/_thumb/]],is=class r{constructor(t){this.root=t,t.updateMatrixWorld(!0);let e=null,n=[];t.traverse(u=>{u.isSkinnedMesh&&/Momo_Body/.test(u.name)&&(n.push(u),e=e||u.skeleton)});let i={};for(let u of e.bones)i[u.name]=u;this.caps=[];let s=t.matrixWorld.clone().invert(),o=u=>new $e().setFromMatrixPosition(i[u].matrixWorld).applyMatrix4(s);for(let u of["l","r"])for(let[h,d,y,,x,g]of Wv){let p=i[u+"_"+h],_=i[u+"_"+y];if(!p||!_)continue;let b=o(u+"_"+h),v=o(u+"_"+y),S=h==="forearm",P=b.clone().lerp(v,d),C=b.clone().lerp(v,S&&!d?.5:x),m=new qt().copy(p.matrixWorld).invert().multiply(t.matrixWorld);this.caps.push({side:u==="l"?"L":"R",part:h,re:g,pre:u+"_",b:p,a:P.clone().applyMatrix4(m),e:C.clone().applyMatrix4(m),lo:P,hi:C,r0:0,r1:0,A:new $e,B:new $e,ds:[[],[]]})}let a=new $e,l=new $e,c=new $e;for(let u of n){let h=u.skeleton.bones.map(g=>g.name),d=u.geometry.attributes.skinIndex,y=u.geometry.attributes.skinWeight,x=s.clone().multiply(u.matrixWorld);for(let g=0;g<d.count;g++){let p=0,_=0;for(let S=0;S<4;S++)y.getComponent(g,S)>p&&(p=y.getComponent(g,S),_=d.getComponent(g,S));let b=h[_];if(!/^[lr]_/.test(b))continue;let v=!1;for(let S of this.caps){if(!b.startsWith(S.pre)||!S.re.test(b))continue;v||(u.getVertexPosition(g,a),a.applyMatrix4(x),v=!0),l.subVectors(S.hi,S.lo);let P=c.subVectors(a,S.lo).dot(l)/l.lengthSq();P<-.02||P>1.02||(c.copy(S.lo).addScaledVector(l,P).sub(a),P<.35&&S.ds[0].push(c.length()),P>.65&&S.ds[1].push(c.length()))}}}let f=(u,h)=>(u.sort((d,y)=>d-y),u.length?u[Math.floor((u.length-1)*h)]:.01);for(let u of this.caps){let h=u.part==="hand";u.r0=h?.0135:f(u.ds[0],.6),u.r1=h?.0125:f(u.ds[1],.6),delete u.ds}this.u={momoCapA:{value:this.caps.map(()=>new he)},momoCapB:{value:this.caps.map(()=>new he)}},this.mesh=n[0],this.dress(),this.update()}dress(){let t=this.caps.length;this.root.traverse(e=>{if(!e.isSkinnedMesh||e.geometry.attributes.momoGive)return;let n=e.skeleton.bones.map(h=>h.name),i=n.map(h=>/^[lr]_(upperarm|forearm|hand|thumb|index|mid|ring|pinky)/.test(h)&&!/toe/.test(h)?h[0]==="l"?1:-1:0),s=n.map(h=>/shoulder|neck|head|ear|chin|jaw|lip|eye|brow|cheek|nos/.test(h)),o=e.geometry,a=o.attributes.skinIndex,l=o.attributes.skinWeight,c=new Float32Array(a.count*3),f=/Momo_Body/.test(e.name);if(/Hair|Scalp|Brow|Lash|Eye|Mouth/.test(e.name))return;let u=0;for(let h=0;h<a.count;h++){let d=0,y=0;for(let _=0;_<4;_++){let b=l.getComponent(h,_),v=a.getComponent(h,_);d+=b*i[v],s[v]&&(y+=b)}let x=Math.abs(d),g=x>.5?Math.sign(d):0,p=g?1:Math.max(0,1-(y+x)/.5);c[3*h]=p*p*(3-2*p),c[3*h+1]=f&&!g?r.SKIN:0,c[3*h+2]=g,c[3*h]>0&&u++}if(u){o.setAttribute("momoGive",new be(c,3));for(let h of[e.material].flat())bn(h,"momo-give",d=>{d.uniforms.momoCapA=this.u.momoCapA,d.uniforms.momoCapB=this.u.momoCapB,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 momoGive; uniform vec4 momoCapA[${t}], momoCapB[${t}]; varying float vPress;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  vPress = 0.0;
  if ( momoGive.x > 0.0 ) for ( int i = 0; i < ${t}; i ++ ) {
    if ( momoGive.z * ( i < ${t/2} ? 1.0 : - 1.0 ) > 0.5 ) continue;
    vec3 d = momoCapB[ i ].xyz - momoCapA[ i ].xyz, n = transformed - momoCapA[ i ].xyz; float t = clamp( dot( n, d ) / dot( d, d ), 0.0, 1.0 ); n -= d * t; float l = length( n );
    float x = mix( momoCapA[ i ].w, momoCapB[ i ].w, t ) + momoGive.y - l, m = ${r.M.toFixed(4)};
    vPress = max( vPress, momoGive.x * smoothstep( -0.03, 0.002, x ) );
    if ( x > - m ) {
      x = x > m ? x : ( x + m ) * ( x + m ) / ( 4.0 * m ); n /= max( l, 1e-4 );
      if ( abs( momoGive.z ) > 0.5 ) transformed += n * x * momoGive.x * 0.5;
      else { vec3 o = normalize( objectNormal ) * ( momoGive.z < 0.0 ? - 1.0 : 1.0 ), u = normalize( mix( n, - o, smoothstep( -0.2, 0.5, dot( n, o ) ) ) ); float q = dot( n, u ) * l; transformed += u * ( sqrt( q * q + x * ( 2.0 * l + x ) ) - q ) * momoGive.x; }
    }
  }`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vPress;`).replace("#include <opaque_fragment>",`outgoingLight *= 1.0 - 0.38 * vPress * vPress;
#include <opaque_fragment>`)})}})}give(t,e,n){if(!(e[0]>0))return;let i=this.u.momoCapA.value,s=this.u.momoCapB.value,o=r.M,a=i.length;for(let l=0;l<a;l++){if(e[2]*(l<a/2?1:-1)>.5)continue;let c=i[l],f=s[l],u=f.x-c.x,h=f.y-c.y,d=f.z-c.z,y=t.x-c.x,x=t.y-c.y,g=t.z-c.z,p=Math.min(1,Math.max(0,(y*u+x*h+g*d)/(u*u+h*h+d*d)));y-=u*p,x-=h*p,g-=d*p;let _=Math.hypot(y,x,g),b=c.w+(f.w-c.w)*p+e[1]-_;if(b>-o){let v=b>o?b:(b+o)**2/(4*o);if(Math.abs(e[2])>.5||!n){let M=v*e[0]*.5/Math.max(_,1e-4);t.x+=y*M,t.y+=x*M,t.z+=g*M;continue}let S=r.n.set(y,x,g).divideScalar(Math.max(_,1e-4)),P=Math.min(1,Math.max(0,(S.dot(n)+.2)/.7)),C=S.multiplyScalar(1-P*P*(3-2*P)).addScaledVector(n,-P*P*(3-2*P)).normalize(),m=C.x*y+C.y*x+C.z*g;t.addScaledVector(C,(Math.sqrt(m*m+v*(2*_+v))-m)*e[0])}}}dent(t,e){let n=new $e,i=new $e,s=this.s.y,o=r.M*s;for(let a of this.caps){i.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,n.subVectors(t,a.A).dot(i)/i.lengthSq()));n.addScaledVector(i,-l);let c=n.length(),f=a.R0+(a.R1-a.R0)*l+(e?r.SKIN*s:0)-c;f>-o&&t.addScaledVector(n,(f>o?f:(f+o)**2/(4*o))/Math.max(c,1e-4))}}points(t,e=70){let n=[],i=new $e,s=t.matrixWorld.clone().invert();this.root.traverse(l=>{if(!l.isSkinnedMesh||!/Momo_Body/.test(l.name))return;let c=l.skeleton.bones.map(h=>h.name===t.name),f=l.geometry.attributes.skinIndex,u=l.geometry.attributes.skinWeight;for(let h=0;h<f.count;h++){let d=0;for(let y=0;y<4;y++)c[f.getComponent(h,y)]&&(d+=u.getComponent(h,y));d>.45&&(l.getVertexPosition(h,i),n.push(i.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s)))}});let o=Math.max(1,n.length/e),a=[];for(let l=0;l<n.length;l+=o)a.push(n[Math.floor(l)]);return a}surface(t=150){let e=[],n=new $e,i=new $e,s=this.root.matrixWorld.clone().invert(),o=null;this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones,u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight,d=c.geometry.attributes.normal,y=f.map(x=>/pectoral/.test(x.name));if(!o){let x=f.find(g=>/pectoral$/.test(g.name));o=x&&x.parent.name}for(let x=0;x<u.count;x++){let g=0;for(let p=0;p<4;p++)y[u.getComponent(x,p)]&&(g+=h.getComponent(x,p));g>.12&&(c.getVertexPosition(x,n),i.fromBufferAttribute(d,x),e.push([n.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),i.clone().transformDirection(c.matrixWorld).transformDirection(s)]))}});let a=[e[0]],l=e.map(()=>9);for(;a.length<t;){let c=a.at(-1)[0],f=0;e.forEach((u,h)=>{l[h]=Math.min(l[h],u[0].distanceToSquared(c)),l[h]>l[f]&&(f=h)}),a.push(e[f])}return{par:o,pts:a.map(([c,f])=>({p:c,n:f,w:new $e,m:new $e}))}}hand(t,e=900){let n=[],i=new $e,s=this.root.matrixWorld.clone().invert(),o=new RegExp("^"+t+"_(hand|index|mid|ring|pinky)");this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones.map(d=>o.test(d.name)&&!/toe/.test(d.name)?d.name:""),u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight;for(let d=0;d<u.count;d++){let y=0,x=0;for(let g=0;g<4;g++)h.getComponent(d,g)>y&&(y=h.getComponent(d,g),x=u.getComponent(d,g));y>.5&&f[x]&&(c.getVertexPosition(d,i),n.push([i.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),f[x]]))}});let a=Math.max(1,n.length/e),l=[];for(let c=0;c<n.length;c+=a)l.push(n[Math.floor(c)]);return l}update(){this.root.getWorldScale(this.s||(this.s=new $e));for(let t of this.caps)t.A.copy(t.a).applyMatrix4(t.b.matrixWorld),t.B.copy(t.e).applyMatrix4(t.b.matrixWorld),t.R0=t.r0*this.s.y,t.R1=t.r1*this.s.y;if(this.mesh){let t=(this.im||(this.im=new qt)).copy(this.mesh.matrixWorld).invert(),e=r.n;this.caps.forEach((n,i)=>{e.copy(n.A).applyMatrix4(t),this.u.momoCapA.value[i].set(e.x,e.y,e.z,n.r0),e.copy(n.B).applyMatrix4(t),this.u.momoCapB.value[i].set(e.x,e.y,e.z,n.r1)})}}depth(t,e,n){let i=-9,s=r.n,o=r.d;for(let a of this.caps){if(n&&a.side!==n)continue;o.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,s.subVectors(t,a.A).dot(o)/o.lengthSq()));s.copy(t).addScaledVector(o,-l).sub(a.A);let c=s.length(),f=a.R0+(a.R1-a.R0)*l-c;f>i&&(i=f,e&&(e.copy(s).divideScalar(c||1),e.cap=a))}return i}};is.M=.012;is.SKIN=.0035;is.n=new $e;is.d=new $e;var de=J,As=ce,Dn=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),pi={gap:.0012,soft:.0012,brake:[.045,.011],stiff:30,bust:.004,its:[5,4],calm:[1,1],free:[.16,.12],go:.8,cost:{move:.3,turn:.0016,swing:.006,bend:6e-4,curl:5e-4,spread:.0016}},Un=[20,16,-.2,1.5],cp=["index","mid","ring","pinky"],oe=22,qv=9,hp=async r=>new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(r),t=>t.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Co=class{static async open(t){let e=JSON.parse(new TextDecoder().decode(t)),n=await hp(e.d),i=await hp(e.w),[s,o,a]=e.n,l=s*o*a,c=new Int16Array(l);for(let f=0;f<l;f+=s){let u=0,h=0;for(let d=0;d<s;d++){let y=f+d,x=(n[y]|n[l+y]<<8)<<16>>16,g=x+(d>1?2*u-h:0);c[y]=g,h=u,u=g}}return{...e,d:null,D:c,w:i}}constructor(t,e,n){Object.assign(this,{S:pi,J:t,D:t.D,G:t.D.slice(),m:e,root:n,on:!0,extra:{L:[],R:[]},tubes:{L:[],R:[]},back:{f:-1,j:0},slack:0,slip:0,slipT:9,tick:0,met:!1,zero:new Float64Array(oe)});let i=e.B;this.bones=t.b.map(s=>i[s]),this.A=new Float32Array(12*this.bones.length),this.A2=this.A.slice(),this._feet(),this.arm={};for(let s of["L","R"])this.arm[s]=this._arm(s);this.JJ=new Float64Array(oe*oe),this.g=new Float64Array(oe),this.row=new Float64Array(oe),this.q=new Float32Array(3),this.o=new Float32Array(4),this.wt=new Float32Array(13)}_feet(){let{D:t,J:e}=this,[n,i,s]=e.n,o=n*i,a=this.foot=new Uint16Array(t.length),l=new Map,c=this.patch=[null];for(let f=1;f<s-1;f++)for(let u=1;u<i-1;u++)for(let h=1;h<n-1;h++){let d=h+n*u+o*f,y=t[d];if(y<-200||y>900)continue;let x=t[d+1]-t[d-1],g=t[d+n]-t[d-n],p=t[d+o]-t[d-o],_=Math.sqrt(x*x+g*g+p*p)||1,b=y*e.u/e.h/_;x=h-x*b,g=u-g*b,p=f-p*b,a[d]=this._patch(l,c,x*.75,g*.75,p*.75)}this.pid=l,this.near=c.map(f=>{let u=[];if(f)for(let h=-1;h<2;h++)for(let d=-1;d<2;d++)for(let y=-1;y<2;y++){let x=l.get(f[0]+h+512*(f[1]+d+512*(f[2]+y)));x&&(h||d||y)&&u.push(x,.008*Math.hypot(h,d,y))}return u})}_patch(t,e,n,i,s){let o=Math.round(n),a=Math.round(i),l=Math.round(s),c=o+512*(a+512*l),f=t.get(c);return f===void 0&&(f=e.length,t.set(c,f),e.push([o,a,l])),f}_at(t,e,n,i,s){let o=this.J,[a,l,c]=o.n,f=o.h;if(e=(e-o.o[0])/f,n=(n-o.o[1])/f,i=(i-o.o[2])/f,!(e>0&&n>0&&i>0&&e<a-1.001&&n<l-1.001&&i<c-1.001))return qv;let u=e|0,h=n|0,d=i|0,y=e-u,x=n-h,g=i-d,p=u+a*(h+l*d),_=p+a,b=p+a*l,v=b+a,S=t,P=S[p]+(S[p+1]-S[p])*y,C=S[_]+(S[_+1]-S[_])*y,m=S[b]+(S[b+1]-S[b])*y,M=S[v]+(S[v+1]-S[v])*y,E=P+(C-P)*x,w=m+(M-m)*x;if(s){let R=((S[p+1]-S[p])*(1-x)+(S[_+1]-S[_])*x)*(1-g)+((S[b+1]-S[b])*(1-x)+(S[v+1]-S[v])*x)*g,A=(C-P)*(1-g)+(M-m)*g,I=w-E,O=Math.sqrt(R*R+A*A+I*I)||1;s[0]=R/O,s[1]=A/O,s[2]=I/O}return(E+(w-E)*g)*o.u}_joints(t,e,n,i,s){let o=this.J,[a,l,c]=o.wn,f=3*o.h,u=a*l*c,h=o.w;t=Dn((t-o.o[0])/f,0,a-1.001),e=Dn((e-o.o[1])/f,0,l-1.001),n=Dn((n-o.o[2])/f,0,c-1.001);let d=t|0,y=e|0,x=n|0,g=t-d,p=e-y,_=n-x,b=d+a*(y+l*x),v=b+a*l,S=(1-g)*(1-p)*(1-_),P=g*(1-p)*(1-_),C=(1-g)*p*(1-_),m=g*p*(1-_),M=(1-g)*(1-p)*_,E=g*(1-p)*_,w=(1-g)*p*_,R=g*p*_,A=0;for(let I=0;I<13;I++){let O=I*u,U=h[O+b]*S+h[O+b+1]*P+h[O+b+a]*C+h[O+b+a+1]*m+h[O+v]*M+h[O+v+1]*E+h[O+v+a]*w+h[O+v+a+1]*R;I<12?(U<4&&(U=0),A+=U):U/=255,i[s+I]=U}for(let I=0;I<12;I++)i[s+I]/=A||1}dress(t){this.root.updateMatrixWorld(!0);let e=new Float32Array(this.patch.length),n=new de,i=this.root.matrixWorld.clone().invert(),s=new qt,o=this.J,a={L:[],R:[]},l=[0,0,0],c={L:[[],[],[]],R:[[],[],[]]};this.extra={L:[],R:[]};for(let y of t.worn()){let x=t.got[y];if(!x)continue;let g=t.W.items[y].kind==="rigid";for(let p of Object.values(x.meshes).flat()){if(!p.visible)continue;let _=p.geometry,b=_.attributes.position,v=_.attributes.skinIndex,S=_.attributes.skinWeight,P=Math.max(1,Math.floor(b.count/9e3));s.multiplyMatrices(i,p.matrixWorld);let C=p.isSkinnedMesh?p.skeleton.bones.map(m=>m.name):null;if(!g&&C&&_.attributes.momoGive&&!_.userData.offGive){_.userData.offGive=!0;let m=_.attributes.momoGive;for(let M=0;M<b.count;M++){if(m.getZ(M)>.5||m.getZ(M)<-.5||!m.getX(M))continue;n.fromBufferAttribute(b,M).applyMatrix4(s);let E=this._at(this.D,n.x,n.y,n.z,l),w=Dn((E-.012)/.014);w>0&&m.setX(M,m.getX(M)*(1-w*w*(3-2*w)))}m.needsUpdate=!0}for(let m=0;m<b.count;m+=P){n.fromBufferAttribute(b,m).applyMatrix4(s);let M="";if(C){let R=0,A=0;for(let I=0;I<4;I++)S.getComponent(m,I)>R&&(R=S.getComponent(m,I),A=v.getComponent(m,I));M=C[A]}if(/^[lr]_(forearm|hand|.*carpal|thumb|index|mid|ring|pinky)/.test(M)&&!/toe/.test(M)){let R=M[0]==="l"?"L":"R";g&&this.m.B[M]&&a[R].push([n.clone(),this.m.B[M]]),/thumb|\d$/.test(M.replace(/twist\d/,""))||c[R][/forearm/.test(M)?0:1].push(n.clone());continue}if(/^[lr]_upperarm/.test(M)){c[M[0]==="l"?"L":"R"][2].push(n.clone());continue}let E=this._at(this.D,n.x,n.y,n.z,l);if(E<-.004||E>.088)continue;let w=this.pid.get(Math.round((n.x-E*l[0]-o.o[0])/o.h*.75)+512*(Math.round((n.y-E*l[1]-o.o[1])/o.h*.75)+512*Math.round((n.z-E*l[2]-o.o[2])/o.h*.75)));w&&(e[w]=Math.max(e[w],E+(g?.001:6e-4)))}}}for(let y=0;y<5;y++){let x=e.slice();for(let g=1;g<e.length;g++){let p=this.near[g],_=e[g];for(let b=0;b<p.length;b+=2){let v=x[p[b]]-.6*p[b+1];v>_&&(_=v)}e[g]=_}}let{D:f,G:u,foot:h}=this,d=1/o.u;for(let y=0;y<f.length;y++){let x=h[y];u[y]=x&&e[x]>0?f[y]-e[x]*d:f[y]}for(let y of["L","R"]){this.extra[y]=this._pick(a[y],44).map(([g,p])=>this._point(y,g,p));let x=g=>this.m.B[(y==="L"?"l_":"r_")+g];this.tubes[y]=[this._tube(0,x("forearmtwist2")||x("forearm"),x("forearm").P,x("hand").P,c[y][0]),this._tube(1,x("hand"),x("hand").P,x("mid1").P,c[y][1]),this._tube(2,x("upperarm"),x("upperarm").P,x("forearm").P,c[y][2])].filter(Boolean)}for(let y of["L","R"]){let x=this.arm[y];x.pts=[...x.skin,...this.extra[y]],x.w=new Float32Array(13*x.pts.length),x.fresh=!0}}_tube(t,e,n,i,s){if(s.length<12)return null;let o=Un[0],a=Un[1],l=i.clone().sub(n),c=l.length();l.divideScalar(c);let f=new de(0,0,1).addScaledVector(l,-l.z).normalize(),u=new de().crossVectors(l,f),h=new de,d=new Float32Array(o*a);for(let g of s){h.copy(g).sub(n);let p=h.dot(l)/c;h.addScaledVector(l,-p*c);let _=h.length(),b=Math.round((p-Un[2])/Un[3]*(o-1)),v=Math.round(Math.atan2(h.dot(u),h.dot(f))/(2*Math.PI)*a+a)%a;b<0||b>=o||_>.09||(d[b*a+v]=Math.max(d[b*a+v],_))}for(let g=0;g<2;g++){let p=d.slice();for(let _=0;_<o;_++)for(let b=0;b<a;b++){if(p[_*a+b])continue;let v=(C,m)=>C<0||C>=o?0:p[C*a+(m+a)%a],S=v(_,b-1)||v(_,b-2),P=v(_,b+1)||v(_,b+2);d[_*a+b]=Math.max(Math.min(S,P),Math.min(v(_-1,b),v(_+1,b)))}}{let g=d.slice(),p=c*Un[3]/(o-1);for(let _=0;_<o;_++)for(let b=0;b<a;b++){let v=S=>S<0||S>=o?0:g[S*a+b];d[_*a+b]=Math.max(g[_*a+b],v(_-1)-1.2*p,v(_+1)-1.2*p)}}let y=e.R.clone().invert(),x=g=>g.clone().applyQuaternion(y);return{part:t,b:e,a:n.clone().sub(e.P).applyQuaternion(y),d:x(l),u:x(f),v:x(u),L:c,R:d,A:new de,D:new de,U:new de,W:new de}}_pick(t,e){if(t.length<=e)return t;let n=[t[0]],i=new Float32Array(t.length).fill(9);for(;n.length<e;){let s=n.at(-1)[0],o=0;for(let a=0;a<t.length;a++)i[a]=Math.min(i[a],t[a][0].distanceToSquared(s)),i[a]>i[o]&&(o=a);n.push(t[o])}return n}_point(t,e,n){let i=t==="L"?"l":"r",s=this.m.B,o=/_(index|mid|ring|pinky|thumb)(\d)$/.exec(n.n),a=s[i+"_forearm"],l=s[i+"_hand"],c=l.P.clone().sub(a.P);return{b:n,l:e.clone().sub(n.P).applyQuaternion(n.R.clone().invert()),f:o?o[1]==="thumb"?4:cp.indexOf(o[1]):-1,j:o?+o[2]:0,t:/forearm/.test(n.n)?Dn(e.clone().sub(a.P).dot(c)/c.lengthSq(),0,1):1,fore:/forearm/.test(n.n),p:new de,d:0}}costs(){let t=pi.cost,e=new Float64Array(oe);for(let n=0;n<oe;n++)e[n]=n<3?t.move:n<6?t.turn:n<7?t.swing:n<19?[t.bend,t.curl,t.spread][(n-7)%3]:t.curl;return e}_arm(t){let e=t==="L"?"l":"r",n=this.m.B,i=[],s=[],o=[],a=new de,l=this.root.matrixWorld.clone().invert(),c=new qt;this.root.traverse(p=>{if(!p.isSkinnedMesh||!/Momo_Body/.test(p.name)||!/Arms|Fingernails/.test([p.material].flat()[0].name))return;let _=p.geometry,b=_.attributes.position,v=_.attributes.skinIndex,S=_.attributes.skinWeight,P=p.skeleton.bones.map(m=>m.name),C=/nail/.test([p.material].flat()[0].name);c.multiplyMatrices(l,p.matrixWorld);for(let m=0;m<b.count;m+=2){let M=0,E=0;for(let A=0;A<4;A++)S.getComponent(m,A)>M&&(M=S.getComponent(m,A),E=v.getComponent(m,A));let w=P[E];if(w[0]!==e||w[1]!=="_"||/toe|upperarm|shoulder/.test(w))continue;let R=n[w];R&&(a.fromBufferAttribute(b,m).applyMatrix4(c),(C?o:/forearm/.test(w)?s:i).push([a.clone(),R]))}});let f=[...this._pick(i,190),...this._pick(o,20),...this._pick(s,40)].map(([p,_])=>this._point(t,p,_)),u=p=>n[e+"_"+p].P,h=new de().crossVectors(u("mid1").clone().sub(u("hand")),u("index1").clone().sub(u("pinky1"))).normalize();e==="r"&&h.negate();let d=(p,_)=>_.clone().applyQuaternion(p.R.clone().invert()),y=[];for(let p of cp){let _=[1,2,3].map(S=>n[`${e}_${p}${S}`]),b=S=>_[S+1>2?2:S+1].P.clone().sub(_[S+1>2?1:S].P).normalize(),v=S=>new de().crossVectors(h,b(S)).normalize();y.push([[_[0],d(_[0],v(0)),1]],[[_[1],d(_[1],v(1)),1],[_[2],d(_[2],v(2)),.7]],[[_[0],d(_[0],h),1]])}{let p=[1,2,3].map(M=>n[`${e}_thumb${M}`]),_=p[1].P.clone().sub(p[0].P).normalize(),b=p[2].P.clone().sub(p[1].P).normalize(),v=u("ring1").clone().sub(p[1].P),S=v.clone().addScaledVector(b,-v.dot(b)).normalize(),P=new de().crossVectors(b,S).negate(),C=new de().crossVectors(_,S).normalize(),m=new de().crossVectors(_,C).normalize();y.push([[p[0],d(p[0],C),1]],[[p[0],d(p[0],m),1]],[[p[1],d(p[1],P),1],[p[2],d(p[2],P),.8]])}let x=this.costs(),g=this.m.order.map(p=>n[p]).filter(p=>p.side===t&&(p.part==="arm"||p.part==="fingers"));return{side:t,s:e,skin:f,pts:f,J:y,cost:x,chain:g,q0:g.map(()=>new As),x:new Float64Array(oe),xp:new Float64Array(oe),x0:new Float64Array(oe),on:0,lo:new Float64Array(oe).fill(-9),hi:new Float64Array(oe).fill(9),w:new Float32Array(13*f.length),U:n[e+"_upperarm"],F:n[e+"_forearm"],H:n[e+"_hand"],h0:new de,hw0:new As,fresh:!0,r0:new As,deep:0,left:0,k:.0012,hl:new de,hk:new de,ax:y.map(p=>p.map(()=>new de))}}_put(t,e){let n=this.m,i=n.B;for(let l=0;l<t.chain.length;l++){let c=t.chain[l];c.q.copy(t.q0[l]),n._fk(c,i[c.par])}let s=Math.hypot(e[0],e[1],e[2]),o=Math.hypot(e[3],e[4],e[5]);(s>1e-6||o>1e-5)&&n._reach(t.side,{to:new de(t.h0.x+e[0],t.h0.y+e[1],t.h0.z+e[2]),hw:o>1e-5?new As().setFromAxisAngle(new de(e[3]/o,e[4]/o,e[5]/o),o).multiply(t.hw0):t.hw0.clone(),w:1},1),Math.abs(e[6])>1e-5&&n._swing(t.s,e[6]);let a=!1;for(let l=0;l<15;l++){let c=e[7+l];if(!(Math.abs(c)<1e-5)){a=!0;for(let[f,u,h]of t.J[l])f.q.multiply(this.tq.setFromAxisAngle(u,c*h))}}if(a)for(let l of t.chain)l.part==="fingers"&&n._fk(l,i[l.par])}_limits(t){for(let e=0;e<15;e++){let n=-9,i=9;for(let[s,o,a]of t.J[e]){let l=this.tq.copy(s.rest).invert().multiply(s.q),c=2*Math.atan2((l.x*o.x+l.y*o.y+l.z*o.z)*Math.sign(l.w||1),Math.abs(l.w)),f=e<12?e%3:2+(e-12),[u,h]=f===0?[-1.5,.42]:f===1?[-1.75,.12]:f===2?e<12?[-.3,.3]:[-.6,.6]:f===3?[-.6,.6]:[-1.1,.3];n=Math.max(n,Math.min(0,u-c)/a),i=Math.min(i,Math.max(0,h-c)/a)}t.lo[7+e]=n,t.hi[7+e]=i}t.lo[6]=-.7,t.hi[6]=.7;for(let e=0;e<3;e++)t.lo[e]=-.25,t.hi[e]=.25,t.lo[3+e]=-.8,t.hi[3+e]=.8}_frames(){let t=this.A,e=this.tq||(this.tq=new As),n=this.tv||(this.tv=new de),i=this.tm||(this.tm=new qt);this.bones.forEach((s,o)=>{e.copy(s.R).multiply(n&&this.tq2?this.tq2.copy(s.w).invert():(this.tq2=new As).copy(s.w).invert()),i.makeRotationFromQuaternion(e);let a=i.elements,l=12*o;for(let c=0;c<3;c++)for(let f=0;f<3;f++)t[l+3*c+f]=a[c+4*f];n.copy(s.p).applyQuaternion(e),t[l+9]=s.P.x-n.x,t[l+10]=s.P.y-n.y,t[l+11]=s.P.z-n.z})}_look(t,e,n){let i=this.A,s=this.q,o=this.o,a=0,l=0,c=0;for(let _=0;_<12;_++){let b=e[n+_];if(b<.01)continue;let v=12*_;a+=b*(i[v]*t.x+i[v+1]*t.y+i[v+2]*t.z+i[v+9]),l+=b*(i[v+3]*t.x+i[v+4]*t.y+i[v+5]*t.z+i[v+10]),c+=b*(i[v+6]*t.x+i[v+7]*t.y+i[v+8]*t.z+i[v+11])}s[0]=a,s[1]=l,s[2]=c;let f=this._at(this.G,a,l,c,o);if(f>.05)return f;let u=o[0],h=o[1],d=o[2],y=0,x=0,g=0;for(let _=0;_<12;_++){let b=e[n+_];if(b<.01)continue;let v=12*_;y+=b*(i[v]*u+i[v+3]*h+i[v+6]*d),x+=b*(i[v+1]*u+i[v+4]*h+i[v+7]*d),g+=b*(i[v+2]*u+i[v+5]*h+i[v+8]*d)}let p=Math.sqrt(y*y+x*x+g*g)||1;return o[0]=y/p,o[1]=x/p,o[2]=g/p,f}_caps(t){let e=this.m,n=e.B,i=this.caps||(this.caps={L:[],R:[]});if(!i.L.length)for(let o of e.contact.caps){let a=n[o.b.name];if(!a)continue;let l=a.R.clone().invert(),c=o.lo.clone().sub(a.P).applyQuaternion(l),f=o.hi.clone().sub(a.P).applyQuaternion(l);if(i[o.side].push({b:a,a:c,e:f,r0:o.r0,r1:o.r1,A:new de,E:new de,part:o.part}),o.part==="ring1"){let u=n[o.b.name.replace("ring","pinky")],h=n[o.b.name.replace("ring1","pinky3")];if(u&&h){let d=u.R.clone().invert();i[o.side].push({b:u,a:new de,e:h.P.clone().lerp(u.P,-.35).sub(u.P).applyQuaternion(d),r0:o.r0*.9,r1:o.r1*.88,A:new de,E:new de,part:"pinky1"})}}}let s=i[t];for(let o of s)o.A.copy(o.a).applyQuaternion(o.b.w).add(o.b.p),o.E.copy(o.e).applyQuaternion(o.b.w).add(o.b.p);return s}_tubes(t){for(let e of this.tubes[t])e.A.copy(e.a).applyQuaternion(e.b.w).add(e.b.p),e.D.copy(e.d).applyQuaternion(e.b.w),e.U.copy(e.u).applyQuaternion(e.b.w),e.W.copy(e.v).applyQuaternion(e.b.w)}_hits(t,e,n,i,s,o=pi.gap-this.slack){for(let a of e){let l=a.E.x-a.A.x,c=a.E.y-a.A.y,f=a.E.z-a.A.z,u=t.x-a.A.x,h=t.y-a.A.y,d=t.z-a.A.z,y=Dn((u*l+h*c+d*f)/(l*l+c*c+f*f)),x=u-l*y,g=h-c*y,p=d-f*y,_=Math.sqrt(x*x+g*g+p*p)||1e-5,b=a.r0+(a.r1-a.r0)*y+o-_;b>-i&&s(x/_,g/_,p/_,b,a.part==="forearm"?0:a.part==="hand"?1:2,y)}for(let a of n){let l=t.x-a.A.x,c=t.y-a.A.y,f=t.z-a.A.z,u=l*a.D.x+c*a.D.y+f*a.D.z,h=(u/a.L-Un[2])/Un[3]*(Un[0]-1);if(!(h>0&&h<Un[0]-1.001))continue;let d=l-a.D.x*u,y=c-a.D.y*u,x=f-a.D.z*u,g=Math.sqrt(d*d+y*y+x*x)||1e-5;if(g>.1)continue;let p=(Math.atan2(d*a.W.x+y*a.W.y+x*a.W.z,d*a.U.x+y*a.U.y+x*a.U.z)/(2*Math.PI)+1)*Un[1],_=h|0,b=h-_,v=p|0,S=p-v,P=(M,E)=>a.R[M*Un[1]+E%Un[1]],C=(P(_,v)*(1-S)+P(_,v+1)*S)*(1-b)+(P(_+1,v)*(1-S)+P(_+1,v+1)*S)*b;if(C<.012)continue;let m=C+o-g;m>-i&&s(d/g,y/g,x/g,m,a.part,Dn(u/a.L))}}solve(t,e){if(!this.on)return;let n=this.m,i=n.B;this.tq||=new As,this._frames();let s=e.palms?Dn(e.palms[0]):0;for(let o of["L","R"]){let a=this.arm[o];a.chain.forEach((u,h)=>a.q0[h].copy(u.q)),a.h0.copy(a.H.p),a.hw0.copy(a.H.w),this._limits(a);{let u=this.tv.copy(a.h0).sub(i.spine4.p).applyQuaternion(this.tq.copy(i.spine4.w).invert()),h=a.fresh?0:u.distanceTo(a.hl)/Math.max(t,.004),d=Dn(h*pi.brake[0],pi.soft,pi.brake[1]);a.hl.copy(u),a.k+=(d-a.k)*(1-Math.exp(-t/(d>a.k?.03:.14)))}let l=e.touch[o].some(u=>u[1]>.5&&u[0].anchor==="head"),c=l?i.head:i.spine4,f=c.w;if(a.an===c){let u=this.tq.copy(a.r0).invert().premultiply(f),h=this.tv;for(let d of[0,3])h.set(a.x[d],a.x[d+1],a.x[d+2]).applyQuaternion(u),a.x[d]=h.x,a.x[d+1]=h.y,a.x[d+2]=h.z,h.set(a.x0[d],a.x0[d+1],a.x0[d+2]).applyQuaternion(u),a.x0[d]=h.x,a.x0[d+1]=h.y,a.x0[d+2]=h.z}a.an=c,a.r0.copy(f);for(let u=0;u<oe;u++){let h=a.x[u]-a.x0[u];a.xp[u]=a.x[u]+(a.fresh?0:h*pi.go*a.on)}a.x0.set(a.x),a.on+=((a.touch?1:0)-a.on)*(1-Math.exp(-t/(a.touch?.02:.12))),a.touch=!1}this._astray(t,s);for(let o=0;o<2;o++)for(let a of["L","R"])this._side(this.arm[a],this.arm[a==="L"?"R":"L"],t,s,o);if(s>0){let o=this.arm.L,a=this.arm.R,l=this.tq.copy(i.spine4.w).multiply(this.tq2.copy(i.spine4.R).invert()).clone(),c=l.clone().invert(),f=new de(...o.x.slice(0,3)).applyQuaternion(c),u=new de(...a.x.slice(0,3)).applyQuaternion(c),h=Math.abs(f.y)>Math.abs(u.y)?f.y:u.y,d=Math.abs(f.z)>Math.abs(u.z)?f.z:u.z;f.lerp(new de(0,h,d),s).applyQuaternion(l),u.lerp(new de(0,h,d),s).applyQuaternion(l),o.x.set([f.x,f.y,f.z]),a.x.set([u.x,u.y,u.z]),this._put(o,o.x),this._put(a,a.x)}}_astray(t,e){let n=this.met;if(this.met=!1,this.slipT+=t,this.slip){let c=this.arm.L,f=this.arm.R,u=this._off(c)+this._off(f);this.slack=Math.min(.035,this.slack+t*.035/.1),this.slack>=.035&&(u<this.slip||this.slipT>.4)&&(this.slip=0,this.slipT=0);return}if(this.slack=Math.max(0,this.slack-t*.035/.35),!n||e>.1||this.slack>0||this.slipT<.5)return;let i=this.arm.L,s=this.arm.R,o=this._off(i)+this._off(s);if(o<.03||(this.tick=(this.tick+1)%3))return;this._put(i,this.zero),this._put(s,this.zero);let a=0,l=0;for(let[c,f]of[[i,s],[s,i]]){let u=this._caps(f.side);this._tubes(f.side);for(let h=0;h<c.pts.length;h++){let d=c.pts[h];d.p.copy(d.l).applyQuaternion(d.b.w).add(d.b.p),this._hits(d.p,u,this.tubes[f.side],0,(y,x,g,p)=>{p>a&&(a=p)}),l=Math.max(l,pi.gap-pi.bust*c.w[13*h+12]-this._look(d.p,c.w,13*h))}}this._put(i,i.x),this._put(s,s.x),o>.022+2*a+3*l&&(this.slip=.012+3*l,this.slipT=0)}_off(t){let e=t.x;return Math.hypot(e[0],e[1],e[2])+.06*Math.hypot(e[3],e[4],e[5])}_side(t,e,n,i,s){let{JJ:o,g:a,row:l,o:c}=this,f=t.x,u=t.pts,h=pi,d=this.tp||(this.tp=new de),y=new de,x=this._caps(e.side),g=this.tubes[e.side],p=1-Dn((i-.8)/.2),_=t.U,b=t.F,v=t.H;this._tubes(e.side);let S=this.back,P=Math.min(e.H.p.distanceTo(v.p),e.H.p.distanceTo(b.p),e.F.p.distanceTo(v.p),d.copy(b.p).add(v.p).distanceTo(this.tv.copy(e.F.p).add(e.H.p))/2)<.24;if(P)for(let w of e.pts)w.p.copy(w.l).applyQuaternion(w.b.w).add(w.b.p);let C=this.slip?0:t.on,m=(h.free[0]+(h.calm[0]-h.free[0])*C)/n,M=(h.free[1]+(h.calm[1]-h.free[1])*C)/n,E=h.its[s];for(let w=0;w<E;w++){this._put(t,f),o.fill(0),a.fill(0);let R=0,A=0;y.subVectors(v.p,_.p).normalize();for(let L=0;L<15;L++)for(let z=0;z<t.J[L].length;z++)t.ax[L][z].copy(t.J[L][z][1]).applyQuaternion(t.J[L][z][0].w);let I=(L,z,B,Z,it,yt)=>{let wt=t.k,St=it>wt?it:(it+wt)*(it+wt)/(4*wt),Q=it>wt?1:(it+wt)/(2*wt);it>A&&(A=it),R++,l.fill(0);let rt=yt*Q*h.stiff,vt=L.t,Ct=L.p.x-v.p.x,Rt=L.p.y-v.p.y,dt=L.p.z-v.p.z;if(l[0]=z*vt,l[1]=B*vt,l[2]=Z*vt,L.fore){let pt=L.p.x-_.p.x,mt=L.p.y-_.p.y,V=L.p.z-_.p.z;l[6]=(y.y*V-y.z*mt)*z+(y.z*pt-y.x*V)*B+(y.x*mt-y.y*pt)*Z}else if(l[3]=Rt*Z-dt*B,l[4]=dt*z-Ct*Z,l[5]=Ct*B-Rt*z,L.f>=0)for(let pt=0;pt<3;pt++){let mt=L.f*3+pt,V=t.J[mt],X=0;for(let K=0;K<V.length;K++){let G=V[K][0];if(+G.n.at(-1)>L.j)continue;let st=t.ax[mt][K],j=L.p.x-G.p.x,at=L.p.y-G.p.y,Y=L.p.z-G.p.z;X+=V[K][2]*((st.y*Y-st.z*at)*z+(st.z*j-st.x*Y)*B+(st.x*at-st.y*j)*Z)}l[7+mt]=X}for(let pt=0;pt<oe;pt++){let mt=l[pt];if(mt!==0){a[pt]+=rt*mt*St;for(let V=0;V<=pt;V++)o[pt*oe+V]+=rt*mt*l[V]}}};for(let L=0;L<u.length;L++){let z=u[L],B=13*L;z.p.copy(z.l).applyQuaternion(z.b.w).add(z.b.p),t.fresh&&(this._joints(z.p.x,z.p.y,z.p.z,t.w,B),this._look(z.p,t.w,B),this._joints(this.q[0],this.q[1],this.q[2],t.w,B));let Z=this._look(z.p,t.w,B);w===0&&s===0&&this._joints(this.q[0],this.q[1],this.q[2],t.w,B),z.d=Z;let it=h.gap-h.bust*t.w[B+12]-Z;it>-t.k&&I(z,c[0],c[1],c[2],it,1);let yt=z.f===4?1:p;yt>0&&this._hits(z.p,x,g,t.k,(wt,St,Q,rt)=>{this.met=!0,I(z,wt,St,Q,rt,.55*yt)})}if(P&&p>0&&this.tubes[t.side].length){this._tubes(t.side);for(let L of e.pts)L.f!==4&&this._hits(L.p,[],this.tubes[t.side],t.k,(z,B,Z,it,yt,wt)=>{yt!==2&&(S.p=L.p,S.fore=yt===0,S.t=yt===0?wt:1,I(S,-z,-B,-Z,it,.55*p))})}t.fresh=!1,t.deep=A,R&&(t.touch=!0);let O=!0;for(let L=0;L<oe;L++)Math.abs(f[L])>1e-5&&(O=!1);if(!R&&O){t.left=0;return}let U=0,k=1+400*i;for(let L=0;L<oe;L++){let z=t.cost[L]*(L>2&&L!==6&&L<19?k:1),B=z*(L<7?m:M);if(a[L]+=-z*f[L]-B*(f[L]-t.xp[L]),o[L*oe+L]+=z+B+1e-9,f[L]>=t.hi[L]-1e-6&&a[L]>0||f[L]<=t.lo[L]+1e-6&&a[L]<0){for(let Z=0;Z<oe;Z++)Z<L?o[L*oe+Z]=0:Z>L&&(o[Z*oe+L]=0);o[L*oe+L]=1,a[L]=0}}for(let L=0;L<oe;L++)for(let z=0;z<=L;z++){let B=o[L*oe+z];for(let Z=0;Z<z;Z++)B-=o[L*oe+Z]*o[z*oe+Z];L===z?o[L*oe+L]=Math.sqrt(Math.max(B,1e-12)):o[L*oe+z]=B/o[z*oe+z]}for(let L=0;L<oe;L++){let z=a[L];for(let B=0;B<L;B++)z-=o[L*oe+B]*a[B];a[L]=z/o[L*oe+L]}for(let L=oe-1;L>=0;L--){let z=a[L];for(let B=L+1;B<oe;B++)z-=o[B*oe+L]*a[B];a[L]=z/o[L*oe+L]}let W=Math.min(1,.05/(Math.hypot(a[0],a[1],a[2])||1),.4/(Math.hypot(a[3],a[4],a[5])||1));for(let L=0;L<oe;L++){let z=a[L]*W;L>6&&(z=Dn(z,-.4,.4));let B=Dn(f[L]+z,t.lo[L],t.hi[L]);U=Math.max(U,Math.abs(B-f[L])*(L<3?1:.06)),f[L]=B}if(!R)for(let L=0;L<oe;L++)Math.abs(f[L])<2e-5&&(f[L]=0);if(U<8e-5)break}this._put(t,f),t.left=t.deep}};var gn=J,Ar=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),ln=r=>(r=Ar(r),r*r*(3-2*r)),mi={out:0,down:8,soft:130,form:500,shear:1800,give:.1,valley:.05,grav:.22,step:1/240},gu={sdbody:{gather:5,lift:1,side:.004,under:.004,h:.018,attach:2600,stretch:.06,short:.55,bend:2400,loose:90,tau:8e-4},jeans:{trim:.17,over:.008,line:1,h:.03,attach:900,loose:70,tau:.003},cc06:{h:.022,attach:1200,loose:150,tau:6e-4},mbshirt:{weave:1,grip:.35,h:.022,attach:2400,loose:420,stretch:.012,short:.97,bend:5200,tau:.002},egdress:{weave:1,grip:.45,h:.022,attach:2600,loose:420,stretch:.012,short:.97,bend:5200,tau:.002},mscheer:{weave:.7,grip:.5,h:.022,attach:2200,loose:260,stretch:.02,short:.94,bend:3600,tau:.0015},mbskirt:{weave:.7,grip:.6,h:.022,attach:1800,loose:160,stretch:.02,short:.94,bend:2600,tau:.0015},oliskirt:{weave:.8,grip:.5,h:.022,attach:2200,loose:260,stretch:.015,short:.96,bend:3600,tau:.0015},cjcurb:{h:.012,attach:160,loose:120,tau:.001,rope:1},default:{h:.022,attach:1500,loose:90,tau:.0015}},Zl=class{constructor(t,e,n={}){this.wear=n,this.push=new gn,this._pl=new gn,this._pq=new ce,this.root=t,this.contact=e,this.on=!0,this.items={},this.W=64;let i=[];t.traverse(s=>{s.isSkinnedMesh&&/Momo_Body/.test(s.name)&&/Legs|Arms|_Body$/.test(s.material.name)&&i.push(s)}),this.mesh=i[0],this.tex={value:null},this.pl={value:new he(1,0,0,0)},this.body=this._item("body",i,s=>s.h),this._soft(this.body),this.dress()}_item(t,e,n,i=0,s=!1){let o=[],a=[],l=[],c=[],f=[],u=new Map,h=[],d=new gn,y=new gn,x=[],g=0;for(let b of e){let v=b.geometry,S=v.attributes.skinIndex,P=v.attributes.skinWeight,C=v.attributes.normal,m=S.count,M=v.index,E=new Int32Array(m),w=b.skeleton.bones.map(A=>/^l_pectoral/.test(A.name)?1:/^r_pectoral/.test(A.name)?-1:0);for(let A=0;A<m;A++){Pe.prototype.getVertexPosition.call(b,A,d),y.fromBufferAttribute(C,A);let I=(Math.round(d.x*5e3)+8192)*2**28+(Math.round(d.y*5e3)+4096)*2**14+(Math.round(d.z*5e3)+8192),O=0;for(let W=0;W<4;W++)O+=w[S.getComponent(A,W)]*P.getComponent(A,W);let U=I+(O>.002?"l":O<-.002?"r":""),k=u.get(U);if(!Number.isFinite(d.x+d.y+d.z))throw new Error("a point without a place");k===void 0?(k=o.length/3,u.set(U,k),o.push(d.x,d.y,d.z),a.push(y.x,y.y,y.z),c.push(b.skeleton),l.push([0,1,2,3].map(W=>[S.getComponent(A,W),P.getComponent(A,W)]).filter(W=>W[1]>0))):(a[3*k]+=y.x,a[3*k+1]+=y.y,a[3*k+2]+=y.z),E[A]=k}let R=M?M.count:m;for(let A=0;A<R;A+=3){let I=E[M?M.getX(A):A],O=E[M?M.getX(A+1):A+1],U=E[M?M.getX(A+2):A+2];I!==O&&O!==U&&I!==U&&x.push(I,O,U)}f.push({o:b,local:E}),g+=m}let p=o.length/3,_={sew:i,edges:s,name:t,meshes:f,n:p,P:new Float32Array(o),N:new Float32Array(a),B:l,K:c,tris:x};for(let b=0;b<p;b++){let v=Math.hypot(_.N[3*b],_.N[3*b+1],_.N[3*b+2])||1;_.N[3*b]/=v,_.N[3*b+1]/=v,_.N[3*b+2]/=v}_.info=b=>this._info(_,b),t==="body"&&this._split(_),_.h=new Float32Array(p);for(let b=0;b<p;b++)_.h[b]=n(_.info(b),b,_);return this._spread(_),_}_info(t,e){let n={pecL:0,pecR:0,gluL:0,gluR:0,thi:0,shin:0,arm:0,fore:0,hand:0,foot:0,head:0,belly:0,chest:0,side:0};for(let[i,s]of t.B[e]){let o=t.K[e].bones[i].name,a=o[0]==="l"&&o[1]==="_",l=o[0]==="r"&&o[1]==="_";a&&(n.side+=s),l&&(n.side-=s),/pectoral/.test(o)?n[a?"pecL":"pecR"]+=s:/glute/.test(o)?n[a?"gluL":"gluR"]+=s:/thigh/.test(o)?n.thi+=s:/shin/.test(o)?n.shin+=s:/upperarm/.test(o)?n.arm+=s:/forearm/.test(o)?n.fore+=s:/hand|carpal|thumb|index|mid|ring|pinky/.test(o)&&!/toe/.test(o)?n.hand+=s:/foot|toe|metatarsal/.test(o)?n.foot+=s:/neck|head|ear|chin/.test(o)?n.head+=s:/spine1|spine2|pelvis|hip/.test(o)?n.belly+=s:n.chest+=s}return n.pec=n.pecL+n.pecR,n.glu=n.gluL+n.gluR,n.h=n.pec>.04?.016:n.glu>.04?.022:n.hand+n.head+n.foot>.6?.05:n.fore>.5?.035:.028,n}_split(t){let{P:e,N:n,n:i,tris:s}=t,o=t.sd=new Int8Array(i),a=new Float32Array(i),l=[],c=9,f=-9;for(let _=0;_<i;_++){let b=e[3*_];if(Math.abs(b)>.06||e[3*_+2]<0)continue;let v=t.info(_),S=v.pecL-v.pecR;o[_]=Math.abs(S)>.002?Math.sign(S):Math.abs(b)<.001&&e[3*_+1]>1.12&&e[3*_+1]<1.37&&e[3*_+2]>.035?2:0,o[_]===2&&(l.push([e[3*_+1],e[3*_+2]]),c=Math.min(c,e[3*_+1]),f=Math.max(f,e[3*_+1]))}if(!l.length)return;l.sort((_,b)=>_[0]-b[0]);let u=_=>{let b=1;for(;b<l.length-1&&l[b][0]<_;)b++;let[v,S]=[l[b-1],l[b]],P=Ar((_-v[0])/Math.max(1e-6,S[0]-v[0]));return v[1]+(S[1]-v[1])*P},h=new Map,d=_=>(h.has(_)||h.set(_,new Set),h.get(_));for(let _=0;_<s.length;_+=3){let b=[s[_],s[_+1],s[_+2]];if(b.every(v=>Math.abs(e[3*v])<.07&&e[3*v+2]>0))for(let v of b)for(let S of b)v!==S&&d(v).add(S)}let y=new Float32Array(i),x=[...h.keys()];for(let _ of x)Math.abs(o[_])===1&&e[3*_+1]>c-.004&&e[3*_+1]<f+.004&&(y[_]=Ar((e[3*_+2]-u(e[3*_+1]))*mi.valley,2e-4,.003));for(let _=0;_<30;_++)for(let b of x){if(o[b]===2){a[b]=-e[3*b];continue}if(Math.abs(e[3*b])>.05)continue;let v=0,S=h.get(b);for(let C of S)v+=o[C]===2?0:a[C];v/=S.size;let P=o[b];Math.abs(P)===1&&y[b]>0&&(e[3*b]+v)*P<y[b]&&(v=P*y[b]-e[3*b]),a[b]=v}let g=new Uint8Array(i);for(let _ of x)if(Math.abs(a[_])>1e-5){g[_]=1,e[3*_]+=a[_];for(let b of h.get(_))g[b]=1}let p=new Map;for(let _=0;_<s.length;_+=3){let b=s[_],v=s[_+1],S=s[_+2];if(!g[b]&&!g[v]&&!g[S])continue;let P=e[3*v]-e[3*b],C=e[3*v+1]-e[3*b+1],m=e[3*v+2]-e[3*b+2],M=e[3*S]-e[3*b],E=e[3*S+1]-e[3*b+1],w=e[3*S+2]-e[3*b+2];for(let R of[b,v,S]){p.has(R)||p.set(R,[0,0,0]);let A=p.get(R);A[0]+=C*w-m*E,A[1]+=m*M-P*w,A[2]+=P*E-C*M}}for(let[_,b]of p){let v=Math.hypot(...b);g[_]&&v>0&&n.set(b.map(S=>S/v),3*_)}for(let{o:_,local:b}of t.meshes){let v=_.geometry.attributes.position,S=_.geometry.attributes.normal;for(let P=0;P<b.length;P++){let C=b[P];g[C]&&(v.setX(P,v.getX(P)+a[C]),S.setXYZ(P,n[3*C],n[3*C+1],n[3*C+2]))}v.needsUpdate=S.needsUpdate=!0}}_spread(t){let{P:e,n,tris:i}=t,s=.02,o=new Map,a=(m,M,E)=>(m+512)*1048576+(M+512)*1024+(E+512),l=[],c=new Int32Array(n).fill(-1),f=new Float32Array(n).fill(9),u=m=>[Math.floor(e[3*m]/s),Math.floor(e[3*m+1]/s),Math.floor(e[3*m+2]/s)],h=Array.from({length:n},(m,M)=>M);for(let m=n-1,M=9;m>0;m--){M=M*16807%2147483647;let E=M%(m+1);[h[m],h[E]]=[h[E],h[m]]}if(t.edges){let m=new Map,M=new Uint8Array(n);for(let E=0;E<i.length;E+=3)for(let w=0;w<3;w++){let R=i[E+w],A=i[E+(w+1)%3],I=R<A?R*1048576+A:A*1048576+R;m.set(I,(m.get(I)||0)+1)}for(let[E,w]of m)w===1&&(M[Math.floor(E/1048576)]=M[E%1048576]=1);h.sort((E,w)=>M[w]-M[E])}for(let m of h){let M=t.h[m],E=Math.ceil(M/s),[w,R,A]=u(m),I=!0;for(let U=-E;U<=E&&I;U++)for(let k=-E;k<=E&&I;k++)for(let W=-E;W<=E&&I;W++)for(let L of o.get(a(w+U,R+k,A+W))||[]){let z=l[L];if(Math.hypot(e[3*m]-e[3*z],e[3*m+1]-e[3*z+1],e[3*m+2]-e[3*z+2])<M&&t.N[3*m]*t.N[3*z]+t.N[3*m+1]*t.N[3*z+1]+t.N[3*m+2]*t.N[3*z+2]>-.2){I=!1;break}}if(!I)continue;let O=a(w,R,A);o.has(O)||o.set(O,[]),o.get(O).push(l.length),l.push(m)}let d=new Int32Array(n+1);for(let m=0;m<i.length;m++)d[i[m]+1]+=2;for(let m=0;m<n;m++)d[m+1]+=d[m];let y=new Int32Array(d[n]),x=d.slice();for(let m=0;m<i.length;m+=3)for(let M=0;M<3;M++){let E=i[m+M],w=i[m+(M+1)%3],R=i[m+(M+2)%3];y[x[E]++]=w,y[x[E]++]=R}let g=new Map;if(t.sew){let m=new Int32Array(n).fill(-1),M=0;for(let E=0;E<n;E++)if(m[E]<0){let w=[E];for(m[E]=M;w.length;){let R=w.pop();for(let A=d[R];A<d[R+1];A++)m[y[A]]<0&&(m[y[A]]=M,w.push(y[A]))}M++}if(M>1){let E=new Map,w=t.sew;for(let R=0;R<n;R++){let A=a(Math.floor(e[3*R]/w),Math.floor(e[3*R+1]/w),Math.floor(e[3*R+2]/w));E.has(A)||E.set(A,[]),E.get(A).push(R)}for(let R=0;R<n;R++){let A=Math.floor(e[3*R]/w),I=Math.floor(e[3*R+1]/w),O=Math.floor(e[3*R+2]/w),U=new Map;for(let k=-1;k<2;k++)for(let W=-1;W<2;W++)for(let L=-1;L<2;L++)for(let z of E.get(a(A+k,I+W,O+L))||[]){if(m[z]===m[R])continue;let B=Math.hypot(e[3*R]-e[3*z],e[3*R+1]-e[3*z+1],e[3*R+2]-e[3*z+2]);B<w&&B<(U.get(m[z])||[9])[0]&&U.set(m[z],[B,z])}for(let[,k]of U.values())g.has(R)||g.set(R,[]),g.get(R).push(k),g.has(k)||g.set(k,[]),g.get(k).push(R)}}}let p=[];for(l.forEach((m,M)=>{c[m]=M,f[m]=0,p.push(m)});p.length;){let m=[];for(let M of p){let E=g.get(M),w=d[M+1]-d[M],R=w+(E?E.length:0);for(let A=0;A<R;A++){let I=A<w?y[d[M]+A]:E[A-w],O=f[M]+Math.hypot(e[3*M]-e[3*I],e[3*M+1]-e[3*I+1],e[3*M+2]-e[3*I+2]);O<f[I]-1e-7&&(f[I]=O,c[I]=c[M],m.push(I))}}p=m}let _=l.map(()=>new Set),b=new Map;for(let m=0;m<i.length;m+=3){let M=c[i[m]],E=c[i[m+1]],w=c[i[m+2]];if(!(M<0||E<0||w<0)&&(M!==E&&(_[M].add(E),_[E].add(M)),E!==w&&(_[E].add(w),_[w].add(E)),M!==w&&(_[M].add(w),_[w].add(M)),M!==E&&E!==w&&M!==w)){let R=[M,E,w].sort((A,I)=>A-I).join();b.has(R)||b.set(R,[M,E,w])}}for(let[m,M]of g)for(let E of M){let w=c[m],R=c[E];w>=0&&R>=0&&w!==R&&(_[w].add(R),_[R].add(w))}t.node=l,t.nb=_,t.ct=[...b.values()];let v=t.bi=new Int32Array(8*n),S=t.bw=new Float32Array(8*n),P=m=>{let[M,E,w]=u(m),R=[];for(let A=1;A<7&&R.length<9;A++){R.length=0;for(let I=-A;I<=A;I++)for(let O=-A;O<=A;O++)for(let U=-A;U<=A;U++)R.push(...o.get(a(M+I,E+O,w+U))||[])}return R},C=l.map((m,M)=>{let E=new Set([M,..._[M]]);for(let w of _[M])for(let R of _[w])E.add(R);return[...E]});for(let m=0;m<n;m++){let M=c[m]>=0?C[c[m]]:P(m),E=M.map(A=>[Math.hypot(e[3*m]-e[3*l[A]],e[3*m+1]-e[3*l[A]+1],e[3*m+2]-e[3*l[A]+2]),A]).sort((A,I)=>A[0]-I[0]),w=(E.length>8?E[8][0]:(E.at(-1)||[0])[0]*1.15)+1e-4,R=0;for(let A=0;A<8&&A<E.length;A++){let I=(1-(E[A][0]/w)**2)**3;v[8*m+A]=E[A][1],S[8*m+A]=I,R+=I}for(let A=0;A<8;A++)S[8*m+A]/=R||1}}_soft(t){let e=t.node.length;t.s=new Float32Array(e),t.part=new Array(e).fill(""),t.off=new Float32Array(3*e),t.armOf=new Int8Array(e);let n=this.piv={};for(let i of["l","r"]){let s=this.root.getObjectByName(i+"_pectoral");n[i]=new gn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(this.mesh.matrixWorld.clone().invert())}t.node.forEach((i,s)=>{let o=t.info(i),a=t.N[3*i+2],l=o.side>0?"L":"R",c=[];if(c.push([ln(o.pec/.7),"bust"+(o.pecL>=o.pecR?"L":"R")],[.72*ln(o.glu/.6),"seat"+(o.gluL>=o.gluR?"L":"R")],[.4*ln(o.thi/.8)*(1-ln(o.shin/.3)),"thigh"+l],[.3*ln((o.arm-.45)/.4),"arm"+l],[(.34+.06*a)*ln((o.belly-.3)/.5)*(a<-.2?.7:1),"belly"],[.3*ln((o.shin-.6)/.3)*ln(.5-a),"calf"+l]),c.sort((f,u)=>u[0]-f[0]),c[0][0]>.07&&(t.s[s]=c[0][0],t.part[s]=c[0][1]),t.armOf[s]=o.arm+o.fore+o.hand>.4?o.side>0?1:-1:0,o.pec>.01){let f=o.pecL>=o.pecR,u=n[f?"l":"r"],h=new gn(t.P[3*i],t.P[3*i+1],t.P[3*i+2]).sub(u),d=new ce().setFromEuler(new dn(mi.down*Math.PI/180,(f?1:-1)*mi.out*Math.PI/180,0,"YXZ")),y=h.clone().applyQuaternion(d).sub(h).multiplyScalar(ln(o.pec/.7));t.off.set([y.x,y.y,y.z],3*s)}})}dress(){let t={};this.root.traverse(n=>{if(!n.isSkinnedMesh||!/^Wear_/.test(n.name))return;let i=n.visible;for(let o=n.parent;o;o=o.parent)i=i&&o.visible;if(!i)return;let s=n.name.split("_")[1];(this.wear[s]?.kind||"cloth")!=="cloth"&&!gu[s]?.rope||(t[s]=t[s]||[]).push(n)});let e=Object.entries(t).map(([n,i])=>n+":"+i.map(s=>s.name+(s.morphTargetInfluences||[]).map(o=>+(o>.5)).join("")).join()).join("|");e!==this.key&&(this.key=e,this.cloth=Object.entries(t).map(([n,i])=>{let s=n+"|"+i.map(a=>a.uuid+(a.morphTargetInfluences||[]).map(l=>+(l>.5)).join("")).join(),o=gu[n]||gu.default;if(!this.items[s])try{let a=this._item(n,i,()=>o.h,.006,!!o.weave);a.C=o,o.line&&this._lining(a),this._onSkin(a),this.items[s]=a}catch(a){console.warn("Momo: "+n+" goes on without physics",a)}return this.items[s]}).filter(Boolean),this._join())}forget(t){for(let e in this.items)e.startsWith(t+"|")&&delete this.items[e]}_skinGrid(){if(this.sg)return this.sg;let t=this.body,e=new Map,n=.02;for(let i=0;i<t.n;i++){let s=(Math.floor(t.P[3*i]/n)+512)*1048576+(Math.floor(t.P[3*i+1]/n)+512)*1024+Math.floor(t.P[3*i+2]/n)+512;e.has(s)||e.set(s,[]),e.get(s).push(i)}return this.sg=e}_under(t,e,n){let i=this._skinGrid(),s=this.body,o=.02,a=Math.floor(t/o)+512,l=Math.floor(e/o)+512,c=Math.floor(n/o)+512,f=9,u=-1;for(let h=0;h<7&&!(f<(h-1)*o);h++)for(let d=-h;d<=h;d++)for(let y=-h;y<=h;y++)for(let x=-h;x<=h;x++)if(Math.max(Math.abs(d),Math.abs(y),Math.abs(x))===h)for(let g of i.get((a+d)*1048576+(l+y)*1024+c+x)||[]){let p=Math.hypot(s.P[3*g]-t,s.P[3*g+1]-e,s.P[3*g+2]-n);p<f&&(f=p,u=g)}return[u,f]}_lining(t){let e=this.body,{P:n}=t,i=.02,s=(o,a,l)=>(Math.floor(o/i)+512)*1048576+(Math.floor(a/i)+512)*1024+Math.floor(l/i)+512;for(let{o,local:a}of t.meshes){let l=o.geometry,c=l.index;if(!c||l.userData.lined!==void 0)continue;let f=c.count/3,u=new Float32Array(9*f),h=new Float32Array(3*f),d=new Float32Array(3*f),y=new Float32Array(f),x=new Map;l.userData.lined=0;for(let L=0;L<f;L++){[0,1,2].map(j=>3*a[c.getX(3*L+j)]).forEach((j,at)=>{for(let Y=0;Y<3;Y++)u[9*L+3*at+Y]=n[j+Y]});let[B,Z,it,yt,wt,St,Q,rt,vt]=u.subarray(9*L,9*L+9),Ct=yt-B,Rt=wt-Z,dt=St-it,pt=Q-B,mt=rt-Z,V=vt-it,X=[Rt*V-dt*mt,dt*pt-Ct*V,Ct*mt-Rt*pt],K=[(B+yt+Q)/3,(Z+wt+rt)/3,(it+St+vt)/3],[G]=this._under(...K);if(h.set(X,3*L),G<0)continue;let st=Math.hypot(...X)||1;y[L]=(X[0]*e.N[3*G]+X[1]*e.N[3*G+1]+X[2]*e.N[3*G+2])/st;for(let j=0;j<3;j++)d[3*L+j]=e.N[3*G+j];if(y[L]>.1){let j=[0,1,2].map(Y=>Math.floor(Math.min(u[9*L+Y],u[9*L+3+Y],u[9*L+6+Y])/i)),at=[0,1,2].map(Y=>Math.floor(Math.max(u[9*L+Y],u[9*L+3+Y],u[9*L+6+Y])/i));for(let Y=j[0];Y<=at[0];Y++)for(let D=j[1];D<=at[1];D++)for(let ct=j[2];ct<=at[2];ct++){let xt=(Y+512)*1048576+(D+512)*1024+ct+512;x.has(xt)||x.set(xt,[]),x.get(xt).push(L)}}}let g=new Map,p=new Map;for(let L=0;L<f;L++)if(y[L]>.1)for(let z=0;z<3;z++){let B=a[c.getX(3*L+z)],Z=a[c.getX(3*L+(z+1)%3)],it=B<Z?B*1048576+Z:Z*1048576+B;g.set(it,(g.get(it)||0)+1)}let _=new Uint8Array(f),b=new Si,v=new gn,S=new gn,P=new gn,C=new gn,m=new gn,M=[[1/3,1/3],[.9,.05],[.05,.9],[.05,.05],[.48,.48],[.48,.04],[.04,.48]],E=.005,w=(L,z)=>{let B=new Set;for(let Z=0;Z<3;Z++){m.copy(b.origin).addScaledVector(b.direction,.006*Z);for(let it of x.get(s(m.x,m.y,m.z))||[])if(!(it===L||B.has(it))&&(B.add(it),b.intersectTriangle(v.fromArray(u,9*it),S.fromArray(u,9*it+3),P.fromArray(u,9*it+6),!1,C))){let yt=C.distanceTo(b.origin);if(yt>z&&yt<.0135)return!0}}return!1};for(let[L,z]of g){if(z>1)continue;let B=3*Math.floor(L/1048576),Z=3*(L%1048576),it=Math.ceil(Math.hypot(n[B]-n[Z],n[B+1]-n[Z+1],n[B+2]-n[Z+2])/.003);for(let yt=0;yt<=it;yt++){let wt=[0,1,2].map(rt=>n[B+rt]+(n[Z+rt]-n[B+rt])*yt/Math.max(1,it)),St=s(...wt),[Q]=this._under(...wt);Q>=0&&(b.origin.fromArray(wt),b.direction.set(e.N[3*Q],e.N[3*Q+1],e.N[3*Q+2]),w(-1,.0012))||(p.has(St)||p.set(St,[]),p.get(St).push(wt))}}let R=()=>{let L=b.origin;for(let z=-1;z<2;z++)for(let B=-1;B<2;B++)for(let Z=-1;Z<2;Z++)for(let it of p.get(s(L.x+z*E,L.y+B*E,L.z+Z*E))||[])if(Math.hypot(it[0]-L.x,it[1]-L.y,it[2]-L.z)<E)return!0;return!1};for(let L=0;L<f;L++){let z=y[L]<-.2;b.direction.set(d[3*L],d[3*L+1],d[3*L+2]);let B=!0;for(let[Z,it]of M){let yt=1-Z-it;for(let wt=0;wt<3;wt++)b.origin.setComponent(wt,u[9*L+wt]*Z+u[9*L+3+wt]*it+u[9*L+6+wt]*yt);if(R()){B=!1;break}if(z&&b.origin.addScaledVector(b.direction,-.0015),!w(L,z?0:.0012)){B=!1;break}}B&&(_[L]=1)}let A=new Map;for(let L=0;L<f;L++)for(let z=0;z<3;z++){let B=a[c.getX(3*L+z)];A.set(B,(A.get(B)||0)|(y[L]>.3?1:y[L]<-.3?2:0))}let I=t.C.trim?this._trims(t):null,O=[],U=new Set,k=new Map;for(let L=0;L<f;L++)for(let z=0;z<3;z++){let B=c.getX(3*L+z),Z=a[B];if(_[L]){U.add(Z),l.userData.lined++;continue}if(O.push(B),A.get(Z)===3&&(U.add(Z),y[L]<0))continue;I&&I[Z]&&U.delete(Z);let it=k.get(Z);it||k.set(Z,it=[0,0,0]);for(let yt=0;yt<3;yt++)it[yt]+=h[3*L+yt]}if(!l.userData.lined)continue;let W=l.attributes.normal;for(let L=0;L<a.length;L++){let z=U.has(a[L])&&k.get(a[L]);if(!z)continue;let B=Math.hypot(...z);B>1e-12&&W.setXYZ(L,z[0]/B,z[1]/B,z[2]/B)}W.needsUpdate=!0,l.setIndex(O),l.userData.lined/=3,l.groups.length<2&&l.clearGroups(),l.groups.length===0&&Array.isArray(o.material)&&l.addGroup(0,O.length,0)}}_onSkin(t){if(t.C.weave){let s=t.node.map(o=>{let a=t.info(o),l=a.arm+a.fore,c=a.thi;return Math.max(4*l*(1-l)*(1-ln((t.P[3*o+1]-1.36)/.04)),c>.98?0:2*c*(1-c))}).map(o=>ln(o/.6));for(let o=0;o<2;o++)s=s.map((a,l)=>{let c=a;for(let f of t.nb[l])c=Math.max(c,s[f]*.7);return c});t.fold=new Float32Array(s)}let e=this.body,n=t.node.length;if(t.skin=new Int32Array(n).fill(-1),t.gap=new Float32Array(n),t.tight=new Float32Array(n),t.C.rope){t.under=new Float32Array(n);let i=new Float32Array(t.n),s=new Int32Array(t.n);for(let o=0;o<t.n;o++){let[a]=this._under(t.P[3*o],t.P[3*o+1],t.P[3*o+2]);s[o]=a,i[o]=a<0?9:(t.P[3*o]-e.P[3*a])*e.N[3*a]+(t.P[3*o+1]-e.P[3*a+1])*e.N[3*a+1]+(t.P[3*o+2]-e.P[3*a+2])*e.N[3*a+2]}t.node.forEach((o,a)=>{for(let l=0;l<t.n;l++)Math.hypot(t.P[3*l]-t.P[3*o],t.P[3*l+1]-t.P[3*o+1],t.P[3*l+2]-t.P[3*o+2])<.01&&(t.under[a]=Math.max(t.under[a],Math.min(.011,i[o]-i[l])))})}t.node.forEach((i,s)=>{let o=t.P[3*i],a=t.P[3*i+1],l=t.P[3*i+2],[c,f]=this._under(o,a,l);t.gap[s]=.12,!(c<0)&&(t.skin[s]=c,t.gap[s]=Math.max((o-e.P[3*c])*e.N[3*c]+(a-e.P[3*c+1])*e.N[3*c+1]+(l-e.P[3*c+2])*e.N[3*c+2],-.004),f>.03&&(t.gap[s]=Math.max(t.gap[s],f*.8)),t.tight[s]=1-ln((t.gap[s]-.006)/.03))})}_join(){let t=[this.body,...this.cloth],e=0;for(let m of t)m.at=e,e+=m.node.length;this.n=e;let n=this.cloth.reduce((m,M)=>m+M.skin.filter(E=>E>=0).length*(M.C.rope?28:1),0),i=e+n,s=m=>new Float32Array(m*i);Object.assign(this,{X:s(3),Q:s(3),Y:s(3),S:s(3),T:s(3),T0:s(3),U:s(3),M:s(9),NN:s(3),im:s(1),w2:s(1),dm:s(1),mx:s(1),gr:s(1),th:s(1),of:s(3),rest:s(3),rn:s(3),sk:[],sb:new Int32Array(4*i),sw:s(4),armOf:new Int8Array(e),beside:new Int8Array(e),kind:new Uint8Array(e),lazy:new Uint8Array(e),held:new Uint8Array(e),D0:new Float32Array(3*e)});let o=new Map,a=[],l=[],c=[],f=[],u=[],h=[];this.vol={},this.pair=[];for(let m of t){let M=m.C;m.node.forEach((E,w)=>{let R=m.at+w;o.has(m.K[E])||(o.set(m.K[E],this.sk.length),this.sk.push(m.K[E]));let A=o.get(m.K[E]);this.kind[R]=M?2:m.s[w]>0?1:0,m.B[E].forEach(([I,O],U)=>{this.sb[4*R+U]=A*1024+I,this.sw[4*R+U]=O});for(let I=0;I<3;I++)this.rest[3*R+I]=m.P[3*E+I],this.rn[3*R+I]=m.N[3*E+I],m.off&&(this.of[3*R+I]=m.off[3*w+I]);if(M){let I=m.tight[w],O=m.skin[w],U=O<0?null:this.body.info(O);if(O>=0)for(let k=0;k<3;k++)this.rn[3*R+k]=this.body.N[3*O+k];{let k=m.info(E);this.armOf[R]=k.arm+k.fore+k.hand>.4?k.side>0?1:-1:0;let W=this.rest[3*R],L=this.rest[3*R+1];this.beside[R]=L>1.12&&Math.abs(W)>.095?Math.sign(W):0}if(U&&U.pec>.01&&(M.gather||M.lift||M.side||M.under)){let k=this.rest[3*R]>0,W=this.piv[k?"l":"r"],L=new gn(this.rest[3*R],this.rest[3*R+1],this.rest[3*R+2]).sub(W),z=new ce().setFromEuler(new dn(-(M.lift||0)*Math.PI/180,(k?-1:1)*(M.gather||0)*Math.PI/180,0,"YXZ")),B=L.clone().applyQuaternion(z).sub(L).multiplyScalar(ln(U.pec/.7)*ln(Math.abs(this.rest[3*R])/.03)),Z=this.rn[3*R],it=this.rn[3*R+1],yt=this.rn[3*R+2],wt=-ln(U.pec/.5)*((M.side||0)*Math.max(0,k?Z:-Z)+(M.under||0)*Math.max(0,-it));B.x+=wt*Z,B.y+=wt*it,B.z+=wt*yt,this.of.set([B.x,B.y,B.z],3*R)}this.im[R]=1,this.w2[R]=M.loose+(M.attach-M.loose)*I,this.dm[R]=7,this.mx[R]=I>.5?.03:.03+Math.min(.05,m.gap[w]),this.gr[R]=.35,this.th[R]=.001,this.lazy[R]=M.rope?1:0}else{let I=m.s[w],O=/bust/.test(m.part[w]);this.armOf[R]=m.armOf[w],this.im[R]=I>0?1:0,this.w2[R]=mi.soft/Math.max(.004,I*I),this.dm[R]=O?6.5:10,this.mx[R]=O?.012+.05*I:.01+.035*I,this.gr[R]=O||/seat/.test(m.part[w])?mi.grav:1,this.th[R]=6e-4}}),m.nb.forEach((E,w)=>{for(let R of E)if(R>w){let A=m.at+w,I=m.at+R;if(this.im[A]+this.im[I]===0)continue;a.push(A,I),l.push(Math.hypot(this.rest[3*A]-this.rest[3*I],this.rest[3*A+1]-this.rest[3*I+1],this.rest[3*A+2]-this.rest[3*I+2]));let O=M?.weave?(m.fold[w]+m.fold[R])/2:0;c.push(M?M.weave&&O<.3?2:1:0),f.push(M?(M.short||.8)+(.6-(M.short||.8))*O:1-mi.give),u.push(M?1+(M.stretch||.03):1+mi.give)}})}let d=m=>(o.has(m)||(o.set(m,this.sk.length),this.sk.push(m)),o.get(m));this.E=new Int32Array(a),this.EL=new Float32Array(l),this.L=new Float32Array(l.length),this.EK=new Uint8Array(c),this.ES=new Float32Array(f),this.EH=new Float32Array(u),this.form=["bustL","bustR","seatL","seatR"].map(m=>{let M=[];for(let E=0;E<this.body.node.length;E++)(m[0]==="b"?this.body.part[E]===m:this.body.part[E]===m)&&M.push(E);return{l:new Int32Array(M),w:new Float32Array(M.map(E=>Math.min(1,this.body.s[E]/(m[0]==="b"?1:.72))))}}).filter(m=>m.l.length>8);let y=[],x=[],g=[];this.ns=[];for(let m of t)m.nb.forEach((M,E)=>{let w=m.at+E;if(!(this.im[w]===0||!M.size)){this.ns.push(w),y.push(x.length);for(let R of M)x.push(m.at+R);g.push(m.C?m.C.bend||1200:mi.shear)}});y.push(x.length),this.na_=new Int32Array(y),this.ni=new Int32Array(x),this.nk=new Float32Array(g),this.dd=new Float32Array(3*e);let p=this.body;for(let m of p.ct)for(let M of new Set(m.map(E=>p.part[E]).filter(Boolean)))(this.vol[M]=this.vol[M]||{t:[]}).t.push(...m);for(let m in this.vol){let M=this.vol[m],E=[...new Set(M.t)];M.t=new Int32Array(M.t),M.n=new Int32Array(E.filter(w=>p.part[w]===m)),M.rim=new Int32Array(E.filter(w=>p.part[w]!==m)),M.rim.length||(M.rim=M.n)}this.tri=new Int32Array(p.ct.filter(m=>m.some(M=>p.s[M]>0)).flat()),this.nsoft=[];for(let m=0;m<p.node.length;m++)p.s[m]>0&&this.nsoft.push(m);let _=(m,M,E,w)=>{let R=[],A=[],I=e+h.length,O=d(p.K[E]);for(let U=0;U<8;U++){let k=p.bw[8*E+U];k>.01&&(R.push(p.bi[8*E+U]),A.push(k))}{let U=A.reduce((k,W)=>k+W,0);A.forEach((k,W)=>A[W]=k/U)}for(let U=0;U<3;U++)this.rest[3*I+U]=p.P[3*E+U],this.rn[3*I+U]=p.N[3*E+U];if(p.B[E].forEach(([U,k],W)=>{this.sb[4*I+W]=O*1024+U,this.sw[4*I+W]=k}),h.push({i:m.at+M,ids:R,ws:A,d:m.C.tau+(m.C.rope?m.under[M]:0),g:m.C.rope?0:(m.C.grip||.85)*m.tight[M]}),m.gap[M]<.012)for(let U of R)this.th[U]=Math.max(this.th[U],.003+m.C.tau);h.at(-1).lim=w};for(let m of this.cloth)m.node.forEach((M,E)=>{let w=m.skin[E];if(w<0)return;if(!m.C.rope)return _(m,E,w,0);let R=[w];for(let A=0;A<p.n;A++)Math.abs(p.P[3*A+1]-p.P[3*w+1])>.035||Math.hypot(p.P[3*A]-p.P[3*w],p.P[3*A+1]-p.P[3*w+1],p.P[3*A+2]-p.P[3*w+2])>.035||R.length<26&&R.every(I=>Math.hypot(p.P[3*A]-p.P[3*I],p.P[3*A+1]-p.P[3*I+1],p.P[3*A+2]-p.P[3*I+2])>.012)&&R.push(A);for(let A of R)_(m,E,A,.0085)});this.nc=h.length,this.na=e+h.length,this.cl=new Float32Array(h.map(m=>m.lim*m.lim)),this.ci=new Int32Array(h.map(m=>m.i)),this.cb=new Int32Array(8*h.length).fill(-1),this.cw=new Float32Array(8*h.length),this.cd=new Float32Array(h.map(m=>m.d)),this.cg=new Float32Array(h.map(m=>m.g)),h.forEach((m,M)=>m.ids.forEach((E,w)=>{this.cb[8*M+w]=E,this.cw[8*M+w]=m.ws[w]}));let b=p.node.map((m,M)=>[Math.abs(p.P[3*m])+Math.abs(p.info(m).pec-.05)*.1+(p.N[3*m+2]<.3?9:0)+(p.info(m).pec>.01?0:1),M]).sort((m,M)=>m[0]-M[0])[0][1];this.mid=b,this.bust=[];for(let m=0;m<p.node.length;m++)if(/bust/.test(p.part[m])){let M=p.part[m]==="bustL"?1:-1;this.bust.push([m,M,Math.min(4e-4,Math.max(0,M*p.P[3*p.node[m]]))])}if(this.tuck=new Float32Array(e),this.cloth.some(m=>m.C.weave)){let M=(R,A,I)=>(Math.floor(R/.03)+512)*1048576+(Math.floor(A/.03)+512)*1024+Math.floor(I/.03)+512,E=new Map;for(let R of this.cloth)if(R.C.weave)for(let A=0;A<R.n;A++){let I=M(R.P[3*A],R.P[3*A+1],R.P[3*A+2]);E.has(I)||E.set(I,[]),E.get(I).push(R.P[3*A],R.P[3*A+1],R.P[3*A+2])}let w=p.node.map(R=>{let[A,I,O]=[p.P[3*R],p.P[3*R+1],p.P[3*R+2]];for(let U=-1;U<2;U++)for(let k=-1;k<2;k++)for(let W=-1;W<2;W++){let L=E.get(M(A+U*.03,I+k*.03,O+W*.03));if(L)for(let z=0;z<L.length;z+=3){let B=L[z]-A,Z=L[z+1]-I,it=L[z+2]-O;if(B*B+Z*Z+it*it<.03*.03&&B*p.N[3*R]+Z*p.N[3*R+1]+it*p.N[3*R+2]>-.004)return 1}}return 0});if(!p.edge){let R=new Map,A=p.tris,I=new Set,O=[];for(let U=0;U<A.length;U+=3)for(let k=0;k<3;k++){let W=A[U+k],L=A[U+(k+1)%3],z=W<L?W*1048576+L:L*1048576+W;R.set(z,(R.get(z)||0)+1)}for(let[U,k]of R)k===1&&I.add(U%1048576);for(let U of I)O.push(p.P[3*U],p.P[3*U+1],p.P[3*U+2]);p.edge=p.node.map(U=>{for(let k=0;k<O.length;k+=3)if(Math.hypot(O[k]-p.P[3*U],O[k+1]-p.P[3*U+1],O[k+2]-p.P[3*U+2])<.04)return 1;return 0})}w=w.map((R,A)=>{if(p.edge[A])return 0;for(let I of p.nb[A])R=Math.min(R,p.edge[I]?0:w[I]);return R}),w.forEach((R,A)=>{let I=R,O=1;for(let U of p.nb[A])I+=w[U],O++;this.tuck[A]=.0065*R*I/O})}this.weave=this.cloth.filter(m=>m.C.weave).map(m=>{let M=m.node.length,E=[0],w=[],R=[],A=[];return m.nb.forEach((I,O)=>{let U=3*(m.at+O);for(let k of I){let W=3*(m.at+k);w.push(m.at+k),R.push(this.rest[W]-this.rest[U],this.rest[W+1]-this.rest[U+1],this.rest[W+2]-this.rest[U+2]),A.push(1)}E.push(w.length)}),{i0:m.at,m:M,at:new Int32Array(E),to:new Int32Array(w),r:new Float32Array(R),k:m.C.weave,q:new Float32Array(4*M).fill(0),hold:new Float32Array(M).map((I,O)=>.02+.16*m.tight[O]+2.5*m.fold[O])}});let v=Math.ceil(e/this.W);this.tex.value&&this.tex.value.dispose(),this.D=new Float32Array(this.W*v*4);let S=new Pn(this.D,this.W,v,He,Ke);S.needsUpdate=!0,this.tex.value=S;for(let m of t)for(let{o:M,local:E}of m.meshes)this._bind(m,M,E);{let m=-9,M=[];for(let E of this.cloth)E.C.over&&E.node.forEach((w,R)=>{E.skin[R]>=0&&E.gap[R]<.04&&(M.push([E.P[3*w+1],E.gap[R]]),m=Math.max(m,E.P[3*w+1]))});M=M.filter(E=>E[0]>m-.15).map(E=>E[1]).sort((E,w)=>E-w),this.contact.pants=M.length?[M[Math.floor(M.length*.6)],m]:null}let P=new Map,C=(m,M,E)=>(Math.floor(m/.025)+512)*1048576+(Math.floor(M/.025)+512)*1024+Math.floor(E/.025)+512;for(let m of this.cloth)if(m.C.over)for(let M=0;M<m.n;M++){let E=C(m.P[3*M],m.P[3*M+1],m.P[3*M+2]);P.set(E,Math.max(P.get(E)||0,m.C.over))}for(let{o:m,local:M}of this.body.meshes){let E=m.geometry.attributes.momoGive;if(!E)continue;let w=m.geometry.userData.giveY||(m.geometry.userData.giveY=Float32Array.from({length:E.count},(A,I)=>E.getY(I))),R=this.body.P;for(let A=0;A<E.count;A++){let I=0;if(P.size&&E.getZ(A)===0&&E.getX(A)>0){let O=3*M[A];for(let U=-1;U<2;U++)for(let k=-1;k<2;k++)for(let W=-1;W<2;W++)I=Math.max(I,P.get(C(R[O]+U*.025,R[O+1]+k*.025,R[O+2]+W*.025))||0)}E.setY(A,Math.max(w[A],I))}E.needsUpdate=!0}this.ready=!1}_trims(t){if(t.trim)return t.trim;let{n:e,P:n,tris:i}=t,s=new Int32Array(e).map((l,c)=>c),o=l=>{for(;s[l]!==l;)l=s[l]=s[s[l]];return l},a=new Map;for(let l=0;l<i.length;l+=3)s[o(i[l])]=o(i[l+1]),s[o(i[l+1])]=o(i[l+2]);for(let l=0;l<e;l++){let c=o(l);a.has(c)||a.set(c,[9,9,9,-9,-9,-9]);let f=a.get(c);for(let u=0;u<3;u++)f[u]=Math.min(f[u],n[3*l+u]),f[u+3]=Math.max(f[u+3],n[3*l+u])}t.trim=new Uint8Array(e);for(let l=0;l<e;l++){let c=a.get(o(l));t.trim[l]=Math.max(c[3]-c[0],c[4]-c[1],c[5]-c[2])<(t.C.trim||.1)?1:0}return t.trim}_bind(t,e,n){let i=e.geometry,s=n.length,o=new Float32Array(4*s),a=new Float32Array(4*s),l=(h,d,y,x,g,p)=>{for(let _=0;_<8;_++)(_<4?h:d)[4*y+(_&3)]=x+g.bi[8*p+_]+Math.min(.999,g.bw[8*p+_])},c=0;for(let h=0;h<s;h++){let d=n[h];l(o,a,h,t.at,t,d);for(let y=0;y<8&&!c;y++)t.bw[8*d+y]>0&&this.im[t.at+t.bi[8*d+y]]>0&&(c=1)}if(i.attributes.momoN)i.attributes.momoN.array.set(o),i.attributes.momoN.needsUpdate=!0,i.attributes.momoW.array.set(a),i.attributes.momoW.needsUpdate=!0;else{if(!c)return;i.setAttribute("momoN",new be(o,4)),i.setAttribute("momoW",new be(a,4))}if(t.C&&!t.C.rope&&!i.attributes.momoB){let h=this.body,d=new Float32Array(4*s),y=new Float32Array(4*s),x=new Float32Array(4*s),g=new Map;for(let p=0;p<s;p++){let _=n[p];if(!g.has(_)){let S=t.P[3*_],P=t.P[3*_+1],C=t.P[3*_+2],[m,M]=this._under(S,P,C);g.set(_,m<0||M>.035?null:[m,(S-h.P[3*m])*h.N[3*m]+(P-h.P[3*m+1])*h.N[3*m+1]+(C-h.P[3*m+2])*h.N[3*m+2]])}let b=g.get(_);if(!b)continue;l(d,y,p,0,h,b[0]),x.set([h.N[3*b[0]],h.N[3*b[0]+1],h.N[3*b[0]+2],Math.max(0,b[1]-t.C.tau)],4*p);let v=i.attributes.momoGive;if(v&&Math.abs(v.getZ(p))<.5){let S=i.attributes.normal;v.setZ(p,S.getX(p)*h.N[3*b[0]]+S.getY(p)*h.N[3*b[0]+1]+S.getZ(p)*h.N[3*b[0]+2]<0?-.25:0)}}i.setAttribute("momoB",new be(d,4)),i.setAttribute("momoC",new be(y,4)),i.setAttribute("momoL",new be(x,4))}let f=!!(t.C&&t.C.rope),u=!!t.C&&!f;if(u&&i.attributes.momoGive){let h=this._trims(t),d=i.attributes.momoGive;for(let y=0;y<s;y++)h[n[y]]&&d.setX(y,0);d.needsUpdate=!0}if(!t.C&&!i.attributes.momoS){let h=new Float32Array(s);for(let d=0;d<s;d++)h[d]=t.sd[n[d]];i.setAttribute("momoS",new be(h,1))}for(let h of[e.material].flat())bn(h,u?"momo-nodes-cloth":f?"momo-nodes-rope":"momo-nodes",d=>{d.uniforms.momoTex=this.tex,d.uniforms.momoP=this.pl,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform highp sampler2D momoTex; attribute vec4 momoN, momoW;${u?" attribute vec4 momoB, momoC; attribute vec4 momoL;":f?"":" attribute float momoS; uniform vec4 momoP; varying float vMomoV;"}
vec3 momoAt( float i ) { int k = int( i + 0.5 ); return texelFetch( momoTex, ivec2( k & 63, k >> 6 ), 0 ).xyz; }
vec4 momoG( vec4 v ) { vec4 k = floor( v ), w = v - k; return vec4( momoAt( k.x ) * w.x + momoAt( k.y ) * w.y + momoAt( k.z ) * w.z + momoAt( k.w ) * w.w, w.x + w.y + w.z + w.w ); }
vec3 momoE( vec4 a, vec4 b ) { vec4 s = momoG( a ) + momoG( b ); return s.xyz / max( s.w, 1e-4 ); }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  vec3 momoD = momoE( momoN, momoW );
  ${u?"if ( momoB.x > 0.0 ) { vec3 b = momoE( momoB, momoC ) - momoD, m = normalize( ( skinMatrix * vec4( momoL.xyz, 0.0 ) ).xyz ); momoD += m * max( 0.0, dot( b, m ) - momoL.w + 0.35 * min( momoL.w, 0.012 ) ); }   // pressed, the layers come nearer but keep their order: lining under denim":""}
  transformed += momoD;${t.C?"":" vMomoV = 0.0; if ( momoS > 1.5 ) { vMomoV = 1.0; transformed -= momoP.xyz * ( dot( transformed, momoP.xyz ) - momoP.w ); } else if ( momoS != 0.0 ) { float d = ( dot( transformed, momoP.xyz ) - momoP.w ) * momoS, g = 0.002, w = 0.010; if ( d < g + w ) { float t = clamp( ( d - g ) / w, 0.0, 1.0 ), f = ( 3.0 - 2.0 * t ) * t * t * ( g + w ) + ( t - 1.0 ) * t * t * w; transformed += momoP.xyz * momoS * ( f - d ); } vMomoV = 1.0 - smoothstep( 0.0, 0.006, d ); }"}`),t.C||(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoV;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.directSpecular *= 1.0 - 0.6 * vMomoV; reflectedLight.indirectSpecular *= 1.0 - 0.85 * vMomoV;`).replace("#include <opaque_fragment>",`#ifdef MOMO_DXL
 vec3 momoA = momoAlbedo;
#else
 vec3 momoA = diffuseColor.rgb;
#endif
outgoingLight = mix( outgoingLight, max( outgoingLight, momoA * vec3( 0.20, 0.085, 0.06 ) ), vMomoV );
#include <opaque_fragment>`))})}_pose(){let{S:t,T:e,M:n,NN:i,rest:s,rn:o,of:a,sb:l,sw:c,sk:f}=this,u=this.na,h=this.mesh.matrixWorld.clone().invert().elements,d=f.map(y=>(y.update(),y.boneMatrices));for(let y=0;y<u;y++){let x=0,g=0,p=0,_=0,b=0,v=0,S=0,P=0,C=0,m=0,M=0,E=0;for(let St=4*y;St<4*y+4;St++){let Q=c[St];if(Q===0)continue;let rt=l[St],vt=d[rt>>10],Ct=(rt&1023)*16;x+=Q*vt[Ct],g+=Q*vt[Ct+1],p+=Q*vt[Ct+2],_+=Q*vt[Ct+4],b+=Q*vt[Ct+5],v+=Q*vt[Ct+6],S+=Q*vt[Ct+8],P+=Q*vt[Ct+9],C+=Q*vt[Ct+10],m+=Q*vt[Ct+12],M+=Q*vt[Ct+13],E+=Q*vt[Ct+14]}let w=3*y,R=9*y,A=s[w],I=s[w+1],O=s[w+2],U=(St,Q,rt,vt)=>[h[0]*St+h[4]*Q+h[8]*rt+h[12]*vt,h[1]*St+h[5]*Q+h[9]*rt+h[13]*vt,h[2]*St+h[6]*Q+h[10]*rt+h[14]*vt],k=x*A+_*I+S*O+m,W=g*A+b*I+P*O+M,L=p*A+v*I+C*O+E;t[w]=h[0]*k+h[4]*W+h[8]*L+h[12],t[w+1]=h[1]*k+h[5]*W+h[9]*L+h[13],t[w+2]=h[2]*k+h[6]*W+h[10]*L+h[14];for(let St=0;St<3;St++){let Q=St===0?x:St===1?_:S,rt=St===0?g:St===1?b:P,vt=St===0?p:St===1?v:C;n[R+St]=h[0]*Q+h[4]*rt+h[8]*vt,n[R+3+St]=h[1]*Q+h[5]*rt+h[9]*vt,n[R+6+St]=h[2]*Q+h[6]*rt+h[10]*vt}let z=a[w],B=a[w+1],Z=a[w+2],it=o[w],yt=o[w+1],wt=o[w+2];e[w]=t[w]+n[R]*z+n[R+1]*B+n[R+2]*Z,e[w+1]=t[w+1]+n[R+3]*z+n[R+4]*B+n[R+5]*Z,e[w+2]=t[w+2]+n[R+6]*z+n[R+7]*B+n[R+8]*Z,i[w]=n[R]*it+n[R+1]*yt+n[R+2]*wt,i[w+1]=n[R+3]*it+n[R+4]*yt+n[R+5]*wt,i[w+2]=n[R+6]*it+n[R+7]*yt+n[R+8]*wt}}_normals(){let{X:t,NN:e,tri:n,nsoft:i}=this;for(let o of i)e[3*o]=e[3*o+1]=e[3*o+2]=0;let s=this.im;for(let o=0;o<n.length;o+=3){let a=3*n[o],l=3*n[o+1],c=3*n[o+2],f=t[l]-t[a],u=t[l+1]-t[a+1],h=t[l+2]-t[a+2],d=t[c]-t[a],y=t[c+1]-t[a+1],x=t[c+2]-t[a+2],g=u*x-h*y,p=h*d-f*x,_=f*y-u*d;for(let b of[a,l,c])s[b/3]>0&&(e[b]+=g,e[b+1]+=p,e[b+2]+=_)}for(let o of i){let a=Math.hypot(e[3*o],e[3*o+1],e[3*o+2])||1;e[3*o]/=a,e[3*o+1]/=a,e[3*o+2]/=a}}_vol(t,e){let n=t.rim,i=0,s=0,o=0;for(let c of n)i+=e[3*c],s+=e[3*c+1],o+=e[3*c+2];i/=n.length,s/=n.length,o/=n.length,t.c=[i,s,o];let a=0,l=t.t;for(let c=0;c<l.length;c+=3){let f=3*l[c],u=3*l[c+1],h=3*l[c+2],d=e[f]-i,y=e[f+1]-s,x=e[f+2]-o,g=e[u]-i,p=e[u+1]-s,_=e[u+2]-o,b=e[h]-i,v=e[h+1]-s,S=e[h+2]-o;a+=d*(p*S-_*v)+y*(_*b-g*S)+x*(g*v-p*b)}return a}update(t){if(!this.on||!this.n)return;this.root.updateMatrixWorld(!0),this.contact.update();let{n:e,X:n,Q:i,Y:s,S:o,T:a,T0:l,U:c,M:f,im:u,w2:h,dm:d,mx:y,gr:x,th:g,NN:p,E:_,EL:b,L:v,EK:S,ES:P,EH:C,armOf:m,beside:M,kind:E,lazy:w,held:R}=this;l.set(a),this._pose(),this._cut();let A=0;if(this.ready)for(let G=0;G<e;G+=7)A=Math.max(A,Math.abs(a[3*G]-l[3*G])+Math.abs(a[3*G+1]-l[3*G+1])+Math.abs(a[3*G+2]-l[3*G+2]));(!this.ready||A>.35)&&(n.set(a),l.set(a),c.fill(0),this.ready=!0,this.settle=60);let I=this.settle?1:Math.min(10,Math.max(2,Math.round(t/mi.step))),O=(this.settle?1/30:t)/I,U=this.settle?90:1;if(this.settle=0,!(O>1e-6))return;for(let G=0;G<v.length;G++){let st=3*_[2*G],j=3*_[2*G+1],at=Math.hypot(a[st]-a[j],a[st+1]-a[j+1],a[st+2]-a[j+2]);v[G]=S[G]===2?b[G]+Math.max(-.1*b[G],Math.min(.06*b[G],at-b[G])):S[G]?Math.max(at,b[G]):at}for(let G in this.vol)this.vol[G].v0=this._vol(this.vol[G],a);this._normals();let k=this.im4||(this.im4=new qt),W=this.contact.caps,L=[];k.copy(this.mesh.matrixWorld).invert();let z=new gn;W.forEach((G,st)=>{z.copy(G.A).applyMatrix4(k);let j=[z.x,z.y,z.z];z.copy(G.B).applyMatrix4(k);let at=[z.x,z.y,z.z],Y=G.was||{a:j,b:at};G.was={a:j,b:at},G.go={a0:Y.a,b0:Y.b,a:j,b:at,step:U>1?1:.0015+Math.max(Math.hypot(j[0]-Y.a[0],j[1]-Y.a[1],j[2]-Y.a[2]),Math.hypot(at[0]-Y.b[0],at[1]-Y.b[1],at[2]-Y.b[2]))/I};let D=Math.max(G.r0,G.r1)+.05,ct=G.side==="L"?1:-1,xt=G.part==="upperarm",N=[at[0]-j[0],at[1]-j[1],at[2]-j[2]],T=N[0]**2+N[1]**2+N[2]**2;for(let q=0;q<e;q++){if(u[q]===0||m[q]===ct||xt&&M[q]===ct)continue;let $=n[3*q]-j[0],H=n[3*q+1]-j[1],ot=n[3*q+2]-j[2],ft=Ar(($*N[0]+H*N[1]+ot*N[2])/T);($-N[0]*ft)**2+(H-N[1]*ft)**2+(ot-N[2]*ft)**2<D*D&&L.push(q,st)}});let B=this.pecB||(this.pecB=["l","r"].map(G=>this.root.getObjectByName(G+"_pectoral"))),Z=this._pa||(this._pa=[new gn,new gn]);if(B[0]&&B[1]){Z[0].setFromMatrixPosition(B[0].matrixWorld).applyMatrix4(k),Z[1].setFromMatrixPosition(B[1].matrixWorld).applyMatrix4(k);let G=Z[0].distanceTo(Z[1])||1,st=(Z[0].x-Z[1].x)/G,j=(Z[0].y-Z[1].y)/G,at=(Z[0].z-Z[1].z)/G,Y=((Z[0].x+Z[1].x)*st+(Z[0].y+Z[1].y)*j+(Z[0].z+Z[1].z)*at)/2,D=[9,9];for(let[xt,N]of this.bust){let T=(n[3*xt]*st+n[3*xt+1]*j+n[3*xt+2]*at-Y)*N,q=N>0?0:1;T<D[q]&&(D[q]=T)}let ct=D[0]<9&&D[1]<9?Ar((D[0]-D[1])/2,-.004,.004):0;this.dw=this.dw===void 0||U>1?ct:this.dw+(ct-this.dw)*(1-Math.exp(-t/.12)),this.pl.value.set(st,j,at,Y+this.dw)}else{let G=9*this.mid,st=f[G],j=f[G+3],at=f[G+6],Y=Math.hypot(st,j,at)||1,D=o[3*this.mid]-this.rest[3*this.mid]*st,ct=o[3*this.mid+1]-this.rest[3*this.mid]*j,xt=o[3*this.mid+2]-this.rest[3*this.mid]*at;this.pl.value.set(st/Y,j/Y,at/Y,(D*st+ct*j+xt*at)/Y)}let it=this.pl.value,yt=it.x,wt=it.y,St=it.z,Q=1,rt=it.x*it.w,vt=it.y*it.w,Ct=it.z*it.w;this.hits=L.length/2;let Rt=this._pl.copy(this.push).applyQuaternion(this.mesh.getWorldQuaternion(this._pq).invert()),dt=Rt.x,pt=Rt.y,mt=Rt.z;for(let G=0;G<U;G++)for(let st=1;st<=I;st++){let j=U>1?1:st/I,at=U>1?1:(st-1)/I;for(let Y=0;Y<e;Y++){let D=3*Y;if(u[Y]===0){for(let ot=0;ot<3;ot++)n[D+ot]=l[D+ot]+(a[D+ot]-l[D+ot])*j;continue}let ct=9*Y,xt=-9.8*x[Y],N=dt*x[Y]-f[ct+1]*xt,T=xt+pt*x[Y]-f[ct+4]*xt,q=mt*x[Y]-f[ct+7]*xt,$=O*O*h[Y],H=Math.exp(-d[Y]*O);for(let ot=0;ot<3;ot++){let ft=l[D+ot]+(a[D+ot]-l[D+ot])*j,nt=U>1?0:(a[D+ot]-l[D+ot])/(O*I),lt=(nt+(c[D+ot]-nt)*H)*(U>1?.8:1)+(ot===0?N:ot===1?T:q)*O;i[D+ot]=n[D+ot],n[D+ot]=(n[D+ot]+lt*O+$*ft)/(1+$),s[D+ot]=ft}}for(let Y=0;Y<v.length;Y++){let D=_[2*Y],ct=_[2*Y+1],xt=3*D,N=3*ct,T=n[N]-n[xt],q=n[N+1]-n[xt+1],$=n[N+2]-n[xt+2],H=Math.sqrt(T*T+q*q+$*$)||1e-9,ot=S[Y]===0,ft=v[Y],nt=ft*P[Y],lt=ft*C[Y],_t=H<nt?H-nt:H>lt?H-lt:0;if(_t===0)continue;let bt=ot?.5:.85,Tt=bt*_t/H/(u[D]+u[ct]),Et=Tt*u[D],Pt=Tt*u[ct];n[xt]+=T*Et,n[xt+1]+=q*Et,n[xt+2]+=$*Et,n[N]-=T*Pt,n[N+1]-=q*Pt,n[N+2]-=$*Pt}this._hold(O*O),this._form(O*O);for(let Y in this.vol){let D=this.vol[Y],ct=this._vol(D,n)-D.v0,[xt,N,T]=D.c,q=D.t;if(Math.abs(ct)<1e-9)continue;let $=this.gv||(this.gv=new Float32Array(3*this.body.node.length));for(let ft of D.n)$[3*ft]=$[3*ft+1]=$[3*ft+2]=0;for(let ft=0;ft<q.length;ft+=3)for(let nt=0;nt<3;nt++){let lt=q[ft+nt];if(u[lt]===0)continue;let _t=3*q[ft+(nt+1)%3],bt=3*q[ft+(nt+2)%3],Tt=n[_t]-xt,Et=n[_t+1]-N,Pt=n[_t+2]-T,Nt=n[bt]-xt,jt=n[bt+1]-N,tt=n[bt+2]-T;$[3*lt]+=Et*tt-Pt*jt,$[3*lt+1]+=Pt*Nt-Tt*tt,$[3*lt+2]+=Tt*jt-Et*Nt}let H=0;for(let ft of D.n)H+=$[3*ft]**2+$[3*ft+1]**2+$[3*ft+2]**2;if(H<1e-12)continue;let ot=-.6*ct/H;for(let ft of D.n)n[3*ft]+=ot*$[3*ft],n[3*ft+1]+=ot*$[3*ft+1],n[3*ft+2]+=ot*$[3*ft+2]}this._touch(L,W,j,at);for(let[Y,D,ct]of this.bust){let xt=3*Y,N=((n[xt]-rt)*yt+(n[xt+1]-vt)*wt+(n[xt+2]-Ct)*St)/Q*D-ct;N<0&&(n[xt]-=D*N*yt/Q,n[xt+1]-=D*N*wt/Q,n[xt+2]-=D*N*St/Q)}if(this._lie(),R.fill(0),this._touch(L,W,j,at,2),U===1)for(let Y=0;Y<e;Y++){if(w[Y]===0)continue;let D=3*Y,ct=(a[D]-l[D])/I,xt=(a[D+1]-l[D+1])/I,N=(a[D+2]-l[D+2])/I,T=n[D]-i[D]-ct,q=n[D+1]-i[D+1]-xt,$=n[D+2]-i[D+2]-N,H=Math.sqrt(T*T+q*q+$*$),ot=3e-5+.7*Math.sqrt(ct*ct+xt*xt+N*N);if(H>ot){let ft=ot/H;n[D]=i[D]+ct+T*ft,n[D+1]=i[D+1]+xt+q*ft,n[D+2]=i[D+2]+N+$*ft}}for(let Y=0;Y<e;Y++){if(u[Y]===0)continue;let D=3*Y,ct=n[D]-s[D],xt=n[D+1]-s[D+1],N=n[D+2]-s[D+2],T=Math.sqrt(ct*ct+xt*xt+N*N),q=R[Y]?.15:y[Y];if(T>q){let $=(q+(T-q)*.2)/T;n[D]=s[D]+ct*$,n[D+1]=s[D+1]+xt*$,n[D+2]=s[D+2]+N*$}if(c[D]=(n[D]-i[D])/O,c[D+1]=(n[D+1]-i[D+1])/O,c[D+2]=(n[D+2]-i[D+2])/O,R[Y]&&U===1)for(let $=0;$<3;$++){let H=(a[D+$]-l[D+$])/(O*I);c[D+$]=H+(c[D+$]-H)*.25}}}let V=this.D,X=this.D0,K=U>1;for(let G=0;G<e;G++){let st=3*G,j=4*G,at=!(Math.abs(n[st]-o[st])+Math.abs(n[st+1]-o[st+1])+Math.abs(n[st+2]-o[st+2])<.6);if(at){this.lost=(this.lost||0)+1;for(let D=0;D<3;D++)n[st+D]=a[st+D],c[st+D]=0}for(let D=0;D<3;D++){let ct=n[st+D]-o[st+D];V[j+D]=K||at?ct:(ct+X[st+D])/2,X[st+D]=ct}let Y=this.tuck[G];if(Y>0)for(let D=0;D<3;D++)V[j+D]-=Y*this.NN[st+D]}this.tex.value.needsUpdate=!0}_cut(){let{T:t,M:e}=this;for(let n of this.weave||[]){let{i0:i,m:s,at:o,to:a,r:l,k:c,q:f,hold:u}=n,h=n.Z||(n.Z=new Float32Array(3*s)),d=n.R||(n.R=new Float32Array(9*s));h.set(t.subarray(3*i,3*(i+s)));for(let y=0;y<s;y++){let x=9*(i+y),g=9*y,p=Math.hypot(e[x],e[x+3],e[x+6])||1,_=e[x]/p,b=e[x+3]/p,v=e[x+6]/p,S=_*e[x+1]+b*e[x+4]+v*e[x+7],P=e[x+1]-S*_,C=e[x+4]-S*b,m=e[x+7]-S*v;p=Math.hypot(P,C,m)||1,P/=p,C/=p,m/=p,d[g]=_,d[g+3]=b,d[g+6]=v,d[g+1]=P,d[g+4]=C,d[g+7]=m,d[g+2]=b*m-v*C,d[g+5]=v*P-_*m,d[g+8]=_*C-b*P}for(let y=0;y<10;y++){if(y%2===0)for(let x=0;x<s;x++){let g=9*x,p=3*(i+x),_=0,b=0,v=0,S=0,P=0,C=0,m=0,M=0,E=0;for(let w=o[x];w<o[x+1];w++){let R=3*a[w],A=t[R]-t[p],I=t[R+1]-t[p+1],O=t[R+2]-t[p+2],U=l[3*w],k=l[3*w+1],W=l[3*w+2];_+=A*U,b+=A*k,v+=A*W,S+=I*U,P+=I*k,C+=I*W,m+=O*U,M+=O*k,E+=O*W}for(let w=0;w<2;w++){let R=d[g+3]*m-d[g+6]*S+d[g+4]*M-d[g+7]*P+d[g+5]*E-d[g+8]*C,A=d[g+6]*_-d[g]*m+d[g+7]*b-d[g+1]*M+d[g+8]*v-d[g+2]*E,I=d[g]*S-d[g+3]*_+d[g+1]*P-d[g+4]*b+d[g+2]*C-d[g+5]*v,O=Math.abs(d[g]*_+d[g+1]*b+d[g+2]*v+d[g+3]*S+d[g+4]*P+d[g+5]*C+d[g+6]*m+d[g+7]*M+d[g+8]*E)+1e-9,U=R/O,k=A/O,W=I/O,L=Math.sqrt(U*U+k*k+W*W);if(L<1e-6)break;let z=U/L,B=k/L,Z=W/L,it=Math.cos(L),yt=Math.sin(L),wt=1-it;for(let St=0;St<3;St++){let Q=d[g+St],rt=d[g+3+St],vt=d[g+6+St],Ct=(z*Q+B*rt+Z*vt)*wt;d[g+St]=Q*it+(B*vt-Z*rt)*yt+z*Ct,d[g+3+St]=rt*it+(Z*Q-z*vt)*yt+B*Ct,d[g+6+St]=vt*it+(z*rt-B*Q)*yt+Z*Ct}}}for(let x=0;x<s;x++){let g=3*(i+x),p=9*x,_=o[x+1]-o[x];if(!_)continue;let b=0,v=0,S=0;for(let m=o[x];m<o[x+1];m++){let M=3*a[m],E=9*(a[m]-i),w=l[3*m],R=l[3*m+1],A=l[3*m+2];b+=t[M]-.5*((d[p]+d[E])*w+(d[p+1]+d[E+1])*R+(d[p+2]+d[E+2])*A),v+=t[M+1]-.5*((d[p+3]+d[E+3])*w+(d[p+4]+d[E+4])*R+(d[p+5]+d[E+5])*A),S+=t[M+2]-.5*((d[p+6]+d[E+6])*w+(d[p+7]+d[E+7])*R+(d[p+8]+d[E+8])*A)}let P=u[x]+(1-c)*.5,C=1/(1+P);t[g]=(b/_+P*h[3*x])*C,t[g+1]=(v/_+P*h[3*x+1])*C,t[g+2]=(S/_+P*h[3*x+2])*C}}}}_hold(t){let{X:e,Y:n,dd:i,ns:s,na_:o,ni:a,nk:l,im:c,n:f}=this;for(let u=0;u<f;u++){let h=3*u;if(c[u]===0){i[h]=i[h+1]=i[h+2]=0;continue}i[h]=e[h]-n[h],i[h+1]=e[h+1]-n[h+1],i[h+2]=e[h+2]-n[h+2]}for(let u=0;u<s.length;u++){let h=3*s[u],d=o[u],y=o[u+1],x=1-1/(1+t*l[u]),g=x/(y-d),p=0,_=0,b=0;for(let v=d;v<y;v++){let S=3*a[v];p+=i[S],_+=i[S+1],b+=i[S+2]}e[h]+=p*g-x*i[h],e[h+1]+=_*g-x*i[h+1],e[h+2]+=b*g-x*i[h+2]}}_form(t){let{X:e,Y:n,form:i}=this,s=1-1/(1+t*mi.form);for(let{l:o,w:a}of i){let l=0,c=0,f=0,u=0;for(let O=0;O<o.length;O++){let U=3*o[O],k=a[O]*a[O];l+=k,c+=k*n[U],f+=k*n[U+1],u+=k*n[U+2]}c/=l,f/=l,u/=l;let h=0,d=0,y=0,x=0,g=0,p=0,_=0,b=0,v=0,S=0,P=0,C=0;for(let O=0;O<o.length;O++){let U=3*o[O],k=a[O],W=n[U]-c,L=n[U+1]-f,z=n[U+2]-u,B=(e[U]-n[U])*k,Z=(e[U+1]-n[U+1])*k,it=(e[U+2]-n[U+2])*k,yt=k*k;h+=B,d+=Z,y+=it,x+=L*it-z*Z,g+=z*B-W*it,p+=W*Z-L*B,_+=yt*(L*L+z*z),b+=yt*(W*W+z*z),v+=yt*(W*W+L*L),S-=yt*W*L,P-=yt*W*z,C-=yt*L*z}h/=l,d/=l,y/=l;let m=b*v-C*C,M=P*C-S*v,E=S*C-P*b,w=_*m+S*M+P*E||1,R=(m*x+M*g+E*p)/w,A=(M*x+(_*v-P*P)*g+(S*P-_*C)*p)/w,I=(E*x+(S*P-_*C)*g+(_*b-S*S)*p)/w;for(let O=0;O<o.length;O++){let U=3*o[O],k=a[O],W=n[U]-c,L=n[U+1]-f,z=n[U+2]-u;e[U]+=s*(k*(h+A*z-I*L)-e[U]+n[U]),e[U+1]+=s*(k*(d+I*W-R*z)-e[U+1]+n[U+1]),e[U+2]+=s*(k*(y+R*L-A*W)-e[U+2]+n[U+2])}}}_touch(t,e,n,i,s){let{X:o,th:a,kind:l}=this;for(let c=0;c<t.length;c+=2){let f=t[c];if(s&&l[f]!==s)continue;let u=e[t[c+1]],h=u.go,d=3*f,y=h.a0[0]+(h.a[0]-h.a0[0])*n,x=h.a0[1]+(h.a[1]-h.a0[1])*n,g=h.a0[2]+(h.a[2]-h.a0[2])*n,p=h.b0[0]+(h.b[0]-h.b0[0])*n-y,_=h.b0[1]+(h.b[1]-h.b0[1])*n-x,b=h.b0[2]+(h.b[2]-h.b0[2])*n-g,v=o[d]-y,S=o[d+1]-x,P=o[d+2]-g,C=Ar((v*p+S*_+P*b)/(p*p+_*_+b*b));v-=p*C,S-=_*C,P-=b*C;let m=Math.sqrt(v*v+S*S+P*P)||1e-6,M=u.r0+(u.r1-u.r0)*C+a[f],E=M-m;if(E<=0)continue;if(s&&(this.held[f]=1),this.armOf[f]){let z=E/m*.5;o[d]+=v*z,o[d+1]+=S*z,o[d+2]+=P*z;continue}let w=this.NN,R=ln(((v*w[d]+S*w[d+1]+P*w[d+2])/m+.2)/.7),A=(1-R)/m,I=v*A-w[d]*R,O=S*A-w[d+1]*R,U=P*A-w[d+2]*R,k=Math.sqrt(I*I+O*O+U*U)||1;I/=k,O/=k,U/=k;let W=v*I+S*O+P*U,L=Math.sqrt(W*W+M*M-m*m)-W;l[f]===2&&(L=Math.min(L,h.step)),o[d]+=I*L,o[d+1]+=O*L,o[d+2]+=U*L}}_lie(){let{X:t,S:e,NN:n,ci:i,cb:s,cw:o,cd:a,cg:l,cl:c,im:f,nc:u,n:h}=this;for(let d=0;d<u;d++){if(c[d]>0){let A=3*i[d],I=c[d],O=i[d],U=0,k=0,W=0,L=0,z=0;for(;d<u&&i[d]===O;d++){let B=3*(h+d),Z=n[B],it=n[B+1],yt=n[B+2],wt=t[A]-e[B],St=t[A+1]-e[B+1],Q=t[A+2]-e[B+2];for(let Rt=8*d,dt=Rt+8;Rt<dt;Rt++){let pt=s[Rt];if(pt<0)break;if(f[pt]===0)continue;let mt=o[Rt],V=3*pt;wt-=mt*(t[V]-e[V]),St-=mt*(t[V+1]-e[V+1]),Q-=mt*(t[V+2]-e[V+2])}let rt=wt*Z+St*it+Q*yt,vt=1-(wt*wt+St*St+Q*Q-rt*rt)/(3*I);if(vt<=0||rt<-.03)continue;let Ct=vt*vt*vt;U+=Ct,k+=Ct*(a[d]-rt),W+=Ct*Z,L+=Ct*it,z+=Ct*yt}if(d--,U>0&&k>0){let B=Math.sqrt(W*W+L*L+z*z)||1,Z=k/U/B;t[A]+=W*Z,t[A+1]+=L*Z,t[A+2]+=z*Z}continue}let y=3*i[d],x=3*(h+d),g=n[x],p=n[x+1],_=n[x+2],b=e[x],v=e[x+1],S=e[x+2],P=1;for(let A=8*d,I=A+8;A<I;A++){let O=s[A];if(O<0)break;if(f[O]===0)continue;let U=o[A],k=3*O;b+=U*(t[k]-e[k]),v+=U*(t[k+1]-e[k+1]),S+=U*(t[k+2]-e[k+2]),P+=U*U}if(l[d]>.02&&P>1){let A=l[d]/P,I=(b-e[x]-t[y]+e[y])*A,O=(v-e[x+1]-t[y+1]+e[y+1])*A,U=(S-e[x+2]-t[y+2]+e[y+2])*A;t[y]+=I,t[y+1]+=O,t[y+2]+=U;let k=P-1;b-=I*k,v-=O*k,S-=U*k;for(let W=8*d,L=W+8;W<L;W++){let z=s[W];if(z<0)break;if(f[z]===0)continue;let B=o[W],Z=3*z;t[Z]-=I*B,t[Z+1]-=O*B,t[Z+2]-=U*B}}let C=t[y]-b,m=t[y+1]-v,M=t[y+2]-S,E=C*g+m*p+M*_,w=a[d]-E;if(w<=0)continue;let R=w/P;t[y]+=g*R,t[y+1]+=p*R,t[y+2]+=_*R;for(let A=8*d,I=A+8;A<I;A++){let O=s[A];if(O<0)break;if(f[O]===0)continue;let U=o[A]*R,k=3*O;t[k]-=g*U,t[k+1]-=p*U,t[k+2]-=_*U}}}};var Xv="/api/avatar/",yu="momo3d",xe=window.KosmosFace||(window.KosmosFace={on(){},get(){return null},set(){}}),Xe=J,Rr={hold:4,turn:1.05,shake:1,most:19.6,ease:.04},up=new Xe(0,-1,0),Yv={mouthSmile:.55,cheekSquint:.32,momoSmileWide:.22,momoNasolabial:.12,eyeSquint:.1,mouthDimple:.08},fp={soft:{mouthSmile:.62,cheekSquint:.26,mouthDimple:.14,eyeSquint:.05},happy:{mouthSmile:1.05,momoSmileWide:.62,cheekSquint:.75,eyeSquint:.38,mouthUpperUp:.42,mouthLowerDown:.12,momoNasolabial:.32,browInnerUp:.12,browOuterUp:.14,jaw:.03},love:{mouthSmile:.86,momoSmileWide:.26,cheekSquint:.5,eyeSquint:.28,browInnerUp:.34,momoNasolabial:.16},shy:{mouthSmile:.74,cheekSquint:.38,mouthPress:.18,mouthRollLower:.12,browInnerUp:.26,eyeBlink:.1,down:6,pitch:3.5},playful:{mouthSmileLeft:1.05,mouthSmileRight:.66,momoSmileWideLeft:.4,cheekSquint:.46,eyeSquint:.18,browOuterUpLeft:.55,browInnerUp:.06,mouthDimple:.16},excited:{mouthSmile:1,momoSmileWide:.5,cheekSquint:.5,eyeWide:.3,mouthUpperUp:.3,browInnerUp:.42,browOuterUp:.45,momoNasolabial:.26,jaw:.08},surprised:{eyeWide:.66,browInnerUp:.86,browOuterUp:.95,mouthFunnel:.14,jaw:.13,pitch:-1.5},tired:{eyeBlink:.34,browInnerUp:.16,mouthFrown:.08,mouthShrugLower:.08,down:3,pitch:2.5},worried:{browInnerUp:1,browDown:.16,eyeWide:.14,mouthStretch:.28,mouthPress:.26,mouthFrown:.2},sad:{browInnerUp:1.2,browDown:.12,eyeBlink:.18,mouthFrown:.5,mouthShrugLower:.4,mouthPress:.1,down:6,pitch:4},hurt:{browInnerUp:1,browDown:.24,eyeSquint:.2,eyeBlink:.14,mouthFrown:.42,mouthShrugLower:.42,mouthPress:.2,mouthStretch:.14,down:5,pitch:3.5},crying:{browInnerUp:1,browDown:.34,eyeSquint:.42,eyeBlink:.24,cheekSquint:.2,mouthFrown:.6,mouthShrugLower:.55,mouthStretch:.3,noseSneer:.16,down:7,pitch:5},pouty:{mouthPucker:.52,mouthShrugLower:.55,mouthFrown:.14,browInnerUp:.36,browDown:.16,down:2},annoyed:{browDown:1.2,eyeSquint:.36,mouthPress:.45,mouthFrown:.26,noseSneer:.14},angry:{browDown:1.3,eyeSquint:.46,noseSneer:.38,mouthPress:.55,mouthFrown:.4,pitch:2}},pp={grin:[{mouthSmile:.42,momoSmileWide:.46,cheekSquint:.34,eyeSquint:.12,mouthUpperUp:.3,momoNasolabial:.12},.25,.8],smile:[Yv,.5,.8],giggle:[{mouthSmile:.35,momoSmileWide:.2,cheekSquint:.4,eyeSquint:.24,jaw:.06},.12,.5],laugh:[{mouthSmile:.4,momoSmileWide:.35,cheekSquint:.5,eyeSquint:.34,mouthUpperUp:.25,jaw:.16},.1,.6],smirk:[{mouthSmileLeft:.5,cheekSquintLeft:.25,mouthDimpleLeft:.2,browOuterUpLeft:.15},.2,.5],wink:[{eyeBlinkLeft:1,cheekSquintLeft:.55,mouthSmileLeft:.35},.08,.15],sigh:[{eyeBlink:.35,browInnerUp:.2,mouthFunnel:.1,jaw:.04},.3,.6],gasp:[{eyeWide:.55,browInnerUp:.45,browOuterUp:.45,jaw:.18},.12,.6],eyeroll:[{browOuterUp:.25,eyeBlink:.12,mouthPress:.15,up:12},.2,.3],sniffle:[{noseSneer:.35,mouthUpperUp:.1,mouthShrugLower:.15},.08,.25]};Object.assign(pp,{brows:[{browInnerUp:.34,browOuterUp:.5,eyeWide:.18,mouthSmile:.1},.18,.5],onebrow:[{browOuterUpLeft:.72,browInnerUp:.1,browDownRight:.22,mouthSmileLeft:.22,mouthDimpleLeft:.18},.22,.5],scrunch:[{noseSneer:.4,cheekSquint:.42,eyeSquint:.22,mouthSmile:.26,momoNasolabial:.12},.16,.4],melt:[{browInnerUp:.46,eyeBlink:.2,mouthSmile:.24,cheekSquint:.16,down:1},.5,.9],bite:[{mouthRollLower:.42,mouthSmile:.22,cheekSquint:.2,browInnerUp:.2},.3,.5],puff:[{cheekPuff:.3,mouthPucker:.3,mouthShrugLower:.34,browDown:.24,mouthFrown:.1},.25,.5],press:[{mouthPress:.4,mouthRollLower:.16,browInnerUp:.34,mouthFrown:.12},.3,.6]});var jv={soft:[{browInnerUp:.2,browOuterUp:.16,mouthSmile:.16,tilt:2.5},{cheekSquint:.3,eyeSquint:.14,mouthSmile:.26,momoSmileWide:.1},{browOuterUpLeft:.34,mouthSmileLeft:.22,mouthDimpleLeft:.16,turn:3,tilt:-1.5},{eyeWide:.14,browOuterUp:.2,mouthSmile:.12,pitch:-1.5}],happy:[{eyeSquint:.12,cheekSquint:.16,noseSneer:.12,tilt:3},{browInnerUp:.26,browOuterUp:.34,eyeWide:.14,pitch:-2},{mouthUpperUp:-.34,momoSmileWide:-.42,browInnerUp:.12,tilt:-3,pitch:1.5},{browOuterUpRight:.36,turn:-3,tilt:1.5}],love:[{eyeBlink:.13,browInnerUp:.2,mouthSmile:.08,tilt:-4},{cheekSquint:.24,eyeSquint:.1,momoSmileWide:.16,tilt:2},{browInnerUp:.34,mouthRollLower:.12,down:2,pitch:2}],playful:[{noseSneer:.3,cheekSquint:.24,eyeSquint:.14,tilt:4},{browOuterUpRight:.52,browOuterUpLeft:-.4,mouthSmileRight:.36,mouthSmileLeft:-.34,turn:-4},{browInnerUp:.28,browOuterUp:.34,eyeWide:.18,pitch:-2},{browDown:.3,eyeSquint:.16,mouthDimple:.12,pitch:5,up:4}],excited:[{eyeWide:.22,browOuterUp:.2,pitch:-2.5},{eyeSquint:.24,cheekSquint:.3,noseSneer:.14,browOuterUp:-.22,eyeWide:-.28,tilt:3}],surprised:[{mouthSmile:.44,cheekSquint:.18},{browDown:.3,eyeSquint:.26,eyeWide:-.5,browInnerUp:-.4,browOuterUpRight:-.5,tilt:4,turn:-3},{}],shy:[{browInnerUp:.16,turn:5,tilt:-2},{mouthRollLower:.16,cheekSquint:.16,turn:-5,tilt:2}],worried:[{eyeSquint:.14,tilt:3.5},{mouthPress:.12,browDown:.1,pitch:1.5},{eyeWide:.14,browOuterUp:.14,pitch:-1.5}],sad:[{},{mouthRollLower:.14,turn:3},{mouthSmile:.16,browInnerUp:.1,tilt:-3}],hurt:[{},{turn:5,mouthRollLower:.12}],tired:[{},{mouthSmile:.2,tilt:3}],pouty:[{mouthPucker:-.3,mouthFrown:.22,eyeSquint:.24,turn:-6},{noseSneer:.14,browInnerUp:.16,tilt:3},{}],annoyed:[{browOuterUpLeft:.44,browDownLeft:-.5,tilt:-3.5,turn:2},{eyeBlink:.14,pitch:-2},{}],angry:[{},{eyeWide:.18,pitch:2}]},Kv=/^mouth(Frown|Shrug|Press|Stretch|Pucker|Roll|Upper|Funnel)/,Zv=[-.1,-.22,-.3,-.3],$v={jawOpen:.42,eyeSquint:.6,noseSneer:.4,mouthUpperUp:.58,eyeWide:.75,browInnerUp:1.25,browOuterUp:1.3,browDown:1.35,mouthSmile:1.12,momoSmileWide:1.1},Po={studio:{name:"Soft studio",bg:["#7d766f","#4d4742"],tint:[1,1,1],exp:1},warm:{name:"Warm lamp",bg:["#3b2d24","#1c1613"],tint:[1.1,.9,.7],exp:.92},daylight:{name:"Daylight",bg:["#e9eff4","#c9d4dd"],tint:[.97,1,1.06],exp:1.08},night:{name:"Evening",bg:["#1b2233","#0c1019"],tint:[.8,.88,1.1],exp:.74}},mp=!0,dp={33071:Be,33648:ji,10497:fn},Jv=r=>({name:"MOMO_astc",loadTexture(t){let e=r.json.textures[t],n=e.extensions?.MOMO_astc;return n?(mp||xe.trouble?.("This phone can\u2019t read her skin and cloth pictures (no ASTC)."),r.getDependency("bufferView",n.bufferView).then(i=>{let s=0,o=n.levels.map(([c,f,u])=>{let h={data:new Uint8Array(i,s,u),width:c,height:f};return s+=u,h}),a=new Zr(o,o[0].width,o[0].height,fr),l=r.json.samplers?.[e.sampler]||{};return Object.assign(a,{wrapS:dp[l.wrapS]||fn,wrapT:dp[l.wrapT]||fn,flipY:!1,magFilter:le,minFilter:o.length>1?sn:le,needsUpdate:!0}),a.onUpdate=()=>{for(let c of o)c.data=null;a.onUpdate=null},r.associations.set(a,{textures:t}),a})):null}}),xu=class{constructor(){this.hidden=!0,this.ready=!1,this.stage=new Fl(xe),this.talk=new Nl,this.lips=new kl(xe),this.voice={v:0,round:0,hum:!1,at:0},this.lip={j:0,r:0,h:0,w:0,peak:0,want:0},this.feel=new Dl,this.look=xe.get("kosmos.momo.look")||"studio",this.bright=parseFloat(xe.get("kosmos.momo.bright")||"1")||1,this.touchKick=null,this.last=0,this.raf=0,this.step=0,this.q={level:0,sum:0,n:0,was:0,done:!1},this.tq=new ce,this.tx=new Xe(1,0,0),this.loop=this.loop.bind(this),xe.on(t=>{t.type==="heard"?this.talk.note=t.text:t.type==="line"?this.lips.event({...t,type:"audio"}):(this.lips.event(t),this.feel.event(t))}),this.stage.bind({on:t=>this.here(t),top:()=>(this.box?.top||1.7)+(this.wr?.lift||0),tap:(t,e,n)=>this.tap(t,e,n),twice:()=>{this.stage.room?this.closet?.go(this.closet.tab):this.stage.reset()},down:()=>{try{xe.touch?.onTouchStart?.()}catch{}}}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!this.hidden&&this.start()}),this.mood(),setInterval(()=>this.mood(),6e4)}async mood(){try{let t=await fetch("/api/mood",{cache:"no-store"});t.ok&&this.feel.setMood(await t.json())}catch{}}speak(t,e=0,n=!1){this.voice={v:+t||0,round:+e||0,hum:!!n,at:performance.now()},this.lips.meter(+t||0)}set(t){this.feel.cue(String(t||""),performance.now())}blink(){this.moves?._blink()}touch(t,e="left"){let n=performance.now(),i=e==="right"?1:-1,s=this.feel,o=this.moves,a=this.talk,l=this.pokes=(this.pokes||[]).filter(u=>n-u<9e3).concat(n);if(!o||!this.ready)return;let c=!o.busy&&!(xe.playing&&!xe.playing.paused),f=(u,h)=>c&&a.ok(u,n,h)&&a.play(o,u,n);this.touchKick={side:i,t0:n,k:{noseboop:.3,chinrub:.4,body:.5}[t]??1,up:t==="chinrub"?1:0},t==="praise"?(s.cue("blush",n),s.accent("smile",1,n),f(Math.random()<.5?"cheeks":"touched",15)):t==="headpat"||t==="headstroke"?(s.accent("smile",.9,n),this.lids={t0:n,dur:900,k:.55},l.length>2&&s.cue("blush",n)):t==="noseboop"?(s.accent("sniffle",1,n),setTimeout(()=>s.accent("giggle",.9,performance.now()),260),this.lids={t0:n,dur:260,k:.9},l.length>2&&f("laugh",20)):t==="eyepoke"?(this.lids={t0:n,dur:420,k:1},s.accent("grin",.6,n+300)):t==="lips"?(s.cue("blush",n),s.accent("smile",.8,n),l.length>1&&f("kiss",25)):t==="chinrub"?(s.accent("smile",1,n),this.lids={t0:n,dur:1100,k:.45}):t==="body"?(s.accent("giggle",1,n),l.length>2&&f("laugh",20)):t==="tease"?(s.cue("pouty",n),f("nono",20)||this.talk.stance(o,"annoyed",n,!0)):t==="earpoke"||t==="cheekpoke"||t==="cheekpull"||t==="cheekstroke"?(s.accent(l.length>1?"giggle":"smile",.9,n),t==="cheekstroke"&&s.cue("blush",n)):s.accent("smile",.6,n)}releaseTouch(){}sideView(){}frameView(t){let e={closeup:"face",face:"face",waist:"waist",full:"full"}[t];e&&!this.stage.room&&this.stage.pick(e)}gazeTo(t=0,e=0){(t||e)&&(this.glance={x:fe(+t||0,-1,1)*9,y:fe(-(+e||0),-1,1)*6,until:performance.now()+1500})}here(t){if(this.hidden||!this.ready||document.documentElement.dataset.deskDialog)return!1;let e=document.getElementById("face"),n=t.target;return!!e&&(n===e||e.contains(n))&&!n.closest?.("button,a,input,select,dialog")}tap(t,e,n){let i=xe.touch,s=this.spot(t,e);if(this.stage.room){n?s.area!=="background"&&this.touch(s.kind==="tap"?"body":s.kind,s.side):this.closet?.clear();return}if(!i||i.canInteract?.()===!1)return;let o=n&&s.kind==="headpat"?"praise":s.kind,a=Date.now(),l=this.pats||(this.pats=[]),c=this.boops||(this.boops=[]);if(o==="headpat"){for(;l.length&&a-l[0]>2600;)l.shift();l.push(a),l.length>=3&&(o="praise",l.length=0)}if(["cheekpoke","eyepoke","noseboop"].includes(o)){for(;c.length&&a-c[0]>2600;)c.shift();c.push(a),c.length>=4&&(o="tease",c.length=0)}this.touch(o,s.side);let f={lips:"chinrub",body:"tap"}[o]||o;f!=="tap"&&i.onGesture?.({type:f,gesture:f,side:s.side,area:s.area}),i.onTouchEnd?.()}spot(t,e){let n=this.eyes||(this.eyes=[this.root.getObjectByName("l_eye"),this.root.getObjectByName("r_eye")]),i=n[0].getWorldPosition(new Xe).add(n[1].getWorldPosition(new Xe)).multiplyScalar(.5),s=i.clone().project(this.cam),o=this.stage.now.V/innerHeight,a=Math.abs(this.stage.now.t)>1.1,l=((s.x+1)/2*innerWidth-t)*-o,c=((1-s.y)/2*innerHeight-e)*o,f=l>0?"left":"right",u=Math.abs(l),h=(d,y)=>({kind:d,area:y,side:f});if(c>.03&&c<.21&&u<.12)return h("headpat","head");if(a){if(u<.1&&c>-.12&&c<=.03)return h("headpat","head")}else{if(u<.016&&c<-.018&&c>-.052)return h("noseboop","nose");if(u<.03&&c<=-.052&&c>-.082)return h("lips","mouth");if(u<.035&&c<=-.082&&c>-.125)return h("chinrub","chin");if(u>.012&&u<.055&&c<=.022&&c>-.016)return h("eyepoke","eye-"+f);if(u>.016&&u<.075&&c<=-.012&&c>-.1)return h("cheekpoke","cheek-"+f);if(u>=.06&&u<.1&&c<.03&&c>-.06)return h("earpoke","ear-"+f)}return c<=-.1&&u<(c<-.75?.2:.24)&&i.y+c>0?h("body","body"):h("tap","background")}show(t){this.off&&(clearTimeout(this.off),this.off=0),!(!this.canvas&&(this.mount(t),!this.canvas))&&this.hidden&&(this.hidden=!1,this.canvas.style.display="block",this.note&&(this.note.hidden=this.ready),this.start())}hide(){!this.canvas||this.hidden||(this.hidden=!0,this.canvas.style.display="none",this.note.hidden=!0,cancelAnimationFrame(this.raf),this.off=setTimeout(()=>this.free(),5e3))}start(){cancelAnimationFrame(this.raf),this.last=0,this.raf=requestAnimationFrame(this.loop)}free(){if(!(!this.hidden||!this.canvas)){this.run=(this.run||0)+1,this.ready=!1,this.watch?.disconnect(),this.tone?.dispose(),this.scene?.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of Object.values(t.material))e?.isTexture&&e.dispose();t.material.dispose()}}),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.canvas.remove(),this.note.remove();for(let t of["renderer","canvas","scene","tone","root","moves","nodes","contact","springs","face","wr","spots","note","key","eyes","closet"])this[t]=null;this.stage.leave(),this.stage.s=null}}mount(t){let e=this.canvas=document.createElement("canvas");e.id="momo3d",e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;",t.insertBefore(e,t.firstChild),e.addEventListener("webglcontextlost",()=>{if(this.canvas!==e)return;let a=Date.now();if(this.lost=(this.lost||[]).filter(l=>a-l<6e4).concat(a),this.lost.length>2)return this.fail("The phone stopped her graphics three times in a minute. Close a few apps, then pick her again.");cancelAnimationFrame(this.raf),this.hidden=!0,this.free()});let n=this.note=document.createElement("div");if(n.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:600 17px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.86);",n.textContent="Momo is getting ready",n.hidden=!0,t.insertBefore(n,e.nextSibling),!document.getElementById("momo3d-css")){let a=document.createElement("style");a.id="momo3d-css",a.textContent=`[data-style="${yu}"] #art,[data-style="${yu}"] #photo{visibility:hidden!important} #momo3d~[hidden]{display:none!important}`,document.head.appendChild(a)}let i=Po[this.look]||Po.studio;t.style.background=`linear-gradient(${i.bg[0]},${i.bg[1]})`;try{this.renderer=new bl({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch(a){this.fail("The phone gives no 3D graphics here ("+(a&&a.message||a)+").");return}let s=this.renderer;s.outputColorSpace=Ne,s.shadowMap.enabled=!0,s.shadowMap.type=$i,s.shadowMap.autoUpdate=!1,s.debug.onShaderError=(a,l,c,f)=>{let u=[a.getProgramInfoLog(l),a.getShaderInfoLog(c),a.getShaderInfoLog(f)].map(h=>(h||"").replace(/\0/g,"").trim()).filter(Boolean).join(" \xB7 ");console.error("Momo shader:",u),xe.trouble?.("A part of Momo can\u2019t be drawn: "+u.slice(0,220))},mp=s.extensions.has("WEBGL_compressed_texture_astc"),this.scene=new ds,this.cam=new ke(24,1,.05,30);let o=this.run=(this.run||0)+1;this.load(o).catch(a=>{o===this.run&&this.fail(a&&a.say&&/\.$/.test(a.say)?a.say:"Momo couldn\u2019t load: "+String(a&&a.message||a).slice(0,220))})}fail(t){console.warn("Momo:",t),this.why=t,this.hide(),clearTimeout(this.off),this.off=0,this.free(),xe.fallback?.(yu,t)}size(){let t=this.canvas,e=t?.clientWidth||innerWidth,n=t?.clientHeight||innerHeight,i=this.renderer;if(!i||!e||!n)return;i.setPixelRatio(Math.min([2,1.6,1.3][this.q.level],window.devicePixelRatio||1)),i.setSize(e,n,!1);let s=i.getDrawingBufferSize(new Jt);this.tone?.setSize(s.x,s.y),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}async file(t){let e=this.run;for(let n=0;;n++)try{return await this.fetched(t)}catch(i){if(i.last||n>2||e!==this.run||(this.note&&(this.note.textContent="Momo is getting ready. Trying again"),await new Promise(s=>setTimeout(s,[1500,4e3,8e3][n])),e!==this.run))throw i}}async fetched(t){let e=(o,a)=>Object.assign(new Error(o),{last:a,say:o}),n=await fetch(Xv+t);if(n.status===401)throw e("This phone isn\u2019t paired with Moo. Pair it in Setup, then pick Momo again.",!0);if(n.status===404)throw e("Moo doesn\u2019t have Momo\u2019s file "+t+".",!0);if(n.status>=500)throw e("Moo\u2019s PC can\u2019t be reached just now ("+n.status+"). Pick Momo again when it is on.");if(!n.ok)throw e(t+": "+n.status);let i=+n.headers.get("content-length")||0,s;if(n.body&&i>5e6){let o=n.body.getReader(),a=new Uint8Array(i),l=0;for(;;){let{done:c,value:f}=await o.read();if(c)break;if(l+f.length>i)throw new Error(t+" size");a.set(f,l),l+=f.length;let u=Math.round(l/i*100);this.note&&u%5===0&&(this.note.textContent="Momo is getting ready, "+u+"%")}if(l<i)throw e(t+" stopped at "+Math.round(l/i*100)+"%");s=a}else s=new Uint8Array(await n.arrayBuffer());if(!s.length)throw e(t+" came empty");return s[0]!==31||s[1]!==139?s:typeof DecompressionStream>"u"?Gd(s):new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async model(t){let e=await this.file(t);return new Sl().register(Jv).parseAsync(e.buffer.byteLength===e.length?e.buffer:e.slice().buffer,"")}async her(){let t=await this.model("momo.glb"),e=t.parser.json.extras,n=i=>t.parser.getDependency("bufferView",i);return[t.scene,await n(e.lut),await n(e.hdr)]}async load(t){let e=this.renderer,n=()=>t!==this.run,i=this.cfg=JSON.parse(new TextDecoder().decode(await this.file("momo.json")));if(n())return;let s=this.fetched("momo-pores.json").then(A=>JSON.parse(new TextDecoder().decode(A))).catch(()=>null),[o,a,l]=await this.her();if(n())return;this.root=o,this.tone=await rp(e,a);let c=new Al().parse(l),f=new Pn(c.data,c.width,c.height,He,c.type);Object.assign(f,{colorSpace:Ie,minFilter:le,magFilter:le,flipY:!0,mapping:lr,needsUpdate:!0});let u=new xr(e),h=this.scene;h.environment=u.fromEquirectangular(f).texture,u.dispose(),f.dispose();let d=i.light,y=A=>new Xe(A[0],A[2],-A[1]),x=y(d.key.at),g=y(d.key.loc),p=g.distanceTo(x),_=d.key.size/2,b=.85;h.environmentIntensity=d.hdri_strength*.3*b,h.environmentRotation.set(0,Math.PI+(d.hdri_turn||0)*Math.PI/180,0);let v=this.key=new Li(new Xt().setRGB(...d.key.color,Ie),d.key.power/(Math.PI*(p*p+_*_))*b);v.position.copy(g),v.target.position.copy(x),h.add(v,v.target),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:p-1.5,far:p+1.5}),v.shadow.camera.updateProjectionMatrix(),Object.assign(v.shadow,{radius:6.25,blurSamples:10,bias:-4e-4,normalBias:.003});let S=new Sn;S.add(o),h.add(S),this.holder=S,zl(o,i.cfg,h,{aniso:4});try{await sp(o,await s,{aniso:4})}catch(A){console.warn("Momo: no pores",A)}if(n())return;let P=this.face=new Bl(o,i.cfg);this.names=P.names,P.update(),this.blushOn(o);let C=this.wr=new Hl({root:o,wardrobe:i.wardrobe,base:"",loader:{loadAsync:A=>this.model(A)},scene:h,look:{aniso:4}});if(C.coverLight(v,{size:1024}),o.traverse(A=>{A.isMesh&&/Legs/.test(A.material.name)&&(A.receiveShadow=!1)}),await C.wear(To.last(xe,i.wardrobe)).catch(()=>C.wear(i.wardrobe.default)),n())return;let m=C.barefoot(),M=this.contact=new is(o),E=this.nodes=new Zl(o,M,i.wardrobe.items);M.dress(),E.dress(),this.springs=new Xl(o,Object.fromEntries(Object.entries(i.cfg.looks.jiggle||{}).filter(([A])=>!/pectoral|glute/.test(A))),{colliders:i.cfg.looks.colliders||[],contact:null});let w=this.moves=new Kl(o,i.moves,{face:P,contact:M,seed:Math.random()*1e9|0});try{w.solid=new Co(await Co.open(await this.file("momo-solid.json")),w,o),w.solid.dress(C)}catch(A){w.solid=null,console.warn("Momo: her hands aren't solid",A)}if(n())return;w.mood="none",this.box={top:0,low:0},o.updateMatrixWorld(!0),this.tongue=["tongue02","tongue03","tongue04","tongue05"].map(A=>o.getObjectByName(A)).filter(Boolean).map(A=>[A,A.quaternion.clone()]);let R=o.getObjectByName("head");this.headBone=R,this.box.top=R.getWorldPosition(new Xe).y+.2,this.feet(),m(),this.applyLook(),this.size(),this.frameNow(1,!0),this.closet=new To(this,xe),this.watch=new ResizeObserver(()=>this.size()),this.watch.observe(this.canvas);for(let A=0;A<3;A++)this.pose(1/60,performance.now());e.shadowMap.needsUpdate=!0,e.compileAsync&&await e.compileAsync(h,this.cam).catch(()=>{}),!n()&&(this.draw(1/60),o.traverse(A=>{if(!/^Wear_/.test(A.name))for(let I of Object.values(A.geometry?.morphAttributes||{}))for(let O of I)O.isBufferAttribute&&(O.array=new O.array.constructor(0))}),this.lips.start(A=>this.fetched(A)),this.ready=!0,this.note.hidden=!0,document.getElementById("face").style.background="",xe.tell?.())}blushOn(t){let e=null;t.traverse(b=>{b.isMesh&&b.material.name==="phone_Head"&&(e=b)});let n=t.getObjectByName("l_eye"),i=t.getObjectByName("r_eye");if(this.blush={value:new Jt(0,0)},!e||!n||!i)return;t.updateMatrixWorld(!0);let s=e.geometry.attributes.position,o=e.geometry.attributes.uv,a=n.getWorldPosition(new Xe),l=i.getWorldPosition(new Xe),c=new Xe,f=a.clone().add(l).multiplyScalar(.5),u=(b,v,S)=>{let P=-1,C=-1;for(let m=0;m<s.count;m++)c.fromBufferAttribute(s,m).applyMatrix4(e.matrixWorld),Math.hypot(c.x-b,c.y-v)<.004&&c.z>C&&m!==S&&(C=c.z,P=m);return P},h=(b,v)=>{let S=u(b,v),P=u(b,v-.012,S),C=u(b*.86,v,S);if(S<0||P<0||C<0)return null;let m=new Jt(o.getX(S),o.getY(S));return[m,Math.hypot(o.getX(P)-m.x,o.getY(P)-m.y)/.012]},d=h(a.x*1.22,a.y-.036),y=h(l.x*1.22,l.y-.036),x=h(f.x+.001,f.y-.042);if(!d||!y||!x)return;let g=b=>b.toFixed(5),p=(b,v,S)=>`exp( - dot( ( vMapUv - vec2( ${g(b[0].x)}, ${g(b[0].y)} ) ) / vec2( ${g(b[1]*v)}, ${g(b[1]*S)} ), ( vMapUv - vec2( ${g(b[0].x)}, ${g(b[0].y)} ) ) / vec2( ${g(b[1]*v)}, ${g(b[1]*S)} ) ) )`,_=this.blush;bn(e.material,"momo-blush",b=>{b.uniforms.momoBlush=_,b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 momoBlush;`).replace("#include <map_fragment>",`#include <map_fragment>
 { float k = ( ${p(d,.022,.017)} + ${p(y,.022,.017)} ) * momoBlush.x + ${p(x,.012,.011)} * momoBlush.y; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.60, 0.62 ), clamp( k, 0.0, 1.0 ) ); }`)})}feet(){let t=new Ei(1,1).rotateX(-Math.PI/2),e=this.root;this.spots=["l_foot","r_foot"].map(i=>{let s=new Pe(t,new Ye({transparent:!0,depthWrite:!1,uniforms:{k:{value:.6}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec2 v; uniform float k; void main() { float d = 1.0 - clamp( length( v ), 0.0, 1.0 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, k * d * d * ( 3.0 - 2.0 * d ) ); }"}));return s.scale.set(.46,1,.62),s.position.y=.002,s.renderOrder=-5,this.scene.add(s),[s,e.getObjectByName(i)]}).filter(([,i])=>i);let n=new Xe;this.spots.forEach(([,i],s)=>{this.spots[s].push(i.getWorldPosition(n).y)})}feetNow(){let t=this.tmp||(this.tmp=new Xe);for(let[e,n,i]of this.spots||[])n.getWorldPosition(t),e.position.x=t.x,e.position.z=t.z+.06,e.material.uniforms.k.value=.72*fe(1-(t.y-i)/.12,.15,1)}applyLook(){let t=Po[this.look]||Po.studio;this.tone?.exposure(Math.pow(2,this.cfg?.light?.exposure||0)*t.exp*this.bright).tint(...t.tint).background(new Xt(t.bg[0]),new Xt(t.bg[1]))}phone(t,e,n,i,s,o){this.motion=t==null?null:{g:new Xe(t,e,n),a:new Xe(i,s,o),t:performance.now()}}shook(t){let e=this.motion,n=this.shake||(this.shake={b:null,q:new ce,cq:new ce,d:new Xe,to:new Xe,push:new Xe});if(n.to.set(0,0,0),e&&performance.now()-e.t<500&&e.g.lengthSq()>.01){let i=n.d.copy(e.g).normalize();n.b||(n.b=i.clone()),n.b.lerp(i,1-Math.exp(-t/Rr.hold)).normalize();let s=n.b.angleTo(i);s>Rr.turn&&n.b.lerp(i,1-Rr.turn/s).normalize(),i.applyQuaternion(n.q.setFromUnitVectors(n.b,up)).sub(up).multiplyScalar(9.8).addScaledVector(e.a,-9.8*Rr.shake),n.to.copy(i).applyQuaternion(this.cam.getWorldQuaternion(n.cq)).clampLength(0,Rr.most)}else e||(n.b=null);n.push.lerp(n.to,1-Math.exp(-t/(e?Rr.ease:.3))),this.springs.push.copy(n.push),this.nodes.push.copy(n.push)}frameNow(t=1/60,e=!1){this.stage.frame(this.cam,this.headBone.getWorldPosition(this.hp||(this.hp=new Xe)),this.box.top+this.wr.lift,t,e)}light(t,e){Po[t]&&(this.look=t,xe.set("kosmos.momo.look",t)),e&&(this.bright=fe(+e||1,.6,1.5),xe.set("kosmos.momo.bright",this.bright)),this.applyLook()}loop(t){if(this.raf=requestAnimationFrame(this.loop),this.hidden||document.hidden||!this.ready||this.q.level===2&&this.last&&t-this.last<30)return;let e=this.last?(t-this.last)/1e3:1/60;this.last=t;let n=Math.min(.05,e);try{this.pose(n,t),this.draw(n)}catch(i){this.fail("drawing stopped ("+(i&&i.message||i)+")");return}this.pace(e)}draw(t){this.frameNow(t),this.feetNow(),this.step++%2===0&&(this.renderer.shadowMap.needsUpdate=!0),this.tone.render(this.scene,this.cam)}pace(t){let e=this.q;if(e.done||t>.25||(e.sum+=t,++e.n<150))return;let n=e.sum/e.n*1e3;if(e.sum=e.n=0,this.ms=n,e.was&&n>e.was*.9){e.level=Math.max(0,e.level-1),e.done=!0,this.size();return}n>23&&e.level<2?(e.was=e.level===1?0:n,e.level++,this.size(),e.level===2&&(e.done=!0)):e.was=0}pose(t,e){let n=this.feel,i=this.moves;n.tick(t,e,xe.playing,this.lips);let s=this.talk,o=document.body.classList.contains("quiet"),a=!!this.stage.room;s.tick(e,t,{F:n,M:i,audio:xe.playing,state:document.getElementById("face")?.dataset.state,quiet:o||a,lips:this.lips}),a&&(i.auto=!1,this.closet?.tick(e));let l={},c={jaw:0,down:0,up:0,pitch:0,turn:0,tilt:0},f=[0,0,0],u=0,h=(j,at)=>{if(at)for(let Y in j)Y in c?c[Y]+=j[Y]*at:l[Y]=(l[Y]||0)+j[Y]*at},d=n.x,y=this.own=(this.own??1)+((i.busy&&i.em.e.face.length?.5:1)-(this.own??1))*(1-Math.exp(-t/.22)),x=j=>Math.min(1.05,.42+j*.9),g=1+.18*wr(fe((e-n.tc-250)/1300,0,1),.25,.65),p=xe.playing&&!xe.playing.paused?this.lips.read(xe.playing):null,_=this.en=(this.en||0)+((p?fe(p.loud[Math.min(p.T-1,Math.max(0,Math.round((xe.playing.currentTime||0)*100)))]*9,0,1):.55)-(this.en||0))*(1-Math.exp(-t/.28));h(fp[n.e],n.w*x(d)*y*g*(.86+.26*_)),n.from!==n.e&&h(fp[n.from],(1-n.w)*x(d)*y);let b=!!xe.playing&&!xe.playing.paused&&!xe.playing.ended,v=this.vary||(this.vary={e:"",i:-1,n:-1,t:0,on:[]}),S=jv[n.e]||[];if(n.e!==v.e||b&&n.seg?.tr&&n.seg.i!==v.i&&e-v.t>1100||e-v.t>(b?4600:7500)){let j=S.map((at,Y)=>Y).filter(at=>n.e!==v.e||at!==v.n);v.n=j.length?j[Math.floor(Math.random()*j.length)]:-1,v.e=n.e,v.i=n.seg?.i??-1,v.t=e,v.n>=0&&!v.on.some(at=>at.k===S[v.n])&&v.on.push({k:S[v.n],w:0})}for(let j of v.on)j.w+=((j.k===S[v.n]?1:0)-j.w)*(1-Math.exp(-t/.24)),h(j.k,j.w*x(d)*y*(o?.5:1));v.on=v.on.filter(j=>j.w>.004||j.k===S[v.n]);let P=(j,at)=>Math.sin(e*j+at)*.6+Math.sin(e*j*2.3+at*3)*.4,C=b?1:.55,m=this.lv=(this.lv||0)+((b?1:0)-(this.lv||0))*(1-Math.exp(-t/.5));h({browInnerUp:.07*P(.0011,1),browOuterUpLeft:.08*P(9e-4,2),browOuterUpRight:.08*P(83e-5,5),mouthSmileLeft:.06*m*P(7e-4,3),mouthSmileRight:.06*m*P(76e-5,7),cheekSquint:.05*m*P(6e-4,4)},C);let M=n.w*(du[n.e]??1)+(1-n.w)*(du[n.from]??1),E=(j,at)=>{let Y=np[j];Y&&(f[1]+=Y[0]*at,f[2]+=Y[1]*at)};E(n.e,n.w*d*1.6),n.from!==n.e&&E(n.from,(1-n.w)*d*1.6);for(let j of n.acc){let at=(e-j.t0)/j.dur,Y=pp[j.name],D=j.peak||1;if(Y){let xt=j.dur/1e3;h(Y[0],D*y*wr(at,Math.min(.45,Y[1]/xt),Math.min(.5,Y[2]/xt)))}let ct=ep[j.name]?.(at,D);if(ct){let xt=wr(at,.1,.3);if(ct.h)for(let N=0;N<3;N++)f[N]+=ct.h[N]*xt;u+=(ct.c||0)*xt}}let w=this.lip,R=e-this.voice.at<160,A=R?this.voice.v:0,I=fe((A-.05)*.5,0,.3),O=R?hi((this.voice.round-.5)/.45)*.85:0,U=(j,at,Y)=>j+(at-j)*(1-Math.exp(-t/Y));A>w.peak+.06?(w.rise||(w.rise=!0,w.want=Math.random()*2-1),w.peak=A):A<w.peak-.08&&(w.rise=!1,w.peak=A),w.j=U(w.j,I,I>w.j?.035:.06),w.r=U(w.r,O,.07),w.h=U(w.h,R&&this.voice.hum?1:0,.04),w.w=U(w.w,R?w.want:0,.07);let k=this.lips.at(xe.playing,e,t),W=k?k.on:0,L=this.say=U(this.say||0,k?k.on*k.talk:0,k&&k.on*k.talk>(this.say||0)?.04:.16),z=1-W,B=k?k.shut*W:0,Z=k?k.tuck*W:0,it=w.j*z,yt=w.r,wt=fe((it+(k?k.jaw*W:0))/.3,0,1),St=fe(it/.05,0,1),Q=w.h*z,rt=Math.max(0,w.w)*(1-yt),vt=Math.max(0,-w.w),Ct=fe((it+(k?k.beat*W:0))/.3,0,1),Rt=this.fm||(this.fm={});for(let j in Rt)j in l||(l[j]=0);for(let j in l)if(/^(mouth|momo|jaw|cheek)/.test(j)){let at=Rt[j]=U(Rt[j]||0,l[j],.085);l[j]=at,Math.abs(at)<1e-4&&delete Rt[j]}let dt=1-Math.max(B,Z*.7),pt=k?fe((k.puc+k.fun)*1.3,0,1)*W:0;for(let j in l)Kv.test(j)?l[j]*=(1-.7*fe(it/.14,0,1))*(1-.85*L)*dt:/^mouth(Smile|Dimple)|^momoSmile/.test(j)&&(l[j]*=(1-.38*wt)*(1-.25*L)*(1-.55*pt)*(/Wide/.test(j)?dt:1));if(c.jaw*=(1-St)*(1-L),k){let j=k.jaw*W*(1-.3*Z)+c.jaw;c.jaw=0,l.mouthLowerDown=(l.mouthLowerDown||0)*(1-L),h({jawOpen:j,mouthClose:j*Math.max(B,.75*Z),mouthLowerDown:k.low*W*dt*(1-Z),mouthUpperUp:k.up*W*dt+.24*Z,mouthStretch:k.wide*.8*W*(1-.6*B),mouthFunnel:k.fun*W*dt,mouthPucker:k.puc*W*(1-.35*B),mouthPress:.2*B,mouthRollLower:.09*B+.5*Z,mouthRollUpper:.07*B,tongueOut:k.out*.36*W},1)}let mt=k?k.tip*W:0;if(mt>0||this.tipped){this.tipped=mt>0;for(let[j,[at,Y]]of this.tongue.entries())at.quaternion.copy(Y).multiply(this.tq.setFromAxisAngle(this.tx,Zv[j]*mt))}h({jawOpen:it*(1-.35*yt)*(1-Q)+c.jaw,mouthLowerDown:(.03+.1*wt)*St*(1-.7*yt),mouthUpperUp:(.06+.16*wt)*St*(1-.7*yt),mouthStretch:.26*rt*St,mouthFunnel:(.46*yt+.1*vt)*St,mouthPucker:(.5*yt+.12*vt)*St,mouthPress:.4*Q,mouthRollLower:.22*Q,mouthClose:0},1);let V=e/1e3;f[0]+=-2.2*(it+(k?k.beat*W:0))*M*2+(R?1.1*Math.sin(V*2.1)*Ct*M:0),f[1]+=1.6*Math.sin(V*1.3)*Ct,f[2]+=1.1*Math.sin(V*.9+1)*Ct,R&&(l.browInnerUp=(l.browInnerUp||0)+.16*fe((A-.5)*2,0,1)),h(s.face,1);for(let j=0;j<3;j++)f[j]+=s.head[j];if(s.state==="listening"&&h({browInnerUp:.16,browOuterUp:.16,mouthSmile:.14,eyeWide:.06},fe((e-s.since)/700,0,1)),this.lids){let j=(e-this.lids.t0)/this.lids.dur;j>1?this.lids=null:h({eyeBlink:this.lids.k,cheekSquint:.3*this.lids.k},wr(j,.22,.4))}if(this.touchKick){let j=this.touchKick,at=(e-j.t0)/900;if(at>1)this.touchKick=null;else{let Y=wr(at,.2,.5)*j.k;f[2]+=6*j.side*Y,f[1]+=3*j.side*Y,f[0]-=5*j.up*Y}}f[0]+=c.pitch,f[1]+=c.turn,f[2]+=c.tilt,this.H=(this.H||[0,0,0]).map((j,at)=>U(j,f[at],.075)),this.P=U(this.P||0,s.push||0,.12);let X={};for(let j in l)for(let at of this.keys(j))X[at]=(X[at]||0)+l[j];for(let j in X){let at=$v[j.replace(/(Left|Right)$/,"")]??1,Y=X[j]/at;X[j]=at*Math.max(0,Y<.86?Y:1-.14*Math.exp(-(Y-.86)/.3))}let K=this.eye||(this.eye=new Xe),G=this.glance&&e<this.glance.until?this.glance:s.gaze?{x:s.gaze[0],y:s.gaze[1]}:null;i.extraFace=X,i.talk=Math.max(fe(it/.08,0,1)*.8,L*.95),i.shoes=this.wr.shoePose||{},i.eye=this.cam.getWorldPosition(K),i.look=[G?G.x:0,(G?G.y:0)-c.down+c.up],i.energy=(.85+.4*Ae[n.e][1])*(o?.6:1),i.extraTurn={neck1:this.H.map(j=>j*.25),neck2:this.H.map(j=>j*.25),head:this.H.map(j=>j*.5),spine4:[-.5*u+s.lean*.6+1.5*this.P,this.H[1]*.12,this.H[2]*.14],spine3:[s.lean*.4+.8*this.P,this.H[1]*.08,0]},i.update(t);let st=n.body;this.blush.value.set(fe(st.blush*.75+st.flush*.4+(n.e==="shy"||n.e==="love"?.12*d:0),0,.8),fe(st.redness*.5,0,.5)),this.holder.updateMatrixWorld(!0),this.shook(t),this.springs.update(t),this.nodes.update(t),this.face.update()}keys(t){let e=this.kn||(this.kn=new Map),n=e.get(t);return n||(n=this.names.has(t)?[t]:this.names.has(t+"Left")?[t+"Left",t+"Right"]:[],e.set(t,n),n.length||console.warn("Momo: no face key",t)),n}};xe.momo3d||(xe.momo3d=new xu);var rS=xe.momo3d;export{rS as default};
