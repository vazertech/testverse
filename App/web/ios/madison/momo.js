var Ku=0,xc=1,Zu=2;var Zr=1,ju=2,Wi=3,ti=0,ln=1,cn=2,ei=0,Qs=1,jr=2,vc=3,Mc=4,Ju=5;var us=100,$u=101,Qu=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,bc=204,Sc=205,af=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,Jo=0,$o=1,Qo=2,Os=3,ta=4,ea=5,na=6,ia=7,wc=0,gf=1,yf=2,vn=0,Tc=1,Ec=2,Ac=3,Rc=4,Cc=5,Pc=6,Ic=7,ac="attached",_f="detached",Lc=300,Xi=301,fs=302,tr=303,Ma=304,Jr=306,Tn=1e3,Fe=1001,Vi=1002,Pe=1003,ba=1004;var ds=1005;var ae=1006,er=1007;var dn=1008;var pn=1009,Nc=1010,Dc=1011,nr=1012,Sa=1013,zn=1014,qe=1015,Be=1016,wa=1017,Ta=1018,ir=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,ke=1023,Zn=1026,qi=1027,Ea=1028,Aa=1029,Yi=1030,Ra=1031;var Ca=1033,$r=33776,Qr=33777,to=33778,eo=33779,Pa=35840,Ia=35841,La=35842,Na=35843,Da=36196,Ua=37492,Fa=37496,Oa=37488,Ba=37489,no=37490,ka=37491,sr=37808,za=37809,Va=37810,Ha=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Ka=37817,Za=37818,ja=37819,Ja=37820,$a=37821,Qa=36492,tl=36494,el=36495,nl=36283,il=36284,io=36285,sl=36286;var ss=2300,rs=2301,Ko=2302,lc=2303,cc=2400,hc=2401,uc=2402,xf=2500;var kc=0,so=1,rr=2,vf=3200;var rl=0,Mf=1,Ri="",Ce="srgb",Ee="srgb-linear",Ar="linear",de="srgb";var Zo=7680;var bf=519,Sf=512,wf=513,Tf=514,ol=515,Ef=516,Af=517,al=518,Rf=519,zc=35044;var Vc="300 es",Fn=2e3,Bs=2001;function sp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function rp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cf(){let r=ks("canvas");return r.style.display="block",r}var uu={},zs=null;function Rr(...r){let t="THREE."+r.shift();zs?zs("log",t,...r):console.log(t,...r)}function Pf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function kt(...r){r=Pf(r);let t="THREE."+r.shift();if(zs)zs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Yt(...r){r=Pf(r);let t="THREE."+r.shift();if(zs)zs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function is(...r){let t=r.join(" ");t in uu||(uu[t]=!0,kt(...r))}function If(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Lf={[Jo]:$o,[Qo]:na,[ta]:ia,[Os]:ea,[$o]:Jo,[na]:Qo,[ia]:ta,[ea]:Os},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Tr=Math.PI/180,os=180/Math.PI;function On(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ie(r,t,e){return Math.max(t,Math.min(e,r))}function Hc(r,t){return(r%t+t)%t}function op(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function ap(r,t,e){return r!==t?(e-r)/(t-r):0}function Er(r,t,e){return(1-e)*r+e*t}function lp(r,t,e,n){return Er(r,t,1-Math.exp(-e*n))}function cp(r,t=1){return t-Math.abs(Hc(r,t*2)-t)}function hp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function up(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function fp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function dp(r,t){return r+Math.random()*(t-r)}function pp(r){return r*(.5-Math.random())}function mp(r){r!==void 0&&(fu=r);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gp(r){return r*Tr}function yp(r){return r*os}function _p(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function xp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function vp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mp(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),f=o((t+n)/2),u=s((t-n)/2),h=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*f,l*u,l*h,a*c);break;case"YZY":r.set(l*h,a*f,l*u,a*c);break;case"ZXZ":r.set(l*u,l*h,a*f,a*c);break;case"XZX":r.set(a*f,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*f,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*f,a*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Un(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var or={DEG2RAD:Tr,RAD2DEG:os,generateUUID:On,clamp:ie,euclideanModulo:Hc,mapLinear:op,inverseLerp:ap,lerp:Er,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:yp,isPowerOfTwo:_p,ceilPowerOfTwo:xp,floorPowerOfTwo:vp,setQuaternionFromProperEuler:Mp,normalize:pe,denormalize:Un},jt=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==g){let y=l*h+c*d+f*g+u*x;y<0&&(h=-h,d=-d,g=-g,x=-x,y=-y);let m=1-a;if(y<.9995){let v=Math.acos(y),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a}else{l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a;let v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-a*d,t[e+2]=c*g+f*d+a*h-l*u,t[e+3]=f*g-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(s/2),h=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-s*l,this._y=i*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=i+l*u+s*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new G,du=new ye,Jt=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],x=i[0],y=i[3],m=i[6],v=i[1],S=i[4],b=i[7],M=i[2],T=i[5],I=i[8];return s[0]=o*x+a*v+l*M,s[3]=o*y+a*S+l*T,s[6]=o*m+a*b+l*I,s[1]=c*x+f*v+u*M,s[4]=c*y+f*S+u*T,s[7]=c*m+f*b+u*I,s[2]=h*x+d*v+g*M,s[5]=h*y+d*S+g*T,s[8]=h*m+d*b+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*s*f+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,g=e*u+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Jt,pu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let r={enabled:!0,workingColorSpace:Ee,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===de&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ee]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:de,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),r}var ne=bp();function yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var bs,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=ks("canvas")),bs.width=t.width,bs.height=t.height;let i=bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sp=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=On(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(kl(i[o].image)):s.push(kl(i[o]))}else s=kl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function kl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var wp=0,zl=new G,Oe=class r extends jn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Fe,i=Fe,s=ae,o=dn,a=ke,l=pn,c=r.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=On(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Fe:t.x=t.x<0?0:1;break;case Vi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Fe:t.y=t.y<0?0:1;break;case Vi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Lc;Oe.DEFAULT_ANISOTROPY=1;var le=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],x=l[2],y=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-y)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+y)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(d+1)/2,M=(m+1)/2,T=(f+h)/4,I=(u+x)/4,p=(g+y)/4;return S>b&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=I/n):b>M?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=T/i,s=p/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=I/s,i=p/s),this.set(n,i,s,e),this}let v=Math.sqrt((y-g)*(y-g)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(y-g)/v,this.y=(u-x)/v,this.z=(h-f)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Oe(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Fe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hs=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Fe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y)}set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ss.setFromMatrixColumn(t,0).length(),s=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-h*u,e[8]=g*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=o*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ep)}lookAt(t,e,n){let i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Di.crossVectors(n,gn),Di.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Di.crossVectors(n,gn)),Di.normalize(),So.crossVectors(gn,Di),i[0]=Di.x,i[4]=So.x,i[8]=gn.x,i[1]=Di.y,i[5]=So.y,i[9]=gn.y,i[2]=Di.z,i[6]=So.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],x=n[6],y=n[10],m=n[14],v=n[3],S=n[7],b=n[11],M=n[15],T=i[0],I=i[4],p=i[8],_=i[12],E=i[1],w=i[5],A=i[9],C=i[13],P=i[2],N=i[6],U=i[10],B=i[14],H=i[3],D=i[7],F=i[11],k=i[15];return s[0]=o*T+a*E+l*P+c*H,s[4]=o*I+a*w+l*N+c*D,s[8]=o*p+a*A+l*U+c*F,s[12]=o*_+a*C+l*B+c*k,s[1]=f*T+u*E+h*P+d*H,s[5]=f*I+u*w+h*N+d*D,s[9]=f*p+u*A+h*U+d*F,s[13]=f*_+u*C+h*B+d*k,s[2]=g*T+x*E+y*P+m*H,s[6]=g*I+x*w+y*N+m*D,s[10]=g*p+x*A+y*U+m*F,s[14]=g*_+x*C+y*B+m*k,s[3]=v*T+S*E+b*P+M*H,s[7]=v*I+S*w+b*N+M*D,s[11]=v*p+S*A+b*U+M*F,s[15]=v*_+S*C+b*B+M*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],x=t[7],y=t[11],m=t[15],v=l*d-c*h,S=a*d-c*u,b=a*h-l*u,M=o*d-c*f,T=o*h-l*f,I=o*u-a*f;return e*(x*v-y*S+m*b)-n*(g*v-y*M+m*T)+i*(g*S-x*M+m*I)-s*(g*b-x*T+y*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(s*f-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],x=t[13],y=t[14],m=t[15],v=e*a-n*o,S=e*l-i*o,b=e*c-s*o,M=n*l-i*a,T=n*c-s*a,I=i*c-s*l,p=f*x-u*g,_=f*y-h*g,E=f*m-d*g,w=u*y-h*x,A=u*m-d*x,C=h*m-d*y,P=v*C-S*A+b*w+M*E-T*_+I*p;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(a*C-l*A+c*w)*N,t[1]=(i*A-n*C-s*w)*N,t[2]=(x*I-y*T+m*M)*N,t[3]=(h*T-u*I-d*M)*N,t[4]=(l*E-o*C-c*_)*N,t[5]=(e*C-i*E+s*_)*N,t[6]=(y*b-g*I-m*S)*N,t[7]=(f*I-h*b+d*S)*N,t[8]=(o*A-a*E+c*p)*N,t[9]=(n*E-e*A-s*p)*N,t[10]=(g*T-x*b+m*v)*N,t[11]=(u*b-f*T-d*v)*N,t[12]=(a*_-o*w-l*p)*N,t[13]=(e*w-n*_+i*p)*N,t[14]=(x*S-g*M-y*v)*N,t[15]=(f*M-u*S+h*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,g=s*u,x=o*f,y=o*u,m=a*u,v=l*c,S=l*f,b=l*u,M=n.x,T=n.y,I=n.z;return i[0]=(1-(x+m))*M,i[1]=(d+b)*M,i[2]=(g-S)*M,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(h+m))*T,i[6]=(y+v)*T,i[7]=0,i[8]=(g+S)*I,i[9]=(y-v)*I,i[10]=(1-(h+x))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Ss.set(i[0],i[1],i[2]).length(),a=Ss.set(i[4],i[5],i[6]).length(),l=Ss.set(i[8],i[9],i[10]).length();s<0&&(o=-o),In.copy(this);let c=1/o,f=1/a,u=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=f,In.elements[5]*=f,In.elements[6]*=f,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Fn,l=!1){let c=this.elements,f=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Fn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Bs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Fn,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Fn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Bs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new G,In=new Wt,Tp=new G(0,0,0),Ep=new G(1,1,1),Di=new G,So=new G,gn=new G,gu=new Wt,yu=new ye,an=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,_u=new G,ws=new ye,hi=new Wt,wo=new G,yr=new G,Rp=new G,Cp=new ye,xu=new G(1,0,0),vu=new G(0,1,0),Mu=new G(0,0,1),bu={type:"added"},Pp={type:"removed"},Ts={type:"childadded",child:null},Vl={type:"childremoved",child:null},we=class r extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new G,e=new an,n=new ye,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Jt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(yr,wo,this.up):hi.lookAt(wo,yr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(hi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new G(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let y=e.getJointPose(x,n),m=this._getHandJoint(c,x);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},To={h:0,s:0,l:0};function Hl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Hc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Hl(o,s,t+1/3),this.g=Hl(o,s,t),this.b=Hl(o,s,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(s){s!==void 0&&parseFloat(s)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ne.workingToColorSpace(je.copy(this),t),Math.round(ie(je.r*255,0,255))*65536+Math.round(ie(je.g*255,0,255))*256+Math.round(ie(je.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(je.copy(this),e);let n=je.r,i=je.g,s=je.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ce){ne.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,i=je.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(To);let n=Er(Ui.h,To.h,e),i=Er(Ui.s,To.s,e),s=Er(Ui.l,To.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ht;Ht.NAMES=Nf;var as=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new G,ui=new G,Gl=new G,fi=new G,Es=new G,As=new G,Su=new G,Wl=new G,Xl=new G,ql=new G,Yl=new le,Kl=new le,Zl=new le,zi=class r{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ln.subVectors(t,e),i.cross(Ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ln.subVectors(i,e),ui.subVectors(n,e),Gl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ui),l=Ln.dot(Gl),c=ui.dot(ui),f=ui.dot(Gl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Yl.setScalar(0),Kl.setScalar(0),Zl.setScalar(0),Yl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Yl,s.x),o.addScaledVector(Kl,s.y),o.addScaledVector(Zl,s.z),o}static isFrontFacing(t,e,n,i){return Ln.subVectors(n,e),ui.subVectors(t,e),Ln.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Ln.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Es.subVectors(i,n),As.subVectors(s,n),Wl.subVectors(t,n);let l=Es.dot(Wl),c=As.dot(Wl);if(l<=0&&c<=0)return e.copy(n);Xl.subVectors(t,i);let f=Es.dot(Xl),u=As.dot(Xl);if(f>=0&&u<=f)return e.copy(i);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Es,o);ql.subVectors(t,s);let d=Es.dot(ql),g=As.dot(ql);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(As,a);let y=f*g-d*u;if(y<=0&&u-f>=0&&d-g>=0)return Su.subVectors(s,i),a=(u-f)/(u-f+(d-g)),e.copy(i).addScaledVector(Su,a);let m=1/(y+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Ao.subVectors(this.max,_r),Rs.subVectors(t.a,_r),Cs.subVectors(t.b,_r),Ps.subVectors(t.c,_r),Fi.subVectors(Cs,Rs),Oi.subVectors(Ps,Cs),Qi.subVectors(Rs,Ps);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-Qi.z,Qi.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,Qi.z,0,-Qi.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-Qi.y,Qi.x,0];return!jl(e,Rs,Cs,Ps,Ao)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,Rs,Cs,Ps,Ao))?!1:(Ro.crossVectors(Fi,Oi),e=[Ro.x,Ro.y,Ro.z],jl(e,Rs,Cs,Ps,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new G,new G,new G,new G,new G,new G,new G,new G],Nn=new G,Eo=new xn,Rs=new G,Cs=new G,Ps=new G,Fi=new G,Oi=new G,Qi=new G,_r=new G,Ao=new G,Ro=new G,ts=new G;function jl(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ts.fromArray(r,s);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),f=n.dot(ts);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var gi=Lp();function Lp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Np(r){Math.abs(r)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),r=ie(r,-65504,65504),gi.floatView[0]=r;let t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function Dp(r){let t=r>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(r&1023)]+gi.exponentTable[t],gi.floatView[0]}var Jn=class{static toHalfFloat(t){return Np(t)}static fromHalfFloat(t){return Dp(t)}},De=new G,Co=new jt,Up=0,ge=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ir=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fp=new xn,xr=new G,Jl=new G,hn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Jl)),this.expandByPoint(xr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Op=0,wn=new Wt,$l=new we,Is=new G,yn=new xn,vr=new xn,Ge=new G,$e=class r extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,vr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,vr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(vr.min),yn.expandByPoint(vr.max))}yn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ge.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),Ge.add(Is)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let p=0;p<n.count;p++)a[p]=new G,l[p]=new G;let c=new G,f=new G,u=new G,h=new jt,d=new jt,g=new jt,x=new G,y=new G;function m(p,_,E){c.fromBufferAttribute(n,p),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),h.fromBufferAttribute(s,p),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,E),f.sub(c),u.sub(c),d.sub(h),g.sub(h);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),y.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(w),a[p].add(x),a[_].add(x),a[E].add(x),l[p].add(y),l[_].add(y),l[E].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let p=0,_=v.length;p<_;++p){let E=v[p],w=E.start,A=E.count;for(let C=w,P=w+A;C<P;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new G,b=new G,M=new G,T=new G;function I(p){M.fromBufferAttribute(i,p),T.copy(M);let _=a[p];S.copy(_),S.sub(M.multiplyScalar(M.dot(_))).normalize(),b.crossVectors(T,_);let w=b.dot(l[p])<0?-1:1;o.setXYZW(p,S.x,S.y,S.z,w)}for(let p=0,_=v.length;p<_;++p){let E=v[p],w=E.start,A=E.count;for(let C=w,P=w+A;C<P;C+=3)I(t.getX(C+0)),I(t.getX(C+1)),I(t.getX(C+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new G,s=new G,o=new G,a=new G,l=new G,c=new G,f=new G,u=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),y=t.getX(h+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,g=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let m=0;m<f;m++)h[g++]=c[d++]}return new ge(h,f,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let s=t.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},rn=new G,Xs=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ql=new G,Bp=new G,kp=new Jt,Dn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ql.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(Ql).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,un=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=On(),this.name="",this.type="Material",this.blending=Qs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new G,tc=new G,Po=new G,Io=new G,_i=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){tc.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Io.copy(this.origin).sub(tc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),f=Math.abs(1-o*o),u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=s*f,u>=0)if(h>=-g)if(h<=g){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(tc).addScaledVector(Po,h),d}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,y=e.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,b=Math.abs(l),M=Math.abs(c),T=Math.abs(f),I,p,_,E,w,A,C,P,N,U,B,H;if(b>=M&&b>=T?(_=l,A=u,N=g,H=m,l>=0?(I=c,p=f,E=h,w=d,C=x,P=y,U=v,B=S):(I=f,p=c,E=d,w=h,C=y,P=x,U=S,B=v)):M>=T?(_=c,A=h,N=x,H=v,c>=0?(I=f,p=l,E=d,w=u,C=y,P=g,U=S,B=m):(I=l,p=f,E=u,w=d,C=g,P=y,U=m,B=S)):(_=f,A=d,N=y,H=S,f>=0?(I=l,p=c,E=u,w=h,C=g,P=x,U=m,B=v):(I=c,p=l,E=h,w=u,C=x,P=g,U=v,B=m)),_===0)return null;let D=I/_,F=p/_,k=1/_,Z=E-D*A,nt=w-F*A,dt=C-D*N,pt=P-F*N,mt=U-D*H,Y=B-F*H,X=mt*pt-Y*dt,st=Z*Y-nt*mt,ht=dt*nt-pt*Z;if(i){if(X<0||st<0||ht<0)return null}else if((X<0||st<0||ht<0)&&(X>0||st>0||ht>0))return null;let ft=X+st+ht;if(ft===0)return null;let gt=k*(X*A+st*N+ht*H);return(ft>0?gt<0:gt>0)?null:this.at(gt/ft,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Wt,es=new _i,Lo=new hn,Tu=new G,No=new G,Do=new G,Uo=new G,ec=new G,Fo=new G,Eu=new G,Oo=new G,Te=class extends we{constructor(t=new $e,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(ec.fromBufferAttribute(u,t),o?Fo.addScaledVector(ec,f):Fo.addScaledVector(ec.sub(e),f))}e.add(Fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),es.copy(t.ray).recast(t.near),!(Lo.containsPoint(es.origin)===!1&&(es.intersectSphere(Lo,Tu)===null||es.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(s).invert(),es.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],v=Math.max(y.start,d.start),S=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let b=v,M=S;b<M;b+=3){let T=a.getX(b),I=a.getX(b+1),p=a.getX(b+2);i=Bo(this,m,t,n,c,f,u,T,I,p),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let v=a.getX(y),S=a.getX(y+1),b=a.getX(y+2);i=Bo(this,o,t,n,c,f,u,v,S,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],v=Math.max(y.start,d.start),S=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let b=v,M=S;b<M;b+=3){let T=b,I=b+1,p=b+2;i=Bo(this,m,t,n,c,f,u,T,I,p),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let v=y,S=y+1,b=y+2;i=Bo(this,o,t,n,c,f,u,v,S,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function Vp(r,t,e,n,i,s,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ti,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:r}}function Bo(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,No),r.getVertexPosition(l,Do),r.getVertexPosition(c,Uo);let f=Vp(r,t,e,n,No,Do,Uo,Eu);if(f){let u=new G;zi.getBarycoord(Eu,No,Do,Uo,u),i&&(f.uv=zi.getInterpolatedAttribute(i,a,l,c,u,new jt)),s&&(f.uv1=zi.getInterpolatedAttribute(s,a,l,c,u,new jt)),o&&(f.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new G,materialIndex:0};zi.getNormal(No,Do,Uo,h.normal),f.face=h,f.barycoord=u}return f}var Mr=new le,Au=new le,Ru=new le,Hp=new le,Cu=new Wt,ko=new G,nc=new hn,Pu=new Wt,ic=new _i,Nr=class extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ac,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(i),t.ray.intersectsSphere(nc)!==!1&&(Pu.copy(i).invert(),ic.copy(t.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ic)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Au.fromBufferAttribute(i.attributes.skinIndex,t),Ru.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Mr.copy(e),e.set(0,0,0,0)):(Mr.set(...e,1),e.set(0,0,0)),Mr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Ru.getComponent(s);if(o!==0){let a=Au.getComponent(s);Cu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Hp.copy(Mr).applyMatrix4(Cu),o)}}return e.isVector4&&(e.w=Mr.w),e.applyMatrix4(this.bindMatrixInverse)}},qs=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends Oe{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Pe,f=Pe,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Iu=new Wt,Gp=new Wt,ls=class r{constructor(t=[],e=[]){this.uuid=On(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Gp;Iu.multiplyMatrices(a,e[s]),Iu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new En(e,t,t,ke,qe);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(kt("Skeleton: No bone found with UUID:",s),o=new qs),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},xi=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Wt,Lu=new Wt,zo=[],Nu=new xn,Wp=new Wt,br=new Te,Sr=new hn,Dr=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Nu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Sr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ls),Lu.multiplyMatrices(n,Ls),br.matrixWorld=Lu,br.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){let l=zo[o];l.instanceId=s,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Ea,qe));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ns=new hn,Xp=new jt(.5,.5),Vo=new G,Ys=class{constructor(t=new Dn,e=new Dn,n=new Dn,i=new Dn,s=new Dn,o=new Dn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],g=s[8],x=s[9],y=s[10],m=s[11],v=s[12],S=s[13],b=s[14],M=s[15];if(i[0].setComponents(c-o,d-f,m-g,M-v).normalize(),i[1].setComponents(c+o,d+f,m+g,M+v).normalize(),i[2].setComponents(c+a,d+u,m+x,M+S).normalize(),i[3].setComponents(c-a,d-u,m-x,M-S).normalize(),n)i[4].setComponents(l,h,y,b).normalize(),i[5].setComponents(c-l,d-h,m-y,M-b).normalize();else if(i[4].setComponents(c-l,d-h,m-y,M-b).normalize(),e===Fn)i[5].setComponents(c+l,d+h,m+y,M+b).normalize();else if(e===Bs)i[5].setComponents(l,h,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Xp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Vo.x=i.normal.x>0?t.max.x:t.min.x,Vo.y=i.normal.y>0?t.max.y:t.min.y,Vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oa=new G,aa=new G,Du=new Wt,wr=new _i,Ho=new hn,sc=new G,Uu=new G,cs=class extends we{constructor(t=new $e,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)oa.fromBufferAttribute(e,i-1),aa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oa.distanceTo(aa);t.setAttribute("lineDistance",new on(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=s,t.ray.intersectsSphere(Ho)===!1)return;Du.copy(i).invert(),wr.copy(t.ray).applyMatrix4(Du);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=f.getX(x),v=f.getX(x+1),S=Go(this,t,wr,l,m,v,x);S&&e.push(S)}if(this.isLineLoop){let x=f.getX(g-1),y=f.getX(d),m=Go(this,t,wr,l,x,y,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=Go(this,t,wr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Go(this,t,wr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Go(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(oa.fromBufferAttribute(a,i),aa.fromBufferAttribute(a,s),e.distanceSqToSegment(oa,aa,sc,Uu)>n)return;sc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(sc);if(!(c<t.near||c>t.far))return{distance:c,point:Uu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Fu=new G,Ou=new G,Ur=class extends cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Fu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fu.distanceTo(Ou);t.setAttribute("lineDistance",new on(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends cs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zs=class extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new Wt,fc=new _i,Wo=new hn,Xo=new G,Or=class extends we{constructor(t=new $e,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;Bu.copy(i).invert(),fc.copy(t.ray).applyMatrix4(Bu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,x=d;g<x;g++){let y=c.getX(g);Xo.fromBufferAttribute(u,y),ku(Xo,y,l,i,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,x=d;g<x;g++)Xo.fromBufferAttribute(u,g),ku(Xo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ku(r,t,e,n,i,s,o){let a=fc.distanceSqToPoint(r);if(a<e){let l=new G;fc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Br=class extends Oe{constructor(t,e,n,i,s,o,a,l,c,f,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var kr=class extends Oe{constructor(t=[],e=Xi,n,i,s,o,a,l,c,f){super(t,e,n,i,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends Oe{constructor(t,e,n=zn,i,s,o,a=Pe,l=Pe,c,f=Zn,u=1){if(f!==Zn&&f!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Hi{constructor(t,e=zn,n=Xi,i,s,o=Pe,a=Pe,l,c=Zn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},js=class r extends $e{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(u,2));function g(x,y,m,v,S,b,M,T,I,p,_){let E=b/I,w=M/p,A=b/2,C=M/2,P=T/2,N=I+1,U=p+1,B=0,H=0,D=new G;for(let F=0;F<U;F++){let k=F*w-C;for(let Z=0;Z<N;Z++){let nt=Z*E-A;D[x]=nt*v,D[y]=k*S,D[m]=P,c.push(D.x,D.y,D.z),D[x]=0,D[y]=0,D[m]=T>0?1:-1,f.push(D.x,D.y,D.z),u.push(Z/I),u.push(1-F/p),B+=1}}for(let F=0;F<p;F++)for(let k=0;k<I;k++){let Z=h+k+N*F,nt=h+k+N*(F+1),dt=h+(k+1)+N*(F+1),pt=h+(k+1)+N*F;l.push(Z,nt,pt),l.push(nt,dt,pt),H+=6}a.addGroup(d,H,_),d+=H,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class r extends $e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=t/a,h=e/l,d=[],g=[],x=[],y=[];for(let m=0;m<f;m++){let v=m*h-o;for(let S=0;S<c;S++){let b=S*u-s;g.push(b,-v,0),x.push(0,0,1),y.push(S/a),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,b=v+c*(m+1),M=v+1+c*(m+1),T=v+1+c*m;d.push(S,b,T),d.push(b,M,T)}this.setIndex(d),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function ps(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(zu(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(zu(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(r){let t={};for(let e=0;e<r.length;e++){let n=ps(r[e]);for(let i in n)t[i]=n[i]}return t}function zu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function qp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Gc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Df={clone:ps,merge:Qe},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends Mi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ha=class extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ki(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function jo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Zp(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Vu(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function jp(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var $n=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends $n{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hc:s=t,a=2*e-n;break;case uc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:o=t,l=2*n-e;break;case uc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,y=x*g,m=-h*y+2*h*x-h*g,v=(1+h)*y+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-d)*y+(1.5+d)*x+.5*g,b=d*y-d*x;for(let M=0;M!==a;++M)s[M]=m*o[f+M]+v*o[c+M]+S*o[l+M]+b*o[u+M];return s}},da=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},pa=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends $n{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-e)/(i-e),x=1-g;for(let y=0;y!==a;++y)s[y]=o[c+y]*x+o[l+y]*g;return s}let h=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],y=o[l+g],m=d*h+g*2,v=u[m],S=u[m+1],b=t*h+g*2,M=f[b],T=f[b+1],I=$p(n,e,v,M,i);s[g]=Uf(I,x,S,T,y)}return s}};function Uf(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Jp(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function $p(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Uf(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Jp(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ki(e,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ki(t.times,Array),values:ki(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),jo(t.settings)&&(n.settings={inTangents:ki(t.settings.inTangents,Array),outTangents:ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ss:e=this.InterpolantFactoryMethodDiscrete;break;case rs:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;jo(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&rp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ko,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[h+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,jo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hu(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=rs;var bi=class extends fn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ss;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Vr.prototype.ValueTypeName="color";var Si=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Si.prototype.ValueTypeName="number";var ga=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)ye.slerpFlat(s,0,o,c-a,o,c,l);return s}},wi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ss;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Gi.prototype.ValueTypeName="vector";var Hr=class{constructor(t="",e=-1,n=[],i=xf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=On(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(tm(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let f=Zp(l);l=Vu(l,1,f),c=Vu(c,1,f),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(s);if(f&&f.length>1){let u=f[1],h=i[u];h||(i[u]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Qp(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Vr;case"quaternion":return wi;case"bool":case"boolean":return bi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function tm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Qp(r.type);if(r.times===void 0){let n=[],i=[];jp(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),jo(r.settings)&&(e.settings={inTangents:ki(r.settings.inTangents,Float32Array),outTangents:ki(r.settings.outTangents,Float32Array)}),e}var Kn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Gu(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Gu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Gu(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ya=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new ya,kn=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},dc=class extends Error{constructor(t,e){super(t),this.response=e}},hs=class extends kn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Kn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(mi[t]!==void 0){mi[t].push({onLoad:e,onProgress:n,onError:i});return}mi[t]=[],mi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=mi[t],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,y=new ReadableStream({start(m){v();function v(){u.read().then(({done:S,value:b})=>{if(S)m.close();else{x+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,I=f.length;T<I;T++){let p=f[T];p.onProgress&&p.onProgress(M)}m.enqueue(b),v()}},S=>{m.error(S)})}}});return new Response(y)}else throw new dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(`file:${t}`,c);let f=mi[t];delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=mi[t];if(f===void 0)throw this.manager.itemError(t),c;delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=new WeakMap,_a=class extends kn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Ns.get(o);u===void 0&&(u=[],Ns.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=ks("img");function l(){f(),e&&e(this);let u=Ns.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Ns.delete(this),s.manager.itemEnd(t)}function c(u){f(),i&&i(u),Kn.remove(`image:${t}`);let h=Ns.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(u)}Ns.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Gr=class extends kn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new En,a=new hs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(f){i!==void 0?i(f):Yt(f);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new En;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Fe,t.wrapT=e.wrapT!==void 0?e.wrapT:Fe,t.magFilter=e.magFilter!==void 0?e.magFilter:ae,t.minFilter=e.minFilter!==void 0?e.minFilter:ae,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=dn),e.mipmapCount===1&&(t.minFilter=ae),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Wr=class extends kn{constructor(t){super(t)}load(t,e,n,i){let s=new Oe,o=new _a(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Js=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var rc=new Wt,Wu=new G,Xu=new G,$s=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qo=new G,Yo=new ye,Yn=new G,Xr=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,Yo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qo,Yo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new G,qu=new jt,Yu=new jt,Ue=class extends Xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pc=class extends $s{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},qr=class extends Js{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mc=class extends $s{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends Js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qn=class extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends $s{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var oc=new WeakMap,Kr=class extends kn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{oc.has(o)===!0?(i&&i(oc.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),oc.set(l,c),Kn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Kn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ds=-90,Us=1,xa=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ue(Ds,Us,t,e);i.layers=this.layers,this.add(i);let s=new Ue(Ds,Us,t,e);s.layers=this.layers,this.add(s);let o=new Ue(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Ds,Us,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wc="\\[\\]\\.:\\/",em=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",nm="[^"+Wc.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Xc),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],yc=class{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=yc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var _c=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function qc(r,t,e,n){let i=cm(n);switch(e){case Oc:return r*t;case Ea:return r*t/i.components*i.byteLength;case Aa:return r*t/i.components*i.byteLength;case Yi:return r*t*2/i.components*i.byteLength;case Ra:return r*t*2/i.components*i.byteLength;case Bc:return r*t*3/i.components*i.byteLength;case ke:return r*t*4/i.components*i.byteLength;case Ca:return r*t*4/i.components*i.byteLength;case $r:case Qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Na:return Math.max(r,16)*Math.max(t,8)/4;case Pa:case La:return Math.max(r,8)*Math.max(t,8)/2;case Da:case Ua:case Oa:case Ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Fa:case no:case ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Qa:case tl:case el:return Math.ceil(r/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(r/4)*Math.ceil(t/4)*8;case io:case sl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(r){switch(r){case pn:case Nc:return{byteLength:1,components:1};case nr:case Dc:case Be:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case zn:case Sa:case qe:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function sd(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function um(r){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,k0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Nm,color_vertex:Dm,common:Um,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Km,fog_vertex:Zm,fog_pars_vertex:jm,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:_g,map_fragment:xg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:bg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Tg,morphcolor_vertex:Eg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Ng,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:zg,packing:Vg,premultiplied_alpha_fragment:Hg,project_vertex:Gg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Zg,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:$g,skinning_pars_vertex:Qg,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:o0,transmission_pars_fragment:a0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:y0,depth_vert:_0,depth_frag:x0,distance_vert:v0,distance_frag:M0,equirect_vert:b0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:N0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:k0,points_vert:z0,points_frag:V0,shadow_vert:H0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},Et={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ii={basic:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Qe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Qe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Qe([Et.points,Et.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Qe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Qe([Et.common,Et.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Qe([Et.sprite,Et.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Qe([Et.common,Et.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Qe([Et.lights,Et.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ii.physical={uniforms:Qe([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var ll={r:0,b:0,g:0},q0=new Wt,rd=new Jt;rd.set(-1,0,0,0,1,0,0,0,1);function Y0(r,t,e,n,i,s){let o=new Ht(0),a=i===!0?0:1,l,c,f=null,u=0,h=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let b=v.backgroundBlurriness>0;S=t.get(S,b)}return S}function g(v){let S=!1,b=d(v);b===null?y(o,a):b&&b.isColor&&(y(b,1),S=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,S){let b=d(S);b&&(b.isCubeTexture||b.mapping===Jr)?(c===void 0&&(c=new Te(new js(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ps(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,(f!==b||u!==b.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Te(new vi(2,2),new We({name:"BackgroundMaterial",uniforms:ps(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function y(v,S){v.getRGB(ll,Gc(r)),e.buffers.color.setClear(ll.r,ll.g,ll.b,S,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,y(o,a)},render:g,addToRenderList:x,dispose:m}}function K0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(w,A,C,P,N){let U=!1,B=u(w,P,C,A);s!==B&&(s=B,c(s.object)),U=d(w,P,C,N),U&&g(w,P,C,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(w,A,C,P),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function f(w){return r.deleteVertexArray(w)}function u(w,A,C,P){let N=P.wireframe===!0,U=n[A.id];U===void 0&&(U={},n[A.id]=U);let B=w.isInstancedMesh===!0?w.id:0,H=U[B];H===void 0&&(H={},U[B]=H);let D=H[C.id];D===void 0&&(D={},H[C.id]=D);let F=D[N];return F===void 0&&(F=h(l()),D[N]=F),F}function h(w){let A=[],C=[],P=[];for(let N=0;N<e;N++)A[N]=0,C[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,A,C,P){let N=s.attributes,U=A.attributes,B=0,H=C.getAttributes();for(let D in H)if(H[D].location>=0){let k=N[D],Z=U[D];if(Z===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),k===void 0||k.attribute!==Z||Z&&k.data!==Z.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function g(w,A,C,P){let N={},U=A.attributes,B=0,H=C.getAttributes();for(let D in H)if(H[D].location>=0){let k=U[D];k===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));let Z={};Z.attribute=k,k&&k.data&&(Z.data=k.data),N[D]=Z,B++}s.attributes=N,s.attributesNum=B,s.index=P}function x(){let w=s.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function y(w){m(w,0)}function m(w,A){let C=s.newAttributes,P=s.enabledAttributes,N=s.attributeDivisors;C[w]=1,P[w]===0&&(r.enableVertexAttribArray(w),P[w]=1),N[w]!==A&&(r.vertexAttribDivisor(w,A),N[w]=A)}function v(){let w=s.newAttributes,A=s.enabledAttributes;for(let C=0,P=A.length;C<P;C++)A[C]!==w[C]&&(r.disableVertexAttribArray(C),A[C]=0)}function S(w,A,C,P,N,U,B){B===!0?r.vertexAttribIPointer(w,A,C,N,U):r.vertexAttribPointer(w,A,C,P,N,U)}function b(w,A,C,P){x();let N=P.attributes,U=C.getAttributes(),B=A.defaultAttributeValues;for(let H in U){let D=U[H];if(D.location>=0){let F=N[H];if(F===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),F!==void 0){let k=F.normalized,Z=F.itemSize,nt=t.get(F);if(nt===void 0)continue;let dt=nt.buffer,pt=nt.type,mt=nt.bytesPerElement,Y=pt===r.INT||pt===r.UNSIGNED_INT||F.gpuType===Sa;if(F.isInterleavedBufferAttribute){let X=F.data,st=X.stride,ht=F.offset;if(X.isInstancedInterleavedBuffer){for(let ft=0;ft<D.locationSize;ft++)m(D.location+ft,X.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ft=0;ft<D.locationSize;ft++)y(D.location+ft);r.bindBuffer(r.ARRAY_BUFFER,dt);for(let ft=0;ft<D.locationSize;ft++)S(D.location+ft,Z/D.locationSize,pt,k,st*mt,(ht+Z/D.locationSize*ft)*mt,Y)}else{if(F.isInstancedBufferAttribute){for(let X=0;X<D.locationSize;X++)m(D.location+X,F.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let X=0;X<D.locationSize;X++)y(D.location+X);r.bindBuffer(r.ARRAY_BUFFER,dt);for(let X=0;X<D.locationSize;X++)S(D.location+X,Z/D.locationSize,pt,k,Z*mt,Z/D.locationSize*X*mt,Y)}}else if(B!==void 0){let k=B[H];if(k!==void 0)switch(k.length){case 2:r.vertexAttrib2fv(D.location,k);break;case 3:r.vertexAttrib3fv(D.location,k);break;case 4:r.vertexAttrib4fv(D.location,k);break;default:r.vertexAttrib1fv(D.location,k)}}}}v()}function M(){_();for(let w in n){let A=n[w];for(let C in A){let P=A[C];for(let N in P){let U=P[N];for(let B in U)f(U[B].object),delete U[B];delete P[N]}}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let C in A){let P=A[C];for(let N in P){let U=P[N];for(let B in U)f(U[B].object),delete U[B];delete P[N]}}delete n[w.id]}function I(w){for(let A in n){let C=n[A];for(let P in C){let N=C[P];if(N[w.id]===void 0)continue;let U=N[w.id];for(let B in U)f(U[B].object),delete U[B];delete N[w.id]}}}function p(w){for(let A in n){let C=n[A],P=w.isInstancedMesh===!0?w.id:0,N=C[P];if(N!==void 0){for(let U in N){let B=N[U];for(let H in B)f(B[H].object),delete B[H];delete N[U]}delete C[P],Object.keys(C).length===0&&delete n[A]}}}function _(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:p,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:y,disableUnusedAttributes:v}}function Z0(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(r.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function j0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==ke&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let p=I===Be&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pn&&I!==qe&&!p&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(kt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:M,samples:T}}function J0(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Dn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,x=u.clipIntersection,y=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!y)s?f(null):c();else{let v=s?0:n,S=v*4,b=m.clippingState||null;l.value=b,b=f(g,h,S,d);for(let M=0;M!==S;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,g){let x=u!==null?u.length:0,y=null;if(x!==0){if(y=l.value,g!==!0||y===null){let m=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(y===null||y.length<m)&&(y=new Float32Array(m));for(let S=0,b=d;S!==x;++S,b+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(y,b),y[b+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,y}}var lr=4,$0=6,Q0=20,ty=256,ro=new Qn,Of=new Ht,Yc=null,Kc=0,Zc=0,jc=!1,ey=new G,ms=new G,hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=ey}=s;Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Yc,Kc,Zc),this._renderer.xr.enabled=jc,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:Be,format:ke,colorSpace:Ee,depthBuffer:!1},i=Bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ny(s)),this._blurMaterial=sy(s,t,e),this._ggxMaterial=iy(s,t,e)}return i}_compileMaterial(t){let e=new Te(new $e,t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,i,s){let l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Of),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Te(new js,new Bn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,y=x.material,m=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,m=!0):(y.color.copy(Of),m=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[S],s.y,s.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[S]));let M=this._cubeSize;ar(i,b*M,S>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Xi||t.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=c*1.25,d=u*h,{_lodMax:g}=this,x=this._sizeLods[n],y=3*x*(n>g-lr?n-g+lr:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,ar(s,y,m,3*x,2*x),i.setRenderTarget(s),i.render(a,ro),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ar(t,y,m,3*x,2*x),i.setRenderTarget(t),i.render(a,ro)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,o=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,o),this._blurPass(s,t,n,n,o)}_blurPass(t,e,n,i,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[i];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let f=this._sizeLods[i],u=3*f*(i>this._lodMax-lr?i-this._lodMax+lr:0),h=4*(this._cubeSize-f);ar(e,u,h,3*f,2*f),o.setRenderTarget(e),o.render(l,ro)}};function ny(r){let t=[],e=[],n=r,i=r-lr+1+$0;for(let s=0;s<i;s++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,d=3,g=new Float32Array(d*h*u),x=new Float32Array(d*h*u);for(let m=0;m<u;m++){let v=m%3*2/3-1,S=m>2?0:-1,b=[v,S,0,v+2/3,S,0,v+2/3,S+1,0,v,S,0,v+2/3,S+1,0,v,S+1,0];g.set(b,d*h*m);for(let M=0;M<h;M++){let T=f[M*2]*2-1,I=f[M*2+1]*2-1;m===0?ms.set(1,I,T):m===1?ms.set(-T,1,-I):m===2?ms.set(-T,I,1):m===3?ms.set(-1,I,-T):m===4?ms.set(-T,-1,I):ms.set(T,I,-1),ms.toArray(x,(m*h+M)*d)}}let y=new $e;y.setAttribute("position",new ge(g,d)),y.setAttribute("outputDirection",new ge(x,d)),e.push(new Te(y,null)),n>lr&&n--}return{lodMeshes:e,sizeLods:t}}function Bf(r,t,e){let n=new Je(r,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function iy(r,t,e){return new We({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ty,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function sy(r,t,e){return new We({name:"SphericalGaussianBlur",defines:{SAMPLES:Q0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function kf(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zf(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function fl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hl=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new js(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ei});s.uniforms.tEquirect.value=e;let o=new Te(i,s),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=ae),new xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}};function ry(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===tr||d===Ma)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new hl(g.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let d=h.mapping,g=d===tr||d===Ma,x=d===Xi||d===fs;if(g||x){let y=e.get(h),m=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new hr(r)),y=g?n.fromEquirectangular(h,y):n.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),y.texture;if(y!==void 0)return y.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new hr(r)),y=g?n.fromEquirectangular(h):n.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),h.addEventListener("dispose",f),y.texture):null}}}return h}function a(h,d){return d===tr?h.mapping=Xi:d===Ma&&(h.mapping=fs),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function oy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&is("WebGLRenderer: "+n+" extension not supported."),i}}}function ay(r,t,e,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],r.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,g=u.attributes.position,x=0;if(g===void 0)return;if(d!==null){let v=d.array;x=d.version;for(let S=0,b=v.length;S<b;S+=3){let M=v[S+0],T=v[S+1],I=v[S+2];h.push(M,T,T,I,I,M)}}else{let v=g.array;x=g.version;for(let S=0,b=v.length/3-1;S<b;S+=3){let M=S+0,T=S+1,I=S+2;h.push(M,T,T,I,I,M)}}let y=new(g.count>=65535?Lr:Ir)(h,1);y.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,y)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function ly(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){r.drawElements(n,h,s,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(r.drawElementsInstanced(n,h,s,u*o,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let y=0;y<d;y++)x+=h[y];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function cy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hy(r,t,e){let n=new WeakMap,i=new le;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let E=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Uint16Array(b*M*4*u),I=Jn.toHalfFloat,p=new Cr(T,b,M,u);p.type=Be,p.onUpdate=()=>{p.image.data=null,p.onUpdate=null},p.needsUpdate=!0;let _=S*4;for(let w=0;w<u;w++){let A=y[w],C=m[w],P=v[w],N=b*M*4*w;for(let U=0;U<A.count;U++){let B=U*_;d===!0&&(i.fromBufferAttribute(A,U),T[N+B+0]=I(i.x),T[N+B+1]=I(i.y),T[N+B+2]=I(i.z),T[N+B+3]=I(0)),g===!0&&(i.fromBufferAttribute(C,U),T[N+B+4]=I(i.x),T[N+B+5]=I(i.y),T[N+B+6]=I(i.z),T[N+B+7]=I(0)),x===!0&&(i.fromBufferAttribute(P,U),T[N+B+8]=I(i.x),T[N+B+9]=I(i.y),T[N+B+10]=i.z,T[N+B+11]=P.itemSize===4?i.w:1)}}h={count:u,texture:p,size:new jt(b,M)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function uy(r,t,e,n,i){let s=new WeakMap;function o(c){let f=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var fy={[Tc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function dy(r,t,e,n,i,s){let o=new Je(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new $e;c.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new on([0,2,0,0,2,0],2));let f=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Te(c,f),h=new Qn(-1,1,1,-1,0,1),d=null,g=null,x=!1,y,m=null,v=[],S=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),l!==null&&l.setSize(b,M);for(let T=0;T<v.length;T++){let I=v[T];I.setSize&&I.setSize(b,M)}},this.setEffects=function(b){v=b,S=v.length>0&&v[0].isRenderPass===!0;let M=o.width,T=o.height;v.length>0&&a===null&&(a=new Je(M,T,{type:Be,depthBuffer:!1,stencilBuffer:!1}),l=new Je(M,T,{type:Be,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<v.length;I++){let p=v[I];p.setSize&&p.setSize(M,T)}},this.begin=function(b,M){if(x||b.toneMapping===vn&&v.length===0)return!1;if(m=M,M!==null){let T=M.width,I=M.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return S===!1&&b.setRenderTarget(o),y=b.toneMapping,b.toneMapping=vn,!0},this.hasRenderPass=function(){return S},this.end=function(b,M){b.toneMapping=y,x=!0;let T=o,I=a;for(let p=0;p<v.length;p++){let _=v[p];_.enabled!==!1&&(_.render(b,I,T,M),_.needsSwap!==!1&&(T=I,I=I===a?l:a))}if(d!==b.outputColorSpace||g!==b.toneMapping){d=b.outputColorSpace,g=b.toneMapping,f.defines={},ne.getTransfer(d)===de&&(f.defines.SRGB_TRANSFER="");let p=fy[g];p&&(f.defines[p]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(m),b.render(u,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var od=new Oe,Qc=new Hi(1,1),ad=new Cr,ld=new Hs,cd=new kr,Vf=[],Hf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function ur(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Vf[i];if(s===void 0&&(s=new Float32Array(i),Vf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ve(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function dl(r,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function py(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function my(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),Ve(e,t)}}function gy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),Ve(e,t)}}function yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),Ve(e,t)}}function _y(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;Xf.set(n),r.uniformMatrix2fv(this.addr,!1,Xf),Ve(e,n)}}function xy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;Wf.set(n),r.uniformMatrix3fv(this.addr,!1,Wf),Ve(e,n)}}function vy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;Gf.set(n),r.uniformMatrix4fv(this.addr,!1,Gf),Ve(e,n)}}function My(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function by(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),Ve(e,t)}}function Sy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),Ve(e,t)}}function wy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),Ve(e,t)}}function Ty(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ey(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),Ve(e,t)}}function Ay(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),Ve(e,t)}}function Ry(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),Ve(e,t)}}function Cy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Qc.compareFunction=e.isReversedDepthBuffer()?al:ol,s=Qc):s=od,e.setTexture2D(t||s,i)}function Py(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ld,i)}function Iy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cd,i)}function Ly(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ad,i)}function Ny(r){switch(r){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return yy;case 35674:return _y;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ey;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}function Dy(r,t){r.uniform1fv(this.addr,t)}function Uy(r,t){let e=ur(t,this.size,2);r.uniform2fv(this.addr,e)}function Fy(r,t){let e=ur(t,this.size,3);r.uniform3fv(this.addr,e)}function Oy(r,t){let e=ur(t,this.size,4);r.uniform4fv(this.addr,e)}function By(r,t){let e=ur(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ky(r,t){let e=ur(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function zy(r,t){let e=ur(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Vy(r,t){r.uniform1iv(this.addr,t)}function Hy(r,t){r.uniform2iv(this.addr,t)}function Gy(r,t){r.uniform3iv(this.addr,t)}function Wy(r,t){r.uniform4iv(this.addr,t)}function Xy(r,t){r.uniform1uiv(this.addr,t)}function qy(r,t){r.uniform2uiv(this.addr,t)}function Yy(r,t){r.uniform3uiv(this.addr,t)}function Ky(r,t){r.uniform4uiv(this.addr,t)}function Zy(r,t,e){let n=this.cache,i=t.length,s=dl(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Qc:o=od;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function jy(r,t,e){let n=this.cache,i=t.length,s=dl(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ld,s[o])}function Jy(r,t,e){let n=this.cache,i=t.length,s=dl(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||cd,s[o])}function $y(r,t,e){let n=this.cache,i=t.length,s=dl(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ad,s[o])}function Qy(r){switch(r){case 5126:return Dy;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return ky;case 35676:return zy;case 5124:case 35670:return Vy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return $y}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ny(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qy(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function qf(r,t){r.seq.push(t),r.map[t.id]=t}function t_(r,t,e){let n=r.name,i=n.length;for(Jc.lastIndex=0;;){let s=Jc.exec(n),o=Jc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qf(e,c===void 0?new th(a,r,t):new eh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new nh(a),qf(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);t_(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Yf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var e_=37297,n_=0;function i_(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kf=new Jt;function s_(r){ne._getMatrix(Kf,ne.workingColorSpace,r);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(r)){case Ar:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Zf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+i_(r.getShaderSource(t),a)}else return s}function r_(r,t){let e=s_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var o_={[Tc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function a_(r,t){let e=o_[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new G;function l_(){ne.getLuminanceCoefficients(cl);let r=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function h_(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u_(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ao(r){return r!==""}function jf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(r){return r.replace(f_,p_)}var d_=new Map;function p_(r,t){let e=$t[t];if(e===void 0){let n=d_.get(t);if(n!==void 0)e=$t[n],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ih(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(r){return r.replace(m_,g_)}function g_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var y_={[Zr]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function __(r){return y_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[Xi]:"ENVMAP_TYPE_CUBE",[fs]:"ENVMAP_TYPE_CUBE",[Jr]:"ENVMAP_TYPE_CUBE_UV"};function v_(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":x_[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var M_={[fs]:"ENVMAP_MODE_REFRACTION"};function b_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[wc]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function w_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":S_[r.combine]||"ENVMAP_BLENDING_NONE"}function T_(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E_(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=__(e),c=v_(e),f=b_(e),u=w_(e),h=T_(e),d=c_(e),g=h_(s),x=i.createProgram(),y,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(y=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?$t.tonemapping_pars_fragment:"",e.toneMapping!==vn?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=ih(o),o=jf(o,e),o=Jf(o,e),a=ih(a),a=jf(a,e),a=Jf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=v+y+o,b=v+m+a,M=Yf(i,i.VERTEX_SHADER,S),T=Yf(i,i.FRAGMENT_SHADER,b);i.attachShader(x,M),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(w){if(r.debug.checkShaderErrors){let A=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(T)||"",N=A.trim(),U=C.trim(),B=P.trim(),H=!0,D=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,T);else{let F=Zf(i,M,"vertex"),k=Zf(i,T,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+F+`
`+k)}else N!==""?kt("WebGLProgram: Program Info Log:",N):(U===""||B==="")&&(D=!1);D&&(w.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:y},fragmentShader:{log:B,prefix:m}})}i.deleteShader(M),i.deleteShader(T),p=new cr(i,x),_=u_(i,x)}let p;this.getUniforms=function(){return p===void 0&&I(this),p};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,e_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var A_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}};function R_(r){return r===Yi||r===no||r===io}function C_(r,t,e,n,i,s){let o=new Pr,a=new sh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,E,w,A,C){let P=w.fog,N=A.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||U,B),D=H&&H.mapping===Jr?H.image.height:null,F=d[p.type];p.precision!==null&&(h=n.getMaxPrecision(p.precision),h!==p.precision&&kt("WebGLProgram.getParameters:",p.precision,"not supported, using",h,"instead."));let k=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=k!==void 0?k.length:0,nt=0;N.morphAttributes.position!==void 0&&(nt=1),N.morphAttributes.normal!==void 0&&(nt=2),N.morphAttributes.color!==void 0&&(nt=3);let dt,pt,mt,Y;if(F){let ve=ii[F];dt=ve.vertexShader,pt=ve.fragmentShader}else{dt=p.vertexShader,pt=p.fragmentShader;let ve=a.getVertexShaderStage(p),ue=a.getFragmentShaderStage(p);a.update(p,ve,ue),mt=ve.id,Y=ue.id}let X=r.getRenderTarget(),st=r.state.buffers.depth.getReversed(),ht=A.isInstancedMesh===!0,ft=A.isBatchedMesh===!0,gt=!!p.map,ct=!!p.matcap,Rt=!!H,z=!!p.aoMap,Q=!!p.lightMap,tt=!!p.bumpMap&&p.wireframe===!1,lt=!!p.normalMap,yt=!!p.displacementMap,Lt=!!p.emissiveMap,Ct=!!p.metalnessMap,xt=!!p.roughnessMap,V=p.anisotropy>0,oe=p.clearcoat>0,Zt=p.dispersion>0,O=p.retroreflectivity>0,R=p.iridescence>0,K=p.sheen>0,$=p.transmission>0,it=V&&!!p.anisotropyMap,_t=oe&&!!p.clearcoatMap,vt=oe&&!!p.clearcoatNormalMap,rt=oe&&!!p.clearcoatRoughnessMap,at=R&&!!p.iridescenceMap,Mt=R&&!!p.iridescenceThicknessMap,zt=K&&!!p.sheenColorMap,Tt=K&&!!p.sheenRoughnessMap,bt=!!p.specularMap,Vt=!!p.specularColorMap,Xt=!!p.specularIntensityMap,Qt=$&&!!p.transmissionMap,q=$&&!!p.thicknessMap,St=!!p.gradientMap,ot=!!p.alphaMap,wt=p.alphaTest>0,It=!!p.alphaHash,ut=!!p.extensions,Gt=vn;p.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Gt=r.toneMapping);let Ot={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:dt,fragmentShader:pt,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:Y,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:h,batching:ft,batchingColor:ft&&A._colorsTexture!==null,instancing:ht,instancingColor:ht&&A.instanceColor!==null,instancingMorph:ht&&A.morphTexture!==null,outputColorSpace:X===null?r.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:gt,matcap:ct,envMap:Rt,envMapMode:Rt&&H.mapping,envMapCubeUVHeight:D,aoMap:z,lightMap:Q,bumpMap:tt,normalMap:lt,displacementMap:yt,emissiveMap:Lt,normalMapObjectSpace:lt&&p.normalMapType===Mf,normalMapTangentSpace:lt&&p.normalMapType===rl,packedNormalMap:lt&&p.normalMapType===rl&&R_(p.normalMap.format),metalnessMap:Ct,roughnessMap:xt,anisotropy:V,anisotropyMap:it,clearcoat:oe,clearcoatMap:_t,clearcoatNormalMap:vt,clearcoatRoughnessMap:rt,dispersion:Zt,retroreflection:O,iridescence:R,iridescenceMap:at,iridescenceThicknessMap:Mt,sheen:K,sheenColorMap:zt,sheenRoughnessMap:Tt,specularMap:bt,specularColorMap:Vt,specularIntensityMap:Xt,transmission:$,transmissionMap:Qt,thicknessMap:q,gradientMap:St,opaque:p.transparent===!1&&p.blending===Qs&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:It,combine:p.combine,mapUv:gt&&g(p.map.channel),aoMapUv:z&&g(p.aoMap.channel),lightMapUv:Q&&g(p.lightMap.channel),bumpMapUv:tt&&g(p.bumpMap.channel),normalMapUv:lt&&g(p.normalMap.channel),displacementMapUv:yt&&g(p.displacementMap.channel),emissiveMapUv:Lt&&g(p.emissiveMap.channel),metalnessMapUv:Ct&&g(p.metalnessMap.channel),roughnessMapUv:xt&&g(p.roughnessMap.channel),anisotropyMapUv:it&&g(p.anisotropyMap.channel),clearcoatMapUv:_t&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(p.sheenRoughnessMap.channel),specularMapUv:bt&&g(p.specularMap.channel),specularColorMapUv:Vt&&g(p.specularColorMap.channel),specularIntensityMapUv:Xt&&g(p.specularIntensityMap.channel),transmissionMapUv:Qt&&g(p.transmissionMap.channel),thicknessMapUv:q&&g(p.thicknessMap.channel),alphaMapUv:ot&&g(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||V),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(gt||ot),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&lt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:C.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gt,decodeVideoTexture:gt&&p.map.isVideoTexture===!0&&ne.getTransfer(p.map.colorSpace)===de,decodeVideoTextureEmissive:Lt&&p.emissiveMap.isVideoTexture===!0&&ne.getTransfer(p.emissiveMap.colorSpace)===de,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===cn,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ut&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&p.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)_.push(E),_.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(m(_,p),v(_,p),_.push(r.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapCubeUVHeight),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.morphAttributeCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbes),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function v(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function S(p){let _=d[p.type],E;if(_){let w=ii[_];E=Df.clone(w.uniforms)}else E=p.uniforms;return E}function b(p,_){let E=f.get(_);return E!==void 0?++E.usedTimes:(E=new E_(r,_,p,i),c.push(E),f.set(_,E)),E}function M(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function I(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:I}}function P_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function I_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function td(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ed(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,x,y,m){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},r[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=y,v.group=m),t++,v}function l(h,d,g,x,y,m,v){v.reversedDepth===!0&&(y=-y);let S=a(h,d,g,x,y,m);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):e.push(S)}function c(h,d,g,x,y,m){let v=a(h,d,g,x,y,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function f(h,d){e.length>1&&e.sort(h||I_),n.length>1&&n.sort(d||td),i.length>1&&i.sort(d||td)}function u(){for(let h=t,d=r.length;h<d;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:f}}function L_(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new ed,r.set(n,[o])):i>=s.length?(o=new ed,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function N_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ht};break;case"SpotLight":e={position:new G,direction:new G,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function D_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var U_=0;function F_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function O_(r){let t=new N_,e=D_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let i=new G,s=new Wt,o=new Wt;function a(c){let f=0,u=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,g=0,x=0,y=0,m=0,v=0,S=0,b=0,M=0,T=0,I=0,p=0,_=0,E=0;c.sort(F_);for(let A=0,C=c.length;A<C;A++){let P=c[A],N=P.color,U=P.intensity,B=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yi?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=N.r*U,u+=N.g*U,h+=N.b*U;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],U);E++}else if(P.isSunLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=H;let Z=F.getViewportCount();for(let nt=0;nt<Z;nt++)n.sunShadowMatrix[x+nt]=F.getMatrix(nt),n.sunShadowCascade[x+nt]=F._cascadeData[nt];x+=Z,g++}n.sun[d]=D,d++}else if(P.isDirectionalLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[y]=k,n.directionalShadowMap[y]=H,n.directionalShadowMatrix[y]=P.shadow.matrix,M++}n.directional[y]=D,y++}else if(P.isSpotLight){let D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(N).multiplyScalar(U),D.distance=B,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;let F=P.shadow;if(P.map&&(n.spotLightMap[p]=P.map,p++,F.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[v]=F.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=H,I++}v++}else if(P.isRectAreaLight){let D=t.get(P);D.color.copy(N).multiplyScalar(U),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=D,S++}else if(P.isPointLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=D,m++}else if(P.isHemisphereLight){let D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(U),D.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[b]=D,b++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let w=n.hash;(w.sunLength!==d||w.directionalLength!==y||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==S||w.hemiLength!==b||w.numSunShadows!==g||w.numDirectionalShadows!==M||w.numPointShadows!==T||w.numSpotShadows!==I||w.numSpotMaps!==p||w.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=y,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+p-_,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,w.sunLength=d,w.directionalLength=y,w.pointLength=m,w.spotLength=v,w.rectAreaLength=S,w.hemiLength=b,w.numSunShadows=g,w.numDirectionalShadows=M,w.numPointShadows=T,w.numSpotShadows=I,w.numSpotMaps=p,w.numLightProbes=E,n.version=U_++)}function l(c,f){let u=0,h=0,d=0,g=0,x=0,y=0,m=f.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let b=c[v];if(b.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function nd(r){let t=new O_(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function B_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new nd(r),t.set(i,[a])):s>=o.length?(a=new nd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,V_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],H_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],id=new Wt,oo=new G,$c=new G;function G_(r,t,e){let n=new Ys,i=new jt,s=new jt,o=new le,a=new ha,l=new ua,c={},f=e.maxTextureSize,u={[ti]:ln,[ln]:ti,[cn]:cn},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:k_,fragmentShader:z_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let m=this.type;this.render=function(T,I,p){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===ju&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let _=r.getRenderTarget(),E=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),A=r.state;A.setBlending(ei),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=m!==this.type;C&&I.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=T.length;P<N;P++){let U=T[P],B=U.shadow;if(B===void 0){kt("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let H=B.getFrameExtents();i.multiply(H),s.copy(B.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/H.x),i.x=s.x*H.x,B.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/H.y),i.y=s.y*H.y,B.mapSize.y=s.y));let D=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=D,B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wi){if(U.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Je(i.x,i.y,{format:Yi,type:Be,minFilter:ae,magFilter:ae,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Hi(i.x,i.y,qe),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe}else U.isPointLight?(B.map=new hl(i.x),B.map.depthTexture=new la(i.x,zn)):(B.map=new Je(i.x,i.y),B.map.depthTexture=new Hi(i.x,i.y,zn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Zn,this.type===Zr?(B.map.depthTexture.compareFunction=D?al:ol,B.map.depthTexture.minFilter=ae,B.map.depthTexture.magFilter=ae):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let F=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,p);for(let k=0;k<F;k++){let Z=B.getCamera(k);if(U.isPointLight){let nt=B.camera,dt=B.matrix,pt=U.distance||nt.far;pt!==nt.far&&(nt.far=pt,nt.updateProjectionMatrix()),oo.setFromMatrixPosition(U.matrixWorld),nt.position.copy(oo),$c.copy(nt.position),$c.add(V_[k]),nt.up.copy(H_[k]),nt.lookAt($c),nt.updateMatrixWorld(),dt.makeTranslation(-oo.x,-oo.y,-oo.z),id.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(id,nt.coordinateSystem,nt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,k),r.clear();else{k===0&&(r.setRenderTarget(B.map),r.clear());let nt=B.getViewport(k);o.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),A.viewport(o)}n=B.getFrustum(k),b(I,p,Z,U,this.type)}B.isPointLightShadow!==!0&&this.type===Wi&&v(B,p),B.needsUpdate=!1}m=this.type,y.needsUpdate=!1,r.setRenderTarget(_,E,w)};function v(T,I){let p=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(i.x,i.y,{format:Yi,type:Be}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(I,null,p,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(I,null,p,d,x,null)}function S(T,I,p,_){let E=null,w=p.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)E=w;else if(E=p.isPointLight===!0?l:a,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let A=E.uuid,C=I.uuid,P=c[A];P===void 0&&(P={},c[A]=P);let N=P[C];N===void 0&&(N=E.clone(),P[C]=N,I.addEventListener("dispose",M)),E=N}if(E.visible=I.visible,E.wireframe=I.wireframe,_===Wi?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:u[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,p.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let A=r.properties.get(E);A.light=p}return E}function b(T,I,p,_,E){if(T.visible===!1)return;if(T.layers.test(I.layers)&&T.layers.test(p.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Wi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,T.matrixWorld);let C=t.update(T),P=T.material;if(Array.isArray(P)){let N=C.groups;for(let U=0,B=N.length;U<B;U++){let H=N[U],D=P[H.materialIndex];if(D&&D.visible){let F=S(T,D,_,E);T.onBeforeShadow(r,T,I,p,C,F,H),r.renderBufferDirect(p,null,C,F,T,H),T.onAfterShadow(r,T,I,p,C,F,H)}}}else if(P.visible){let N=S(T,P,_,E);T.onBeforeShadow(r,T,I,p,C,N,null),r.renderBufferDirect(p,null,C,N,T,null),T.onAfterShadow(r,T,I,p,C,N,null)}}let A=T.children;for(let C=0,P=A.length;C<P;C++)b(A[C],I,p,_,E)}function M(T){T.target.removeEventListener("dispose",M);for(let p in c){let _=c[p],E=T.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}function W_(r,t){function e(){let q=!1,St=new le,ot=null,wt=new le(0,0,0,0);return{setMask:function(It){ot!==It&&!q&&(r.colorMask(It,It,It,It),ot=It)},setLocked:function(It){q=It},setClear:function(It,ut,Gt,Ot,ve){ve===!0&&(It*=Ot,ut*=Ot,Gt*=Ot),St.set(It,ut,Gt,Ot),wt.equals(St)===!1&&(r.clearColor(It,ut,Gt,Ot),wt.copy(St))},reset:function(){q=!1,ot=null,wt.set(-1,0,0,0)}}}function n(){let q=!1,St=!1,ot=null,wt=null,It=null;return{setReversed:function(ut){if(St!==ut){let Gt=t.get("EXT_clip_control");ut?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),St=ut;let Ot=It;It=null,this.setClear(Ot)}},getReversed:function(){return St},setTest:function(ut){ut?X(r.DEPTH_TEST):st(r.DEPTH_TEST)},setMask:function(ut){ot!==ut&&!q&&(r.depthMask(ut),ot=ut)},setFunc:function(ut){if(St&&(ut=Lf[ut]),wt!==ut){switch(ut){case Jo:r.depthFunc(r.NEVER);break;case $o:r.depthFunc(r.ALWAYS);break;case Qo:r.depthFunc(r.LESS);break;case Os:r.depthFunc(r.LEQUAL);break;case ta:r.depthFunc(r.EQUAL);break;case ea:r.depthFunc(r.GEQUAL);break;case na:r.depthFunc(r.GREATER);break;case ia:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}wt=ut}},setLocked:function(ut){q=ut},setClear:function(ut){It!==ut&&(It=ut,St&&(ut=1-ut),r.clearDepth(ut))},reset:function(){q=!1,ot=null,wt=null,It=null,St=!1}}}function i(){let q=!1,St=null,ot=null,wt=null,It=null,ut=null,Gt=null,Ot=null,ve=null;return{setTest:function(ue){q||(ue?X(r.STENCIL_TEST):st(r.STENCIL_TEST))},setMask:function(ue){St!==ue&&!q&&(r.stencilMask(ue),St=ue)},setFunc:function(ue,Pn,Xn){(ot!==ue||wt!==Pn||It!==Xn)&&(r.stencilFunc(ue,Pn,Xn),ot=ue,wt=Pn,It=Xn)},setOp:function(ue,Pn,Xn){(ut!==ue||Gt!==Pn||Ot!==Xn)&&(r.stencilOp(ue,Pn,Xn),ut=ue,Gt=Pn,Ot=Xn)},setLocked:function(ue){q=ue},setClear:function(ue){ve!==ue&&(r.clearStencil(ue),ve=ue)},reset:function(){q=!1,St=null,ot=null,wt=null,It=null,ut=null,Gt=null,Ot=null,ve=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,v=null,S=null,b=null,M=null,T=null,I=null,p=new Ht(0,0,0),_=0,E=!1,w=null,A=null,C=null,P=null,N=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,D=r.getParameter(r.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),B=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),B=H>=2);let F=null,k={},Z=r.getParameter(r.SCISSOR_BOX),nt=r.getParameter(r.VIEWPORT),dt=new le().fromArray(Z),pt=new le().fromArray(nt);function mt(q,St,ot,wt){let It=new Uint8Array(4),ut=r.createTexture();r.bindTexture(q,ut),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<ot;Gt++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,wt,0,r.RGBA,r.UNSIGNED_BYTE,It):r.texImage2D(St+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,It);return ut}let Y={};Y[r.TEXTURE_2D]=mt(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(r.DEPTH_TEST),o.setFunc(Os),tt(!1),lt(xc),X(r.CULL_FACE),z(ei);function X(q){f[q]!==!0&&(r.enable(q),f[q]=!0)}function st(q){f[q]!==!1&&(r.disable(q),f[q]=!1)}function ht(q,St){return h[q]!==St?(r.bindFramebuffer(q,St),h[q]=St,q===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=St),q===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=St),!0):!1}function ft(q,St){let ot=g,wt=!1;if(q){ot=d.get(St),ot===void 0&&(ot=[],d.set(St,ot));let It=q.textures;if(ot.length!==It.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Gt=It.length;ut<Gt;ut++)ot[ut]=r.COLOR_ATTACHMENT0+ut;ot.length=It.length,wt=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,wt=!0);wt&&r.drawBuffers(ot)}function gt(q){return x!==q?(r.useProgram(q),x=q,!0):!1}let ct={[us]:r.FUNC_ADD,[$u]:r.FUNC_SUBTRACT,[Qu]:r.FUNC_REVERSE_SUBTRACT};ct[tf]=r.MIN,ct[ef]=r.MAX;let Rt={[nf]:r.ZERO,[sf]:r.ONE,[rf]:r.SRC_COLOR,[bc]:r.SRC_ALPHA,[uf]:r.SRC_ALPHA_SATURATE,[cf]:r.DST_COLOR,[af]:r.DST_ALPHA,[of]:r.ONE_MINUS_SRC_COLOR,[Sc]:r.ONE_MINUS_SRC_ALPHA,[hf]:r.ONE_MINUS_DST_COLOR,[lf]:r.ONE_MINUS_DST_ALPHA,[ff]:r.CONSTANT_COLOR,[df]:r.ONE_MINUS_CONSTANT_COLOR,[pf]:r.CONSTANT_ALPHA,[mf]:r.ONE_MINUS_CONSTANT_ALPHA};function z(q,St,ot,wt,It,ut,Gt,Ot,ve,ue){if(q===ei){y===!0&&(st(r.BLEND),y=!1);return}if(y===!1&&(X(r.BLEND),y=!0),q!==Ju){if(q!==m||ue!==E){if((v!==us||M!==us)&&(r.blendEquation(r.FUNC_ADD),v=us,M=us),ue)switch(q){case Qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case jr:r.blendFunc(r.ONE,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Yt("WebGLState: Invalid blending: ",q);break}else switch(q){case Qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case jr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case vc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",q);break}S=null,b=null,T=null,I=null,p.set(0,0,0),_=0,m=q,E=ue}return}It=It||St,ut=ut||ot,Gt=Gt||wt,(St!==v||It!==M)&&(r.blendEquationSeparate(ct[St],ct[It]),v=St,M=It),(ot!==S||wt!==b||ut!==T||Gt!==I)&&(r.blendFuncSeparate(Rt[ot],Rt[wt],Rt[ut],Rt[Gt]),S=ot,b=wt,T=ut,I=Gt),(Ot.equals(p)===!1||ve!==_)&&(r.blendColor(Ot.r,Ot.g,Ot.b,ve),p.copy(Ot),_=ve),m=q,E=!1}function Q(q,St){q.side===cn?st(r.CULL_FACE):X(r.CULL_FACE);let ot=q.side===ln;St&&(ot=!ot),tt(ot),q.blending===Qs&&q.transparent===!1?z(ei):z(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);let wt=q.stencilWrite;a.setTest(wt),wt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Lt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?X(r.SAMPLE_ALPHA_TO_COVERAGE):st(r.SAMPLE_ALPHA_TO_COVERAGE)}function tt(q){w!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),w=q)}function lt(q){q!==Ku?(X(r.CULL_FACE),q!==A&&(q===xc?r.cullFace(r.BACK):q===Zu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):st(r.CULL_FACE),A=q}function yt(q){q!==C&&(B&&r.lineWidth(q),C=q)}function Lt(q,St,ot){q?(X(r.POLYGON_OFFSET_FILL),(P!==St||N!==ot)&&(P=St,N=ot,o.getReversed()&&(St=-St),r.polygonOffset(St,ot))):st(r.POLYGON_OFFSET_FILL)}function Ct(q){q?X(r.SCISSOR_TEST):st(r.SCISSOR_TEST)}function xt(q){q===void 0&&(q=r.TEXTURE0+U-1),F!==q&&(r.activeTexture(q),F=q)}function V(q,St,ot){ot===void 0&&(F===null?ot=r.TEXTURE0+U-1:ot=F);let wt=k[ot];wt===void 0&&(wt={type:void 0,texture:void 0},k[ot]=wt),(wt.type!==q||wt.texture!==St)&&(F!==ot&&(r.activeTexture(ot),F=ot),r.bindTexture(q,St||Y[q]),wt.type=q,wt.texture=St)}function oe(){let q=k[F];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Zt(){try{r.compressedTexImage2D(...arguments)}catch(q){Yt("WebGLState:",q)}}function O(){try{r.compressedTexImage3D(...arguments)}catch(q){Yt("WebGLState:",q)}}function R(){try{r.texSubImage2D(...arguments)}catch(q){Yt("WebGLState:",q)}}function K(){try{r.texSubImage3D(...arguments)}catch(q){Yt("WebGLState:",q)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(q){Yt("WebGLState:",q)}}function it(){try{r.compressedTexSubImage3D(...arguments)}catch(q){Yt("WebGLState:",q)}}function _t(){try{r.texStorage2D(...arguments)}catch(q){Yt("WebGLState:",q)}}function vt(){try{r.texStorage3D(...arguments)}catch(q){Yt("WebGLState:",q)}}function rt(){try{r.texImage2D(...arguments)}catch(q){Yt("WebGLState:",q)}}function at(){try{r.texImage3D(...arguments)}catch(q){Yt("WebGLState:",q)}}function Mt(q){return u[q]!==void 0?u[q]:r.getParameter(q)}function zt(q,St){u[q]!==St&&(r.pixelStorei(q,St),u[q]=St)}function Tt(q){dt.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),dt.copy(q))}function bt(q){pt.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),pt.copy(q))}function Vt(q,St){let ot=c.get(St);ot===void 0&&(ot=new WeakMap,c.set(St,ot));let wt=ot.get(q);wt===void 0&&(wt=r.getUniformBlockIndex(St,q.name),ot.set(q,wt))}function Xt(q,St){let wt=c.get(St).get(q);l.get(St)!==wt&&(r.uniformBlockBinding(St,wt,q.__bindingPointIndex),l.set(St,wt))}function Qt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},u={},F=null,k={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,v=null,S=null,b=null,M=null,T=null,I=null,p=new Ht(0,0,0),_=0,E=!1,w=null,A=null,C=null,P=null,N=null,dt.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:st,bindFramebuffer:ht,drawBuffers:ft,useProgram:gt,setBlending:z,setMaterial:Q,setFlipSided:tt,setCullFace:lt,setLineWidth:yt,setPolygonOffset:Lt,setScissorTest:Ct,activeTexture:xt,bindTexture:V,unbindTexture:oe,compressedTexImage2D:Zt,compressedTexImage3D:O,texImage2D:rt,texImage3D:at,pixelStorei:zt,getParameter:Mt,updateUBOMapping:Vt,uniformBlockBinding:Xt,texStorage2D:_t,texStorage3D:vt,texSubImage2D:R,texSubImage3D:K,compressedTexSubImage2D:$,compressedTexSubImage3D:it,scissor:Tt,viewport:bt,reset:Qt}}function X_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,f=new WeakMap,u=new Set,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,R){return g?new OffscreenCanvas(O,R):ks("canvas")}function y(O,R,K){let $=1,it=Zt(O);if((it.width>K||it.height>K)&&($=K/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let _t=Math.floor($*it.width),vt=Math.floor($*it.height);h===void 0&&(h=x(_t,vt));let rt=R?x(_t,vt):h;return rt.width=_t,rt.height=vt,rt.getContext("2d").drawImage(O,0,0,_t,vt),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+vt+")."),rt}else return"data"in O&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),O;return O}function m(O){return O.generateMipmaps}function v(O){r.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(O,R,K,$,it,_t=!1){if(O!==null){if(r[O]!==void 0)return r[O];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let vt;$&&(vt=t.get("EXT_texture_norm16"),vt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===r.RED&&(K===r.FLOAT&&(rt=r.R32F),K===r.HALF_FLOAT&&(rt=r.R16F),K===r.UNSIGNED_BYTE&&(rt=r.R8),K===r.UNSIGNED_SHORT&&vt&&(rt=vt.R16_EXT),K===r.SHORT&&vt&&(rt=vt.R16_SNORM_EXT)),R===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.R8UI),K===r.UNSIGNED_SHORT&&(rt=r.R16UI),K===r.UNSIGNED_INT&&(rt=r.R32UI),K===r.BYTE&&(rt=r.R8I),K===r.SHORT&&(rt=r.R16I),K===r.INT&&(rt=r.R32I)),R===r.RG&&(K===r.FLOAT&&(rt=r.RG32F),K===r.HALF_FLOAT&&(rt=r.RG16F),K===r.UNSIGNED_BYTE&&(rt=r.RG8),K===r.UNSIGNED_SHORT&&vt&&(rt=vt.RG16_EXT),K===r.SHORT&&vt&&(rt=vt.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.RG8UI),K===r.UNSIGNED_SHORT&&(rt=r.RG16UI),K===r.UNSIGNED_INT&&(rt=r.RG32UI),K===r.BYTE&&(rt=r.RG8I),K===r.SHORT&&(rt=r.RG16I),K===r.INT&&(rt=r.RG32I)),R===r.RGB_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.RGB8UI),K===r.UNSIGNED_SHORT&&(rt=r.RGB16UI),K===r.UNSIGNED_INT&&(rt=r.RGB32UI),K===r.BYTE&&(rt=r.RGB8I),K===r.SHORT&&(rt=r.RGB16I),K===r.INT&&(rt=r.RGB32I)),R===r.RGBA_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.RGBA8UI),K===r.UNSIGNED_SHORT&&(rt=r.RGBA16UI),K===r.UNSIGNED_INT&&(rt=r.RGBA32UI),K===r.BYTE&&(rt=r.RGBA8I),K===r.SHORT&&(rt=r.RGBA16I),K===r.INT&&(rt=r.RGBA32I)),R===r.RGB&&(K===r.UNSIGNED_SHORT&&vt&&(rt=vt.RGB16_EXT),K===r.SHORT&&vt&&(rt=vt.RGB16_SNORM_EXT),K===r.UNSIGNED_INT_5_9_9_9_REV&&(rt=r.RGB9_E5),K===r.UNSIGNED_INT_10F_11F_11F_REV&&(rt=r.R11F_G11F_B10F)),R===r.RGBA){let at=_t?Ar:ne.getTransfer(it);K===r.FLOAT&&(rt=r.RGBA32F),K===r.HALF_FLOAT&&(rt=r.RGBA16F),K===r.UNSIGNED_BYTE&&(rt=at===de?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT&&vt&&(rt=vt.RGBA16_EXT),K===r.SHORT&&vt&&(rt=vt.RGBA16_SNORM_EXT),K===r.UNSIGNED_SHORT_4_4_4_4&&(rt=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(rt=r.RGB5_A1)}return(rt===r.R16F||rt===r.R32F||rt===r.RG16F||rt===r.RG32F||rt===r.RGBA16F||rt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function M(O,R){let K;return O?R===null||R===zn||R===ir?K=r.DEPTH24_STENCIL8:R===qe?K=r.DEPTH32F_STENCIL8:R===nr&&(K=r.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===zn||R===ir?K=r.DEPTH_COMPONENT24:R===qe?K=r.DEPTH_COMPONENT32F:R===nr&&(K=r.DEPTH_COMPONENT16),K}function T(O,R){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pe&&O.minFilter!==ae?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function I(O){let R=O.target;R.removeEventListener("dispose",I),_(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&u.delete(R)}function p(O){let R=O.target;R.removeEventListener("dispose",p),w(R)}function _(O){let R=n.get(O);if(R.__webglInit===void 0)return;let K=O.source,$=d.get(K);if($){let it=$[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(O),Object.keys($).length===0&&d.delete(K)}n.remove(O)}function E(O){let R=n.get(O);r.deleteTexture(R.__webglTexture);let K=O.source,$=d.get(K);delete $[R.__cacheKey],o.memory.textures--}function w(O){let R=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let it=0;it<R.__webglFramebuffer[$].length;it++)r.deleteFramebuffer(R.__webglFramebuffer[$][it]);else r.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)r.deleteFramebuffer(R.__webglFramebuffer[$]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=O.textures;for(let $=0,it=K.length;$<it;$++){let _t=n.get(K[$]);_t.__webglTexture&&(r.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(K[$])}n.remove(O)}let A=0;function C(){A=0}function P(){return A}function N(O){A=O}function U(){let O=A;return O>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+i.maxTextures),A+=1,O}function B(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function H(O,R){let K=n.get(O);if(O.isVideoTexture&&V(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let $=O.image;if($===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(K,O,R);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+R)}function D(O,R){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){st(K,O,R);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+R)}function F(O,R){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){st(K,O,R);return}e.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+R)}function k(O,R){let K=n.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&K.__version!==O.version){ht(K,O,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+R)}let Z={[Tn]:r.REPEAT,[Fe]:r.CLAMP_TO_EDGE,[Vi]:r.MIRRORED_REPEAT},nt={[Pe]:r.NEAREST,[ba]:r.NEAREST_MIPMAP_NEAREST,[ds]:r.NEAREST_MIPMAP_LINEAR,[ae]:r.LINEAR,[er]:r.LINEAR_MIPMAP_NEAREST,[dn]:r.LINEAR_MIPMAP_LINEAR},dt={[Sf]:r.NEVER,[Rf]:r.ALWAYS,[wf]:r.LESS,[ol]:r.LEQUAL,[Tf]:r.EQUAL,[al]:r.GEQUAL,[Ef]:r.GREATER,[Af]:r.NOTEQUAL};function pt(O,R){if(R.type===qe&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ae||R.magFilter===er||R.magFilter===ds||R.magFilter===dn||R.minFilter===ae||R.minFilter===er||R.minFilter===ds||R.minFilter===dn)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Z[R.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Z[R.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Z[R.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,nt[R.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pe||R.minFilter!==ds&&R.minFilter!==dn||R.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function mt(O,R){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",I));let $=R.source,it=d.get($);it===void 0&&(it={},d.set($,it));let _t=B(R);if(_t!==O.__cacheKey){it[_t]===void 0&&(it[_t]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,K=!0),it[_t].usedTimes++;let vt=it[O.__cacheKey];vt!==void 0&&(it[O.__cacheKey].usedTimes--,vt.usedTimes===0&&E(R)),O.__cacheKey=_t,O.__webglTexture=it[_t].texture}return K}function Y(O,R,K){return Math.floor(Math.floor(O/K)/R)}function X(O,R,K,$){let _t=O.updateRanges;if(_t.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,K,$,R.data);else{_t.sort((zt,Tt)=>zt.start-Tt.start);let vt=0;for(let zt=1;zt<_t.length;zt++){let Tt=_t[vt],bt=_t[zt],Vt=Tt.start+Tt.count,Xt=Y(bt.start,R.width,4),Qt=Y(Tt.start,R.width,4);bt.start<=Vt+1&&Xt===Qt&&Y(bt.start+bt.count-1,R.width,4)===Xt?Tt.count=Math.max(Tt.count,bt.start+bt.count-Tt.start):(++vt,_t[vt]=bt)}_t.length=vt+1;let rt=e.getParameter(r.UNPACK_ROW_LENGTH),at=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let zt=0,Tt=_t.length;zt<Tt;zt++){let bt=_t[zt],Vt=Math.floor(bt.start/4),Xt=Math.ceil(bt.count/4),Qt=Vt%R.width,q=Math.floor(Vt/R.width),St=Xt,ot=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(r.UNPACK_SKIP_ROWS,q),e.texSubImage2D(r.TEXTURE_2D,0,Qt,q,St,ot,K,$,R.data)}O.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,rt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,at),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function st(O,R,K){let $=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=r.TEXTURE_3D);let it=mt(O,R),_t=R.source;e.bindTexture($,O.__webglTexture,r.TEXTURE0+K);let vt=n.get(_t);if(_t.version!==vt.__version||it===!0){if(e.activeTexture(r.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ot=ne.getPrimaries(ne.workingColorSpace),wt=R.colorSpace===Ri?null:ne.getPrimaries(R.colorSpace),It=R.colorSpace===Ri||ot===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let at=y(R.image,!1,i.maxTextureSize);at=oe(R,at);let Mt=s.convert(R.format,R.colorSpace),zt=s.convert(R.type),Tt=b(R.internalFormat,Mt,zt,R.normalized,R.colorSpace,R.isVideoTexture);pt($,R);let bt,Vt=R.mipmaps,Xt=R.isVideoTexture!==!0,Qt=vt.__version===void 0||it===!0,q=_t.dataReady,St=T(R,at);if(R.isDepthTexture)Tt=M(R.format===qi,R.type),Qt&&(Xt?e.texStorage2D(r.TEXTURE_2D,1,Tt,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,Tt,at.width,at.height,0,Mt,zt,null));else if(R.isDataTexture)if(Vt.length>0){Xt&&Qt&&e.texStorage2D(r.TEXTURE_2D,St,Tt,Vt[0].width,Vt[0].height);for(let ot=0,wt=Vt.length;ot<wt;ot++)bt=Vt[ot],Xt?q&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,zt,bt.data):e.texImage2D(r.TEXTURE_2D,ot,Tt,bt.width,bt.height,0,Mt,zt,bt.data);R.generateMipmaps=!1}else Xt?(Qt&&e.texStorage2D(r.TEXTURE_2D,St,Tt,at.width,at.height),q&&X(R,at,Mt,zt)):e.texImage2D(r.TEXTURE_2D,0,Tt,at.width,at.height,0,Mt,zt,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Xt&&Qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Tt,Vt[0].width,Vt[0].height,at.depth);for(let ot=0,wt=Vt.length;ot<wt;ot++)if(bt=Vt[ot],R.format!==ke)if(Mt!==null)if(Xt){if(q)if(R.layerUpdates.size>0){let It=qc(bt.width,bt.height,R.format,R.type);for(let ut of R.layerUpdates){let Gt=bt.data.subarray(ut*It/bt.data.BYTES_PER_ELEMENT,(ut+1)*It/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,ut,bt.width,bt.height,1,Mt,Gt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,at.depth,Mt,bt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,Tt,bt.width,bt.height,at.depth,0,bt.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?q&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,at.depth,Mt,zt,bt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,Tt,bt.width,bt.height,at.depth,0,Mt,zt,bt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Xt&&Qt&&e.texStorage2D(r.TEXTURE_2D,St,Tt,Vt[0].width,Vt[0].height);for(let ot=0,wt=Vt.length;ot<wt;ot++)bt=Vt[ot],R.format!==ke?Mt!==null?Xt?q&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,Tt,bt.width,bt.height,0,bt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?q&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,zt,bt.data):e.texImage2D(r.TEXTURE_2D,ot,Tt,bt.width,bt.height,0,Mt,zt,bt.data)}else if(R.isDataArrayTexture)if(Xt){if(Qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Tt,at.width,at.height,at.depth),q)if(R.layerUpdates.size>0){let ot=qc(at.width,at.height,R.format,R.type);for(let wt of R.layerUpdates){let It=at.data.subarray(wt*ot/at.data.BYTES_PER_ELEMENT,(wt+1)*ot/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,wt,at.width,at.height,1,Mt,zt,It)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Tt,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(R.isData3DTexture)Xt?(Qt&&e.texStorage3D(r.TEXTURE_3D,St,Tt,at.width,at.height,at.depth),q&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)):e.texImage3D(r.TEXTURE_3D,0,Tt,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(R.isFramebufferTexture){if(Qt)if(Xt)e.texStorage2D(r.TEXTURE_2D,St,Tt,at.width,at.height);else{let ot=at.width,wt=at.height;for(let It=0;It<St;It++)e.texImage2D(r.TEXTURE_2D,It,Tt,ot,wt,0,Mt,zt,null),ot>>=1,wt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in r){let ot=r.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),at.parentNode!==ot){ot.appendChild(at),u.add(R),ot.onpaint=wt=>{let It=wt.changedElements;for(let ut of u)It.includes(ut.image)&&(ut.needsUpdate=!0)},ot.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,at);else{let It=r.RGBA,ut=r.RGBA,Gt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,It,ut,Gt,at)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Xt&&Qt){let ot=Zt(Vt[0]);e.texStorage2D(r.TEXTURE_2D,St,Tt,ot.width,ot.height)}for(let ot=0,wt=Vt.length;ot<wt;ot++)bt=Vt[ot],Xt?q&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Mt,zt,bt):e.texImage2D(r.TEXTURE_2D,ot,Tt,Mt,zt,bt);R.generateMipmaps=!1}else if(Xt){if(Qt){let ot=Zt(at);e.texStorage2D(r.TEXTURE_2D,St,Tt,ot.width,ot.height)}q&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,zt,at)}else e.texImage2D(r.TEXTURE_2D,0,Tt,Mt,zt,at);m(R)&&v($),vt.__version=_t.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function ht(O,R,K){if(R.image.length!==6)return;let $=mt(O,R),it=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+K);let _t=n.get(it);if(it.version!==_t.__version||$===!0){e.activeTexture(r.TEXTURE0+K);let vt=ne.getPrimaries(ne.workingColorSpace),rt=R.colorSpace===Ri?null:ne.getPrimaries(R.colorSpace),at=R.colorSpace===Ri||vt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Mt=R.isCompressedTexture||R.image[0].isCompressedTexture,zt=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let ut=0;ut<6;ut++)!Mt&&!zt?Tt[ut]=y(R.image[ut],!0,i.maxCubemapSize):Tt[ut]=zt?R.image[ut].image:R.image[ut],Tt[ut]=oe(R,Tt[ut]);let bt=Tt[0],Vt=s.convert(R.format,R.colorSpace),Xt=s.convert(R.type),Qt=b(R.internalFormat,Vt,Xt,R.normalized,R.colorSpace),q=R.isVideoTexture!==!0,St=_t.__version===void 0||$===!0,ot=it.dataReady,wt=T(R,bt);pt(r.TEXTURE_CUBE_MAP,R);let It;if(Mt){q&&St&&e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Qt,bt.width,bt.height);for(let ut=0;ut<6;ut++){It=Tt[ut].mipmaps;for(let Gt=0;Gt<It.length;Gt++){let Ot=It[Gt];R.format!==ke?Vt!==null?q?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,Ot.width,Ot.height,Vt,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,Qt,Ot.width,Ot.height,0,Ot.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,Ot.width,Ot.height,Vt,Xt,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,Qt,Ot.width,Ot.height,0,Vt,Xt,Ot.data)}}}else{if(It=R.mipmaps,q&&St){It.length>0&&wt++;let ut=Zt(Tt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Qt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(zt){q?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Tt[ut].width,Tt[ut].height,Vt,Xt,Tt[ut].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Qt,Tt[ut].width,Tt[ut].height,0,Vt,Xt,Tt[ut].data);for(let Gt=0;Gt<It.length;Gt++){let ve=It[Gt].image[ut].image;q?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,ve.width,ve.height,Vt,Xt,ve.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,Qt,ve.width,ve.height,0,Vt,Xt,ve.data)}}else{q?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Vt,Xt,Tt[ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Qt,Vt,Xt,Tt[ut]);for(let Gt=0;Gt<It.length;Gt++){let Ot=It[Gt];q?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,Vt,Xt,Ot.image[ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,Qt,Vt,Xt,Ot.image[ut])}}}m(R)&&v(r.TEXTURE_CUBE_MAP),_t.__version=it.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function ft(O,R,K,$,it,_t){let vt=s.convert(K.format,K.colorSpace),rt=s.convert(K.type),at=b(K.internalFormat,vt,rt,K.normalized,K.colorSpace),Mt=n.get(R),zt=n.get(K);if(zt.__renderTarget=R,!Mt.__hasExternalTextures){let Tt=Math.max(1,R.width>>_t),bt=Math.max(1,R.height>>_t);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,at,Tt,bt,R.depth,0,vt,rt,null):e.texImage2D(it,_t,at,Tt,bt,0,vt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,O),xt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,it,zt.__webglTexture,0,Ct(R)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,it,zt.__webglTexture,_t),e.bindFramebuffer(r.FRAMEBUFFER,null)}function gt(O,R,K){if(r.bindRenderbuffer(r.RENDERBUFFER,O),R.depthBuffer){let $=R.depthTexture,it=$&&$.isDepthTexture?$.type:null,_t=M(R.stencilBuffer,it),vt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct(R),_t,R.width,R.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct(R),_t,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,_t,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,O)}else{let $=R.textures;for(let it=0;it<$.length;it++){let _t=$[it],vt=s.convert(_t.format,_t.colorSpace),rt=s.convert(_t.type),at=b(_t.internalFormat,vt,rt,_t.normalized,_t.colorSpace);xt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct(R),at,R.width,R.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct(R),at,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,at,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(O,R,K){let $=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(R.depthTexture);if(it.__renderTarget=R,(!it.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),$){if(it.__webglInit===void 0&&(it.__webglInit=!0,R.depthTexture.addEventListener("dispose",I)),it.__webglTexture===void 0){it.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),pt(r.TEXTURE_CUBE_MAP,R.depthTexture);let Mt=s.convert(R.depthTexture.format),zt=s.convert(R.depthTexture.type),Tt;R.depthTexture.format===Zn?Tt=r.DEPTH_COMPONENT24:R.depthTexture.format===qi&&(Tt=r.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Tt,R.width,R.height,0,Mt,zt,null)}}else H(R.depthTexture,0);let _t=it.__webglTexture,vt=Ct(R),rt=$?r.TEXTURE_CUBE_MAP_POSITIVE_X+K:r.TEXTURE_2D,at=R.depthTexture.format===qi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===Zn)xt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,rt,_t,0,vt):r.framebufferTexture2D(r.FRAMEBUFFER,at,rt,_t,0);else if(R.depthTexture.format===qi)xt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,rt,_t,0,vt):r.framebufferTexture2D(r.FRAMEBUFFER,at,rt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(O){let R=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let $=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){let it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=$}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let $=0;$<6;$++)ct(R.__webglFramebuffer[$],O,$);else{let $=O.texture.mipmaps;$&&$.length>0?ct(R.__webglFramebuffer[0],O,0):ct(R.__webglFramebuffer,O,0)}else if(K){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=r.createRenderbuffer(),gt(R.__webglDepthbuffer[$],O,!1);else{let it=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,_t),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,_t)}}else{let $=O.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),gt(R.__webglDepthbuffer,O,!1);else{let it=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_t),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,_t)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function z(O,R,K){let $=n.get(O);R!==void 0&&ft($.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&Rt(O)}function Q(O){let R=O.texture,K=n.get(O),$=n.get(R);O.addEventListener("dispose",p);let it=O.textures,_t=O.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=R.version,o.memory.textures++),_t){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let at=0;at<R.mipmaps.length;at++)K.__webglFramebuffer[rt][at]=r.createFramebuffer()}else K.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)K.__webglFramebuffer[rt]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(vt)for(let rt=0,at=it.length;rt<at;rt++){let Mt=n.get(it[rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(O.samples>0&&xt(O)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<it.length;rt++){let at=it[rt];K.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let Mt=s.convert(at.format,at.colorSpace),zt=s.convert(at.type),Tt=b(at.internalFormat,Mt,zt,at.normalized,at.colorSpace,O.isXRRenderTarget===!0),bt=Ct(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,Tt,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),gt(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_t){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),pt(r.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps&&R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)ft(K.__webglFramebuffer[rt][at],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else ft(K.__webglFramebuffer[rt],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(R)&&v(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let rt=0,at=it.length;rt<at;rt++){let Mt=it[rt],zt=n.get(Mt),Tt=r.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Tt=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,zt.__webglTexture),pt(Tt,Mt),ft(K.__webglFramebuffer,O,Mt,r.COLOR_ATTACHMENT0+rt,Tt,0),m(Mt)&&v(Tt)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(rt=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),pt(rt,R),R.mipmaps&&R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)ft(K.__webglFramebuffer[at],O,R,r.COLOR_ATTACHMENT0,rt,at);else ft(K.__webglFramebuffer,O,R,r.COLOR_ATTACHMENT0,rt,0);m(R)&&v(rt),e.unbindTexture()}O.depthBuffer&&Rt(O)}function tt(O){let R=O.textures;for(let K=0,$=R.length;K<$;K++){let it=R[K];if(m(it)){let _t=S(O),vt=n.get(it).__webglTexture;e.bindTexture(_t,vt),v(_t),e.unbindTexture()}}}let lt=[],yt=[];function Lt(O){if(O.samples>0){if(xt(O)===!1){let R=O.textures,K=O.width,$=O.height,it=r.COLOR_BUFFER_BIT,_t=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=n.get(O),rt=R.length>1;if(rt)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let at=O.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,zt,0)}r.blitFramebuffer(0,0,K,$,0,0,K,$,it,r.NEAREST),l===!0&&(lt.length=0,yt.length=0,lt.push(r.COLOR_ATTACHMENT0+Mt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(lt.push(_t),yt.push(_t),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,yt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let R=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Ct(O){return Math.min(i.maxSamples,O.samples)}function xt(O){let R=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function V(O){let R=o.render.frame;f.get(O)!==R&&(f.set(O,R),O.update())}function oe(O,R){let K=O.colorSpace,$=O.format,it=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==Ee&&K!==Ri&&(ne.getTransfer(K)===de?($!==ke||it!==pn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",K)),R}function Zt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.getTextureUnits=P,this.setTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=z,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function q_(r,t){function e(n,i=Ri){let s,o=ne.getTransfer(i);if(n===pn)return r.UNSIGNED_BYTE;if(n===wa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return r.BYTE;if(n===Dc)return r.SHORT;if(n===nr)return r.UNSIGNED_SHORT;if(n===Sa)return r.INT;if(n===zn)return r.UNSIGNED_INT;if(n===qe)return r.FLOAT;if(n===Be)return r.HALF_FLOAT;if(n===Oc)return r.ALPHA;if(n===Bc)return r.RGB;if(n===ke)return r.RGBA;if(n===Zn)return r.DEPTH_COMPONENT;if(n===qi)return r.DEPTH_STENCIL;if(n===Ea)return r.RED;if(n===Aa)return r.RED_INTEGER;if(n===Yi)return r.RG;if(n===Ra)return r.RG_INTEGER;if(n===Ca)return r.RGBA_INTEGER;if(n===$r||n===Qr||n===to||n===eo)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Na)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Fa||n===Oa||n===Ba||n===no||n===ka)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Da||n===Ua)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return s.COMPRESSED_R11_EAC;if(n===Ba)return s.COMPRESSED_SIGNED_R11_EAC;if(n===no)return s.COMPRESSED_RG11_EAC;if(n===ka)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sr||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===ja||n===Ja||n===$a)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sr)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===tl||n===el)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Qa)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===io||n===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===nl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:Y_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends jn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",y=new oh,m={},v=e.getContextAttributes(),S=null,b=null,M=[],T=[],I=new jt,p=null,_=null,E=new Ue;E.viewport=new le;let w=new Ue;w.viewport=new le;let A=[E,w],C=new va,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let X=M[Y];return X===void 0&&(X=new Gs,M[Y]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Y){let X=M[Y];return X===void 0&&(X=new Gs,M[Y]=X),X.getGripSpace()},this.getHand=function(Y){let X=M[Y];return X===void 0&&(X=new Gs,M[Y]=X),X.getHandSpace()};function U(Y){let X=T.indexOf(Y.inputSource);if(X===-1)return;let st=M[X];st!==void 0&&(st.update(Y.inputSource,Y.frame,c||o),st.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<M.length;Y++){let X=T[Y];X!==null&&(T[Y]=null,M[Y].disconnect(X))}P=null,N=null,y.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(S),d=null,h=null,u=null,i=null,b=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(I.width,I.height,!1),_!==null){let Y=_.camera;Y.fov=_.fov,Y.zoom=_.zoom,Y.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ht=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?qi:Zn,ht=v.stencil?ir:zn);let gt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(gt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Je(h.textureWidth,h.textureHeight,{format:ke,type:pn,depthTexture:new Hi(h.textureWidth,h.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Je(d.framebufferWidth,d.framebufferHeight,{format:ke,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(Y){for(let X=0;X<Y.removed.length;X++){let st=Y.removed[X],ht=T.indexOf(st);ht>=0&&(T[ht]=null,M[ht].disconnect(st))}for(let X=0;X<Y.added.length;X++){let st=Y.added[X],ht=T.indexOf(st);if(ht===-1){for(let gt=0;gt<M.length;gt++)if(gt>=T.length){T.push(st),ht=gt;break}else if(T[gt]===null){T[gt]=st,ht=gt;break}if(ht===-1)break}let ft=M[ht];ft&&ft.connect(st)}}let D=new G,F=new G;function k(Y,X,st){D.setFromMatrixPosition(X.matrixWorld),F.setFromMatrixPosition(st.matrixWorld);let ht=D.distanceTo(F),ft=X.projectionMatrix.elements,gt=st.projectionMatrix.elements,ct=ft[14]/(ft[10]-1),Rt=ft[14]/(ft[10]+1),z=(ft[9]+1)/ft[5],Q=(ft[9]-1)/ft[5],tt=(ft[8]-1)/ft[0],lt=(gt[8]+1)/gt[0],yt=ct*tt,Lt=ct*lt,Ct=ht/(-tt+lt),xt=Ct*-tt;if(X.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ft[10]===-1)Y.projectionMatrix.copy(X.projectionMatrix),Y.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let V=ct+Ct,oe=Rt+Ct,Zt=yt-xt,O=Lt+(ht-xt),R=z*Rt/oe*V,K=Q*Rt/oe*V;Y.projectionMatrix.makePerspective(Zt,O,R,K,V,oe),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,X){X===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(X.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let X=Y.near,st=Y.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(st=y.depthFar)),C.near=w.near=E.near=X,C.far=w.far=E.far=st,(P!==C.near||N!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,N=C.far),C.layers.mask=Y.layers.mask|6,E.layers.mask=C.layers.mask&-5,w.layers.mask=C.layers.mask&-3;let ht=Y.parent,ft=C.cameras;Z(C,ht);for(let gt=0;gt<ft.length;gt++)Z(ft[gt],ht);ft.length===2?k(C,E,w):C.projectionMatrix.copy(E.projectionMatrix),_===null&&Y.isPerspectiveCamera&&(_={camera:Y,fov:Y.fov,zoom:Y.zoom}),nt(Y,C,ht)};function nt(Y,X,st){st===null?Y.matrix.copy(X.matrixWorld):(Y.matrix.copy(st.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(X.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(X.projectionMatrix),Y.projectionMatrixInverse.copy(X.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=os*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let dt=null;function pt(Y,X){if(f=X.getViewerPose(c||o),g=X,f!==null){let st=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ht=!1;st.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let Rt=0;Rt<st.length;Rt++){let z=st[Rt],Q=null;if(d!==null)Q=d.getViewport(z);else{let lt=u.getViewSubImage(h,z);Q=lt.viewport,Rt===0&&(t.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(b))}let tt=A[Rt];tt===void 0&&(tt=new Ue,tt.layers.enable(Rt),tt.viewport=new le,A[Rt]=tt),tt.matrix.fromArray(z.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(z.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Q.x,Q.y,Q.width,Q.height),Rt===0&&(C.matrix.copy(tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(tt)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Rt=u.getDepthInformation(st[0]);Rt&&Rt.isValid&&Rt.texture&&y.init(Rt,i.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<st.length;Rt++){let z=st[Rt].camera;if(z){let Q=m[z];Q||(Q=new zr,m[z]=Q);let tt=u.getCameraImage(z);Q.sourceTexture=tt}}}}for(let st=0;st<M.length;st++){let ht=T[st],ft=M[st];ht!==null&&ft!==void 0&&ft.update(ht,X,c||o)}dt&&dt(Y,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let mt=new sd;mt.setAnimationLoop(pt),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}},Z_=new Wt,hd=new Jt;hd.set(-1,0,0,0,1,0,0,0,1);function j_(r,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,Gc(r)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function i(y,m,v,S,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(y,m):m.isMeshLambertMaterial?(s(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(y,m),u(y,m)):m.isMeshPhongMaterial?(s(y,m),f(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(y,m),h(y,m),m.isMeshPhysicalMaterial&&d(y,m,b)):m.isMeshMatcapMaterial?(s(y,m),g(y,m)):m.isMeshDepthMaterial?s(y,m):m.isMeshDistanceMaterial?(s(y,m),x(y,m)):m.isMeshNormalMaterial?s(y,m):m.isLineBasicMaterial?(o(y,m),m.isLineDashedMaterial&&a(y,m)):m.isPointsMaterial?l(y,m,v,S):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===ln&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===ln&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,b=v.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(hd),y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function o(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function a(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,v,S){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*v,y.scale.value=S*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function f(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function h(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function d(y,m,v){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.retroreflectivity>0&&(y.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=v.texture,y.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,m){m.matcap&&(y.matcap.value=m.matcap)}function x(y,m){let v=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(v.matrixWorld),y.nearDistance.value=v.shadow.camera.near,y.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let T=M.program;n.uniformBlockBinding(b,T)}function c(b,M){let T=i[b.id];T===void 0&&(y(b),T=f(b),i[b.id]=T,b.addEventListener("dispose",v));let I=M.program;n.updateUBOMapping(b,I);let p=t.render.frame;s[b.id]!==p&&(h(b),s[b.id]=p)}function f(b){let M=u();b.__bindingPointIndex=M;let T=r.createBuffer(),I=b.__size,p=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,I,p),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,T),T}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let M=i[b.id],T=b.uniforms,I=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let p=0,_=T.length;p<_;p++){let E=T[p];if(Array.isArray(E))for(let w=0,A=E.length;w<A;w++)d(E[w],p,w,I);else d(E,p,0,I)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,M,T,I){if(x(b,M,T,I)===!0){let p=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let w=0;w<_.length;w++){let A=_[w],C=m(A);g(A,b.__data,E),typeof A!="number"&&typeof A!="boolean"&&!A.isMatrix3&&!ArrayBuffer.isView(A)&&(E+=C.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(_,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,p,b.__data)}}function g(b,M,T){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,T)}function x(b,M,T,I){let p=b.value,_=M+"_"+T;if(I[_]===void 0)return typeof p=="number"||typeof p=="boolean"?I[_]=p:ArrayBuffer.isView(p)?I[_]=p.slice():I[_]=p.clone(),!0;{let E=I[_];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return I[_]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function y(b){let M=b.uniforms,T=0,I=16;for(let _=0,E=M.length;_<E;_++){let w=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,C=w.length;A<C;A++){let P=w[A],N=Array.isArray(P.value)?P.value:[P.value];for(let U=0,B=N.length;U<B;U++){let H=N[U],D=m(H),F=T%I,k=F%D.boundary,Z=F+k;T+=k,Z!==0&&I-Z<D.storage&&(T+=I-Z),P.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=T,T+=D.storage}}}let p=T%I;return p>0&&(T+=I-p),b.__size=T,b.__cache={},this}function m(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",b),M}function v(b){let M=b.target;M.removeEventListener("dispose",v);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function S(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:S}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Q_(){return ni===null&&(ni=new En($_,16,16,Yi,Be),ni.name="DFG_LUT",ni.minFilter=ae,ni.magFilter=ae,ni.wrapS=Fe,ni.wrapT=Fe,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var ul=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,y=new Set([Ca,Ra,Aa]),m=new Set([pn,zn,nr,ir,wa,Ta]),v=new Uint32Array(4),S=new Int32Array(4),b=new G,M=null,T=null,I=[],p=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,w=!1,A=null,C=null,P=null,N=null;this._outputColorSpace=Ce;let U=0,B=0,H=null,D=-1,F=null,k=new le,Z=new le,nt=null,dt=new Ht(0),pt=0,mt=e.width,Y=e.height,X=1,st=null,ht=null,ft=new le(0,0,mt,Y),gt=new le(0,0,mt,Y),ct=!1,Rt=new Ys,z=!1,Q=!1,tt=new Wt,lt=new G,yt=new le,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function xt(){return H===null?X:1}let V=n;function oe(L,W){return e.getContext(L,W)}let Zt,O,R,K,$,it,_t,vt,rt,at,Mt,zt,Tt,bt,Vt,Xt,Qt,q,St,ot,wt,It,ut;try{let L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Pn,!1),V===null){let W="webgl2";if(V=oe(W,L),V===null)throw oe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(L){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Pn,!1),Yt("WebGLRenderer: "+L.message),L}function Gt(){Zt=new oy(V),Zt.init(),wt=new q_(V,Zt),O=new j0(V,Zt,t,wt),R=new W_(V,Zt),O.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),C=V.createFramebuffer(),P=V.createFramebuffer(),N=V.createFramebuffer(),K=new cy(V),$=new P_,it=new X_(V,Zt,R,$,O,wt,K),_t=new ry(E),vt=new um(V),It=new K0(V,vt),rt=new ay(V,vt,K,It),at=new uy(V,rt,vt,It,K),q=new hy(V,O,it),Vt=new J0($),Mt=new C_(E,_t,Zt,O,It,Vt),zt=new j_(E,$),Tt=new L_,bt=new B_(Zt),Qt=new Y0(E,_t,R,at,g,l),Xt=new G_(E,at,O),ut=new J_(V,K,O,R),St=new Z0(V,Zt,K),ot=new ly(V,Zt,K),K.programs=Mt.programs,E.capabilities=O,E.extensions=Zt,E.properties=$,E.renderLists=Tt,E.shadowMap=Xt,E.state=R,E.info=K}x!==pn&&(_=new dy(x,e.width,e.height,a,i,s));let Ot=new ah(E,V);this.xr=Ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=Zt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Zt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(L){L!==void 0&&(X=L,this.setSize(mt,Y,!1))},this.getSize=function(L){return L.set(mt,Y)},this.setSize=function(L,W,et=!0){if(Ot.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=L,Y=W,e.width=Math.floor(L*X),e.height=Math.floor(W*X),et===!0&&(e.style.width=L+"px",e.style.height=W+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(mt*X,Y*X).floor()},this.setDrawingBufferSize=function(L,W,et){mt=L,Y=W,X=et,e.width=Math.floor(L*et),e.height=Math.floor(W*et),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(x===pn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(ft)},this.setViewport=function(L,W,et,j){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,W,et,j),R.viewport(k.copy(ft).multiplyScalar(X).round())},this.getScissor=function(L){return L.copy(gt)},this.setScissor=function(L,W,et,j){L.isVector4?gt.set(L.x,L.y,L.z,L.w):gt.set(L,W,et,j),R.scissor(Z.copy(gt).multiplyScalar(X).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(L){R.setScissorTest(ct=L)},this.setOpaqueSort=function(L){st=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,et=!0){let j=0;if(L){let J=!1;if(H!==null){let Pt=H.texture.format;J=y.has(Pt)}if(J){let Pt=H.texture.type,Dt=m.has(Pt),At=Qt.getClearColor(),Ut=Qt.getClearAlpha(),Bt=At.r,te=At.g,re=At.b;Dt?(v[0]=Bt,v[1]=te,v[2]=re,v[3]=Ut,V.clearBufferuiv(V.COLOR,0,v)):(S[0]=Bt,S[1]=te,S[2]=re,S[3]=Ut,V.clearBufferiv(V.COLOR,0,S))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),A=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Pn,!1),Qt.dispose(),Tt.dispose(),bt.dispose(),$.dispose(),_t.dispose(),at.dispose(),It.dispose(),ut.dispose(),Mt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",nu),Ot.removeEventListener("sessionend",iu),$i.stop()};function ve(L){L.preventDefault(),Rr("WebGLRenderer: Context Lost."),w=!0}function ue(){Rr("WebGLRenderer: Context Restored."),w=!1;let L=K.autoReset,W=Xt.enabled,et=Xt.autoUpdate,j=Xt.needsUpdate,J=Xt.type;Gt(),K.autoReset=L,Xt.enabled=W,Xt.autoUpdate=et,Xt.needsUpdate=j,Xt.type=J}function Pn(L){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xn(L){let W=L.target;W.removeEventListener("dispose",Xn),Jd(W)}function Jd(L){$d(L),$.remove(L)}function $d(L){let W=$.get(L).programs;W!==void 0&&(W.forEach(function(et){Mt.releaseProgram(et)}),L.isShaderMaterial&&Mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,et,j,J,Pt){W===null&&(W=Lt);let Dt=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=ep(L,W,et,j,J);R.setMaterial(j,Dt);let Ut=et.index,Bt=1;if(j.wireframe===!0){if(Ut=rt.getWireframeAttribute(et),Ut===void 0)return;Bt=2}let te=et.drawRange,re=et.attributes.position,Ft=te.start*Bt,fe=(te.start+te.count)*Bt;Pt!==null&&(Ft=Math.max(Ft,Pt.start*Bt),fe=Math.min(fe,(Pt.start+Pt.count)*Bt)),Ut!==null?(Ft=Math.max(Ft,0),fe=Math.min(fe,Ut.count)):re!=null&&(Ft=Math.max(Ft,0),fe=Math.min(fe,re.count));let Ne=fe-Ft;if(Ne<0||Ne===1/0)return;It.setup(J,j,At,et,Ut);let be,_e=St;if(Ut!==null&&(be=vt.get(Ut),_e=ot,_e.setIndex(be)),J.isMesh)j.wireframe===!0?(R.setLineWidth(j.wireframeLinewidth*xt()),_e.setMode(V.LINES)):_e.setMode(V.TRIANGLES);else if(J.isLine){let Ke=j.linewidth;Ke===void 0&&(Ke=1),R.setLineWidth(Ke*xt()),J.isLineSegments?_e.setMode(V.LINES):J.isLineLoop?_e.setMode(V.LINE_LOOP):_e.setMode(V.LINE_STRIP)}else J.isPoints?_e.setMode(V.POINTS):J.isSprite&&_e.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))_e.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ke=J._multiDrawStarts,Nt=J._multiDrawCounts,sn=J._multiDrawCount,ce=Ut?vt.get(Ut).bytesPerElement:1,Sn=$.get(j).currentProgram.getUniforms();for(let qn=0;qn<sn;qn++)Sn.setValue(V,"_gl_DrawID",qn),_e.render(Ke[qn]/ce,Nt[qn])}else if(J.isInstancedMesh)_e.renderInstances(Ft,Ne,J.count);else if(et.isInstancedBufferGeometry){let Ke=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Nt=Math.min(et.instanceCount,Ke);_e.renderInstances(Ft,Ne,Nt)}else _e.render(Ft,Ne)};function eu(L,W,et,j){A!==null&&L.isNodeMaterial&&A.setObject(j,L),z===!0&&Vt.setState(L,et,!1),L.transparent===!0&&L.side===cn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,bo(L,W,j),L.side=ti,L.needsUpdate=!0,bo(L,W,j),L.side=cn):bo(L,W,j)}this.compile=function(L,W,et=null){et===null&&(et=L),A!==null&&A.renderStart(L,W,et),T=bt.get(et),T.init(W),p.push(T),et.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),L!==et&&L.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),A!==null&&A.updateLights(T.state.lightsArray),Q=this.localClippingEnabled,z=Vt.init(this.clippingPlanes,Q),z===!0&&Vt.setGlobalState(this.clippingPlanes,W),A!==null&&Xt.render(T.state.shadowsArray,et,W);let j=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pt=J.material;if(Pt)if(Array.isArray(Pt))for(let Dt=0;Dt<Pt.length;Dt++){let At=Pt[Dt];eu(At,et,W,J),j.add(At)}else eu(Pt,et,W,J),j.add(Pt)}),T=p.pop(),A!==null&&A.renderEnd(),j},this.compileAsync=function(L,W,et=null){let j=this.compile(L,W,et);return new Promise(J=>{function Pt(){if(j.forEach(function(Dt){let Ut=$.get(Dt).currentProgram;(Ut===void 0||Ut.isReady())&&j.delete(Dt)}),j.size===0){J(L);return}setTimeout(Pt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ul=null;function Qd(L){Ul&&Ul(L)}function nu(){$i.stop()}function iu(){$i.start()}let $i=new sd;$i.setAnimationLoop(Qd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(L){Ul=L,Ot.setAnimationLoop(L),L===null?$i.stop():$i.start()},Ot.addEventListener("sessionstart",nu),Ot.addEventListener("sessionend",iu),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;A!==null&&A.renderStart(L,W);let et=Ot.enabled===!0&&Ot.isPresenting===!0,j=_!==null&&(H===null||et)&&_.begin(E,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(W),W=Ot.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,W,H),T=bt.get(L,p.length),T.init(W),T.state.textureUnits=it.getTextureUnits(),p.push(T),tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Rt.setFromProjectionMatrix(tt,Fn,W.reversedDepth),Q=this.localClippingEnabled,z=Vt.init(this.clippingPlanes,Q),M=Tt.get(L,I.length),M.init(),I.push(M),Ot.enabled===!0&&Ot.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&Fl(Dt,W,-1/0,E.sortObjects)}Fl(L,W,0,E.sortObjects),M.finish(),A!==null&&A.updateLights(T.state.lightsArray),E.sortObjects===!0&&M.sort(st,ht),Ct=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Ct&&Qt.addToRenderList(M,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),z===!0&&Vt.beginShadows();let J=T.state.shadowsArray;if(Xt.render(J,L,W),z===!0&&Vt.endShadows(),(j&&_.hasRenderPass())===!1){let Dt=M.opaque,At=M.transmissive;if(T.setupLights(),W.isArrayCamera){let Ut=W.cameras;if(At.length>0)for(let Bt=0,te=Ut.length;Bt<te;Bt++){let re=Ut[Bt];ru(Dt,At,L,re)}Ct&&Qt.render(L);for(let Bt=0,te=Ut.length;Bt<te;Bt++){let re=Ut[Bt];su(M,L,re,re.viewport)}}else At.length>0&&ru(Dt,At,L,W),Ct&&Qt.render(L),su(M,L,W)}H!==null&&B===0&&(it.updateMultisampleRenderTarget(H),it.updateRenderTargetMipmap(H)),j&&_.end(E),L.isScene===!0&&L.onAfterRender(E,L,W),It.resetDefaultState(),D=-1,F=null,p.pop(),p.length>0?(T=p[p.length-1],it.setTextureUnits(T.state.textureUnits),z===!0&&Vt.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,I.pop(),I.length>0?M=I[I.length-1]:M=null,A!==null&&A.renderEnd()};function Fl(L,W,et,j){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLightProbeGrid)T.pushLightProbeGrid(L);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(Rt)){j&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(tt);let Dt=at.update(L),At=L.material;At.visible&&M.push(L,Dt,At,et,yt.z,null,W)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(Rt))){let Dt=at.update(L),At=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),yt.copy(Dt.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(tt)),Array.isArray(At)){let Ut=Dt.groups;for(let Bt=0,te=Ut.length;Bt<te;Bt++){let re=Ut[Bt],Ft=At[re.materialIndex];Ft&&Ft.visible&&M.push(L,Dt,Ft,et,yt.z,re,W)}}else At.visible&&M.push(L,Dt,At,et,yt.z,null,W)}}let Pt=L.children;for(let Dt=0,At=Pt.length;Dt<At;Dt++)Fl(Pt[Dt],W,et,j)}function su(L,W,et,j){let{opaque:J,transmissive:Pt,transparent:Dt}=L;T.setupLightsView(et),z===!0&&Vt.setGlobalState(E.clippingPlanes,et),j&&R.viewport(k.copy(j)),J.length>0&&Mo(J,W,et),Pt.length>0&&Mo(Pt,W,et),Dt.length>0&&Mo(Dt,W,et),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ru(L,W,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Ft=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Je(1,1,{generateMipmaps:!0,type:Ft?Be:pn,minFilter:dn,samples:Math.max(4,O.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let Pt=T.state.transmissionRenderTarget[j.id],Dt=j.viewport||k;Pt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Ut=E.getActiveCubeFace(),Bt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(dt),pt=E.getClearAlpha(),pt<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&Qt.render(et);let te=E.toneMapping;E.toneMapping=vn;let re=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),z===!0&&Vt.setGlobalState(E.clippingPlanes,j),Mo(L,et,j),it.updateMultisampleRenderTarget(Pt),it.updateRenderTargetMipmap(Pt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let fe=0,Ne=W.length;fe<Ne;fe++){let be=W[fe],{object:_e,geometry:Ke,material:Nt,group:sn}=be;if(Nt.side===cn&&_e.layers.test(j.layers)){let ce=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,ou(_e,et,j,Ke,Nt,sn),Nt.side=ce,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(it.updateMultisampleRenderTarget(Pt),it.updateRenderTargetMipmap(Pt))}E.setRenderTarget(At,Ut,Bt),E.setClearColor(dt,pt),re!==void 0&&(j.viewport=re),E.toneMapping=te}function Mo(L,W,et){let j=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Pt=L.length;J<Pt;J++){let Dt=L[J],{object:At,geometry:Ut,group:Bt}=Dt,te=Dt.material;te.allowOverride===!0&&j!==null&&(te=j),At.layers.test(et.layers)&&ou(At,W,et,Ut,te,Bt)}}function ou(L,W,et,j,J,Pt){A!==null&&J.isNodeMaterial&&A.setObject(L,J),L.onBeforeRender(E,W,et,j,J,Pt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(E,W,et,j,L,Pt),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=ln,J.needsUpdate=!0,E.renderBufferDirect(et,W,j,J,L,Pt),J.side=ti,J.needsUpdate=!0,E.renderBufferDirect(et,W,j,J,L,Pt),J.side=cn):E.renderBufferDirect(et,W,j,J,L,Pt),L.onAfterRender(E,W,et,j,J,Pt)}function bo(L,W,et){W.isScene!==!0&&(W=Lt);let j=$.get(L),J=T.state.lights,Pt=T.state.shadowsArray,Dt=J.state.version,At=Mt.getParameters(L,J.state,Pt,W,et,T.state.lightProbeGridArray),Ut=Mt.getProgramCacheKey(At),Bt=j.programs;j.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let te=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;j.envMap=_t.get(L.envMap||j.environment,te),j.envMapRotation=j.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Bt===void 0&&(L.addEventListener("dispose",Xn),Bt=new Map,j.programs=Bt);let re=Bt.get(Ut);if(re!==void 0){if(j.currentProgram===re&&j.lightsStateVersion===Dt)return lu(L,At),re}else At.uniforms=Mt.getUniforms(L),A!==null&&L.isNodeMaterial&&A.build(L,et,At),L.onBeforeCompile(At,E),re=Mt.acquireProgram(At,Ut),Bt.set(Ut,re),j.uniforms=At.uniforms;let Ft=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ft.clippingPlanes=Vt.uniform),lu(L,At),j.needsLights=ip(L),j.lightsStateVersion=Dt,j.needsLights&&(Ft.ambientLightColor.value=J.state.ambient,Ft.lightProbe.value=J.state.probe,Ft.sunLights.value=J.state.sun,Ft.sunLightShadows.value=J.state.sunShadow,Ft.directionalLights.value=J.state.directional,Ft.directionalLightShadows.value=J.state.directionalShadow,Ft.spotLights.value=J.state.spot,Ft.spotLightShadows.value=J.state.spotShadow,Ft.rectAreaLights.value=J.state.rectArea,Ft.ltc_1.value=J.state.rectAreaLTC1,Ft.ltc_2.value=J.state.rectAreaLTC2,Ft.pointLights.value=J.state.point,Ft.pointLightShadows.value=J.state.pointShadow,Ft.hemisphereLights.value=J.state.hemi,Ft.sunShadowMatrix.value=J.state.sunShadowMatrix,Ft.sunShadowCascade.value=J.state.sunShadowCascade,Ft.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ft.spotLightMatrix.value=J.state.spotLightMatrix,Ft.spotLightMap.value=J.state.spotLightMap,Ft.pointShadowMatrix.value=J.state.pointShadowMatrix),j.lightProbeGrid=T.state.lightProbeGridArray.length>0,j.currentProgram=re,j.uniformsList=null,re}function au(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=cr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function lu(L,W){let et=$.get(L);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function tp(L,W){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;b.setFromMatrixPosition(W.matrixWorld);for(let et=0,j=L.length;et<j;et++){let J=L[et];if(J.texture!==null&&J.boundingBox.containsPoint(b))return J}return null}function ep(L,W,et,j,J){W.isScene!==!0&&(W=Lt),it.resetTextureUnits();let Pt=W.fog,Dt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,At=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ne.workingColorSpace,Ut=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Bt=_t.get(j.envMap||Dt,Ut),te=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,re=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ft=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Ne=!!et.morphAttributes.color,be=vn;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(be=E.toneMapping);let _e=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ke=_e!==void 0?_e.length:0,Nt=$.get(j),sn=T.state.lights;if(z===!0&&(Q===!0||L!==F)){let Me=L===F&&j.id===D;Vt.setState(j,L,Me)}let ce=!1;j.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==sn.state.version||Nt.outputColorSpace!==At||J.isBatchedMesh&&Nt.batching===!1||!J.isBatchedMesh&&Nt.batching===!0||J.isBatchedMesh&&Nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Nt.instancing===!1||!J.isInstancedMesh&&Nt.instancing===!0||J.isSkinnedMesh&&Nt.skinning===!1||!J.isSkinnedMesh&&Nt.skinning===!0||J.isInstancedMesh&&Nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Nt.instancingMorph===!1&&J.morphTexture!==null||Nt.envMap!==Bt||j.fog===!0&&Nt.fog!==Pt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Vt.numPlanes||Nt.numIntersection!==Vt.numIntersection)||Nt.vertexAlphas!==te||Nt.vertexTangents!==re||Nt.morphTargets!==Ft||Nt.morphNormals!==fe||Nt.morphColors!==Ne||Nt.toneMapping!==be||Nt.morphTargetsCount!==Ke||!!Nt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Nt.__version=j.version);let Sn=Nt.currentProgram;ce===!0&&(Sn=bo(j,W,J),A&&j.isNodeMaterial&&A.onUpdateProgram(j,Sn,Nt));let qn=!1,Ii=!1,vs=!1,me=Sn.getUniforms(),Re=Nt.uniforms;if(R.useProgram(Sn.program)&&(qn=!0,Ii=!0,vs=!0),j.id!==D&&(D=j.id,Ii=!0),Nt.needsLights){let Me=tp(T.state.lightProbeGridArray,J);Nt.lightProbeGrid!==Me&&(Nt.lightProbeGrid=Me,Ii=!0)}if(qn||F!==L){R.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),me.setValue(V,"projectionMatrix",L.projectionMatrix),me.setValue(V,"viewMatrix",L.matrixWorldInverse);let Ni=me.map.cameraPosition;Ni!==void 0&&Ni.setValue(V,lt.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&me.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&me.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),F!==L&&(F=L,Ii=!0,vs=!0)}if(Nt.needsLights&&(sn.state.sunShadowMap.length>0&&me.setValue(V,"sunShadowMap",sn.state.sunShadowMap,it),sn.state.directionalShadowMap.length>0&&me.setValue(V,"directionalShadowMap",sn.state.directionalShadowMap,it),sn.state.spotShadowMap.length>0&&me.setValue(V,"spotShadowMap",sn.state.spotShadowMap,it),sn.state.pointShadowMap.length>0&&me.setValue(V,"pointShadowMap",sn.state.pointShadowMap,it)),J.isSkinnedMesh){me.setOptional(V,J,"bindMatrix"),me.setOptional(V,J,"bindMatrixInverse");let Me=J.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),me.setValue(V,"boneTexture",Me.boneTexture,it))}J.isBatchedMesh&&(me.setOptional(V,J,"batchingTexture"),me.setValue(V,"batchingTexture",J._matricesTexture,it),me.setOptional(V,J,"batchingIdTexture"),me.setValue(V,"batchingIdTexture",J._indirectTexture,it),me.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&me.setValue(V,"batchingColorTexture",J._colorsTexture,it));let Li=et.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&q.update(J,et,Sn),(Ii||Nt.receiveShadow!==J.receiveShadow)&&(Nt.receiveShadow=J.receiveShadow,me.setValue(V,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(Re.envMapIntensity.value=W.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Q_()),Ii){if(me.setValue(V,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&np(Re,vs),Pt&&j.fog===!0&&zt.refreshFogUniforms(Re,Pt),zt.refreshMaterialUniforms(Re,j,X,Y,T.state.transmissionRenderTarget[L.id]),Nt.needsLights&&Nt.lightProbeGrid){let Me=Nt.lightProbeGrid;Re.probesSH.value=Me.texture,Re.probesMin.value.copy(Me.boundingBox.min),Re.probesMax.value.copy(Me.boundingBox.max),Re.probesResolution.value.copy(Me.resolution)}cr.upload(V,au(Nt),Re,it)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(cr.upload(V,au(Nt),Re,it),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&me.setValue(V,"center",J.center),me.setValue(V,"modelViewMatrix",J.modelViewMatrix),me.setValue(V,"normalMatrix",J.normalMatrix),me.setValue(V,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let Me=j.uniformsGroups;for(let Ni=0,Ms=Me.length;Ni<Ms;Ni++){let hu=Me[Ni];ut.update(hu,Sn),ut.bind(hu,Sn)}}return Sn}function np(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function ip(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,W,et){let j=$.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$.get(L.texture).__webglTexture=W,$.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let et=$.get(L);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,et=0){H=L,U=W,B=et;let j=null,J=!1,Pt=!1;if(L){let At=$.get(L);if(At.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(V.FRAMEBUFFER,At.__webglFramebuffer),k.copy(L.viewport),Z.copy(L.scissor),nt=L.scissorTest,R.viewport(k),R.scissor(Z),R.setScissorTest(nt),D=-1;return}else if(At.__webglFramebuffer===void 0)it.setupRenderTarget(L);else if(At.__hasExternalTextures)it.rebindTextures(L,$.get(L.texture).__webglTexture,$.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let te=L.depthTexture;if(At.__boundDepthTexture!==te){if(te!==null&&$.has(te)&&(L.width!==te.image.width||L.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let Bt=$.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Bt[W])?j=Bt[W][et]:j=Bt[W],J=!0):L.samples>0&&it.useMultisampledRTT(L)===!1?j=$.get(L).__webglMultisampledFramebuffer:Array.isArray(Bt)?j=Bt[et]:j=Bt,k.copy(L.viewport),Z.copy(L.scissor),nt=L.scissorTest}else k.copy(ft).multiplyScalar(X).floor(),Z.copy(gt).multiplyScalar(X).floor(),nt=ct;if(et!==0&&(j=C),R.bindFramebuffer(V.FRAMEBUFFER,j)&&R.drawBuffers(L,j),R.viewport(k),R.scissor(Z),R.setScissorTest(nt),J){let At=$.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,et)}else if(Pt){let At=W;for(let Ut=0;Ut<L.textures.length;Ut++){let Bt=$.get(L.textures[Ut]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,et,At)}}else if(L!==null&&et!==0){let At=$.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,At.__webglTexture,et)}D=-1};function cu(L){let W=$.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=O.textureFormatReadable(L.format),W.__typeReadable=O.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,et,j,J,Pt,Dt,At=0){if(!(L&&L.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){R.bindFramebuffer(V.FRAMEBUFFER,Ut);try{let Bt=L.textures[At],te=Bt.format,re=Bt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+At);let Ft=cu(Bt);if(Ft.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-j&&et>=0&&et<=L.height-J&&V.readPixels(W,et,j,J,wt.convert(te),wt.convert(re),Pt)}finally{let Bt=H!==null?$.get(H).__webglFramebuffer:null;R.bindFramebuffer(V.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(L,W,et,j,J,Pt,Dt,At=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(W>=0&&W<=L.width-j&&et>=0&&et<=L.height-J){R.bindFramebuffer(V.FRAMEBUFFER,Ut);let Bt=L.textures[At],te=Bt.format,re=Bt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+At);let Ft=cu(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,fe),V.bufferData(V.PIXEL_PACK_BUFFER,Pt.byteLength,V.STREAM_READ),V.readPixels(W,et,j,J,wt.convert(te),wt.convert(re),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ne=H!==null?$.get(H).__webglFramebuffer:null;R.bindFramebuffer(V.FRAMEBUFFER,Ne);let be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await If(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(fe),V.deleteSync(be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,et=0){let j=Math.pow(2,-et),J=Math.floor(L.image.width*j),Pt=Math.floor(L.image.height*j),Dt=W!==null?W.x:0,At=W!==null?W.y:0;it.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,Dt,At,J,Pt),R.unbindTexture()},this.copyTextureToTexture=function(L,W,et=null,j=null,J=0,Pt=0){let Dt,At,Ut,Bt,te,re,Ft,fe,Ne,be=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(et!==null)Dt=et.max.x-et.min.x,At=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Bt=et.min.x,te=et.min.y,re=et.isBox3?et.min.z:0;else{let Re=Math.pow(2,-J);Dt=Math.floor(be.width*Re),At=Math.floor(be.height*Re),L.isDataArrayTexture?Ut=be.depth:L.isData3DTexture?Ut=Math.floor(be.depth*Re):Ut=1,Bt=0,te=0,re=0}j!==null?(Ft=j.x,fe=j.y,Ne=j.z):(Ft=0,fe=0,Ne=0);let _e=wt.convert(W.format),Ke=wt.convert(W.type),Nt;W.isData3DTexture?(it.setTexture3D(W,0),Nt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(it.setTexture2DArray(W,0),Nt=V.TEXTURE_2D_ARRAY):(it.setTexture2D(W,0),Nt=V.TEXTURE_2D),R.activeTexture(V.TEXTURE0),R.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let sn=R.getParameter(V.UNPACK_ROW_LENGTH),ce=R.getParameter(V.UNPACK_IMAGE_HEIGHT),Sn=R.getParameter(V.UNPACK_SKIP_PIXELS),qn=R.getParameter(V.UNPACK_SKIP_ROWS),Ii=R.getParameter(V.UNPACK_SKIP_IMAGES);R.pixelStorei(V.UNPACK_ROW_LENGTH,be.width),R.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be.height),R.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),R.pixelStorei(V.UNPACK_SKIP_ROWS,te),R.pixelStorei(V.UNPACK_SKIP_IMAGES,re);let vs=L.isDataArrayTexture||L.isData3DTexture,me=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Re=$.get(L),Li=$.get(W),Me=$.get(Re.__renderTarget),Ni=$.get(Li.__renderTarget);R.bindFramebuffer(V.READ_FRAMEBUFFER,Me.__webglFramebuffer),R.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Ms=0;Ms<Ut;Ms++)vs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$.get(L).__webglTexture,J,re+Ms),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$.get(W).__webglTexture,Pt,Ne+Ms)),V.blitFramebuffer(Bt,te,Dt,At,Ft,fe,Dt,At,V.DEPTH_BUFFER_BIT,V.NEAREST);R.bindFramebuffer(V.READ_FRAMEBUFFER,null),R.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||$.has(L)){let Re=$.get(L),Li=$.get(W);R.bindFramebuffer(V.READ_FRAMEBUFFER,P),R.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Me=0;Me<Ut;Me++)vs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Re.__webglTexture,J,re+Me):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,J),me?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Li.__webglTexture,Pt,Ne+Me):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Li.__webglTexture,Pt),J!==0?V.blitFramebuffer(Bt,te,Dt,At,Ft,fe,Dt,At,V.COLOR_BUFFER_BIT,V.NEAREST):me?V.copyTexSubImage3D(Nt,Pt,Ft,fe,Ne+Me,Bt,te,Dt,At):V.copyTexSubImage2D(Nt,Pt,Ft,fe,Bt,te,Dt,At);R.bindFramebuffer(V.READ_FRAMEBUFFER,null),R.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else me?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Nt,Pt,Ft,fe,Ne,Dt,At,Ut,_e,Ke,be.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,Pt,Ft,fe,Ne,Dt,At,Ut,_e,be.data):V.texSubImage3D(Nt,Pt,Ft,fe,Ne,Dt,At,Ut,_e,Ke,be):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pt,Ft,fe,Dt,At,_e,Ke,be.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pt,Ft,fe,be.width,be.height,_e,be.data):V.texSubImage2D(V.TEXTURE_2D,Pt,Ft,fe,Dt,At,_e,Ke,be);R.pixelStorei(V.UNPACK_ROW_LENGTH,sn),R.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ce),R.pixelStorei(V.UNPACK_SKIP_PIXELS,Sn),R.pixelStorei(V.UNPACK_SKIP_ROWS,qn),R.pixelStorei(V.UNPACK_SKIP_IMAGES,Ii),Pt===0&&W.generateMipmaps&&V.generateMipmap(Nt),R.unbindTexture()},this.initRenderTarget=function(L){$.get(L).__webglFramebuffer===void 0&&it.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?it.setTextureCube(L,0):L.isData3DTexture?it.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?it.setTexture2DArray(L,0):it.setTexture2D(L,0),R.unbindTexture()},this.resetState=function(){U=0,B=0,H=null,R.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function lh(r,t){if(t===kc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===rr||t===so){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===rr)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function ud(r){let t=new Map,e=new Map,n=r.clone();return fd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function fd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)fd(r.children[n],t.children[n],e)}var pl=class extends kn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new xh(e)}),this.register(function(e){return new vh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new fh(e)}),this.register(function(e){return new ml(e,se.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ml(e,se.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Rh(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ai.extractUrlBase(t);o=Ai.resolveURL(c,this.path)}else o=Ai.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new hs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(f){e(f),s.manager.itemEnd(t)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===yd){try{o[se.KHR_BINARY_GLTF]=new Ch(t)}catch(u){i&&i(u);return}s=JSON.parse(o[se.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fh(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case se.KHR_MATERIALS_UNLIT:o[u]=new dh;break;case se.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ph(s,this.dracoLoader);break;case se.KHR_TEXTURE_TRANSFORM:o[u]=new Ih;break;case se.KHR_MESH_QUANTIZATION:o[u]=new Lh;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function tx(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Ie(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fh=class{constructor(t){this.parser=t,this.name=se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,f=new Ht(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Ee);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ei(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yr(f),c.distance=u;break;case"spot":c=new qr(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},dh=class{constructor(){this.name=se.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(t,e,n){let i=[];t.color=new Ht(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ee),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ce))}return Promise.all(i)}},ph=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new jt(s,s)}return Promise.all(i)}},gh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},yh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},_h=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Ht(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Ee)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ce)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},xh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},vh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Ht().setRGB(s[0],s[1],s[2],Ee),Promise.all(i)}},Mh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IOR}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},bh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Ht().setRGB(s[0],s[1],s[2],Ee),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ce)),Promise.all(i)}},Sh=class{constructor(t){this.parser=t,this.name=se.EXT_MATERIALS_BUMP}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},wh=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ie(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ie(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Th=class{constructor(t){this.parser=t,this.name=se.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Eh=class{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Ah=class{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},ml=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,u=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(d),f,u,h,i.mode,i.filter),d})})}else return null}},Rh=class{constructor(t){this.name=se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==An.TRIANGLES&&c.mode!==An.TRIANGLE_STRIP&&c.mode!==An.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let g of u){let x=new Wt,y=new G,m=new ye,v=new G(1,1,1),S=new Dr(g.geometry,g.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(y,m,v));let b=null;for(let M in l)if(M==="_COLOR_0"){let T=l[M];S.instanceColor=new xi(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(b===null){let I=S.geometry;b=new $e,b.name=I.name;for(let p in I.attributes)b.setAttribute(p,I.attributes[p]);for(let p in I.morphAttributes)b.morphAttributes[p]=I.morphAttributes[p];I.index!==null&&b.setIndex(I.index),b.morphTargetsRelative=I.morphTargetsRelative;for(let p of I.groups)b.addGroup(p.start,p.count,p.materialIndex);I.boundingBox!==null&&(b.boundingBox=I.boundingBox.clone()),I.boundingSphere!==null&&(b.boundingSphere=I.boundingSphere.clone()),b.drawRange.start=I.drawRange.start,b.drawRange.count=I.drawRange.count,b.userData=Object.assign({},I.userData),S.geometry=b}let T=l[M];b.setAttribute(M,new xi(T.array,T.itemSize,T.normalized))}we.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},yd="glTF",lo=12,dd={JSON:1313821514,BIN:5130562},Ch=class{constructor(t){this.name=se.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lo,s=new DataView(t,lo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===dd.JSON){let c=new Uint8Array(t,lo+o,a);this.content=n.decode(c)}else if(l===dd.BIN){let c=lo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let u=Dh[f]||f.toLowerCase();a[u]=o[f]}for(let f in t.attributes){let u=Dh[f]||f.toLowerCase();if(o[f]!==void 0){let h=n.accessors[t.attributes[f]],d=fr[h.componentType];c[u]=d.name,l[u]=h.normalized===!0}}return e.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){i.decodeDracoFile(f,function(d){for(let g in d.attributes){let x=d.attributes[g],y=l[g];y!==void 0&&(x.normalized=y)}u(d)},a,c,Ee,h)})})}},Ih=class{constructor(){this.name=se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Lh=class{constructor(){this.name=se.KHR_MESH_QUANTIZATION}},gl=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-e,u=(n-e)/f,h=u*u,d=h*u,g=t*c,x=g-c,y=-2*d+3*h,m=d-h,v=1-y,S=m-h+u;for(let b=0;b!==a;b++){let M=o[x+b+a],T=o[x+b+l]*f,I=o[g+b+a],p=o[g+b]*f;s[b]=v*M+S*T+y*I+m*p}return s}},ex=new ye,Nh=class extends gl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return ex.fromArray(s).normalize().toArray(s),s}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pd={9728:Pe,9729:ae,9984:ba,9985:er,9986:ds,9987:dn},md={33071:Fe,33648:Vi,10497:Tn},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nx={CUBICSPLINE:void 0,LINEAR:rs,STEP:ss},hh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ix(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),r.DefaultMaterial}function gs(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function sx(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,f=t.length;c<f;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,f=t.length;c<f;c++){let u=t[c];if(n){let h=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function rx(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ox(r){let t,e=r.extensions&&r.extensions[se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+uh(e.attributes):t=r.indices+":"+uh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+uh(r.targets[n]);return t}function uh(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Uh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ax(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lx=new Wt,Fh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new tx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Wr(this.options.manager):this.textureLoader=new Kr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gs(s,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())s(f,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[se.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ai.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=ch[i.type],a=fr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ge(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=ch[i.type],c=fr[i.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,y;if(d&&d!==u){let m=Math.floor(h/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=e.cache.get(v);S||(x=new c(a,m*d,i.count*d/f),S=new Ws(x,d/f),e.cache.add(v,S)),y=new Xs(S,l,h%d/f,g)}else a===null?x=new c(i.count*l):x=new c(a,h,i.count*l),y=new ge(x,l,g);if(i.sparse!==void 0){let m=ch.SCALAR,v=fr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,M=new v(o[1],S,i.sparse.count*m),T=new c(o[2],b,i.sparse.count*l);a!==null&&(y=new ge(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let I=0,p=M.length;I<p;I++){let _=M[I];if(y.setX(_,T[I*l]),l>=2&&y.setY(_,T[I*l+1]),l>=3&&y.setZ(_,T[I*l+2]),l>=4&&y.setW(_,T[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=g}return y})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return f.magFilter=pd[h.magFilter]||ae,f.minFilter=pd[h.minFilter]||dn,f.wrapS=md[h.wrapS]||Tn,f.wrapT=md[h.wrapT]||Tn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Pe&&f.minFilter!==ae,i.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(h,d){let g=h;e.isImageBitmapLoader===!0&&(g=function(x){let y=new Oe(x);y.needsUpdate=!0,h(y)}),e.load(Ai.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||ax(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[se.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[se.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[se.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ks,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Mi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[se.KHR_MATERIALS_UNLIT]){let u=i[se.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Ee),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ce)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=cn);let f=s.alphaMode||hh.OPAQUE;if(f===hh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===hh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Bn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new jt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Bn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Bn){let u=s.emissiveFactor;a.emissive=new Ht().setRGB(u[0],u[1],u[2],Ee)}return s.emissiveTexture!==void 0&&o!==Bn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ce)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),si(u,s),e.associations.set(u,{materials:t}),s.extensions&&gs(i,u,s),u})}createUniqueName(t){let e=xe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return gd(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],f=ox(c),u=i[f];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[se.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=gd(new $e,c,e),c.mode===An.TRIANGLE_STRIP?h=h.then(d=>lh(d,so)):c.mode===An.TRIANGLE_FAN&&(h=h.then(d=>lh(d,rr))),i[f]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?ix(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let d=0,g=f.length;d<g;d++){let x=f[d],y=o[d],m,v=c[d];if(y.mode===An.TRIANGLES||y.mode===An.TRIANGLE_STRIP||y.mode===An.TRIANGLE_FAN||y.mode===void 0){let S=s.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&b?new Nr(x,v):new Te(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(y.mode===An.LINES)m=new Ur(x,v);else if(y.mode===An.LINE_STRIP)m=new cs(x,v);else if(y.mode===An.LINE_LOOP)m=new Fr(x,v);else if(y.mode===An.POINTS)m=new Or(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(m.geometry.morphAttributes).length>0&&rx(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),si(m,s),y.extensions&&gs(i,m,y),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&gs(i,u[0],s),u[0];let h=new _n;s.extensions&&gs(i,h,s),e.associations.set(h,{meshes:t});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ue(or.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let u=o[c];if(u){a.push(u);let h=new Wt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ls(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],f=[];for(let u=0,h=i.channels.length;u<h;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,y=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],g=u[2],x=u[3],y=u[4],m=[];for(let S=0,b=h.length;S<b;S++){let M=h[S],T=d[S],I=g[S],p=x[S],_=y[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let E=n._createAnimationTracks(M,T,I,p,_);if(E)for(let w=0;w<E.length;w++)m.push(E[w])}let v=new Hr(s,void 0,m);return si(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,lx)});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,g=u[0];f.pivot=new G().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],g.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let f;if(s.isBone===!0?f=new qs:c.length>1?f=new _n:c.length===1?f=c[0]:f=new we,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=o),si(f,s),s.extensions&&gs(n,f,s),s.matrix!==void 0){let u=new Wt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new _n;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&gs(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?s.add(ud(h)):s.add(h)}let c=f=>{let u=new Map;for(let[h,d]of i.associations)(h instanceof un||h instanceof Oe)&&u.set(h,d);return f.traverse(h=>{let d=i.associations.get(h);d!=null&&u.set(h,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Zi[s.path]===Zi.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let f;switch(Zi[s.path]){case Zi.weights:f=Si;break;case Zi.rotation:f=wi;break;case Zi.translation:case Zi.scale:f=Gi;break;default:n.itemSize===1?f=Si:f=Gi;break}let u=i.interpolation!==void 0?nx[i.interpolation]:rs,h=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new f(l[d]+"."+Zi[s.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Uh(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof wi?Nh:gl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cx(r,t,e){let n=t.attributes,i=new xn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){let f=Uh(fr[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new G,l=new G;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let h=e.json.accessors[u.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let x=Uh(fr[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function gd(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Dh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ne.workingColorSpace!==Ee&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ne.workingColorSpace}" not supported.`),si(r,t),cx(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?sx(r,t.targets,e):r})}var yl=class extends Gr{constructor(t){super(t),this.type=Be}parse(t){let o=function(p,_){switch(p){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},u=function(p,_,E){_=_||1024;let A=p.pos,C=-1,P=0,N="",U=String.fromCharCode.apply(null,new Uint16Array(p.subarray(A,A+128)));for(;0>(C=U.indexOf(`
`))&&P<_&&A<p.byteLength;)N+=U,P+=U.length,A+=128,U=String.fromCharCode.apply(null,new Uint16Array(p.subarray(A,A+128)));return-1<C?(E!==!1&&(p.pos+=P+C+1),N+U.slice(0,C)):!1},h=function(p){let _=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,U;for((p.pos>=p.byteLength||!(N=u(p)))&&o(1,"no header found"),(U=N.match(_))||o(3,"bad initial token"),P.valid|=1,P.programtype=U[1],P.string+=N+`
`;N=u(p),N!==!1;){if(P.string+=N+`
`,N.charAt(0)==="#"){P.comments+=N+`
`;continue}if((U=N.match(E))&&(P.gamma=parseFloat(U[1])),(U=N.match(w))&&(P.exposure=parseFloat(U[1])),(U=N.match(A))&&(P.valid|=2,P.format=U[1]),(U=N.match(C))&&(P.valid|=4,P.height=parseInt(U[1],10),P.width=parseInt(U[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},d=function(p,_,E){let w=_;if(w<8||w>32767||p[0]!==2||p[1]!==2||p[2]&128)return new Uint8Array(p);w!==(p[2]<<8|p[3])&&o(3,"wrong scanline width");let A=new Uint8Array(4*_*E);A.length||o(4,"unable to allocate buffer space");let C=0,P=0,N=4*w,U=new Uint8Array(4),B=new Uint8Array(N),H=E;for(;H>0&&P<p.byteLength;){P+4>p.byteLength&&o(1),U[0]=p[P++],U[1]=p[P++],U[2]=p[P++],U[3]=p[P++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=w)&&o(3,"bad rgbe scanline format");let D=0,F;for(;D<N&&P<p.byteLength;){F=p[P++];let Z=F>128;if(Z&&(F-=128),(F===0||D+F>N)&&o(3,"bad scanline data"),Z){let nt=p[P++];for(let dt=0;dt<F;dt++)B[D++]=nt}else B.set(p.subarray(P,P+F),D),D+=F,P+=F}let k=w;for(let Z=0;Z<k;Z++){let nt=0;A[C]=B[Z+nt],nt+=w,A[C+1]=B[Z+nt],nt+=w,A[C+2]=B[Z+nt],nt+=w,A[C+3]=B[Z+nt],C+=4}H--}return A},g=function(p,_,E,w){let A=p[_+3],C=Math.pow(2,A-128)/255;E[w+0]=p[_+0]*C,E[w+1]=p[_+1]*C,E[w+2]=p[_+2]*C,E[w+3]=1},x=function(p,_,E,w){let A=p[_+3],C=Math.pow(2,A-128)/255;E[w+0]=Jn.toHalfFloat(Math.min(p[_+0]*C,65504)),E[w+1]=Jn.toHalfFloat(Math.min(p[_+1]*C,65504)),E[w+2]=Jn.toHalfFloat(Math.min(p[_+2]*C,65504)),E[w+3]=Jn.toHalfFloat(1)},y=new Uint8Array(t);y.pos=0;let m=h(y),v=m.width,S=m.height,b=d(y.subarray(y.pos),v,S),M,T,I;switch(this.type){case qe:I=b.length/4;let p=new Float32Array(I*4);for(let E=0;E<I;E++)g(b,E*4,p,E*4);M=p,T=qe;break;case Be:I=b.length/4;let _=new Uint16Array(I*4);for(let E=0;E<I;E++)x(b,E*4,_,E*4);M=_,T=Be;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:S,data:M,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T,colorSpace:Ee,minFilter:ae,magFilter:ae,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Mn=Uint8Array,dr=Uint16Array,hx=Int32Array,_d=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xd=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ux=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vd=function(r,t){for(var e=new dr(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new hx(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Md=vd(_d,2),bd=Md.b,fx=Md.r;bd[28]=258,fx[258]=28;var Sd=vd(xd,0),dx=Sd.b,HS=Sd.r,kh=new dr(32768);for(he=0;he<32768;++he)Ci=(he&43690)>>1|(he&21845)<<1,Ci=(Ci&52428)>>2|(Ci&13107)<<2,Ci=(Ci&61680)>>4|(Ci&3855)<<4,kh[he]=((Ci&65280)>>8|(Ci&255)<<8)>>1;var Ci,he,co=(function(r,t,e){for(var n=r.length,i=0,s=new dr(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new dr(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new dr(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],f=t-r[i],u=o[r[i]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)a[kh[u]>>l]=c}else for(a=new dr(n),i=0;i<n;++i)r[i]&&(a[i]=kh[o[r[i]-1]++]>>15-r[i]);return a}),ho=new Mn(288);for(he=0;he<144;++he)ho[he]=8;var he;for(he=144;he<256;++he)ho[he]=9;var he;for(he=256;he<280;++he)ho[he]=7;var he;for(he=280;he<288;++he)ho[he]=8;var he,wd=new Mn(32);for(he=0;he<32;++he)wd[he]=5;var he;var px=co(ho,9,1);var mx=co(wd,5,1),Oh=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Vn=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Bh=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},gx=function(r){return(r+7)/8|0},yx=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new Mn(r.subarray(t,e))};var _x=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hn=function(r,t,e){var n=new Error(t||_x[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Hn),!e)throw n;return n},xx=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new Mn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Mn(i*3));var c=function(ft){var gt=e.length;if(ft>gt){var ct=new Mn(Math.max(gt*2,ft));ct.set(e),e=ct}},f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,g=t.d,x=t.m,y=t.n,m=i*8;do{if(!d){f=Vn(r,u,1);var v=Vn(r,u+1,3);if(u+=3,v)if(v==1)d=px,g=mx,x=9,y=5;else if(v==2){var T=Vn(r,u,31)+257,I=Vn(r,u+10,15)+4,p=T+Vn(r,u+5,31)+1;u+=14;for(var _=new Mn(p),E=new Mn(19),w=0;w<I;++w)E[ux[w]]=Vn(r,u+w*3,7);u+=I*3;for(var A=Oh(E),C=(1<<A)-1,P=co(E,A,1),w=0;w<p;){var N=P[Vn(r,u,C)];u+=N&15;var S=N>>4;if(S<16)_[w++]=S;else{var U=0,B=0;for(S==16?(B=3+Vn(r,u,3),u+=2,U=_[w-1]):S==17?(B=3+Vn(r,u,7),u+=3):S==18&&(B=11+Vn(r,u,127),u+=7);B--;)_[w++]=U}}var H=_.subarray(0,T),D=_.subarray(T);x=Oh(H),y=Oh(D),d=co(H,x,1),g=co(D,y,1)}else Hn(1);else{var S=gx(u)+4,b=r[S-4]|r[S-3]<<8,M=S+b;if(M>i){l&&Hn(0);break}a&&c(h+b),e.set(r.subarray(S,M),h),t.b=h+=b,t.p=u=M*8,t.f=f;continue}if(u>m){l&&Hn(0);break}}a&&c(h+131072);for(var F=(1<<x)-1,k=(1<<y)-1,Z=u;;Z=u){var U=d[Bh(r,u)&F],nt=U>>4;if(u+=U&15,u>m){l&&Hn(0);break}if(U||Hn(2),nt<256)e[h++]=nt;else if(nt==256){Z=u,d=null;break}else{var dt=nt-254;if(nt>264){var w=nt-257,pt=_d[w];dt=Vn(r,u,(1<<pt)-1)+bd[w],u+=pt}var mt=g[Bh(r,u)&k],Y=mt>>4;mt||Hn(3),u+=mt&15;var D=dx[Y];if(Y>3){var pt=xd[Y];D+=Bh(r,u)&(1<<pt)-1,u+=pt}if(u>m){l&&Hn(0);break}a&&c(h+131072);var X=h+dt;if(h<D){var st=s-D,ht=Math.min(D,X);for(st+h<0&&Hn(3);h<ht;++h)e[h]=n[st+h]}for(;h<X;++h)e[h]=e[h-D]}}t.l=d,t.p=Z,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=g,t.n=y)}while(!f);return h!=e.length&&o?yx(e,0,h):e.subarray(0,h)};var vx=new Mn(0);var Mx=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Hn(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},bx=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Td(r,t){var e=Mx(r);return e+8>r.length&&Hn(6,"invalid gzip data"),xx(r.subarray(e,-8),{i:2},t&&t.out||new Mn(bx(r)),t&&t.dictionary)}var Sx=typeof TextDecoder<"u"&&new TextDecoder,wx=0;try{Sx.decode(vx,{stream:!0}),wx=1}catch{}var He={soft:[.35,.2,"warm"],happy:[.7,.5,"warm"],love:[.8,.35,"warm"],shy:[.45,.45,"warm"],playful:[.6,.6,"warm"],excited:[.8,.85,"warm"],surprised:[.2,.8,"open"],tired:[0,.1,"low"],worried:[-.4,.5,"low"],sad:[-.6,.25,"sad"],hurt:[-.6,.5,"sad"],crying:[-.85,.6,"sad"],pouty:[-.2,.4,"cross"],annoyed:[-.45,.6,"cross"],angry:[-.75,.85,"cross"]},Tx=[["soft","happy"],["soft","love"],["soft","shy"],["soft","playful"],["soft","worried"],["soft","sad"],["soft","tired"],["soft","surprised"],["soft","pouty"],["happy","love"],["happy","playful"],["happy","excited"],["happy","shy"],["happy","surprised"],["love","shy"],["playful","shy"],["playful","excited"],["playful","pouty"],["excited","surprised"],["surprised","worried"],["worried","sad"],["worried","hurt"],["worried","annoyed"],["worried","tired"],["tired","sad"],["sad","hurt"],["sad","crying"],["sad","pouty"],["hurt","crying"],["hurt","annoyed"],["hurt","angry"],["hurt","pouty"],["pouty","annoyed"],["annoyed","angry"]],_l={};for(let r of Object.keys(He))_l[r]=new Set;for(let[r,t]of Tx)_l[r].add(t),_l[t].add(r);var pr={grin:2.5,smile:3,giggle:1.2,laugh:1.8,smirk:1.5,wink:.5,sigh:3.5,gasp:.8,eyeroll:1,sniffle:.6},zh={grin:{cross:"smirk",sad:"smile",low:"smile"},giggle:{cross:"smirk",sad:"smile",low:"smile"},laugh:{cross:"smirk"},wink:{cross:null,sad:null,low:null,open:null},smirk:{sad:null},eyeroll:{sad:null,low:null}},Ed={grin:"happy",smile:"soft",giggle:"playful",laugh:"happy",smirk:"playful",wink:"playful",gasp:"surprised",sniffle:"sad",blush:"shy"},Ex={smiling:"smile",smiles:"smile",grins:"grin",grinning:"grin",giggles:"giggle",giggling:"giggle",laughs:"laugh",laughing:"laugh",smirks:"smirk",smirking:"smirk",winks:"wink",winking:"wink",sighs:"sigh",sighing:"sigh",gasps:"gasp","eye roll":"eyeroll","eye-roll":"eyeroll","rolls eyes":"eyeroll",sniff:"sniffle",sniffles:"sniffle",blushes:"blush",blushing:"blush",teary:"crying",tearful:"crying",tears:"crying",cry:"crying",cries:"crying",sobbing:"crying",weeping:"crying",warm:"soft",calm:"soft",gentle:"soft",neutral:"soft",serious:"soft",tender:"love",loving:"love",cheeky:"playful",teasing:"playful",naughty:"playful",pout:"pouty",pouting:"pouty",sulky:"pouty",naraz:"pouty",irritated:"annoyed",cross:"annoyed",mad:"angry",furious:"angry",upset:"hurt",low:"sad",concerned:"worried",sleepy:"tired",shocked:"surprised"},Rd=new Set([...Object.keys(He),...Object.keys(pr),"blush"]);function Cd(r){let t=String(r||"").toLowerCase().split(/\s+/).filter(Boolean).join(" ");return t=Ex[t]||t,Rd.has(t)?t:null}var Vh=1.5,Pd=.6,Ax=20,Rx=90,Hh=.6,Cx=.3,Px={sad:45,cross:30},xl={tears:{attack:4,half:90},redness:{attack:12,half:360},blush:{attack:8,half:60},flush:{attack:5,half:60}},fo=Object.keys(xl),Ix={surprised:.55,annoyed:.75,angry:.8,excited:.8,sad:.93,hurt:.92,crying:.88},Lx={crying:{tears:1,redness:.8},hurt:{tears:.35,redness:.25},sad:{tears:.2},shy:{blush:.6},love:{blush:.25},angry:{flush:.7},annoyed:{flush:.3}},Nx={loving:"love",playful:"playful",caring:"soft",excited:"excited",pouty:"pouty",tired:"tired",thoughtful:"soft",low:"sad"},Dx={playful:"playful",pouty:"pouty",low:"sad",excited:"excited",caring:"soft",loving:"love",thoughtful:"soft"},Ux=/(?<=[.!?।…])\s+|\n+/u,Fx=[["laugh",/\b(?:haha+\w*|lol|lmao)\b|हाहा|😂|🤣/iu],["giggle",/\b(?:hehe+|hihi+)\b|हेहे|🤭/iu],["sigh",/^\W*(?:uff+|haye|hmm+)\b|^\W*(?:उफ़्फ़|उफ़|हाय|हम्म)/iu],["wink",/😉|😜/u],["blush",/\bsharma\w*|शर्मा|😳|☺|🙈/iu],["gasp",/^\W*(?:omg|oh my god)\b|हे भगवान|😱/iu],["crying",/😭|\bro (?:rahi|padi|di)\b|रो (?:रही|पड़ी|दी)/iu],["pouty",/\bhmph\b|😤|😒|\bkutti\b/iu],["sad",/😢|😔|🥺/u]];function Gh(r){return String(r||"").split(Ux).map(t=>(t||"").trim()).filter(Boolean)}function Wh(r){return Fx.filter(([,t])=>t.test(r||"")).map(([t])=>t)}var Ad=r=>String(r).toLowerCase().replace(/[^\p{L}\p{N}\p{M}_]/gu,"");function Ox(r,t){let e=(i,s,o,a)=>{let l=0,c=0,f=0,u={};for(let h=i;h<s;h++){let d={};for(let g=o;g<a;g++)if(r[h]===t[g]){let x=(u[g-1]||0)+1;d[g]=x,x>l&&(l=x,c=h-x+1,f=g-x+1)}Object.assign(u,{});for(let g in u)delete u[g];Object.assign(u,d)}return l?l+e(i,c,o,f)+e(c+l,s,f+l,a):0},n=r.length+t.length;return n?2*e(0,r.length,0,t.length)/n:0}var Bx=(r,t)=>Math.hypot(He[r][0]-He[t][0],He[r][1]-He[t][1]);function uo(r,t){if(r===t)return[r];let e={[r]:[0,[r]]},n=[[0,[r]]];for(;n.length;){n.sort((a,l)=>a[0]-l[0]);let[i,s]=n.shift(),o=s[s.length-1];if(o===t)return s;if(!(i>e[o][0]))for(let a of[..._l[o]].sort()){let l=i+1e3+Bx(o,a)+([He[r][2],He[t][2]].includes(He[a][2])?0:.5);(!(a in e)||l<e[a][0])&&(e[a]=[l,[...s,a]],n.push([l,[...s,a]]))}}return[r,t]}function Id(r){let t=r||{},e=parseInt(t.level||1,10)||1;return[Nx[t.mood]||"soft",Math.round((.25+.1*Math.min(3,Math.max(1,e)))*100)/100,!!t.residue]}function Ld(r=["soft",.35]){return{t:0,emotion:r[0],intensity:r[1],body:Object.fromEntries(fo.map(t=>[t,0]))}}var ji=r=>Math.round(r*1e3)/1e3;function Xh(r,t,e=["soft",.35]){if(!r)return Ld(e);let n=Math.max(0,Number(t)-Number(r.t||0)),i={};for(let c of fo)i[c]=ji(Number((r.body||{})[c]||0)*Math.pow(.5,n/xl[c].half));let s=r.emotion in He?r.emotion:e[0],o=uo(s,e[0]),a=Px[He[s][2]]||Ax;s=o[Math.min(o.length-1,Math.floor(n/a))];let l=Number(r.intensity||e[1]);return l=e[1]+(l-e[1])*Math.pow(.5,n/Rx),{t:Number(t),emotion:s,intensity:ji(l),body:i}}function kx(r){let t=(r.toLowerCase().match(/[aeiouy]+/g)||[]).length,e=(r.match(/[अ-औा-ौ]/g)||[]).length+(r.match(/[क-ह](?![ा-्])/g)||[]).length;return t+e}function zx(r){return Math.round((Math.max(.8,kx(r)/3.95)+.45)*100)/100}function vl(r,t,e=!1){let n=Object.fromEntries(fo.map(i=>[i,0]));for(let[i,s]of Object.entries(Lx[r]||{}))n[i]=s*t;return e&&(n.blush=Math.max(n.blush,.8)),n}function qh(r,t,e){let n={};for(let i of fo){let s=r[i]||0,o=t[i]||0;i==="redness"&&(o=Math.max(o,.7*(r.tears||0))),o>s?s=o+(s-o)*Math.exp(-e/xl[i].attack):s=o+(s-o)*Math.pow(.5,e/xl[i].half),n[i]=s}return n}function Vx(r,t,e,n=.1){let i={...r},s=Math.max(1,Math.round(e/n));for(let o=0;o<s;o++){let a=o/s,l=t.beats.filter(c=>c.at<=a).pop();i=qh(i,vl(l.emotion,l.intensity,t.blush),n)}return i}function Nd(r,{prev:t=null,now:e=null,base:n=["soft",.35],residue:i=!1,fallbackMood:s=null,durs:o=null}={}){e=e===null?Date.now()/1e3:Number(e);let a=t?Xh(t,e,n):Ld(n),l=JSON.parse(JSON.stringify(a)),c=a.emotion,f=Number(a.intensity),u=[];r.forEach((g,x)=>{let y=(g.cues||[]).filter(A=>Rd.has(A)),m="tag";if(!y.length&&(y=Wh(g.text),m="text",s&&!y.some(A=>A in He))){let A=Dx[s(g.text)||""];A&&A!==n[0]&&y.push(A)}let v=y.find(A=>A in He)||null,S=y.filter(A=>A in pr),b,M;v?(b=v,M={crying:.8,angry:.75}[v]??(m==="tag"?.65:.45),v===c&&(M=Math.min(1,Math.max(M,f+.1)))):S.length&&Ed[S[0]]||y.includes("blush")?(b=S.length?Ed[S[0]]:"shy",M=.5):(M=Math.max(Math.min(n[1],f),f*(Ix[c]??.85)),b=M<Cx&&c!==n[0]?uo(c,n[0])[1]:c),i&&He[b][0]>.3&&(M=Math.min(M,.5));let T=Number(o&&x<o.length?o[x]:zx(g.text)),I=uo(c,b).slice(1),p=(I.length?I:[c]).slice(0,Math.max(1,Math.floor(T/Vh))),_=p.map((A,C)=>({at:ji(C/p.length),emotion:A,intensity:ji(A===b?M:Math.max(.45,Math.min(M,f)))}));c=_[_.length-1].emotion,f=_[_.length-1].intensity;let E=He[_[0].emotion][2],w=[];for(let A of S){let C=zh[A]||{},P=E in C?C[E]:A;P===null||P==="sniffle"&&E!=="sad"&&(a.body.tears||0)<.15||w.push({name:P,peak:P==="laugh"&&E==="sad"?.6:1,was:P!==A?A:null})}u.push({text:g.text,cues:y,how:m,dur:T,beats:_,accents:w,blush:y.includes("blush")&&E!=="cross"}),a.body=Vx(a.body,u[u.length-1],T)});let h=u.reduce((g,x)=>g+x.dur,0),d={t:ji(e+h),emotion:c,intensity:ji(f),body:Object.fromEntries(fo.map(g=>[g,ji(a.body[g])]))};return{v:1,t:ji(e),rest:[...n],residue:!!i,start:l,sentences:u,end:d}}function Dd(r,t,e=0){let n=t.map(Ad),i=[],s=e;for(let o of Gh(r)){let a=Ad(o),l=0,c=-1;for(let f=s;f<t.length;f++){let u=a&&n[f]?Ox(a,n[f]):0;u>l&&(l=u,c=f)}c>=0&&l>=.5&&(i.push(c),s=c+1)}return i}var Kt=(r,t)=>new RegExp(`(?<![\\p{L}\\p{M}])(?:${r})(?![\\p{L}\\p{M}])${t?"|"+t:""}`,"iu"),Hx=[[["namaste"],Kt("namaste?y?|namaskar|pranaam|pranam","\u0928\u092E\u0938\u094D\u0924\u0947|\u0928\u092E\u0938\u094D\u0915\u093E\u0930|\u092A\u094D\u0930\u0923\u093E\u092E"),{every:60}],[["wave"],Kt("bye+|bye bye|good ?night|see you|see ya|ta-?ta|phir milte|milte hain|shubh raatri","\u092C\u093E\u092F|\u0917\u0941\u0921 ?\u0928\u093E\u0907\u091F|\u0936\u0941\u092D \u0930\u093E\u0924\u094D\u0930\u093F|\u092B\u093F\u0930 \u092E\u093F\u0932\u0924\u0947|\u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902"),{every:20,low:1}],[["wave"],/^\W*(?:hi+|hey+ (?:you|there|jaan|baby|babe)|hello+|good (?:morning|evening|afternoon))(?![\p{L}])|^\W*(?:हेलो|हैलो|हाय|गुड मॉर्निंग)/iu,{every:150}],[["kiss"],Kt("mu+a+h+|kiss(?:es)?|chumm?[aiy]+|pappi","\u092E\u0941\u0906\u0939|\u091A\u0941\u092E\u094D\u092E\u0940|\u091A\u0941\u092E\u094D\u092E\u093E|\u0915\u093F\u0938 \u0926\u0947|\u{1F618}|\u{1F48B}"),{every:40}],[["clap","yay"],Kt("congrat\\w*|well done|shaa?baa?sh|badhai|mubarak|proud of you|you did it|bravo|good job","\u092C\u0927\u093E\u0908|\u0936\u093E\u092C\u093E\u0936|\u092E\u0941\u092C\u093E\u0930\u0915"),{every:25}],[["luck"],Kt("good luck|all the best|fingers crossed|best of luck","\u0911\u0932 \u0926 \u092C\u0947\u0938\u094D\u091F|\u0917\u0941\u0921 \u0932\u0915"),{every:30}],[["please"],Kt("sorry|maaf\\w*|forgive me|my bad|galti ho gayi","\u0938\u0949\u0930\u0940|\u092E\u093E\u092B\u093C|\u092E\u093E\u092B"),{low:1,every:30}],[["please"],Kt("please+|plea?se|plz+|pretty please|maan jao|maan ja na","\u092A\u094D\u0932\u0940\u091C\u093C|\u092A\u094D\u0932\u0940\u091C|\u092E\u093E\u0928 \u091C\u093E\u0913|\u092E\u093E\u0928 \u091C\u093E"),{low:1,every:30}],[["touched"],Kt("(?:love|miss(?:ed)?|missing|adore) (?:you|u)|aww+|so sweet|pya+r|yaad aa\\w*|dil se|means a lot|meri jaan|mere paas","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906|\u0926\u093F\u0932 \u0938\u0947|\u0906\u0908 \u0932\u0935|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928"),{low:1,every:22}],[["cheeks","shy"],Kt("sharma\\w*|blush\\w*|embarrass\\w*|sharam|you'?re making me|aise mat dekh\\w*|stop teasing|chhedo mat|chhed rahe","\u0936\u0930\u094D\u092E|\u0910\u0938\u0947 \u092E\u0924 \u0926\u0947\u0916|\u091B\u0947\u0921\u093C"),{every:22}],[["touched","cheeks"],Kt("so cute|handsome|you'?re (?:so |really |the )?(?:cute|sweet|best|amazing)|kitne (?:cute|pyaa?re|acche|achhe)|cutie|cute ho","\u0915\u093F\u0924\u0928\u0947 \u092A\u094D\u092F\u093E\u0930\u0947|\u0915\u093F\u0924\u0928\u0947 \u0905\u091A\u094D\u091B\u0947|\u0939\u0948\u0902\u0921\u0938\u092E|\u0915\u094D\u092F\u0942\u091F"),{every:25}],[["shh"],Kt("shh+|secret|kisi ko mat|don'?t tell|between us|raaz|chupke","\u0915\u093F\u0938\u0940 \u0915\u094B \u092E\u0924|\u0930\u093E\u091C\u093C|\u0938\u0940\u0915\u094D\u0930\u0947\u091F|\u091A\u0941\u092A\u0915\u0947"),{every:30}],[["yay","clap"],Kt("ya+y+|wo+hoo+|hurray|finally|let'?s go|maza aa\\w*|khush (?:ho gayi|hoon|hu)|so happy|can'?t wait|party","\u092E\u091C\u093C\u093E \u0906|\u0916\u0941\u0936 \u0939\u094B \u0917\u0908|\u0916\u0941\u0936 \u0939\u0942\u0901|\u092B\u093E\u0907\u0928\u0932\u0940|\u092A\u093E\u0930\u094D\u091F\u0940"),{every:18}],[["wow"],Kt("wo+w+|omg|oh my god|arr?e+ wa+h|wa+h|kya baat|unbelievable|no way|amazing|incredible|itna sab|mind ?blow\\w*","\u0905\u0930\u0947 \u0935\u093E\u0939|\u0935\u093E\u0939|\u0915\u094D\u092F\u093E \u092C\u093E\u0924|\u0913\u090F\u092E\u091C\u0940"),{every:16}],[["facepalm"],Kt("oh god|hey bhagwan|uff+o?|not again|seriously|buddhu|pagal ho|hadd hai","\u0939\u0947 \u092D\u0917\u0935\u093E\u0928|\u0909\u092B\u093C|\u0909\u092B|\u092C\u0941\u0926\u094D\u0927\u0942|\u092A\u093E\u0917\u0932 \u0939\u094B|\u0939\u0926 \u0939\u0948"),{every:35}],[["hear"],Kt("kya bola|kya kaha|say (?:that |it )?again|didn'?t (?:hear|catch)|come again|phir se bolo|sunai nahin?","\u0915\u094D\u092F\u093E \u092C\u094B\u0932\u093E|\u0915\u094D\u092F\u093E \u0915\u0939\u093E|\u0938\u0941\u0928\u093E\u0908 \u0928\u0939\u0940\u0902|\u092B\u093F\u0930 \u0938\u0947 \u092C\u094B\u0932"),{low:1,every:12}],[["nono"],Kt("no no|nahin? nahin?|na na|never|bilkul nahin?|kabhi nahin?|not at all|aisa nahin?|mat kar\\w*|mat socho|no way","\u0928\u0939\u0940\u0902 \u0928\u0939\u0940\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902|\u0915\u092D\u0940 \u0928\u0939\u0940\u0902|\u092E\u0924 \u0915\u0930\u094B|\u092E\u0924 \u0938\u094B\u091A\u094B|\u0910\u0938\u093E \u0928\u0939\u0940\u0902"),{low:1,every:16}],[["wait"],Kt("wait|ruk(?:o|iye)?|ruk ja\\w*|ek (?:min(?:ute)?|sec(?:ond)?)|hold on|one (?:sec(?:ond)?|minute)|hang on|slow down","\u0930\u0941\u0915\u094B|\u0930\u0941\u0915 \u091C\u093E|\u090F\u0915 \u092E\u093F\u0928\u091F|\u090F\u0915 \u0938\u0947\u0915\u0902\u0921"),{every:18}],[["shrug"],Kt("no idea|(?:i )?don'?t know|not sure|who knows|pata nahin?|kya pata|idk|koi na|whatever|jo bhi","\u092A\u0924\u093E \u0928\u0939\u0940\u0902|\u0915\u094D\u092F\u093E \u092A\u0924\u093E|\u091C\u094B \u092D\u0940"),{low:1,every:12}],[["hmm","think"],/^\W*(?:hm+|umm*|let me (?:think|see)|sochne do|so+ch(?:ti|ne)?)(?![\p{L}])|(?<![\p{L}])(?:soch rahi|maybe|shayad|i wonder)(?![\p{L}])|^\W*हम्म|सोच रही|शायद/iu,{low:1,every:16}],[["idea"],Kt("idea|i know|pata hai(?: kya)?|guess what|suno na|sun na|by the way|ek baat|you know what","\u092A\u0924\u093E \u0939\u0948|\u0938\u0941\u0928\u094B \u0928\u093E|\u0938\u0941\u0928 \u0928\u093E|\u090F\u0915 \u092C\u093E\u0924|\u0906\u0907\u0921\u093F\u092F\u093E"),{every:16}],[["little"],Kt("thod[aiy]+(?: s[aie])?|a (?:little|bit)|little bit|just a (?:bit|little)|zara(?: s[aie])?|chhot[aiu]\\w*|tiny|slightly","\u0925\u094B\u0921\u093C|\u091C\u093C\u0930\u093E|\u091C\u0930\u093E|\u091B\u094B\u091F\u093E|\u091B\u094B\u091F\u0940"),{every:16}],[["phone"],Kt("call (?:me|you|karo|karna|kar|karungi|back)|phone (?:kar\\w*|pe)","\u0915\u0949\u0932 \u0915\u0930|\u092B\u093C\u094B\u0928 \u0915\u0930|\u092B\u094B\u0928 \u0915\u0930"),{every:30}],[["eat"],Kt("eat(?:ing|en)?|food|khana+|kha(?:ya|o|le|liya|ye|yi)|lunch|dinner|breakfast|nashta|hungry|bhook\\w*|pizza|biryani|momos","\u0916\u093E\u0928\u093E|\u0916\u093E\u092F\u093E|\u0916\u093E\u0913|\u0916\u093E \u0932\u0947|\u0916\u093E \u0932\u094B|\u092D\u0942\u0916|\u0928\u093E\u0936\u094D\u0924\u093E|\u0932\u0902\u091A|\u0921\u093F\u0928\u0930"),{every:30,p:.8}],[["hot"],Kt("garmi|so hot|hot (?:today|day|weather)|spicy|mirchi|pasina","\u0917\u0930\u094D\u092E\u0940|\u092E\u093F\u0930\u094D\u091A\u0940|\u092A\u0938\u0940\u0928\u093E"),{every:40}],[["yawn"],Kt("(?:mujhe|i'?m|so|bahut) (?:neend|sleepy|tired)|neend aa\\w*|sleepy|yawn\\w*","\u0928\u0940\u0902\u0926 \u0906|\u092E\u0941\u091D\u0947 \u0928\u0940\u0902\u0926"),{low:1,every:60}],[["touched"],Kt("so ja(?:o|na)|sleep well|rest kar\\w*|take rest|aaram|sweet dreams|soya karo","\u0938\u094B \u091C\u093E\u0913|\u0906\u0930\u093E\u092E|\u0938\u094D\u0935\u0940\u091F \u0921\u094D\u0930\u0940\u092E"),{low:1,every:40}],[["type"],Kt("typing|cod(?:e|ing)|laptop|email|office|slack|meeting\\w*|deadline|kaam (?:kar|hai|kaisa|khatam)\\w*","\u0932\u0948\u092A\u091F\u0949\u092A|\u0911\u092B\u093F\u0938|\u092E\u0940\u091F\u093F\u0902\u0917|\u0915\u093E\u092E \u0915\u0930|\u0915\u093E\u092E \u0915\u0948\u0938\u093E"),{every:45,p:.6}],[["write"],Kt("note (?:kar|down)\\w*|likh\\w*|write|list|remind\\w*","\u0932\u093F\u0916|\u0928\u094B\u091F \u0915\u0930"),{every:45,p:.6}],[["thumbs","okay"],/^\W*(?:perfect|great|done|nice|sure|deal|got it|ho gaya|set hai|mast|badhiya|superb?|awesome)(?![\p{L}])|^\W*(?:हो गया|बढ़िया|मस्त)/iu,{every:14}],[["okay","thumbs"],/^\W*(?:ok(?:ay)?|okie|theek hai|thik hai|sahi hai|no problem|koi baat nahin?)(?![\p{L}])|^\W*(?:ठीक है|सही है|कोई बात नहीं|ओके)/iu,{every:14,p:.6}],[["come"],Kt("batao(?: na)?|bata(?: na)?|bolo(?: na)?|tell me|come (?:here|on|to me)|idhar aa\\w*|aa ?jao|share karo|i'?m listening","\u092C\u0924\u093E\u0913|\u092C\u094B\u0932\u094B|\u0907\u0927\u0930 \u0906|\u0906 \u091C\u093E\u0913|\u0906\u0913 \u0928\u093E"),{low:1,every:9,p:.75}],[["both"],Kt("ya phir|either|or maybe|dono|both|this or that|on (?:the|one) (?:other )?hand","\u092F\u093E \u092B\u093F\u0930|\u0926\u094B\u0928\u094B\u0902"),{every:12}]],Gx=Kt("i(?:'?m| am| was| will|'?ll| feel| think| really| want| just|'?ve)|main|maine|mujhe|mera|meri|mere|myself","\u092E\u0948\u0902|\u092E\u0948\u0902\u0928\u0947|\u092E\u0941\u091D\u0947|\u092E\u0947\u0930\u093E|\u092E\u0947\u0930\u0940|\u092E\u0947\u0930\u0947"),Wx=Kt("you(?:'?re| are| did| can| will| should| have)|tum|tumne|tumhara|tumhari|tumhare|tumhe|tumse|aap|aapne|aapka|aapki","\u0924\u0941\u092E|\u0906\u092A"),Xx=/[?？]\s*["'”’)]*\s*$|^\W*(?:what|how|when|who|why|where|which|kya|kaise|kaisa|kaisi|kab|kaun|kitn\w*|kyun?|kahan?)(?![\p{L}])|क्या|कैसे|कैसा|कब |कौन|कितन|क्यों|कहाँ|कहां/iu,qx=/^\W*(?:ha+n+(?: ?ha+n+)*|yes+|yeah|yep|yup|ji|bilkul|exactly|of course|absolutely|right|sahi|sach|true)(?![\p{L}])|^\W*(?:हाँ|हां|जी|बिल्कुल|सही|सच)/iu,Yx=/^\W*(?:no+|nope|nah+i?n?|not really|na)(?![\p{L}])|^\W*(?:नहीं|ना )/iu,Kx=Kt("so|very|really|too|always|never|every|best|most|bahu?t|bohot|sabse|itn[aie]|kitn[aie]|hamesha|sirf|only|sach mein|pakka|promise","\u092C\u0939\u0941\u0924|\u0938\u092C\u0938\u0947|\u0907\u0924\u0928\u093E|\u0907\u0924\u0928\u0940|\u0907\u0924\u0928\u0947|\u0939\u092E\u0947\u0936\u093E|\u0938\u093F\u0930\u094D\u092B\u093C|\u0938\u093F\u0930\u094D\u092B|\u092A\u0915\u094D\u0915\u093E|\u0938\u091A \u092E\u0947\u0902"),Zx=[["love",Kt("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)|meri? jaan|mere jaan|adore","\u092A\u094D\u092F\u093E\u0930|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928|\u092F\u093E\u0926 \u0906")],["excited",Kt("ya+y+|wo+w+|amazing|congrat\\w*|badhai|can'?t wait|wa+h|maza aa\\w*|finally|party","\u0935\u093E\u0939|\u092C\u0927\u093E\u0908|\u092E\u091C\u093C\u093E \u0906")],["surprised",Kt("no way|omg|really|seriously|sach mein|sachi|arr?e+","\u0938\u091A \u092E\u0947\u0902|\u0938\u091A\u094D\u091A\u0940|\u0905\u0930\u0947")],["shy",Kt("sharma\\w*|blush\\w*|aww+|aise mat dekh\\w*|sharam","\u0936\u0930\u094D\u092E")],["playful",Kt("ha(?:ha)+h?|he(?:he)+|lol|teas\\w*|pagal|buddhu|shaitan|naughty|dramebaaz|chalu|hmph","\u0939\u093E\u0939\u093E|\u0939\u0947\u0939\u0947|\u092A\u093E\u0917\u0932|\u092C\u0941\u0926\u094D\u0927\u0942|\u0936\u0948\u0924\u093E\u0928")],["worried",Kt("worr\\w*|tension|fikar|careful|dhyaa?n|are you ok(?:ay)?|kya hua|theek ho|sab theek|stress\\w*|bimar|sick|hurt","\u091A\u093F\u0902\u0924\u093E|\u091F\u0947\u0902\u0936\u0928|\u092B\u093C\u093F\u0915\u094D\u0930|\u0927\u094D\u092F\u093E\u0928|\u0915\u094D\u092F\u093E \u0939\u0941\u0906|\u0920\u0940\u0915 \u0939\u094B|\u092C\u0940\u092E\u093E\u0930")],["sad",Kt("sad|udaa?s|dukh\\w*|sorry|bura laga|akel\\w*|lonely|cry\\w*|rona","\u0909\u0926\u093E\u0938|\u0926\u0941\u0916|\u0938\u0949\u0930\u0940|\u092C\u0941\u0930\u093E \u0932\u0917\u093E|\u0905\u0915\u0947\u0932")],["tired",Kt("sleepy|neend|tired|thak\\w*|yawn","\u0928\u0940\u0902\u0926|\u0925\u0915")],["pouty",Kt("naraz|gussa|kutti|ignor\\w*|bhool gaye|forgot me|jao main","\u0928\u093E\u0930\u093E\u091C\u093C|\u0928\u093E\u0930\u093E\u091C|\u0917\u0941\u0938\u094D\u0938\u093E|\u092D\u0942\u0932 \u0917\u090F")],["happy",Kt("happy|khush\\w*|great|mast|accha laga|achha laga|badhiya|proud|glad|nice|perfect|maza","\u0916\u0941\u0936|\u0905\u091A\u094D\u091B\u093E \u0932\u0917\u093E|\u092C\u0922\u093C\u093F\u092F\u093E|\u092E\u0938\u094D\u0924|\u092E\u091C\u093C\u093E")]],kd=r=>{let t=Zx.find(([,e])=>e.test(r));return t?[t[0]]:[]},zd=new Set(["sad","hurt","crying","tired","worried"]),Fd=new Set(["annoyed","angry","pouty"]),jx=r=>zd.has(r)?4.5:["excited","happy","playful"].includes(r)?1.5:2.4,Jx={warm:[["tell",3],["tell1",4],["low",3],["both",1.5],["me",.6],["clasp",1]],low:[["clasp",4],["tell1",2],["low",1]],cross:[["tell",2],["both",2],["ask",1],["tell1",2]]},$x={warm:[["ask1",4],["ask",3],["come",1.5]],low:[["ask1",3],["clasp",1]],cross:[["ask",4],["ask1",1]]},Od={soft:["easy","hip","clasp"],happy:["hip","easy","hips"],love:["clasp","behind","easy"],shy:["behind","clasp"],playful:["hip","hips"],excited:["easy","hip"],surprised:["easy"],tired:["easy","clasp"],worried:["clasp","easy"],sad:["clasp","easy"],hurt:["clasp","cross"],crying:["clasp"],pouty:["cross","hips"],annoyed:["cross","hips"],angry:["cross","hips"]},Yh={laugh:"laugh",giggle:"laugh",wink:"peace"},Qx={think:"think",soft:"soft",ack:"nod",hello:"wave",quiet:"hear",unclear:"hear",language:"hear",night:"wave",bye:"wave"},tv=[[Kt("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906"),"love","touched"],[Kt("beautiful|pretty|cute|gorgeous|sundar|khoobsurat|hot|sexy|lovely","\u0938\u0941\u0902\u0926\u0930|\u0916\u0942\u092C\u0938\u0942\u0930\u0924|\u092A\u094D\u092F\u093E\u0930\u0940|\u0915\u094D\u092F\u0942\u091F"),"shy","shy"],[Kt("got (?:the |a )?(?:job|promotion)|promoted|i won|we won|passed|good news|it worked|ho gaya|selected","\u0939\u094B \u0917\u092F\u093E|\u091C\u0940\u0924 \u0917\u092F\u093E|\u092A\u093E\u0938 \u0939\u094B"),"excited","yay"],[Kt("ha(?:ha)+h?|lol|joke|funny","\u0939\u093E\u0939\u093E|\u092E\u091C\u093C\u093E\u0915"),"playful","laugh"],[Kt("sad|upset|tired|stressed|lonely|hurt|sick|thak\\w*|udaa?s|bimar|pareshan|bad day|rough day|headache|dard","\u0925\u0915|\u0909\u0926\u093E\u0938|\u092A\u0930\u0947\u0936\u093E\u0928|\u092C\u0940\u092E\u093E\u0930|\u0926\u0930\u094D\u0926|\u0905\u0915\u0947\u0932"),"worried","touched"],[Kt("guess what|no way|really|pata hai","\u092A\u0924\u093E \u0939\u0948"),"surprised",null],[Kt("hello|hi+|hey+|good morning|namaste","\u0939\u0947\u0932\u094B|\u0939\u093E\u092F|\u0928\u092E\u0938\u094D\u0924\u0947"),"happy","wave"]],Bd=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},Ml=class{constructor(t=Math.random){this.rnd=t,this.seg=null,this.plan=[],this.last={},this.recent=[],this.free=0,this.bits=[],this.state="",this.since=0,this.hello=!1,this.stanceAt=-1e9,this.head=[0,0,0],this.face={},this.gaze=null,this.lean=0,this.leanTo=0,this.nodAt=0,this.log=[]}bit(t,e,n={}){this.bits.push({kind:t,t0:e,dur:{nod:520,nods:950,shake:1e3,tilt:1600,lift:700,flash:520,away:1100,dip:900}[t]||800,amp:1,...n})}bitsNow(t){let e=this.head=[0,0,0],n=this.face={};this.gaze=null,this.bits=this.bits.filter(i=>t<i.t0+i.dur);for(let i of this.bits){let s=(t-i.t0)/i.dur;if(s<0)continue;let o=ri(Math.min(1,s/.25))*ri(Math.min(1,(1-s)/.35)),a=i.amp,l=Math.sin(Math.PI*s);i.kind==="nod"?e[0]+=6*a*l*l-1.2*a*Math.sin(2*Math.PI*s)*o:i.kind==="nods"?e[0]+=5.5*a*Math.max(0,Math.sin(Math.PI*2*s))+3.6*a*Math.max(0,-Math.sin(Math.PI*2*s))*.9+0:i.kind==="shake"?e[1]+=9*a*Math.sin(2*Math.PI*1.75*s)*(1-s)*o*1.3:i.kind==="tilt"?(e[2]+=5.5*a*o*(i.side||1),e[0]+=.8*a*o):i.kind==="lift"?e[0]-=3*a*o:i.kind==="dip"&&(e[0]+=5*a*o),i.brow&&(n.browOuterUp=(n.browOuterUp||0)+.34*i.brow*o,n.browInnerUp=(n.browInnerUp||0)+.22*i.brow*o),i.look&&(this.gaze=[i.look[0]*o,i.look[1]*o])}return e}family(t){return zd.has(t)?"low":Fd.has(t)?"cross":"warm"}ok(t,e,n){return e-(this.last[t]??-1e9)>=n*1e3}play(t,e,n,{size:i=1,mirror:s}={}){let o=t.D.emotes[e];return o?(s===void 0&&(s=!(o.use.L&&o.use.R)&&this.rnd()<.35),t.play(e,{size:i,mirror:s}),this.last[e]=n,this.recent=[e,...this.recent].slice(0,4),this.free=n+t.em.dur*1e3,this.log.push([Math.round(n),e]),this.log.length>60&&this.log.shift(),!0):!1}stance(t,e,n,i=!1){if(!i&&n-this.stanceAt<11e3)return;let s=(Od[e]||Od.soft).filter(o=>o!==t.st?.name);!s.length||!t.D.stances[s[0]]||(this.stanceAt=n,t.stance(s[Math.floor(this.rnd()*s.length)],{mirror:this.rnd()<.4,time:2.2}))}read(t,e,n){let i=t.seg,s=i.tr;if(this.plan=[],!s)return;let o=i.sum||1,a=0,l=Math.max(0,(this.free-n)/1e3-.5),c=0;s.sentences.forEach((f,u)=>{let h=i.est[u],d=a,g=f.text||"";a+=h;let x=f.beats?.at(-1)||{},y=x.emotion||t.e,m=this.family(y),v=g.split(/\s+/).filter(Boolean).length,S=w=>d+Se((w&&w.index||0)/Math.max(1,g.length),0,.92)*Math.max(.2,h-.35),b=(w,A,C=0)=>this.plan.push({at:w,lead:C,f:A}),M=Xx.test(g),T=qx.exec(g),I=!T&&Yx.exec(g),p=Kx.exec(g);T?b(S(T),w=>this.bit("nods",w,{amp:m==="low"?.6:1}),.1):I?b(S(I),w=>this.bit("shake",w,{amp:.85}),.1):(d>0||c)&&b(d,w=>this.bit("lift",w,{amp:.6+.5*this.rnd()}),.15),M&&b(d+h*.55,w=>this.bit("tilt",w,{side:this.rnd()<.5?1:-1,amp:1,brow:1.1,dur:Math.max(1200,h*700)})),p&&!(T&&p.index<4)?b(S(p),w=>this.bit("nod",w,{amp:.7,brow:m==="low"?.3:.8}),.12):!M&&v>4&&b(d+h*(.4+.3*this.rnd()),w=>this.bit("nod",w,{amp:.5})),v>7&&this.rnd()<.45&&b(d+.1,w=>this.bit("away",w,{look:[(this.rnd()<.5?-1:1)*(6+4*this.rnd()),2+3*this.rnd()],dur:700+500*this.rnd()}));let _=[],E=null;for(let[w,A,C]of Hx){let P=A.exec(g);if(!P||m==="low"&&!C.low||this.rnd()>(C.p??1))continue;let N=w.filter(U=>e.D.emotes[U]&&this.ok(U,n+d*1e3,C.every));if(N.length){E=[N[0]===this.recent[0]&&N[1]||N[0],S(P),1];break}}if(!E){for(let w of f.accents||[])if(Yh[w.name]&&this.ok(Yh[w.name],n,18)&&this.rnd()<.7){E=[Yh[w.name],d+.2,1];break}}if(E)_.push(E);else{let w=M?$x:Jx,A=(M?.72:v<4?.18:.66)*(m==="low"?.6:1),C=Wx.exec(g),P=Gx.exec(g);if(this.rnd()<A){let N=.86+.14*this.rnd();if(!M&&C&&C.index<14&&this.ok("you",n,14)&&this.rnd()<.5&&m!=="low")_.push(["you",S(C),N]);else if(!M&&P&&P.index<14&&this.ok("me",n,14)&&this.rnd()<.45)_.push(["me",S(P),N]);else{let U=w[m].filter(([B])=>e.D.emotes[B]&&!this.recent.slice(0,2).includes(B));U.length&&_.push([Bd(U,this.rnd),d+Math.min(.55,h*.3),m==="low"?.85:N])}}h>5.2&&!M&&_.push([Bd(w[m],this.rnd),d+h*.62,.9])}for(let[w,A,C]of _){let P=e.D.emotes[w];if(!P)continue;let N=Math.min(.9,P.keys[0].t*.85),U=Math.max(0,A-N),B=P.keys.at(-1).t;U<l&&!(E&&U>l-.9)&&(!E||l-U>1.4)||(l=Math.max(U,0)+B-.55+jx(y)*(E?.4:1),c++,this.recent=[w,...this.recent].slice(0,4),this.plan.push({at:A,lead:N,hand:w,f:(H,D)=>this.play(D,w,H,{size:C})}))}}),this.plan.forEach(f=>{f.u=f.at/o,f.by=f.at}),this.plan.sort((f,u)=>f.by-f.lead-(u.by-u.lead))}heard(t,e,n,i){let s=String(t||""),o=tv.find(([a])=>a.test(s));this.said=null,o&&(e.goal={e:o[1],x:.55,until:i+7e3},o[2]&&this.ok(o[2],i,25)&&!n.busy&&(this.play(n,o[2],i+1),this.took=i)),this.bit("nod",i+120,{amp:.8})}turn(t,e,n,i){let s=this.state;if(this.state=t,this.since=i,this.did=0,t==="listening")n.busy&&!["wave","namaste"].includes(n.em.name)&&n.ease(),this.bit("tilt",i,{amp:.5,side:this.rnd()<.5?1:-1,dur:2400,brow:.4}),this.nodAt=i+1800+1200*this.rnd(),(["cross","behind"].includes(n.st?.name)||this.rnd()<.3)&&this.stance(n,"soft",i,!Fd.has(e.e));else if(t==="thinking"){let o=this.side=this.rnd()<.5?-1:1;this.bit("away",i+260,{look:[9*o,8],dur:1500}),this.bit("tilt",i+260,{side:o,amp:.7,dur:1900,brow:.5})}else t==="speaking"&&n.busy&&["hmm","think","clasp"].includes(n.em.name)?n.ease():t==="idle"&&s==="speaking"&&(this.nodAt=i+2500)}tick(t,e,{F:n,M:i,audio:s,state:o,quiet:a}){let l=s&&!s.paused&&!s.ended,c=l?"speaking":o==="opening"?"listening":o==="speaking"?this.state==="speaking"||!this.state?"speaking":"thinking":o||"idle";c!==this.state&&this.turn(c,n,i,t),this.note&&(this.heard(this.note,n,i,t),this.note=null);let f=t-this.since;if(l&&n.seg&&n.seg!==this.seg){this.seg=n.seg;let u=/desk-prompts\/([a-z]+)-/.exec(n.seg.src||s.currentSrc||s.src||"")?.[1],h=Qx[u];!this.hello&&u!=="think"&&u!=="soft"&&u!=="ack"?(this.hello=!0,/namast|नमस्/i.test(n.seg.tr?.sentences?.[0]?.text||"")||this.play(i,"wave",t)):h==="wave"&&this.ok("wave",t,8)?this.play(i,"wave",t):h==="hear"&&this.ok("hear",t,8)?this.play(i,"hear",t):h==="think"?i.busy||this.play(i,"hmm",t):h==="soft"?this.bit("tilt",t,{amp:1,dur:1800,side:1}):h==="nod"&&this.bit("nods",t,{amp:.8}),a||this.stance(i,n.e,t),this.read(n,i,t),a&&(this.plan=this.plan.filter(d=>!d.hand))}if(l&&this.plan.length&&this.seg===n.seg){let u=isFinite(s.duration)&&s.duration>0?s.duration:this.seg.sum,h=s.currentTime;for(;this.plan.length;){let d=this.plan[0],g=d.u*u-d.lead;if(h<g)break;this.plan.shift(),h-g<.7&&(!d.hand||!i.busy||i.em.t>i.em.dur-.9||["_rest","hmm","clasp"].includes(i.em.name))&&d.f(t,i)}}c==="listening"?t>this.nodAt&&(this.bit(this.rnd()<.3?"nods":"nod",t,{amp:.45+.35*this.rnd(),brow:this.rnd()<.35?.5:0}),this.nodAt=t+2100+2600*this.rnd(),this.rnd()<.22&&this.bit("tilt",t+300,{side:this.rnd()<.5?1:-1,amp:.7,dur:2600})):c==="thinking"&&!a&&(!this.did&&f>1300&&!i.busy?(this.did=1,this.play(i,this.rnd()<.7?"hmm":"think",t)):this.did===1&&f>8e3&&!i.busy&&(this.did=2,this.play(i,"hair",t))),this.leanTo=c==="listening"?2.6:c==="thinking"?-.8:0,this.lean+=(this.leanTo-this.lean)*(1-Math.exp(-e/.6)),i.auto=!a&&c==="idle"&&f>6e3,i.auto||(i.nextStance=Math.max(i.nextStance,i.t+5),i.nextFidget=Math.max(i.nextFidget,i.t+4)),this.bitsNow(t)}};var KS=Math.PI/180,Se=(r,t,e)=>Math.min(e,Math.max(t,r)),ri=r=>(r=Se(r,0,1),r*r*(3-2*r)),po=(r,t,e)=>r<t?ri(r/t):r>1-e?ri((1-r)/e):1,Kh={sad:.6,hurt:.55,crying:.45,tired:.6,worried:.8,shy:.8},Vd={giggle:(r,t)=>({h:[-1.2*Math.sin(r*Math.PI*6)*t,0,1.5*t],c:.6*t*Math.abs(Math.sin(r*Math.PI*6))}),laugh:(r,t)=>{let e=Math.abs(Math.sin(r*Math.PI*7));return{h:[(-3-1.2*e)*t,0,2*t],c:1.2*t*e}},smirk:(r,t)=>({h:[0,1.5*t,2*t]}),wink:(r,t)=>({h:[0,0,3*t]}),sigh:(r,t)=>({h:[(r<.4?-1.5*r/.4:-1.5+5*(r-.4)/.6)*t,0,0],c:(r<.4?1.6*r/.4:1.6*(1-(r-.4)/.6))*t}),gasp:(r,t)=>({h:[-2.5*t,0,0],c:.9*t}),eyeroll:(r,t)=>({h:[0,-2.5*t,-2.5*t]}),sniffle:(r,t)=>({h:[-1.5*t,0,0],c:.35*t})},Hd={happy:[0,1],love:[0,-2],shy:[2.5,-3],playful:[0,2.5],tired:[0,1.5],sad:[0,1],hurt:[0,-1],crying:[0,1.5],pouty:[-3,-1.5],annoyed:[-1.5,0]},ev={relieved:"soft",thinking:"soft",celebrate:"excited",sleepy:"tired",confused:"worried",dizzy:"surprised",listening:"soft",idle:"soft",serious:"soft"},bl=class{constructor(){this.base=["soft",.35],this.residue=!1,this.e=this.from="soft",this.tc=-1e9,this.x=.35,this.w=1,this.lastStep=0,this.body={tears:0,redness:0,blush:0,flush:0},this.seg=null,this.acc=[],this.clips=new Map,this.final=null,this.goal=null,this.idleSince=performance.now(),this.home=null}setMood(t){let e=Id(t);this.base=[e[0],e[1]],this.residue=e[2]}state(t){return{t,emotion:this.e,intensity:this.x,body:{...this.body}}}event(t){if(t.type==="audio"&&t.url){try{this.clips.set(new URL(t.url,location.href).href,{text:t.text||"",face:t.face||null})}catch{}this.clips.size>30&&this.clips.delete(this.clips.keys().next().value)}else t.type==="final"&&(this.final={text:t.text||"",face:t.face||null})}parsed(t,e){if(e&&e.length)return e.map(([i,s])=>({text:i,cues:s||[]}));let n=this.final?.face;if(n&&n.length){let i=Dd(t,n.map(s=>s[0]));if(i.length)return i.map(s=>({text:n[s][0],cues:n[s][1]||[]}))}return Gh(t).map(i=>({text:i,cues:Wh(i).length?[]:kd(i)}))}clip(t,e){let n=this.clips.get(t.currentSrc||t.src)||{text:""},i=this.parsed(n.text,n.face);if(!i.length){this.seg={audio:t,tr:null};return}let s=Nd(i,{prev:this.state(e/1e3),now:e/1e3,base:this.base,residue:this.residue}),o=s.sentences.map(a=>a.dur);this.seg={audio:t,tr:s,est:o,sum:o.reduce((a,l)=>a+l,0)||1,i:-1}}cue(t,e){let n=Cd(ev[t]||t);n&&(n in pr?this.accent(n,1,e):n==="blush"?this.goal={e:"shy",x:.5,until:e+5e3,blush:!0}:this.seg?.tr||(this.goal={e:n,x:.5,until:e+6e3}))}accent(t,e,n){let i=He[this.e][2],s=zh[t]||{},o=i in s?s[i]:t;o&&this.acc.push({name:o,t0:n,dur:(pr[o]||1)*1e3,peak:e})}tick(t,e,n){n&&!n.paused&&!n.ended&&(!this.seg||this.seg.audio!==n||(n.currentSrc||n.src)!==this.seg.src)&&(this.clip(n,e),this.seg.src=n.currentSrc||n.src);let i=this.e,s=this.x,o=!1,a=this.seg?.audio,l=a&&!a.paused&&!a.ended;if(l&&this.seg.tr){let f=this.seg,u=isFinite(a.duration)&&a.duration>0?a.duration:f.sum,h=a.currentTime/u*f.sum,d=0,g=0;for(;d<f.est.length-1&&g+f.est[d]<=h;)g+=f.est[d],d++;let x=f.tr.sentences[d],y=Se((h-g)/(f.est[d]||1),0,1),m=x.beats.filter(v=>v.at<=y).pop()||x.beats[0];if(d!==f.i){f.i=d;for(let v of x.accents)this.acc.push({name:v.name,t0:e,dur:(pr[v.name]||1)*1e3,peak:v.peak})}i=m.emotion,s=m.intensity,o=!!x.blush,this.idleSince=e,this.home=null,this.goal=null}else{if(this.seg&&!l&&e-this.idleSince>600&&(this.seg=null),l&&(this.idleSince=e),!this.home&&e-this.idleSince>1500&&(this.home=this.state(e/1e3)),this.goal&&e<this.goal.until)i=this.goal.e,s=this.goal.x,o=!!this.goal.blush;else if(this.home){let f=Xh(this.home,e/1e3,this.base);i=f.emotion,s=f.intensity,this.goal=null}i!==this.e&&(i=e-this.lastStep>=Vh*1e3?uo(this.e,i)[1]:this.e)}i!==this.e&&(this.from=this.e,this.tc=e,this.e=i,this.lastStep=e),this.x+=Se(s-this.x,-Hh*t,Hh*t),this.w=ri((e-this.tc)/(Pd*1e3));let c=vl(this.e,this.x,o);if(this.from!==this.e&&this.w<1){let f=vl(this.from,this.x);for(let u in c)c[u]=this.w*c[u]+(1-this.w)*f[u]}this.body=qh(this.body,c,t),this.acc=this.acc.filter(f=>e-f.t0<f.dur)}};var oi=Math.PI*2,Zh=r=>r-oi*Math.round(r/oi),Sl={face:{V:.66,top:.075},waist:{V:1.16,top:.1},full:{V:0,top:0}},wl=class{constructor(t){this.K=t,this.v=this.read(),this.s=null,this.pts=new Map,this.spin=0,this.room=null,this.taps=[]}read(){let t={};try{t=JSON.parse(this.K.get("kosmos.momo.view")||"{}")||{}}catch{}let e=(n,i,s,o=0)=>Number.isFinite(n)?Se(n,i,s):o;return{m:Sl[t.m]?t.m:"waist",z:e(t.z,.4,6,1),x:e(t.x,-1,1),y:e(t.y,-1.2,1.2),t:e(t.t,-Math.PI,Math.PI)}}keep(){clearTimeout(this.saving),this.saving=setTimeout(()=>{this.room||this.K.set("kosmos.momo.view",JSON.stringify({...this.v,t:Zh(this.v.t)})),this.K.tell?.()},400)}pick(t){Sl[t]&&(this.spin=0,this.v={m:t,z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.keep())}reset(){this.pick(this.v.m)}enter(t=.36){this.room||(this.room={back:{...this.v},low:t,at:null}),this.v={m:"room",z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.spin=0}leave(){if(!this.room)return;let t=this.room.back;this.room=null,this.spin=0,this.v={...t,t:t.t+oi*Math.round((this.v.t-t.t)/oi)}}toward(t){this.room&&(this.room.at=t,Object.assign(this.v,{z:1,x:0,y:0}),t&&t.t!==void 0&&(this.v.t=t.t+oi*Math.round((this.v.t-t.t)/oi)),this.spin=0)}base(t,e){if(this.v.m==="room"){let s=this.room?.at,o=this.room?.low||0,a=Math.max(t+.17,.95/e*(1-o)),l=s?Math.max(s.V,s.W/e*(1-o)):a,c=l/(1-o);return[c,(s?s.floor?l/2-s.floor:s.y:t/2+.03)-c*o/2]}let n=Sl[this.v.m]||Sl.waist;if(this.v.m==="full"){let s=Math.max((t+.02)*1.12,.86/e);return[s,s*.45]}let i=Math.max(n.V,n.V*.46/e*.9);return[i,t+n.top-i/2]}frame(t,e,n,i,s=!1){let o=t.aspect||.46,a=this.v,l=this.pts.size>0,[c,f]=this.base(n,o);!l&&Math.abs(this.spin)>.02&&(a.t+=this.spin*i,this.spin*=Math.exp(-i/.45),Math.abs(this.spin)<=.02&&this.keep());let u=c/a.z,h=ri((1.3-u)/.7),d={V:u,px:a.x,cy:f+a.y,t:a.t},g=this.s||(this.s={x:e.x*.6,...d}),x=s?1:1-Math.exp(-i/(l?.045:.16));g.x+=(e.x*(.35+.5*h)-g.x)*(s?1:1-Math.exp(-i/.9));for(let M in d)g[M]+=(d[M]-g[M])*x;let y=g.V/2/Math.tan(t.fov*Math.PI/360),m=Math.cos(g.t),v=Math.sin(g.t),S=g.x+m*g.px,b=-v*g.px;t.position.set(S+v*y,g.cy+y*.02,b+m*y),t.lookAt(S,g.cy,b),this.now={V:g.V,asp:o,t:Zh(g.t)}}hold(t){let e=this.v,n=this.now?.asp||.46,[i,s]=this.base(t,n);e.z=Se(e.z,i/2.9,i/.24);let o=i/e.z,a=Math.max(.12,.3-o*n*.12);e.x=Se(e.x,-a,a),e.y=Se(s+e.y,Math.min(.35,s),Math.max(t-.03,s))-s}bind({on:t,top:e,tap:n,twice:i,down:s}){let o=()=>this.now?this.now.V/innerHeight:.001,a=this.pts,l=()=>{let[h,d]=[...a.values()];return{d:Math.hypot(h.x-d.x,h.y-d.y)||1,a:Math.atan2(d.y-h.y,d.x-h.x),x:(h.x+d.x)/2,y:(h.y+d.y)/2}},c=h=>h.isTrusted!==!1&&t(h),f=h=>{h.stopImmediatePropagation(),h.preventDefault()};addEventListener("pointerdown",h=>{!c(h)||h.button!==void 0&&h.button>0||(f(h),!(a.size>=2)&&(s?.(),a.set(h.pointerId,{x:h.clientX,y:h.clientY}),this.spin=0,a.size===1?this.one={id:h.pointerId,x:h.clientX,y:h.clientY,at:h.timeStamp||performance.now(),moved:!1,vx:0,t:performance.now()}:(this.g={...l(),turn:0,slide:0,mode:""},this.one&&(this.one.moved=!0))))},!0),addEventListener("pointermove",h=>{let d=a.get(h.pointerId);if(!d)return;f(h);let g=h.clientX-d.x,x=h.clientY-d.y;d.x=h.clientX,d.y=h.clientY;let y=this.v,m=o(),v=e();if(a.size===1){let C=this.one;if(!C||C.id!==h.pointerId)return;if(!C.moved){if(Math.hypot(d.x-C.x,d.y-C.y)<9)return;C.moved=!0;return}if(this.room){let P=performance.now(),N=Math.max(4,P-C.t);C.t=P,y.t-=g*.0105,C.vx+=(-g*.0105/N*1e3-C.vx)*.4,y.y+=x*m,this.hold(v)}else y.x-=g*m,y.y+=x*m,this.hold(v);return}let S=this.g,b=l();if(!S)return;let M=y.z,T=Zh(b.a-S.a),I=b.d/S.d,p=b.x-S.x,_=b.y-S.y;S.turn+=T,S.slide+=p,S.grow=(S.grow||1)*I,!S.mode&&(Math.abs(S.turn)>.14||Math.abs(S.slide)>26)?S.mode=Math.abs(Math.log(S.grow))>.16?"zoom":"turn":!S.mode&&Math.abs(Math.log(S.grow))>.1&&(S.mode="zoom"),y.z*=I,this.hold(v);let E=m*innerHeight,w=E*M/y.z,A=(E-w)/innerHeight;S.mode!=="turn"?(y.x+=(b.x-innerWidth/2)*A-p*m,y.y+=-(b.y-innerHeight/2)*A+_*m):(y.t+=-T*1.15-p*.0075,y.y+=_*m),this.hold(v),Object.assign(S,b)},!0);let u=h=>{if(!a.delete(h.pointerId))return;f(h);let d=this.one;if(a.size){this.g=null;let[g,x]=[...a.entries()][0];this.one={id:g,x:x.x,y:x.y,at:0,moved:!0,vx:0,t:performance.now()}}else{if(d&&!d.moved&&h.type==="pointerup"){let g=h.timeStamp||performance.now(),x=this.last,y=this.room?300:320;if(this.last={t:g,x:h.clientX,y:h.clientY},x&&g-x.t<y&&Math.hypot(x.x-h.clientX,x.y-h.clientY)<40)this.last=null,clearTimeout(this.wait),i();else{clearTimeout(this.wait);let m=h.clientX,v=h.clientY,S=g-d.at>600;this.wait=setTimeout(()=>n(m,v,S),y+10)}}else d&&this.room&&Math.abs(d.vx)>.6&&performance.now()-d.t<60&&(this.spin=Se(d.vx,-9,9));this.one=this.g=null,this.keep()}};for(let h of["pointerup","pointercancel"])addEventListener(h,u,!0);for(let h of["blur","pagehide"])addEventListener(h,()=>{a.clear(),this.one=this.g=null})}};var $S=Math.PI/180,nv={shoes:{V:.62,floor:.07,W:.74,t:.35},anklets:{V:.46,floor:.07,W:.66,t:.35},necklace:{V:.5,top:-.38,W:.38},earrings:{V:.34,top:-.19,W:.32,t:.75},head:{V:.36,top:-.15,W:.34},bracelet:{V:.58,top:-.66,W:.56},nails:{V:.5,top:-.66,W:.5}},iv={bracelet:1,nails:1},jh=new Set(["b","c","d","e"]),sv={outfit:["down","peace","hair"],shoes:["down"],necklace:["touched"],earrings:["hair"],bracelet:[],head:["cheeks","hair"],anklets:["down"],nails:[]},mo=class{constructor(t,e){this.m=t,this.K=e,this.slots=t.cfg.wardrobe.closet||[],this.choice={...t.wr.choice},this.tab="outfit",this.busy=null,this.old=[],this.seq=0,this.open=!1,this.why=""}static last(t,e){let n={};try{n=JSON.parse(t.get("kosmos.momo.wear")||"{}")||{}}catch{}let i={...e.default};for(let s of e.closet||[])(s.options.some(o=>o.key===n[s.key])||n[s.key]==="none"&&s.key!=="outfit")&&(i[s.key]=n[s.key]);return jh.has(i.outfit)&&(i.inner=e.default.inner),i}state(){return{open:this.open,bare:!!this.bare,tab:this.tab,busy:this.busy,why:this.why,slots:this.slots,choice:Object.fromEntries(this.slots.map(t=>[t.key,this.choice[t.key]||"none"]))}}enter(t){let e=this.m;this.open=!0,this.bare=!1,this.why="",e.stage.enter(t),e.moves.ease(),this.go(this.tab="outfit"),this.sent||(this.sent=!0,e.file("momo-thumbs.json").then(n=>this.K.post?.({thumbs:JSON.parse(new TextDecoder().decode(n))})).catch(()=>{this.sent=!1}))}clear(t=!this.bare){this.bare=t,this.K.tell?.()}leave(){this.open&&(this.open=this.bare=!1,this.m.stage.leave(),this.m.moves.st?.name==="clasp"&&this.m.moves.stance("easy",{time:1.8}),this.free(1),this.K.tell?.())}go(t){let e=nv[t],n=this.m,i=n.box.top;this.tab=t,this.why="",n.stage.toward(e?{V:e.V,W:e.W,y:e.floor?null:i+e.top,floor:e.floor,t:e.t||0}:null),e||(n.stage.v.t=Math.PI*2*Math.round(n.stage.v.t/(Math.PI*2))),n.moves.stance(iv[t]?"clasp":"easy",{time:1.6}),this.K.tell?.()}async wear(t,e){let n=this.slots.find(s=>s.key===t);if(!n||e!=="none"&&!n.options.some(s=>s.key===e)||e==="none"&&t==="outfit")return;if(e==="none"&&t==="inner"&&jh.has(this.choice.outfit))return this.why="Stays on under a skirt",this.K.tell?.();let i={...this.choice,[t]:e};t==="anklets"&&e!=="none"&&(i.shoes="none"),t==="shoes"&&e!=="none"&&(i.anklets="none"),await this.put(i,t,e)}async put(t,e,n){let i=this.m,s=i.wr,o=++this.seq,a={...this.choice};jh.has(t.outfit)&&(t.inner=this.m.cfg.wardrobe.default.inner),this.choice=t,this.busy=e+"."+n,this.why="",this.K.tell?.();try{if(await Promise.all(s.worn({...s.choice,...t}).map(c=>s.load(c))),o!==this.seq||i.wr!==s)return;await s.wear(t),i.contact.dress(),i.nodes.dress(),i.shine=performance.now(),i.settle?.(),this.K.set("kosmos.momo.wear",JSON.stringify(Object.fromEntries(this.slots.map(c=>[c.key,t[c.key]||"none"]))));let l=(sv[e]||[]).filter(c=>i.talk.ok(c,performance.now(),9));i.feel.accent("smile",1,performance.now()+250),n!=="none"&&l.length&&!i.moves.busy&&setTimeout(()=>{o===this.seq&&i.ready&&i.talk.play(i.moves,l[Math.floor(Math.random()*l.length)],performance.now())},350),this.old=[...Object.keys(s.got).filter(c=>s.worn().includes(c)),...this.old].filter((c,f,u)=>u.indexOf(c)===f),this.free(3)}catch(l){console.warn("Momo: wardrobe",l),o===this.seq&&(this.choice=a,this.why="That one didn't load. Is Moo on?")}o===this.seq&&(this.busy=null,this.K.tell?.())}free(t){let e=this.m.wr.worn(),n=this.old.filter(i=>!e.includes(i));for(let i of n.slice(t))this.m.wr.drop(i);this.old=this.old.filter(i=>this.m.wr.got[i])}shuffle(){let t=s=>s[Math.floor(Math.random()*s.length)],e=s=>(this.slots.find(o=>o.key===s)?.options||[]).map(o=>o.key),n={...this.choice},i=Math.random()<.25;n.outfit=t(e("outfit").filter(s=>s!==this.choice.outfit)),n.nails=t(e("nails"));for(let s of["necklace","earrings","bracelet","head","anklets"]){let o=e(s),a=o.filter(l=>!["indian","tikka","nath","jhumar","tikka_nath","all"].includes(l));n[s]=i?s==="head"?"tikka":o.includes("indian")?"indian":"none":a.length&&Math.random()<.7?t(a):"none"}return n.shoes=i?"none":t(e("shoes")),this.go("outfit"),this.put(n,"outfit",n.outfit)}reset(){return this.go("outfit"),this.put({...this.m.cfg.wardrobe.default},"outfit",this.m.cfg.wardrobe.default.outfit)}tick(){}};var rv=(r,t)=>Math.max(0,r<=t?r/t:(1-r)/(1-t)),Pi=r=>Math.min(1,Math.max(0,r)),Tl=class r{constructor(t,e){let n=e?.looks?.face||{};this.names=new Set([...n.arkit||[],...n.extra||[]]),this.slots=[],t.traverse(i=>{if(!(!i.isMesh||!i.morphTargetDictionary))for(let[s,o]of Object.entries(i.morphTargetDictionary))this.slots.push([i,o,r.rule(s)])}),this.eyes=[],t.traverse(i=>{let s=i.isBone&&/^(l|r)_eye$/.exec(i.name);s&&this.eyes.push([i,i.rotation.clone(),s[1]==="l"?1:-1])}),this.w={},this.look={yaw:0,pitch:0},this.dirty=!0}static rule(t){if(t.includes("*")){let[e,n]=t.split("*");return i=>Pi(i[e]||0)*Pi(i[n]||0)}if(t.includes("@")){let[e,n]=t.split("@");return i=>i[e]?rv(Pi(i[e]),+n):0}return e=>Pi(e[t]||0)}set(t){return this.w={...t},this.dirty=!0,this}gaze(t=0,e=0){return this.look={yaw:+t||0,pitch:+e||0},this.dirty=!0,this}update(){if(!this.dirty)return;this.dirty=!1;let{yaw:t,pitch:e}=this.look,n={...this.w},i=Pi(e/20),s=Pi(-e/20),o=Pi(t/20),a=Pi(-t/20),l=(c,f)=>{f&&(n[c]=Pi((n[c]||0)+f))};l("eyeLookUpLeft",i),l("eyeLookUpRight",i),l("eyeLookDownLeft",s),l("eyeLookDownRight",s),l("eyeLookOutLeft",o),l("eyeLookInRight",o),l("eyeLookInLeft",a),l("eyeLookOutRight",a);for(let[c,f,u]of this.slots)c.morphTargetInfluences[f]=u(n);for(let[c,f]of this.eyes)c.rotation.set(f.x-e*Math.PI/180,f.y,f.z+t*Math.PI/180,f.order)}missing(){let t=new Set(this.slots.map(([e,n])=>Object.keys(e.morphTargetDictionary).find(i=>e.morphTargetDictionary[i]===n).split(/[@*]/)[0]));return[...this.names].filter(e=>!t.has(e))}};var ov={lit:1,wrap:1,ao:1,menv:.15,msharp:!0,hspec:1,henv:2.4,hsat:.5,hcol:1.2,hrough:null,cspec:!0,mrough:.35,menvm:.15,aniso:8};function bn(r,t,e){let n=r.userData.momoHooks||=[];return n.some(i=>i.key===t)||(n.push({key:t,fn:e}),r.onBeforeCompile=i=>{for(let s of n)s.fn(i)},r.customProgramCacheKey=()=>n.map(i=>i.key).join("|"),r.needsUpdate=!0),r}function av(r){bn(r,"momo-dxl",t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;
 diffuseColor.rgb = vec3( 0.0 );`)})}var lv=new Set(["phone_Teeth","phone_Mouth","phone_Mouth Cavity"]);function Jh(r,t,e){r.envMap=t.environment,r.envMapRotation.copy(t.environmentRotation),r.envMapIntensity=t.environmentIntensity*e}function cv(r,t){bn(r,"momo-skin-"+t,e=>{let n=$t.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );",`float nlS = dot( momoSoftN, directLight.direction );
       vec3 w = vec3( 0.50, 0.24, 0.16 ) * ${t.toFixed(3)};
       vec3 lit = vec3( saturate( nlS ) );
       vec3 wr = saturate( ( vec3( nlS ) + w ) / ( 1.0 + w ) );
       vec3 irrD = ( lit + ( wr - lit ) * vec3( 1.0, 0.55, 0.40 ) ) * directLight.color;
       reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );`);e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`vec3 momoSoftN;
`+n).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 momoSoftN = normalize( mix( normal, nonPerturbedNormal, 0.55 ) );`)})}function El(r,t,e,n={}){let i={...ov,...n},s=t.looks,o=s.lit_mode==="DxL",a=new Set(Object.keys(s.skin)),l=new Set(s.moist),c=new Set(Object.keys(s.hair));return r.traverse(f=>{if(!f.isMesh)return;f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let u=f.material,h=u.name,d=(s.lit||{})[h],g=d!==void 0&&i.lit>0&&u.emissiveMap;d!==void 0&&(g&&o?(u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):g?(u.color.setScalar(0),u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):(u.emissive.setScalar(0),u.emissiveMap=null),u.needsUpdate=!0);for(let v of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"])u[v]&&(u[v].anisotropy=i.aniso);a.has(h)&&!g&&cv(u,i.wrap),u.aoMap&&(u.aoMapIntensity=i.ao),l.has(h)&&(f.castShadow=!1,Object.assign(u,{transparent:!0,blending:jr,depthWrite:!1}),u.color.set(0),u.roughness=.04,Jh(u,e,i.menv),i.msharp&&bn(u,"momo-moist-sharp",v=>{v.fragmentShader=v.fragmentShader.replace("#include <lights_physical_fragment>",$t.lights_physical_fragment.replace("material.roughness += geometryRoughness;",""))})),lv.has(h)&&(u.roughnessMap=null,u.roughness=i.mrough,Jh(u,e,i.menvm),u.needsUpdate=!0),(c.has(h)||s.cloth.includes(h))&&(u.side=cn);let x=(s.alpha||{})[h];x==="clip"&&Object.assign(u,{transparent:!1,alphaTest:.5,depthWrite:!0}),x==="cover"&&Object.assign(u,{transparent:!1,alphaTest:.15,alphaToCoverage:!0,depthWrite:!0}),x==="blend"&&(Object.assign(u,{transparent:!0,depthWrite:!1}),f.castShadow=!1);let y=(s.hair_shine||{})[h];if(y){let v=new Xe({name:h,color:u.color.clone(),side:cn,roughness:h==="phone_Hair"&&i.hrough!=null?i.hrough:y[0],specularIntensity:Math.min(1,y[1]/.5)*i.hspec});Jh(v,e,i.henv);let S=i.hsat,b=v.color.r*.2126+v.color.g*.7152+v.color.b*.0722;v.color.setRGB(b+(v.color.r-b)*S,b+(v.color.g-b)*S,b+(v.color.b-b)*S),h==="phone_Hair"&&v.color.multiplyScalar(i.hcol),f.material=v,u.dispose();return}let m=(s.spec||{})[h];if(m!==void 0&&i.cspec){let v=new Xe;Mi.prototype.copy.call(v,u),v.defines={STANDARD:"",PHYSICAL:""},v.specularIntensity=Math.min(1,m/.5),f.material=v}g&&o&&av(f.material)}),r}async function Gd(r,t,e=65){let n=typeof t=="string"?await fetch(t).then(u=>u.arrayBuffer()):t,i=new Hs(new Uint16Array(n),e,e,e);Object.assign(i,{format:ke,type:Be,minFilter:ae,magFilter:ae,wrapS:Fe,wrapT:Fe,wrapR:Fe,unpackAlignment:1,generateMipmaps:!1}),i.needsUpdate=!0,r.toneMapping=vn;let s=r.getDrawingBufferSize(new jt),o=new Je(s.x,s.y,{type:Be,samples:4}),a=new We({uniforms:{src:{value:o.texture},lut:{value:i},exposure:{value:1},N:{value:e},bg:{value:new Ht(0,0,0)},bg2:{value:new Ht(0,0,0)},useBg:{value:0},tint:{value:new G(1,1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`precision highp float; precision highp sampler3D;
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new Te(new vi(2,2),a);l.frustumCulled=!1;let c=new as,f=new Qn(-1,1,1,-1,0,1);return c.add(l),{exposure(u){return a.uniforms.exposure.value=u,this},tint(u,h,d){return a.uniforms.tint.value.set(u,h,d),this},dispose(){o.dispose(),i.dispose(),a.dispose()},background(u,h=u){return a.uniforms.bg.value.copy(u),a.uniforms.bg2.value.copy(h),a.uniforms.useBg.value=1,this},setSize(u,h){return o.setSize(u,h),this},render(u,h){let d=new Ht,g=r.getClearAlpha();r.getClearColor(d),r.setRenderTarget(o),a.uniforms.useBg.value&&r.setClearColor(0,0),r.render(u,h),r.setRenderTarget(null),r.setClearColor(d,g),r.render(c,f)}}}var Wd=7;function hv(r){r.userData.cover={value:0},bn(r,"momo-cover",t=>{t.uniforms.momoCover=r.userData.cover,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float _mh;
uniform float momoCover;
varying float vMomoHide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMomoHide = ( ( int( _mh + 0.5 ) & int( momoCover + 0.5 ) ) != 0 ) ? 1.0 : 0.0;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoHide;`).replace("#include <clipping_planes_fragment>",`if ( vMomoHide > 0.5 ) discard;
#include <clipping_planes_fragment>`)})}var $h=[0,6e-4,.0018,.003,.0035,.0035,.004];function uv(r,t){r.userData.lift={value:$h[Math.min(t||0,$h.length-1)]},bn(r,"momo-lift",e=>{e.uniforms.momoLift=r.userData.lift,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float momoLift;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 q = projectionMatrix * vec4( mvPosition.xy, mvPosition.z + momoLift, 1.0 ); gl_Position.z = q.z / q.w * gl_Position.w; }`)})}var Al=class{constructor({root:t,wardrobe:e,base:n="/av/",loader:i,scene:s,look:o={}}){Object.assign(this,{root:t,W:e,base:n,loader:i,scene:s,look:o}),this.bones={},t.traverse(a=>{a.isBone&&(this.bones[a.name]=a)}),this.rest={};for(let a of e.shoe_bones||[])this.bones[a]&&(this.rest[a]=this.bones[a].quaternion.clone());this.y0=t.position.y,this.lift=0,this.pending={},this.got={},this.choice=structuredClone(e.choice||e.default||{}),this.share={value:.6},this.nails=[],t.traverse(a=>{if(a.isMesh&&(e.nail_materials||[]).includes(a.material.name)&&!this.nails.includes(a.material)){let l=a.material;l.userData.natural={map:l.map,color:l.color.clone(),rough:l.roughness,rmap:l.roughnessMap},this.nails.push(l)}})}slots(){return this.W.slots}worn(t=this.choice){let e=[];for(let n of this.W.slots){let i=n.options.find(s=>s.key===t[n.key]);for(let s of i?i.items:[])this.W.items[s]&&!e.includes(s)&&e.push(s)}return e}load(t){return this.pending[t]||=this.loader.loadAsync(this.base+this.W.items[t].glb).then(e=>this.got[t]=this.#t(t,e)).catch(e=>{throw delete this.pending[t],e})}#t(t,e){let n=this.W.items[t],i={};return e.scene.traverse(s=>{if(s.isSkinnedMesh){let o=s.skeleton;s.bind(new ls(o.bones.map(a=>this.bones[a.name]||a),o.boneInverses),s.bindMatrix)}if(s.isMesh){let o=s;for(;o&&!n.meshes[o.name];)o=o.parent;(i[o?o.name:s.name]||=[]).push(s)}}),El(e.scene,{looks:{skin:{},moist:[],hair:{},cloth:[],...n.looks,lit_mode:"DxL"}},this.scene,this.look),e.scene.traverse(s=>{s.isMesh&&(/^ij/.test(t)?s.castShadow=s.receiveShadow=!1:s.layers.enable(Wd),s.geometry.attributes._mh&&hv(s.material),uv(s.material,n.layer))}),e.scene.visible=!1,this.root.add(e.scene),{scene:e.scene,meshes:i}}async wear(t={}){this.choice={...this.choice,...t};let e=this.worn();await Promise.all(e.map(c=>this.load(c)));let n=this.W.items,i=new Set(e.flatMap(c=>n[c].replaces||[])),s=c=>{let f=(this.W.cover_bits||[]).indexOf(c);return f<0?0:2**f},o=0,a={};for(let[c,f]of Object.entries(this.got)){let u=e.includes(c);if(f.scene.visible=u,!u)continue;if(/neck|curb|deco|twist/.test(c))for(let d of Object.values(f.meshes).flat())d.material.userData.lift.value=e.includes("mscheer")?.016:$h[6];let h=0;for(let d of e)n[d].layer>n[c].layer&&(h|=s(d));for(let[d,g]of Object.entries(f.meshes))for(let x of g){x.visible=!i.has(d),x.material.userData.cover&&(x.material.userData.cover.value=h);for(let[y,m]of Object.entries(x.morphTargetDictionary||{}))y.startsWith("over:")&&(x.morphTargetInfluences[m]=e.includes(y.slice(5))?1:0)}Object.assign(a,n[c].pose||{}),o=Math.max(o,n[c].lift||0)}for(let[c,f]of Object.entries(this.rest)){let u=this.bones[c];u.quaternion.copy(f),a[c]&&u.quaternion.multiply(new ye(...a[c]))}this.lift=o,this.shoePose=a,this.root.position.y=this.y0+o;let l=(this.W.nails||{})[this.choice.nails];for(let c of this.nails){let f=c.userData.natural;l?(Object.assign(c,{map:null,roughnessMap:null,roughness:.2}),c.color.setRGB(...l,Ee)):(Object.assign(c,{map:f.map,roughnessMap:f.rmap,roughness:f.rough}),c.color.copy(f.color)),c.needsUpdate=!0}return e}drop(t){let e=this.got[t];!e||this.worn().includes(t)||(delete this.got[t],delete this.pending[t],this.root.remove(e.scene),e.scene.traverse(n=>{if(n.isMesh){n.geometry.dispose(),n.skeleton?.dispose?.();for(let i of Object.values(n.material))i?.isTexture&&i.dispose();n.material.dispose()}}))}coverLight(t,{size:e=2048,index:n=1}={}){let i=new Ei(0,0);i.position.copy(t.position),i.target=t.target,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.camera.copy(t.shadow.camera),i.shadow.camera.layers.set(Wd),Object.assign(i.shadow,{radius:t.shadow.radius,blurSamples:t.shadow.blurSamples,bias:t.shadow.bias,normalBias:t.shadow.normalBias}),t.parent.add(i),this.cover=i;let s=this.share;return this.root.traverse(o=>{let a=o.isMesh&&o.material;!a||!a.userData.momoHooks?.some(l=>l.key==="momo-dxl")||bn(a,"momo-covershade-"+n,l=>{l.uniforms.momoCoverShare=s,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float momoCoverShare;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > ${n}
  {
    DirectionalLightShadow cs = directionalLightShadows[ ${n} ];
    float s = getShadow( directionalShadowMap[ ${n} ], cs.shadowMapSize, cs.shadowIntensity, cs.shadowBias, cs.shadowRadius, vDirectionalShadowCoord[ ${n} ] );
    totalEmissiveRadiance *= mix( 1.0, s, momoCoverShare );
  }
#endif`)})}),i}};var fv={pectoral:{stiff:85,damp:4.2,limit:.38,gain:1.35,grav:.22,soft:.45},glute:{stiff:120,damp:5.5,limit:.26,gain:1.2,grav:.12,soft:.35}},dv={skirt:{pullRoot:.3,pullTip:.012,keep:.985,grav:1,margin:.012},hair:{pullRoot:.2,pullTip:.006,keep:.982,grav:1,margin:.01}},Rn=new G,Cn=new G,mr=new ye,go=new ye,Rl=new Wt,ai=new G,Cl=new G,Pl=new G,ys=new G,gr=new G,_s=new ye,yo=new G,Xd=new ye,pv=new G,qd=new ye,Il=class{constructor(t,e={},n={}){this.root=t,this.strength=1,this.step=1/120,this.acc=0,this.springs=[],this.chains=[],this.gravity=new G(0,-9.8,0),t.updateMatrixWorld(!0);let i={};for(let[s,o]of Object.entries(e)){let a=t.getObjectByName(s);if(!a||!a.isBone)continue;let l=o.kind||(s.includes("glute")?"glute":"pectoral");if(l==="skirt"||l==="hair"){i[s]={b:a,kind:l,tip:new G(...o.tip),parent:o.parent};continue}this.springs.push({b:a,rest:a.quaternion.clone(),tip:new G(...o.tip),cfg:{...fv[l],...n[l]||{}},pos:new G,vel:new G,ready:!1,q0:a.parent.getWorldQuaternion(new ye).invert(),dg:new G})}for(let[s,o]of Object.entries(i)){if(i[o.parent])continue;let a=[],l=s;for(;l;){let f=i[l];a.push({b:f.b,rest:f.b.quaternion.clone(),tip:f.tip}),l=Object.keys(i).find(u=>i[u].parent===l)}let c=a.length;this.chains.push({kind:o.kind,cfg:{...dv[o.kind],...n[o.kind]||{}},bones:a,dg:new G,q0:a[0].b.parent.getWorldQuaternion(new ye).invert(),p:Array.from({length:c+1},()=>new G),o:Array.from({length:c+1},()=>new G),T:Array.from({length:c+1},()=>new G),len:new Float32Array(c),ready:!1})}if(this.contact=n.contact||null,this.press=n.press??190,this.contact)for(let s of this.springs)/pectoral/.test(s.b.name)&&(s.pts=this.contact.points(s.b),s.hit=new G);this.colliders=[];for(let s of n.colliders||[]){let o=t.getObjectByName(s.bone);o&&this.colliders.push({b:o,a:new G(...s.a),e:new G(...s.b),r:s.r,A:new G,B:new G,R:s.r})}}reset(){for(let t of this.springs)t.ready=!1,t.b.quaternion.copy(t.rest);for(let t of this.chains){t.ready=!1;for(let e of t.bones)e.b.quaternion.copy(e.rest)}}#t(t,e){let n=t.b;return Rl.compose(n.position,t.rest,n.scale),Rl.premultiply(n.parent.matrixWorld),e.copy(t.tip).applyMatrix4(Rl)}#i(t){let e=null;for(let n=0;n<t.bones.length;n++){let i=t.bones[n],s=new Wt().compose(i.b.position,i.rest,i.b.scale);e=n===0?s.premultiply(i.b.parent.matrixWorld):s.premultiply(e),n===0&&t.T[0].setFromMatrixPosition(e),t.T[n+1].copy(i.tip).applyMatrix4(e)}}#e(t,e,n){return t.getWorldQuaternion(qd).multiply(e),n.copy(this.gravity).sub(pv.copy(this.gravity).applyQuaternion(qd))}#n(t,e){Cl.subVectors(t.B,t.A);let n=or.clamp(Pl.subVectors(e,t.A).dot(Cl)/Math.max(Cl.lengthSq(),1e-9),0,1);return yo.copy(t.A).addScaledVector(Cl,n),Pl.subVectors(e,yo),Pl.length()}#s(t,e,n){for(let i=0;i<this.colliders.length;i++){let s=this.colliders[i],o=e[i]*n,a=this.#n(s,t);a<o&&a>1e-6&&t.addScaledVector(Pl,(o-a)/a)}}#r(t,e,n){let i=0,s=0;Cn.set(0,0,0),yo.setFromMatrixPosition(t.b.matrixWorld);for(let o of t.pts){Rn.copy(o).applyMatrix4(t.b.matrixWorld);let a=this.contact.depth(Rn,ai)+.006*e;a>0&&(Cn.addScaledVector(Rn.sub(yo).cross(ai),a),s+=a,i=Math.max(i,a))}if(s>0){Cn.divideScalar(s);let o=Cn.lengthSq();Cn.multiplyScalar(Math.min(i,.03*e)/(o+(.03*e)**2)),Rn.copy(t.tip).applyMatrix4(t.b.matrixWorld).sub(yo),Cn.cross(Rn).multiplyScalar(this.press)}t.hit.lerp(Cn,1-Math.exp(-n/.03))}update(t){if(!this.springs.length&&!this.chains.length)return;let e=this.strength;if(this.root.updateMatrixWorld(!0),this.contact&&this.contact.update(),e<=0){this.reset();return}let n=this.root.getWorldScale(ai).y;for(let o of this.colliders)o.A.copy(o.a).applyMatrix4(o.b.matrixWorld),o.B.copy(o.e).applyMatrix4(o.b.matrixWorld),o.R=o.r*n;for(let o of this.springs)this.#e(o.b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n);for(let o of this.chains){for(let a of o.bones)a.b.quaternion.copy(a.rest);if(this.#e(o.bones[0].b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n),this.#i(o),!o.ready){for(let a=0;a<o.p.length;a++)o.p[a].copy(o.T[a]),o.o[a].copy(o.T[a]);for(let a=0;a<o.len.length;a++)o.len[a]=o.T[a].distanceTo(o.T[a+1]);o.rad=o.rad||o.T.map(a=>this.colliders.map(l=>Math.min(l.R+o.cfg.margin*n,this.#n(l,a))/n)),o.ready=!0}}if(this.contact)for(let o of this.springs)o.pts&&this.#r(o,n,t);this.acc=Math.min(this.acc+t,.1);let i=Math.floor(this.acc/this.step),s=this.step;for(let o=0;o<i;o++){this.acc-=s;for(let a of this.springs){let l=this.#t(a,Rn);if(!a.ready){a.pos.copy(l),a.vel.set(0,0,0),a.ready=!0;continue}let c=a.cfg,f=c.damp/Math.sqrt(Math.max(.3,e));Cn.subVectors(l,a.pos);let u=Math.min(1,Cn.length()/(.02*n)),h=c.stiff/Math.max(.3,e)*(1-c.soft*(1-u));Cn.multiplyScalar(h).addScaledVector(a.vel,-f).add(a.dg),a.hit&&Cn.add(a.hit),a.vel.addScaledVector(Cn,s),a.pos.addScaledVector(a.vel,s)}for(let a of this.chains){let l=a.cfg,c=a.p.length-1,f=Math.min(1,1/Math.max(.4,e));a.p[0].copy(a.T[0]),a.o[0].copy(a.T[0]);for(let u=1;u<=c;u++){let h=a.p[u],d=a.o[u];Rn.subVectors(h,d).multiplyScalar(l.keep),d.copy(h),h.add(Rn).addScaledVector(a.dg,s*s);let g=u/c,x=(l.pullRoot+(l.pullTip-l.pullRoot)*g)*f;h.lerp(a.T[u],x)}for(let u=0;u<2;u++)for(let h=1;h<=c;h++){Rn.subVectors(a.p[h],a.p[h-1]);let d=Rn.length()||1e-9;a.p[h].copy(a.p[h-1]).addScaledVector(Rn,a.len[h-1]/d),this.#s(a.p[h],a.rad[h],n)}}}for(let o of this.springs){let a=this.#t(o,Rn);ai.setFromMatrixPosition(Rl.compose(o.b.position,o.rest,o.b.scale).premultiply(o.b.parent.matrixWorld));let l=ys.subVectors(a,ai).length();if(l<1e-6)continue;ys.divideScalar(l);let c=gr.subVectors(o.pos,ai).length();if(c<1e-6)continue;gr.divideScalar(c);let f=Math.acos(or.clamp(ys.dot(gr),-1,1));if(f<1e-6){o.b.quaternion.copy(o.rest);continue}_s.setFromUnitVectors(ys,gr);let u=o.cfg.limit*Math.max(1,e),h=u*Math.tanh(f*o.cfg.gain/u)/f;f*o.cfg.gain>2*u&&(mr.slerpQuaternions(Xd,_s,2*u/o.cfg.gain/f),o.pos.copy(ys).applyQuaternion(mr).multiplyScalar(l).add(ai),o.vel.multiplyScalar(.6)),mr.slerpQuaternions(Xd,_s,h),o.b.parent.getWorldQuaternion(go),_s.copy(go).invert().multiply(mr).multiply(go),o.b.quaternion.copy(_s.multiply(o.rest))}for(let o of this.chains)for(let a=0;a<o.bones.length;a++){let l=o.bones[a];l.b.quaternion.copy(l.rest),l.b.updateMatrixWorld(!0),ai.setFromMatrixPosition(l.b.matrixWorld),ys.copy(l.tip).applyMatrix4(l.b.matrixWorld).sub(ai).normalize(),gr.subVectors(o.p[a+1],ai).normalize(),mr.setFromUnitVectors(ys,gr),l.b.getWorldQuaternion(_s),l.b.parent.getWorldQuaternion(go),l.b.quaternion.copy(go.invert().multiply(mr).multiply(_s)),l.b.updateMatrixWorld(!0)}}};var tn=Math.PI/180,Ae=ye,qt=G,ee=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),nn=r=>(r=ee(r),ee(r*r*r*(r*(6*r-15)+10))),li=r=>{let t=nn(r);return 1-Math.pow(1-t,1.25)},xs=r=>r<=0||r>=1?0:Math.sin(Math.PI*r)**2,en=(r,t,e=1)=>(Math.sin(r*.61*e+t*1.7)+.6*Math.sin(r*1.13*e+t*3.1)+.35*Math.sin(r*2.03*e+t*5.3))/1.95,mv=[[/^(hip|pelvis)$/,"hips",0],[/^spine1/,"torso",.02],[/^spine2/,"torso",.04],[/^spine3/,"torso",.06],[/^spine4/,"torso",.08],[/^neck/,"head",.08],[/^head$/,"head",.1],[/_shoulder$/,"arm",.05],[/_upperarm/,"arm",.07],[/_forearm/,"arm",.12],[/_hand$/,"arm",.18],[/metacarpal|thumb|index|mid|ring|pinky/,"fingers",.22]],_o=.24,Ll=r=>/^[lr]_/.test(r)?(r[0]==="l"?"r":"l")+r.slice(1):r,Nl=class{constructor(t,e,{face:n=null,skeleton:i=null,contact:s=null,seed:o=7}={}){this.root=t,this.D=e,this.face=n,this.give=s?.006:0,this.bust=s&&s.surface(),this.contact=s,this.thick=s&&s.caps.filter(u=>u.side==="L"),i||t.traverse(u=>{!i&&u.isSkinnedMesh&&/Body/.test(u.name)&&(i=u.skeleton)});let a={};for(let u of i.bones)a[u.name]=u;let l=Object.keys(e.rest).filter(u=>a[u]),c=["l_thigh","l_shin","l_foot","r_thigh","r_shin","r_foot"].filter(u=>a[u]),f=u=>{let h=0;for(;u.parent;)u=u.parent,h++;return h};this.order=[...l,...c].sort((u,h)=>f(a[u])-f(a[h])),this.B={};for(let u of this.order){let h=a[u],d=mv.find(g=>g[0].test(u))||[0,"leg",0];this.B[u]={n:u,b:h,par:h.parent.name,part:d[1],lag:d[2],side:/^l_/.test(u)?"L":/^r_/.test(u)?"R":"",rest:e.rest[u]?new Ae(...e.rest[u]).normalize():h.quaternion.clone(),t:h.position.clone(),q:new Ae,w:new Ae,p:new qt,R:new Ae,P:new qt}}this.poses={};for(let[u,h]of Object.entries(e.poses)){let d={};for(let g of l)d[g]=new Ae(...h[g]).normalize();this.poses[u]=d}for(let u of this.order){let h=this.B[u],d=this.B[h.par];h.q.copy(h.rest),this._fk(h,d),h.R.copy(h.w),h.P.copy(h.p)}this.leg={};for(let u of["l","r"]){let h=this.B[u+"_thigh"].P,d=this.B[u+"_shin"].P,g=this.B[u+"_foot"].P,x={a:h.distanceTo(d),b:d.distanceTo(g),foot:g.clone(),reach:h.distanceTo(g)*.9995};x.f0=this._legFrames(h,g,new qt(0,0,1),x),this.leg[u]=x}if(s){this.skinH={};for(let u of["l","r"])this.skinH[u]=s.hand(u).map(([h,d])=>{if(!this.B[d]){let g=/^[lr]_(index|mid|ring|pinky)(metacarpal|\d)/.exec(d),x=g&&u+"_"+g[1]+g[2];d=this.B[x]?x:u+"_hand"}return[h,d]})}this.hipY=this.B.hip.P.y,this.rel={},this._torso(),this.rnd=(()=>{let u=o>>>0;return()=>{u=u+1831565813>>>0;let h=Math.imul(u^u>>>15,1|u);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296}})(),this.t=0,this.eye=null,this.shoes={},this.auto=!0,this.energy=1,this.mood="soft",this.extraFace={},this.extraTurn={},this.look=[0,0],this.talk=0,this.em=null,this.queue=[],this.w={},this.blinkAt=1.4,this.blinkT=-1,this.gz={yaw:0,pitch:0,ty:0,tp:0,next:4,hy:0,hp:0,vy:0,vp:0,k:1},this.lookNow=1,this.offNow=[0,0],this.st=null,this._setStance("easy",!1,0),this.nextStance=16,this.nextFidget=11}_torso(){let s=new Float32Array(1080),o=new Float32Array(30).fill(9),a=new Float32Array(30).fill(-9),l=[],c=new qt;this.root.updateMatrixWorld(!0);let f=this.root.matrixWorld.clone().invert(),u=new Wt;this.root.traverse(d=>{if(!d.isSkinnedMesh||!/Body/.test(d.name))return;let g=d.skeleton.bones.map(m=>/shoulder|arm|hand|carpal|thumb|index|mid|ring|pinky|neck|head|shin|foot|toe/.test(m.name)),x=d.geometry.attributes.skinIndex,y=d.geometry.attributes.skinWeight;u.multiplyMatrices(f,d.matrixWorld);for(let m=0;m<x.count;m++){let v=0;for(let b=0;b<4;b++)g[x.getComponent(m,b)]&&(v+=y.getComponent(m,b));if(v>.45)continue;d.getVertexPosition(m,c),c.applyMatrix4(u);let S=Math.floor((c.y-.8)/.02);S<0||S>=30||(l.push([S,c.x,c.z]),o[S]=Math.min(o[S],c.z),a[S]=Math.max(a[S],c.z))}});let h=Array.from(o,(d,g)=>d<9?(d+a[g])/2:0);for(let[d,g,x]of l){let y=Math.atan2(g,x-h[d]),m=(Math.round(y/(2*Math.PI)*36)%36+36)%36,v=d*36+m;s[v]=Math.max(s[v],Math.hypot(g,x-h[d]))}for(let d=0;d<4;d++)for(let g=0;g<s.length;g++)if(!s[g]){let x=Math.floor(g/36),y=g%36,m=[s[x*36+(y+1)%36],s[x*36+(y+36-1)%36]].filter(Boolean);m.length&&(s[g]=m.reduce((v,S)=>v+S)/m.length)}this.tor={Y0:.8,DY:.02,NY:30,NA:36,r:s,cz:h,top:1.38}}_round(t,e){let n=this.tor,i=ee((t-n.Y0)/n.DY-.5,0,n.NY-1.001),s=Math.floor(i),o=i-s,a=(e/(2*Math.PI)*n.NA%n.NA+n.NA)%n.NA,l=Math.floor(a),c=a-l,f=(u,h)=>n.r[u*n.NA+h%n.NA];return[(f(s,l)*(1-c)+f(s,l+1)*c)*(1-o)+(f(s+1,l)*(1-c)+f(s+1,l+1)*c)*o,n.cz[s]*(1-o)+n.cz[s+1]*o]}_around(t,e,n){let i=this.B.spine4,s=t.a[2]+(t.e[2]-t.a[2])*n,o=t.a[0]+(t.e[0]-t.a[0])*n,[a,l]=this._round(s,o),c=.055*xs(n*.5+0)+.03*n,f=Math.max(t.a[1]+(t.e[1]-t.a[1])*n,(a+.03+c)*Math.min(1,n*6)),u=i.w.clone().multiply(i.R.clone().invert());return{p:new qt(Math.sin(o)*f,s,Math.cos(o)*f+l).sub(i.P).applyQuaternion(u).add(i.p),q:u.multiply(new Ae().setFromAxisAngle(new qt(0,1,0),o-t.a[0])).multiply(i.R).multiply(t.q)}}_turn(t,e,n,i){let s=e.clone().multiply(t.clone().invert());s.w<0&&s.set(-s.x,-s.y,-s.z,-s.w),s.w<.8&&s.y*i<0&&s.set(-s.x,-s.y,-s.z,-s.w);let o=new qt(s.x,s.y,s.z),a=o.length();return a<1e-5||n<=0?t.clone():new Ae().setFromAxisAngle(o.divideScalar(a),2*Math.atan2(a,s.w)*n).multiply(t)}_way(t,e,n){let i=this.B.spine4,s=(o,a)=>{let l=this._touch(o,e,"spine4",a).p.clone().applyQuaternion(i.R).add(i.P),c=this._round(l.y,0)[1],f=Math.atan2(l.x,l.z-c);return e==="R"&&f>Math.PI/2&&(f-=2*Math.PI),e==="L"&&f<-Math.PI/2&&(f+=2*Math.PI),[f,Math.hypot(l.x,l.z-c),l.y]};return{a:s(t,n),e:s("easy",!1),q:this._touch(t,e,"spine4",n).q.clone()}}_inside(t,e,n){let i=this.tor,s=0,o=0;n.set(0,0,0);for(let[a,l,c]of[["spine4",1.2,9],["spine2",1.06,1.2],["pelvis",-9,1.06]]){let f=this.B[a],u=t.clone().sub(f.p).applyQuaternion(f.w.clone().invert()).applyQuaternion(f.R).add(f.P),h=ee((u.y-l)/.05+.5)*ee((c-u.y)/.05+.5);if(h<=0)continue;o+=h;let d=ee((u.y-i.Y0)/i.DY-.5,0,i.NY-1.001),g=Math.floor(d),x=d-g,y=i.cz[g]*(1-x)+i.cz[g+1]*x,m=u.x,v=u.z-y,S=(Math.atan2(m,v)/(2*Math.PI)*i.NA+i.NA)%i.NA,b=Math.floor(S),M=S-b,T=(E,w)=>i.r[E*i.NA+w%i.NA],I=(T(g,b)*(1-M)+T(g,b+1)*M)*(1-x)+(T(g+1,b)*(1-M)+T(g+1,b+1)*M)*x,p=Math.hypot(m,v)||1e-4,_=(I+e-p)*ee((i.top-u.y)/.06)*ee((u.y-i.Y0)/.04);_<=0||(s+=_*h,n.addScaledVector(new qt(m/p,0,v/p).applyQuaternion(f.R.clone().invert()).applyQuaternion(f.w),_*h))}return o>0&&(s/=o,n.divideScalar(o)),s}_swing(t,e){let n=this.B[t+"_upperarm"],i=this.B[t+"_forearm"],s=this.B[t+"_hand"],o=new Ae().setFromAxisAngle(s.p.clone().sub(n.p).normalize(),e),a=s.w.clone(),l=o.clone().multiply(i.w);n.q.copy(this.B[n.par].w.clone().invert().multiply(o.multiply(n.w)));let c=!1;for(let f of this.order){let u=this.B[f];u===n&&(c=!0),!(!c||u.side!==n.side||u.part!=="arm"&&u.part!=="fingers")&&(u===i&&u.q.copy(this.B[u.par].w.clone().invert().multiply(l)),u===s&&u.q.copy(this.B[u.par].w.clone().invert().multiply(a)),this._fk(u,this.B[u.par]))}}_skirt(t){let e=t==="L"?"l":"r",n=this.B,i=n[e+"_hand"],s=n[e+"_mid1"],o=n[e+"_mid3"],a=n[e+"_forearm"],l=new qt,c=new qt,f=new qt,u=[[i,s,0,.022],[i,s,1,.016],[o,o,0,.01],[a,i,.7,.026],[a,i,.4,.03]],h=new qt,d=n.pelvis,g=d.w.clone().multiply(d.R.clone().invert()).invert(),x=this.contact&&this.contact.pants||[0,0];for(let y=0;y<4;y++){let m=0,v=0;h.set(0,0,0);for(let[S,b,M,T]of u){c.lerpVectors(S.p,b.p,M);let I=x[0]&&f.copy(c).sub(d.p).applyQuaternion(g).y+d.P.y,p=T+x[0]*ee((x[1]+.01-I)/.03),_=this._inside(c,p+.012,l)-.012;if(l.lengthSq()<1e-10)continue;let E=_-.004,w=.006,A=E<=-w?0:E>=w?E:(E+w)*(E+w)/(4*w);A<=0||(l.normalize(),h.addScaledVector(l,A*A),v+=A*A,m=Math.max(m,A))}if(m<5e-4)break;h.divideScalar(v),h.normalize().multiplyScalar(m),this._reach(t,{to:i.p.clone().add(h),hw:i.w.clone(),w:1},1)}}_clear(t,e=0){let n=t==="L"?"l":"r",i=this.B,s=i[n+"_upperarm"],o=i[n+"_hand"],a=i[n+"_forearm"],l=i[n+"_mid1"],c=i[n+"_mid3"],f=new qt,u=new qt,h=new qt,d=new qt,g=new qt,x=i.spine4,y=x.w.clone().multiply(x.R.clone().invert()),m=(this.off||(this.off={L:{p:new qt,a:0},R:{p:new qt,a:0}}))[t],v=o.p.clone(),S=this.order.map(H=>i[H]).filter(H=>H.side===t&&(H.part==="arm"||H.part==="fingers")),b=S.map(H=>H.q.clone()),M=(H,D)=>{S.forEach((F,k)=>{F.q.copy(b[k]),this._fk(F,i[F.par])}),H.lengthSq()>1e-9&&this._reach(t,{to:v.clone().add(H),w:1},1),Math.abs(D)>1e-4&&this._swing(n,D)},T=m.p.clone().applyQuaternion(y),I=this.give,p=m.a,_=0,E=[[s,a,.5,.041,.5],[s,a,.72,.04,.72],[s,a,.92,.038,.92],[a,o,.12,.038,.88],[a,o,.3,.036,.7],[a,o,.5,.032,.5],[a,o,.72,.027,.28]],w=[[o,l,0,.024],[o,l,1,.018],[c,c,0,.012]],A=this.bust,C=A&&A.c&&A.c.distanceTo(a.p)<.42,P=(H,D,F,k,Z,nt,dt,pt,mt)=>({x:H,y:D,a:F,b:k,r0:Z,r1:nt,k0:dt,k1:pt,lim:mt}),N=this.thick,U=C?[P(s,a,.34,1,N[0].r0,N[0].r1,.34,1,I),P(a,o,0,.5,N[1].r0,N[1].r1,1,.5,I),P(a,o,.5,1,N[2].r0,N[2].r1,.5,0,I),P(o,l,0,1,.017,.0125,0,0,.002),P(l,c,0,1,.0095,.006,0,0,.001)]:[];T.multiplyScalar(.5),p*=.5;for(let H=0;H<6;H++){M(T,p),_=0,h.subVectors(o.p,s.p).normalize(),d.subVectors(a.p,s.p),d.addScaledVector(h,-d.dot(h));let D=d.length();g.crossVectors(h,d).divideScalar(D||1);let F=0,k=0,Z=0,nt=new qt;for(let[dt,pt,mt,Y,X]of E){let st=this._inside(u.lerpVectors(dt.p,pt.p,mt),Y,f)-I;st>0&&(_=Math.max(_,st),F+=st*st*f.dot(g)*X,k+=st*X*X,nt.addScaledVector(f,st*st*(2-X)),Z+=st)}for(let[dt,pt,mt,Y]of w){let X=this._inside(u.lerpVectors(dt.p,pt.p,mt),Y,f);X>0&&(_=Math.max(_,X),nt.addScaledVector(f,X*X),Z+=X)}for(let dt of U){let pt=dt.x.p,mt=dt.y.p.x-pt.x,Y=dt.y.p.y-pt.y,X=dt.y.p.z-pt.z,st=mt*mt+Y*Y+X*X,ht=0,ft=0,gt=0;f.set(0,0,0);for(let ct of A.pts){let Rt=ct.w.x-pt.x,z=ct.w.y-pt.y,Q=ct.w.z-pt.z,tt=ee((Rt*mt+z*Y+Q*X)/st,dt.a,dt.b),lt=(tt-dt.a)/(dt.b-dt.a),yt=Rt-mt*tt,Lt=z-Y*tt,Ct=Q-X*tt,xt=dt.r0+(dt.r1-dt.r0)*lt-Math.sqrt(yt*yt+Lt*Lt+Ct*Ct)-dt.lim;xt<=0||(ht=Math.max(ht,xt),f.addScaledVector(ct.m,xt*xt),ft+=xt*xt*(dt.k0+(dt.k1-dt.k0)*lt),gt+=xt*xt)}ht&&(f.normalize(),ft/=gt,_=Math.max(_,ht),F+=ht*ht*f.dot(g)*ft,k+=ht*ft*ft,nt.addScaledVector(f,ht*ht*(2-ft)),Z+=ht)}if(_<8e-4)break;D>.05&&k>0&&(p=ee(p+ee(F/k/D*1.3,-.25,.25),-.85,.85)),Z>0&&T.addScaledVector(nt,(H<2&&D>.05?.5:1.1)*(1-e)/Z)}T.applyQuaternion(y.clone().invert());let B=1-Math.exp(-this.dt/.07);m.p.add(T.sub(m.p).multiplyScalar(B).clampLength(0,.9*this.dt)),m.a+=ee((p-m.a)*B,-4*this.dt,4*this.dt),M(m.p.clone().applyQuaternion(y),m.a)}_apart(){let t=this.B;if(!this.contact)return;let e=this.arms||(this.arms=this.contact.caps.filter(x=>t[x.b.name]).map(x=>{let y=t[x.b.name],m=y.R.clone().invert();return{n:x.b.name,side:x.side,r0:x.r0,r1:x.r1,a:x.lo.clone().sub(y.P).applyQuaternion(m),e:x.hi.clone().sub(y.P).applyQuaternion(m),A:new qt,E:new qt}})),n=t.spine4,i=n.w.clone().multiply(n.R.clone().invert()),s=i.clone().invert(),o=this.gone||(this.gone={L:new qt,R:new qt}),a={L:o.L.clone().applyQuaternion(i).multiplyScalar(.6),R:o.R.clone().applyQuaternion(i).multiplyScalar(.6)},l={};for(let x of["L","R"]){let y=x==="L"?"l":"r";l[x]={h:t[y+"_hand"].p.clone(),m:this.order.map(m=>t[m]).filter(m=>m.side===x&&(m.part==="arm"||m.part==="fingers"))},l[x].q=l[x].m.map(m=>m.q.clone())}let c=(x,y)=>{let m=l[x];m.m.forEach((v,S)=>{v.q.copy(m.q[S]),this._fk(v,t[v.par])}),y.lengthSq()>1e-9&&this._reach(x,{to:m.h.clone().add(y),w:1},1)},f=new qt,u=new qt,h=new qt,d=new qt;for(let x=0;x<6;x++){c("L",a.L),c("R",a.R);for(let S of e){let b=t[S.n];S.A.copy(S.a).applyQuaternion(b.w).add(b.p),S.E.copy(S.e).applyQuaternion(b.w).add(b.p)}let y=0,m={L:new qt,R:new qt},v={L:0,R:0};for(let S of e)if(S.side==="L"){for(let b of e)if(b.side==="R"){f.subVectors(S.E,S.A),u.subVectors(b.E,b.A),h.subVectors(S.A,b.A);let M=f.dot(f),T=u.dot(u),I=u.dot(h),p=f.dot(h),_=f.dot(u),E=M*T-_*_,w=E>1e-12?ee((_*I-p*T)/E):0,A=(_*w+I)/T;A<0?(A=0,w=ee(-p/M)):A>1&&(A=1,w=ee((_-p)/M)),d.copy(h).addScaledVector(f,w).addScaledVector(u,-A);let C=d.length(),P=S.r0+(S.r1-S.r0)*w+b.r0+(b.r1-b.r0)*A-C-.004;if(P<=0)continue;y=Math.max(y,P),d.divideScalar(C||1);let N=S.n.includes("upper")?0:1,U=b.n.includes("upper")?0:1;if(!N&&!U)continue;let B=S.A.clone().addScaledVector(f,w).sub(n.p).applyQuaternion(s),H=b.A.clone().addScaledVector(u,A).sub(n.p).applyQuaternion(s),D=d.clone().applyQuaternion(s).dot(new qt(B.x*.3,0,B.z).normalize()),F=N&&U?ee(.5+.6*D,.15,.85):N;m.L.addScaledVector(d,P*P*F),v.L+=P,m.R.addScaledVector(d,-P*P*(1-F)),v.R+=P}}if(y<8e-4)break;for(let S of["L","R"])v[S]>0&&a[S].addScaledVector(m[S],1.15/v[S])}let g=1-Math.exp(-this.dt/.07);for(let x of["L","R"])o[x].add(a[x].applyQuaternion(s).sub(o[x]).multiplyScalar(g).clampLength(0,.6*this.dt)),c(x,o[x].clone().applyQuaternion(i))}_palm(t){let e=this.B,n=e[t+"_hand"],i=n.w.clone().invert(),s=_=>_.p.clone().sub(n.p).applyQuaternion(i),o=s(e[t+"_mid1"]),a=s(e[t+"_index1"]).sub(s(e[t+"_pinky1"])).normalize(),l=new qt().crossVectors(o,a).normalize();t==="r"&&l.negate();let c=this.skinH[t],f=c.map(([_,E])=>{let w=e[E];return[_.clone().sub(w.P).applyQuaternion(w.R.clone().invert()).applyQuaternion(w.w).add(w.p).sub(n.p).applyQuaternion(i),E]}),u=o.clone().normalize(),h=o.length(),d=l.clone(),g=new qt().crossVectors(u,l),x=[],y=[],m=[],v=[],S=[];for(let[_,E]of f){let w=_.dot(u)/h;w<.12||(S.push([_,E]),w<.5&&/hand|meta/.test(E)&&x.push(_),/(mid|ring)3$/.test(E)&&y.push(_),/index[12]$/.test(E)&&m.push(_),/(ring|pinky)[12]$/.test(E)&&v.push(_))}for(let[_,E]of[[x,/hand|meta/],[y,/(mid|ring)3$/],[m,/index[12]$/],[v,/(ring|pinky)[12]$/]])if(!_.length)for(let[w,A]of f)E.test(A)&&_.push(w);S.length||S.push(...f);let b=_=>_.reduce((E,w)=>w.dot(l)>E.dot(l)?w:E);for(let _=0;_<3;_++)for(let[E,w,A]of[[x,y,u],[m,v,g]]){let C=b(w).clone().sub(b(E)),P=C.dot(A);Math.abs(P)<.01||l.addScaledVector(A,-ee(C.dot(l)/P,-.3,.3)).normalize()}let M=l.clone(),T=M.angleTo(d);T>.5&&l.copy(d).lerp(M,.5/T).normalize();let I=b(x).clone().lerp(b(y),.5),p=Math.max(...S.map(([_])=>_.dot(l)));return I.addScaledVector(l,p-I.dot(l)),I.addScaledVector(g,o.dot(g)*.5-I.dot(g)),u.addScaledVector(l,-u.dot(l)).normalize(),{n:l,f:u,c:I,gaps:S.map(([_,E])=>[p-_.dot(l),E])}}_palms(t,e,n=0){let i=this.B,s=i.spine4,o=s.w.clone().multiply(s.R.clone().invert()),a=o.clone().invert(),l={};for(let u of this.order){let h=i[u];if(h.side!=="L"||h.part!=="fingers")continue;let d=i[Ll(u)].q;h.q.slerp(new Ae(d.x,-d.y,-d.z,d.w),t),this._fk(h,i[h.par])}for(let u of["l","r"]){let h=this._palm(u),d=i[u+"_hand"];l[u]={P:h,H:d,c:h.c.clone().applyQuaternion(d.w).add(d.p).sub(s.p).applyQuaternion(a),f:h.f.clone().applyQuaternion(d.w).applyQuaternion(a)}}let c=l.l.c.clone().add(l.r.c).multiplyScalar(.5),f=l.l.f.clone().add(l.r.f);f.x=0,f.normalize();for(let[u,h]of[["l",1],["r",-1]]){let d=l[u],g=new qt(-h,0,0),x=f.clone().applyAxisAngle(new qt(1,0,0),h*n*tn/2),y=(S,b)=>new Ae().setFromRotationMatrix(new Wt().makeBasis(S,b,new qt().crossVectors(S,b))),m=o.clone().multiply(y(g,x)).multiply(y(d.P.n,d.P.f).invert()),v=new qt(h*(e/2-.0012),c.y,c.z).applyQuaternion(o).add(s.p).sub(d.P.c.clone().applyQuaternion(m));this._reach(u==="l"?"L":"R",{to:d.H.p.clone().lerp(v,t),hw:d.H.w.clone().slerp(m,t),w:1},1)}}play(t,{mirror:e=!1,size:n=1}={}){if(!this.D.emotes[t])return!1;let i=this.D.emotes[t],s=this.st;if(s&&!this.em&&s.to.far.length===1&&!(i.use.L&&i.use.R)){let a=i.use.R?"R":"L",l=e?a==="L"?"R":"L":a;s.to.far[0]===l&&(e=!e)}let o=this.em?this._snap():null;return this.em={name:t,e:this.D.emotes[t],mirror:e,size:n,t:0,snap:o,dur:Math.max(this.D.emotes[t].keys.at(-1).t,o?1.15:0)},this.nextFidget=this.t+this.em.dur+8+8*this.rnd(),this.nextStance=Math.max(this.nextStance,this.t+this.em.dur+5),!0}stance(t,{mirror:e=!1,time:n=2.3}={}){this.D.stances[t]&&this._setStance(t,e,n)}_far(t){let e=this.st,n=this.D.stances[e.name];return[...Object.keys(n.touch||{}),...n.far||[]].map(s=>e.mirror?s==="L"?"R":"L":s).some(s=>t.e.use[t.mirror?s==="L"?"R":"L":s]&&!(t.snap&&t.snap.arm[s]>.5))}get busy(){return!!this.em}ease(){this.em&&this.em.name!=="_rest"&&(this.D.emotes._rest||={use:{},keys:[{t:1.05,p:null}],face:[],look:[]},this.play("_rest"))}release(){for(let t of this.order)/foot$/.test(t)||this.B[t].b.quaternion.copy(this.B[t].rest);this.B.hip.b.position.copy(this.B.hip.P),this.face&&this.face.set({}).gaze(0,0)}_touch(t,e,n,i){let s=[t,e,n,i].join(),o=this.rel[s];if(o)return o;let a=this.poses[t];for(let d of this.order){let g=this.B[d];g.part!=="leg"&&(g.q.copy(a[d]?this._pose(a,d,i):g.rest),d==="hip"&&g.t.copy(g.P),this._fk(g,this.B[g.par]))}let l=this.B[n],c=this.B[(e==="L"?"l":"r")+"_hand"],f=l.w.clone().invert(),u=this.B.spine4,h=u.w.clone().invert();return this.rel[s]={anchor:n,p:c.p.clone().sub(l.p).applyQuaternion(f),q:f.multiply(c.w),cq:h.multiply(c.w)}}_touches(t,e,n){let i={};for(let[s,o]of Object.entries(t||{})){let a=n?s==="L"?"R":"L":s;i[a]=this._touch(e,a,o,n)}return i}_reach(t,e,n){let i=t==="L"?"l":"r",s=this.B[i+"_upperarm"],o=this.B[i+"_forearm"],a=this.B[i+"_hand"],l=this.B[e.anchor],c=e.to||a.p.clone().lerp(e.p.clone().applyQuaternion(l.w).add(l.p),n),f=e.hw||a.w.clone();if(l){let I=l.w.clone().multiply(e.q),p=I.clone().multiply(this.B.spine4.w.clone().multiply(e.cq).invert());f=new Ae().slerp(p,n).multiply(a.w).slerp(I,nn((n-.8)/.2))}let u=o.p.clone().sub(s.p),h=a.p.clone().sub(o.p),d=u.length(),g=h.length(),x=ee(c.distanceTo(s.p),Math.abs(d-g)+.01,(d+g)*.999),y=u.clone().cross(h).normalize(),m=u.angleTo(h),v=Math.PI-Math.acos(ee((d*d+g*g-x*x)/(2*d*g),-1,1)),S=new Ae().setFromAxisAngle(y,v-m),b=h.applyQuaternion(S).add(o.p).sub(s.p).normalize(),M=new Ae().setFromUnitVectors(b,c.sub(s.p).normalize());o.q.copy(s.w.clone().invert().multiply(S).multiply(o.w)),s.q.copy(this.B[s.par].w.clone().invert().multiply(M).multiply(s.w));let T=!1;for(let I of this.order){let p=this.B[I];p.side!==t||p.part!=="arm"&&p.part!=="fingers"||p===this.B[i+"_shoulder"]||(p===a&&p.q.copy(this.B[p.par].w.clone().invert().multiply(f)),this._fk(p,this.B[p.par]),T=!0)}return T}_setStance(t,e,n){let i=this.D.stances[t],s=this.poses[i.p],o={q:{},feet:{},hips:e?[-i.hips[0],i.hips[1]]:[...i.hips],add:this._add(i.add,e),touch:this._touches(i.touch,i.p,e),far:(i.far||[]).map(h=>e?h==="L"?"R":"L":h)};for(let h in s){let d=this.B[h],g=this._pose(s,h,e).clone();(d.part==="hips"||d.part==="torso"||d.part==="head")&&i.torso<1&&g.copy(d.rest.clone().slerp(g,i.torso)),o.q[h]=g}for(let h of["l","r"]){let d=i.feet[e?h==="l"?"r":"l":h];o.feet[h]=e?[-d[0],d[1],-d[2]]:[...d]}o.front=!!i.front,o.way={};for(let h of o.far)o.way[h]=this._way(i.p,h,e);let a=this.st?this._stanceNow():o;if(this.st)for(let h of["l","r"]){let d=a.feet[h],g=o.feet[h];Math.hypot(d[0]-g[0],d[1]-g[1])<.018&&Math.abs(d[2]-g[2])<5&&(o.feet[h]=[...d])}let l=h=>Math.hypot(a.feet[h][0]-o.feet[h][0],a.feet[h][1]-o.feet[h][1])+Math.abs(a.feet[h][2]-o.feet[h][2])*.002,c=a.hips[0]-(a.feet.l[0]+a.feet.r[0])/2>0?"r":"l",f={},u=[c,c==="l"?"r":"l"].filter(h=>l(h)>.001);u.forEach((h,d)=>{f[h]=u.length===1?[.22,.66]:[.1+.42*d,.5+.42*d]}),this.st={name:t,mirror:e,from:a,to:o,t:n?0:1,T:n||1,steps:f},n&&(this.nextStance=this.t+15+13*this.rnd())}_stanceNow(){let t=this.st,e=ee(t.t/t.T),n={q:{},feet:{},hips:[0,0],add:{},touch:{},front:e<.5?t.from.front:t.to.front,far:e<.5?t.from.far:t.to.far,way:e<.5?t.from.way:t.to.way,out:{L:null,R:null},lift:{l:0,r:0},pitch:{l:0,r:0}};for(let s in t.to.q){let o=this.B[s],a=li((e-o.lag)/(1-_o));n.q[s]=o.part==="arm"&&t.from.far.includes(o.side)!==t.to.far.includes(o.side)?this._drop(t.from.q[s],this.poses.easy[s],t.to.q[s],a):o.part==="arm"&&t.from.front!==t.to.front&&(t.from.touch[o.side]||t.to.touch[o.side])?this._drop(t.from.q[s],this._pose(this.poses.via,s,o.side==="L"),t.to.q[s],a):t.from.q[s].clone().slerp(t.to.q[s],a)}{let s=li((e-.18)/(1-_o)),o=[];for(let[a,l]of Object.entries(t.from.touch)){let c=l.w===void 0?1:l.w;c*(1-s)>.001&&o.push([a,l,c*(1-s)])}for(let[a,l]of Object.entries(t.to.touch))s>.001&&o.push([a,l,s]);n.list=o;for(let[a,l,c]of o)(!n.touch[a]||c>n.touch[a].w)&&(n.touch[a]={...l,w:c})}for(let s of["L","R"])if(t.from.far.includes(s)!==t.to.far.includes(s)){let o=li((e-.12)/(1-_o)),a=t.from.far.includes(s);n.out[s]=[(a?t.from:t.to).way[s],a?o:1-o]}let i=nn(e);for(let s of new Set([...Object.keys(t.from.add),...Object.keys(t.to.add)])){let o=t.from.add[s]||[0,0,0],a=t.to.add[s]||[0,0,0];n.add[s]=o.map((l,c)=>l+(a[c]-l)*i)}n.hips=t.from.hips.map((s,o)=>s+(t.to.hips[o]-s)*i);for(let s of["l","r"]){let o=t.steps[s],a=t.from.feet[s],l=t.to.feet[s];if(!o){n.feet[s]=[...l];continue}let c=ee((e-o[0])/(o[1]-o[0])),f=nn(c),u=Math.hypot(a[0]-l[0],a[1]-l[1]);n.feet[s]=a.map((h,d)=>h+(l[d]-h)*f),n.lift[s]=xs(c)*ee(.014+u*.16,0,.035),n.pitch[s]=11*Math.sin(Math.PI*Math.min(1,c*1.15))*(c<.87?1:0)*xs(Math.min(1,c*1.15)),n.hips[0]+=(s==="l"?-1:1)*.022*xs((e-o[0]+.12)/(o[1]-o[0]+.2))}return n}_drop(t,e,n,i){let s=(l,c)=>l.clone().slerp(c,i),o=s(t,e),a=s(e,n);return s(s(o,e),s(e,a))}_pose(t,e,n){if(!n)return t[e];let i=t[Ll(e)];return new Ae(i.x,-i.y,-i.z,i.w)}_add(t,e){let n={};for(let[i,s]of Object.entries(t||{}))n[e?Ll(i):i]=e?[s[0],-s[1],-s[2]]:s;return n}_target(t,e,n){return t&&!Array.isArray(t)&&typeof t=="object"&&(t=e.part==="fingers"?t.fingers:t.arm),t?Array.isArray(t)?this._pose(this.poses[t[0]],e.n,n).clone().slerp(this._pose(this.poses[t[1]],e.n,n),t[2]):this._pose(this.poses[t],e.n,n):null}_emoteAt(t){let e=this.em,n=e.e,i=n.keys,s=e.t,o={},a={},l=0,c=M=>(n.use[e.mirror&&M==="L"?"R":e.mirror&&M==="R"?"L":M]||0)*e.size,f=M=>{let T=null,I=0;for(let p of i){let _=p.t-I,E=M*Math.min(_,.9),w=(s-I-E)/Math.max(.05,_-_o*Math.min(_,.9));if(w<1)return[T,p,Math.max(0,w)];T=p,I=p.t+(p.hold||0)}return[i.at(-1),i.at(-1),1]},u={},h={L:!!e.snap&&!c("L"),R:!!e.snap&&!c("R")},d=M=>li((s/1.15-M)/(1-_o));for(let M in t.q){let T=this.B[M];if(h[T.side]&&(T.part==="arm"||T.part==="fingers")){o[M]=T.part==="arm"&&t.far.includes(T.side)&&e.snap.arm[T.side]>.5?this._drop(e.snap.q[M],this.poses.easy[M],t.q[M],d(T.lag)):e.snap.q[M].clone().slerp(t.q[M],d(T.lag)),u[T.lag]=u[T.lag]||f(T.lag);continue}let I=u[T.lag]||(u[T.lag]=f(T.lag)),[p,_,E]=I,w=T.part==="arm"||T.part==="fingers"?c(T.side):T.part==="torso"?c("torso"):T.part==="head"?c("head"):0,A=H=>{let D=t.q[M];if(!H)return e.snap?e.snap.q[M]:D;let F=w?this._target(H.p,T,e.mirror):null;return F?T.part==="arm"||T.part==="fingers"?w>=1?F:D.clone().slerp(F,w):D.clone().multiply(new Ae().slerp(T.rest.clone().invert().multiply(F),w)):D},C=li(E);_.over&&T.part==="arm"&&(C+=_.over*xs(ee((E-.6)/.4))*1.2);let P=A(p),N=A(_),U=T.part==="arm"||T.part==="fingers",B=H=>!!(H?H.p:e.snap&&e.snap.arm[T.side]>.5);if(P===N)o[M]=P.clone();else if(U&&T.part==="arm"&&w&&B(p)!==B(_)){let H=this._pose(this.poses.via,M,T.side==="L"),D=ee(C),F=P,k=N;if(t.far.includes(T.side)){let Z=this.poses.easy[M];B(_)?F=P.clone().slerp(Z,nn(D*2.2)):k=N.clone().slerp(Z,nn((1-D)*2.2))}o[M]=F.clone().slerp(H,D).slerp(H.clone().slerp(k,D),D),C>1&&o[M].slerp(new Ae().slerpQuaternions(P,N,C),1)}else o[M]=new Ae().slerpQuaternions(P,N,C)}let g=new Set;for(let M of i)for(let T in M.add||{})g.add(T);for(let M of g){let T=e.mirror?Ll(M):M,I=this.B[T];if(!I)continue;let[p,_,E]=u[I.lag]||f(I.lag),w=li(E),A=p&&p.add&&p.add[M]||[0,0,0],C=_.add&&_.add[M]||[0,0,0],P=A.map((N,U)=>N+(C[U]-N)*w);a[T]=e.mirror?[P[0],-P[1],-P[2]]:P}if(e.snap)for(let M in e.snap.add){let[T,,I]=f(this.B[M].lag);if(!T){let p=1-li(I),_=a[M]||[0,0,0];a[M]=_.map((E,w)=>E+e.snap.add[M][w]*p)}}let x={},y={},m={L:0,R:0},v={L:null,R:null},S=this._mirTouch(e);for(let M of["L","R"]){let[T,I,p]=f(.18),_=li(p),E=C=>C?C.p?c(M):0:e.snap?e.snap.arm[M]:0;if(h[M]){let C=d(.18);x[M]=e.snap.arm[M]*(1-C),m[M]=e.snap.arm[M]*xs(C),t.far.includes(M)&&e.snap.arm[M]>.5&&(v[M]=[t.way[M],1-C]),y[M]=(e.snap.touch[M]||[]).map(([P,N])=>[P,N*(1-C)]).filter(P=>P[1]>.001);continue}x[M]=E(T)*(1-_)+E(I)*_,m[M]=Math.abs(E(T)-E(I))*xs(_),m[M]&&t.far.includes(M)&&!(e.snap&&!T&&e.snap.arm[M]>.02)&&(v[M]=[t.way[M],E(I)>E(T)?_:1-_]);let w=C=>C&&C.p&&!C.free&&S[M]?1:0,A=w(T)*(1-_)+w(I)*_;if(A>.001?y[M]=[[S[M],A]]:y[M]=[],!T&&e.snap&&e.snap.touch[M])for(let[C,P]of e.snap.touch[M])P*(1-_)>.001&&y[M].unshift([C,P*(1-_)])}let b=null;if(this.contact){let[M,T,I]=f(.18),p=w=>!!w&&w.palms!==void 0,_=p(M),E=p(T);if(_||E){let w=E?T.palms:M.palms+.12,A=_?M.palms:T.palms+.12;b=[(_?1:0)+((E?1:0)-(_?1:0))*li(I),A+(w-A)*(w<A&&_?Math.pow(I,1.7):li(I)),n.twist||0]}}{let[M,T,I]=f(0),p=nn(I);l=(M&&M.dip||0)*(1-p)+(T.dip||0)*p}if(n.shake){let[M,T,I,p]=n.shake,_=ee((s-M)/.25)*ee((T-s)/.9),E=Math.sin(2*Math.PI*I*(s-M))*_*p,w=(A,C,P)=>{let N=[...a[A]||[0,0,0]];N[C]+=P,a[A]=N};w("spine3",0,E*.8),w("neck1",0,-E*.5),w("l_shoulder",2,E),w("r_shoulder",2,-E),l+=.0025*Math.abs(E)}return{q:o,add:a,dip:l,arm:x,touch:y,arc:m,out:v,palms:b}}_mirTouch(t){return t.tk||(t.tk=t.e.touch?this._touches(t.e.touch,t.e.touchPose||t.e.keys[0].p,t.mirror):{})}_snap(){let t=this._stanceNow(),e=this._emoteAt(t);return{q:e.q,add:e.add,arm:e.arm,touch:e.touch}}_track(t,e,n){let i=n;for(let s of t||[])e>=s[0]&&(i=s);return i}_fk(t,e){t.q.normalize(),e?(t.w.copy(e.w).multiply(t.q),t.p.copy(t.t).applyQuaternion(e.w).add(e.p)):(t.w.copy(t.q),t.p.copy(t.t)),t.w.normalize()}_frame(t,e,n){let i=new qt().crossVectors(t,e).normalize(),s=new qt().crossVectors(i,t);return n.setFromRotationMatrix(new Wt().makeBasis(t,s,i))}_legFrames(t,e,n,i){let s=e.clone().sub(t),o=Math.min(s.length(),(i.a+i.b)*.99999);s.normalize();let a=ee((i.a*i.a+o*o-i.b*i.b)/(2*i.a*o),-1,1),l=Math.sqrt(1-a*a),c=n.clone().addScaledVector(s,-n.dot(s)).normalize(),f=new qt().crossVectors(c,s).normalize(),u=t.clone().addScaledVector(s,i.a*a).addScaledVector(c,i.a*l);return{t:this._frame(u.clone().sub(t).normalize(),f,new Ae),s:this._frame(e.clone().sub(u).normalize(),f,new Ae)}}update(t){this.dt=t,this.t+=t;let e=this.t,n=this.st;if(n.t+=t,this.em){let z=this.em,Q=z.e.keys,tt=this._far(z),lt=Q.length>1&&(z.t<Q[0].t||z.t>Q.at(-2).t+(Q.at(-2).hold||0));z.t+=t*(tt&&lt?n.to.far.length?.55:.7:1),z.t>=z.dur&&(this.em=null)}if(this.auto&&!this.em)if(e>this.nextStance){let z=Object.keys(this.D.stances).filter(tt=>tt!==n.name),Q=z[Math.floor(this.rnd()*z.length)];this.rnd()<.35&&(Q="easy"),Q===n.name&&(Q="hip"),this._setStance(Q,this.rnd()<.35,2.1+.6*this.rnd())}else e>this.nextFidget&&n.t>n.T+1&&(["hair","shift","shift"][Math.floor(this.rnd()*3)]==="hair"?this.play("hair"):(this.shiftT=e,this.shiftS=this.rnd()<.5?-1:1),this.nextFidget=e+14+14*this.rnd());let i=this._stanceNow(),s=this.em?this._emoteAt(i):{q:i.q,add:{},dip:0,arm:{L:0,R:0},touch:{L:[],R:[]},arc:{L:0,R:0},out:{L:null,R:null}},o=this.B,a=this.energy,l={},c=(z,Q,tt,lt)=>{let yt=l[z]||(l[z]=[0,0,0]);yt[0]+=Q,yt[1]+=tt,yt[2]+=lt},f={};for(let[z,Q]of Object.entries(i.add))c(z,...Q.map(tt=>tt*(1-(o[z].part==="arm"?s.arm[o[z].side]:0))));for(let[z,Q]of Object.entries(s.add))o[z].part==="head"?f[z]=Q:c(z,...Q);for(let[z,Q]of Object.entries(this.extraTurn))if(o[z])o[z].part==="head"?f[z]=f[z]?f[z].map((tt,lt)=>tt+Q[lt]):Q:c(z,...Q);else continue;let u=e*14/60%1,h=(u<.4?nn(u/.4):1-nn((u-.4)/.6))*a;c("spine2",-.35*h,0,0),c("spine3",-.75*h,0,0),c("spine4",-.7*h,0,0),c("neck1",.9*h,0,0),c("head",.75*h,0,0),c("l_shoulder",0,0,.9*h),c("r_shoulder",0,0,-.9*h),c("l_upperarm",0,0,-.7*h),c("r_upperarm",0,0,.7*h);let d=en(e,1,.55)*a,g=en(e,2,.5)*a,x=i.hips[0]+.007*d,y=i.hips[1]+.004*g;if(this.shiftT){let z=(e-this.shiftT)/3.6;if(z>=1)this.shiftT=0;else{let Q=nn(z/.35)*(1-nn((z-.6)/.4));x+=.018*Q*this.shiftS,c("hip",0,0,-1.6*Q*this.shiftS),c("spine2",0,0,2*Q*this.shiftS)}}c("hip",0,.8*en(e,3,.4)*a,-.5*d),c("spine2",.4*en(e,4,.6)*a,0,.45*d),c("spine4",0,-.7*en(e,3,.4)*a,.3*en(e,5,.5)*a),c("neck2",.5*en(e,6,.9)*a,.9*en(e,7,.7)*a,.5*en(e,8,.6)*a),c("head",.6*en(e,9,.8)*a,1*en(e,10,.75)*a,.8*en(e,11,.55)*a);for(let z of["l","r"]){let Q=z==="l"?1:-1;c(z+"_forearm",.7*en(e,12+Q,.6)*a,0,.4*en(e,15+Q,.5)*a),c(z+"_hand",.9*en(e,18+Q,.8)*a,0,.6*en(e,21+Q,.7)*a)}let m=o.hip,v=z=>{let Q=l[z];return Q?new Ae().setFromEuler(new an(Q[0]*tn,Q[1]*tn,Q[2]*tn,"YXZ")):null},S=z=>{let Q=o[z.par],tt=v(z.n);if(z.q.copy(s.q[z.n]||z.rest),tt){let lt=Q?Q.w:new Ae,yt=tt.multiply(lt.clone().multiply(z.q));z.q.copy(lt.clone().invert().multiply(yt))}this._fk(z,Q)},b={};for(let z of["l","r"]){let Q=i.feet[z],tt=(this.shoes||{})[z+"_foot"];b[z]={a:new qt(Q[0],this.leg[z].foot.y+i.lift[z],this.leg[z].foot.z+Q[1]),yaw:Q[2]*tn,pitch:i.pitch[z]*tn,sh:tt}}m.t.set(x,this.hipY,y),S(m),S(o.pelvis);let M=[];for(let z of["l","r"]){let Q=o[z+"_thigh"];Q.p.copy(Q.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);let tt=b[z].a,lt=Q.p.x-tt.x,yt=Q.p.z-tt.z,Lt=this.leg[z].reach;M.push(tt.y-i.lift[z]+Math.sqrt(Math.max(.2,Lt*Lt-lt*lt-yt*yt))-(Q.p.y-this.hipY))}let T=.008,I=ee(.5+.5*(M[1]-M[0])/T),p=M[1]+(M[0]-M[1])*I-T*I*(1-I);m.t.y=p-.001-s.dip,this._fk(m,null),this._fk(o.pelvis,m);let _=new qt(0,0,1).applyQuaternion(m.w.clone().multiply(m.R.clone().invert())),E=Math.atan2(_.x,_.z);for(let z of["l","r"]){let Q=o[z+"_thigh"],tt=o[z+"_shin"],lt=o[z+"_foot"],yt=this.leg[z],Lt=b[z],Ct=E*.45+Lt.yaw*.55,xt=new qt(Math.sin(Ct),0,Math.cos(Ct)),V=Lt.a.clone();Q.p.copy(Q.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);for(let Zt=0;Zt<3;Zt++){let O=this._legFrames(Q.p,V,xt,yt);Q.w.copy(O.t).multiply(yt.f0.t.clone().invert()).multiply(Q.R),tt.p.copy(tt.t).applyQuaternion(Q.w).add(Q.p),tt.w.copy(O.s).multiply(yt.f0.s.clone().invert()).multiply(tt.R),lt.p.copy(lt.t).applyQuaternion(tt.w).add(tt.p),V.add(Lt.a).sub(lt.p)}let oe=o[Q.par].w;Q.q.copy(oe.clone().invert().multiply(Q.w)),tt.q.copy(Q.w.clone().invert().multiply(tt.w)),lt.w.setFromEuler(new an(Lt.pitch,Lt.yaw,0,"YXZ")).multiply(lt.R),Lt.sh&&lt.w.multiply(new Ae(...Lt.sh)),lt.q.copy(tt.w.clone().invert().multiply(lt.w)).normalize(),Q.q.normalize(),tt.q.normalize()}let w=this.gz,A=this.em,C=A?this._track(A.e.look,A.t,[0,1,0,0]):[0,1,0,0],P=A&&A.mirror?-1:1,N=(z,Q,tt)=>z+(Q-z)*(1-Math.exp(-t/tt));!A&&e>w.next?(w.away?(w.away=0,w.ty=w.tp=0,w.next=e+3.5+5*this.rnd()):(w.away=1,w.ty=(this.rnd()<.5?-1:1)*(10+14*this.rnd()),w.tp=-9+14*this.rnd(),w.next=e+.7+1.3*this.rnd()),this.rnd()<.6&&this._blink()):A&&(w.away=0,w.ty=w.tp=0,w.next=e+2.5+3*this.rnd()),this.lookNow=N(this.lookNow,C[1],.22);let U=w.ty+C[2]*P+this.look[0],B=w.tp+C[3]+this.look[1];for(let z of this.order.map(Q=>o[Q]))z.part==="torso"&&S(z);let H=["neck1","neck2","head"].map(z=>o[z]),D=o.head;for(let z of H)S(z);let F=0,k=0;if(this.eye){let z=this.root.worldToLocal(this.eye.clone()),Q=D.p.clone().add(new qt(0,.075,.08).applyQuaternion(D.w)),tt=z.sub(Q);F=ee(Math.atan2(tt.x,tt.z)/tn,-70,70),k=ee(Math.atan2(tt.y,Math.hypot(tt.x,tt.z))/tn,-35,35)}let Z=new qt(0,0,1).applyQuaternion(D.w.clone().multiply(D.R.clone().invert())),nt=Math.atan2(Z.x,Z.z)/tn,dt=Math.asin(ee(Z.y,-1,1))/tn,pt=ee((F+w.ty*.45-nt)*.72,-38,38)*this.lookNow,mt=ee((k+w.tp*.4-dt)*.6,-16,16)*this.lookNow,Y=(z,Q,tt,lt)=>{let yt=lt*lt*(Q-z)-2*lt*tt;return[z+(tt+yt*t)*t,tt+yt*t]};[w.hy,w.vy]=Y(w.hy,pt,w.vy,6.5),[w.hp,w.vp]=Y(w.hp,mt,w.vp,6.5),H.forEach((z,Q)=>{let tt=[.22,.26,.52][Q];c(z.n,-w.hp*tt,w.hy*tt,w.hy*tt*-.06),f[z.n]&&c(z.n,...f[z.n]),S(z)});let X=new qt(0,0,1).applyQuaternion(D.w.clone().multiply(D.R.clone().invert())),st=D.w.clone().multiply(D.R.clone().invert()).invert(),ht=(F*this.lookNow+(1-this.lookNow)*Math.atan2(X.x,X.z)/tn+U)*tn,ft=(k*this.lookNow+(1-this.lookNow)*Math.asin(ee(X.y,-1,1))/tn+B)*tn,gt=new qt(Math.sin(ht)*Math.cos(ft),Math.sin(ft),Math.cos(ht)*Math.cos(ft)).applyQuaternion(st),ct=ee(Math.atan2(gt.x,gt.z)/tn,-24,24),Rt=ee(Math.asin(ee(gt.y,-1,1))/tn,-16,13);w.yaw=N(w.yaw,ct,.035),w.pitch=N(w.pitch,Rt,.035);for(let z of this.order.map(Q=>o[Q]))(z.part==="arm"||z.part==="fingers")&&S(z);for(let z of["L","R"]){let Q=s.arc[z],tt=s.out[z]||i.out[z];if(Q<.002&&!tt)continue;let lt=o[(z==="L"?"l":"r")+"_hand"],yt=o.spine4,Lt=z==="L"?1:-1,Ct=new qt(lt.p.x-yt.p.x,0,lt.p.z-yt.p.z).length(),xt=ee((.34-Ct)/.16),V=new qt(Lt*.04,-.02,.12).multiplyScalar(Q*xt);if(this._reach(z,{to:lt.p.clone().add(V.applyQuaternion(yt.R.clone().invert()).applyQuaternion(yt.w)),w:1},1),tt&&tt[0]&&tt[1]>0&&tt[1]<.8){let oe=this._around(tt[0],z,nn(tt[1]*1.9)),Zt=1-nn((tt[1]-.45)/.35);this._reach(z,{to:lt.p.clone().lerp(oe.p,Zt),hw:this._turn(lt.w,oe.q,1-nn((tt[1]-.12)/.5),Math.sign(tt[0].e[0]-tt[0].a[0])),w:1},1)}}for(let[z,Q,tt]of i.list)tt*(1-s.arm[z])>.002&&this._reach(z,Q,tt*(1-s.arm[z]));for(let z of["L","R"])for(let[Q,tt]of s.touch[z])this._reach(z,Q,tt);if(s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.bust){let z=o[this.bust.par],Q=z.w.clone().multiply(z.R.clone().invert()),tt=this.bust.c||(this.bust.c=new qt);tt.set(0,0,0);for(let lt of this.bust.pts)lt.w.copy(lt.p).sub(z.P).applyQuaternion(Q).add(z.p),lt.m.copy(lt.n).applyQuaternion(Q),tt.add(lt.w);tt.divideScalar(this.bust.pts.length)}if(this.clear!==!1)for(let z of["L","R"])this._skirt(z);if(this.clear!==!1)for(let z of["L","R"])this._clear(z,Math.max(0,...s.touch[z].map(Q=>Q[1]),...i.list.filter(Q=>Q[0]===z).map(Q=>Q[2]*(1-s.arm[z]))));if(this.clear!==!1&&!(s.palms&&s.palms[0]>.5)&&this._apart(),s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.clear!==!1&&s.palms&&s.palms[0]>.002&&s.palms[0]<.97)for(let z of["L","R"])this._skirt(z);for(let z of this.order)o[z].b.quaternion.copy(o[z].q);if(m.b.position.copy(m.t),this.face){let z=A?this._track(A.e.face,A.t,null):null,Q=z?z[1]:this.D.faces[this.mood]||{};if(A&&A.mirror){let lt={};for(let[yt,Lt]of Object.entries(Q))lt[yt.endsWith("Left")?yt.slice(0,-4)+"Right":yt.endsWith("Right")?yt.slice(0,-5)+"Left":yt]=Lt;Q=lt}for(let lt of new Set([...Object.keys(this.w),...Object.keys(Q)])){let yt=Q[lt]||0,Lt=lt.startsWith("eyeBlink");this.w[lt]=N(this.w[lt]||0,yt,Lt?.045:A?.11:.28),!yt&&this.w[lt]<.002&&delete this.w[lt]}e>this.blinkAt&&this._blink();let tt={...this.w};if(this.talk>0)for(let lt in tt)/^(jaw|mouth(Upper|Lower|Pucker|Funnel|Shrug|Press|Roll|Close))/.test(lt)&&(tt[lt]*=1-this.talk);for(let[lt,yt]of Object.entries(this.extraFace))tt[lt]=ee((tt[lt]||0)+yt);if(this.blinkT>=0){let lt=e-this.blinkT,yt=lt<.075?nn(lt/.075):lt<.11?1:1-nn((lt-.11)/.17);if(lt>.28)this.blinkT=-1;else for(let Lt of["eyeBlinkLeft","eyeBlinkRight"])tt[Lt]=Math.max(tt[Lt]||0,yt)}this.face.set(tt).gaze(w.yaw,w.pitch)}}_blink(){this.blinkT<0&&(this.blinkT=this.t),this.blinkAt=this.t+(this.rnd()<.14?.35:2+3.6*this.rnd())}};var Ye=G,gv=[["upperarm",.17,"forearm",0,1,/_upperarm/],["forearm",0,"hand",.5,1,/_forearm/],["forearm",.5,"hand",0,1,/_forearm/],["hand",.12,"index1",0,1,/_hand|index_meta|mid_meta/],["hand",.12,"pinky1",0,1,/_hand|ring_meta|pinky_meta/],["index1",0,"index3",0,1.35,/_index/],["mid1",0,"mid3",0,1.35,/_mid\d/],["ring1",0,"ring3",0,1.35,/_ring\d/],["thumb1",.3,"thumb3",0,1.35,/_thumb/]],Ji=class r{constructor(t){this.root=t,t.updateMatrixWorld(!0);let e=null,n=[];t.traverse(u=>{u.isSkinnedMesh&&/Momo_Body/.test(u.name)&&(n.push(u),e=e||u.skeleton)});let i={};for(let u of e.bones)i[u.name]=u;this.caps=[];let s=t.matrixWorld.clone().invert(),o=u=>new Ye().setFromMatrixPosition(i[u].matrixWorld).applyMatrix4(s);for(let u of["l","r"])for(let[h,d,g,,x,y]of gv){let m=i[u+"_"+h],v=i[u+"_"+g];if(!m||!v)continue;let S=o(u+"_"+h),b=o(u+"_"+g),M=h==="forearm",T=S.clone().lerp(b,d),I=S.clone().lerp(b,M&&!d?.5:x),p=new Wt().copy(m.matrixWorld).invert().multiply(t.matrixWorld);this.caps.push({side:u==="l"?"L":"R",part:h,re:y,pre:u+"_",b:m,a:T.clone().applyMatrix4(p),e:I.clone().applyMatrix4(p),lo:T,hi:I,r0:0,r1:0,A:new Ye,B:new Ye,ds:[[],[]]})}let a=new Ye,l=new Ye,c=new Ye;for(let u of n){let h=u.skeleton.bones.map(y=>y.name),d=u.geometry.attributes.skinIndex,g=u.geometry.attributes.skinWeight,x=s.clone().multiply(u.matrixWorld);for(let y=0;y<d.count;y++){let m=0,v=0;for(let M=0;M<4;M++)g.getComponent(y,M)>m&&(m=g.getComponent(y,M),v=d.getComponent(y,M));let S=h[v];if(!/^[lr]_/.test(S))continue;let b=!1;for(let M of this.caps){if(!S.startsWith(M.pre)||!M.re.test(S))continue;b||(u.getVertexPosition(y,a),a.applyMatrix4(x),b=!0),l.subVectors(M.hi,M.lo);let T=c.subVectors(a,M.lo).dot(l)/l.lengthSq();T<-.02||T>1.02||(c.copy(M.lo).addScaledVector(l,T).sub(a),T<.35&&M.ds[0].push(c.length()),T>.65&&M.ds[1].push(c.length()))}}}let f=(u,h)=>(u.sort((d,g)=>d-g),u.length?u[Math.floor((u.length-1)*h)]:.01);for(let u of this.caps){let h=u.part==="hand";u.r0=h?.0135:f(u.ds[0],.6),u.r1=h?.0125:f(u.ds[1],.6),delete u.ds}this.u={momoCapA:{value:this.caps.map(()=>new le)},momoCapB:{value:this.caps.map(()=>new le)}},this.mesh=n[0],this.dress(),this.update()}dress(){let t=this.caps.length;this.root.traverse(e=>{if(!e.isSkinnedMesh||e.geometry.attributes.momoGive)return;let n=e.skeleton.bones.map(h=>h.name),i=n.map(h=>/^[lr]_(upperarm|forearm|hand|thumb|index|mid|ring|pinky)/.test(h)&&!/toe/.test(h)?h[0]==="l"?1:-1:0),s=n.map(h=>/shoulder|neck|head|ear|chin|jaw|lip|eye|brow|cheek|nos/.test(h)),o=e.geometry,a=o.attributes.skinIndex,l=o.attributes.skinWeight,c=new Float32Array(a.count*3),f=/Momo_Body/.test(e.name);if(/Hair|Scalp|Brow|Lash|Eye|Mouth/.test(e.name))return;let u=0;for(let h=0;h<a.count;h++){let d=0,g=0;for(let v=0;v<4;v++){let S=l.getComponent(h,v),b=a.getComponent(h,v);d+=S*i[b],s[b]&&(g+=S)}let x=Math.abs(d),y=x>.5?Math.sign(d):0,m=y?1:Math.max(0,1-(g+x)/.5);c[3*h]=m*m*(3-2*m),c[3*h+1]=f&&!y?r.SKIN:0,c[3*h+2]=y,c[3*h]>0&&u++}if(u){o.setAttribute("momoGive",new ge(c,3));for(let h of[e.material].flat())bn(h,"momo-give",d=>{d.uniforms.momoCapA=this.u.momoCapA,d.uniforms.momoCapB=this.u.momoCapB,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)})}})}give(t,e,n){if(!(e[0]>0))return;let i=this.u.momoCapA.value,s=this.u.momoCapB.value,o=r.M,a=i.length;for(let l=0;l<a;l++){if(e[2]*(l<a/2?1:-1)>.5)continue;let c=i[l],f=s[l],u=f.x-c.x,h=f.y-c.y,d=f.z-c.z,g=t.x-c.x,x=t.y-c.y,y=t.z-c.z,m=Math.min(1,Math.max(0,(g*u+x*h+y*d)/(u*u+h*h+d*d)));g-=u*m,x-=h*m,y-=d*m;let v=Math.hypot(g,x,y),S=c.w+(f.w-c.w)*m+e[1]-v;if(S>-o){let b=S>o?S:(S+o)**2/(4*o);if(Math.abs(e[2])>.5||!n){let _=b*e[0]*.5/Math.max(v,1e-4);t.x+=g*_,t.y+=x*_,t.z+=y*_;continue}let M=r.n.set(g,x,y).divideScalar(Math.max(v,1e-4)),T=Math.min(1,Math.max(0,(M.dot(n)+.2)/.7)),I=M.multiplyScalar(1-T*T*(3-2*T)).addScaledVector(n,-T*T*(3-2*T)).normalize(),p=I.x*g+I.y*x+I.z*y;t.addScaledVector(I,(Math.sqrt(p*p+b*(2*v+b))-p)*e[0])}}}dent(t,e){let n=new Ye,i=new Ye,s=this.s.y,o=r.M*s;for(let a of this.caps){i.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,n.subVectors(t,a.A).dot(i)/i.lengthSq()));n.addScaledVector(i,-l);let c=n.length(),f=a.R0+(a.R1-a.R0)*l+(e?r.SKIN*s:0)-c;f>-o&&t.addScaledVector(n,(f>o?f:(f+o)**2/(4*o))/Math.max(c,1e-4))}}points(t,e=70){let n=[],i=new Ye,s=t.matrixWorld.clone().invert();this.root.traverse(l=>{if(!l.isSkinnedMesh||!/Momo_Body/.test(l.name))return;let c=l.skeleton.bones.map(h=>h.name===t.name),f=l.geometry.attributes.skinIndex,u=l.geometry.attributes.skinWeight;for(let h=0;h<f.count;h++){let d=0;for(let g=0;g<4;g++)c[f.getComponent(h,g)]&&(d+=u.getComponent(h,g));d>.45&&(l.getVertexPosition(h,i),n.push(i.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s)))}});let o=Math.max(1,n.length/e),a=[];for(let l=0;l<n.length;l+=o)a.push(n[Math.floor(l)]);return a}surface(t=150){let e=[],n=new Ye,i=new Ye,s=this.root.matrixWorld.clone().invert(),o=null;this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones,u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight,d=c.geometry.attributes.normal,g=f.map(x=>/pectoral/.test(x.name));if(!o){let x=f.find(y=>/pectoral$/.test(y.name));o=x&&x.parent.name}for(let x=0;x<u.count;x++){let y=0;for(let m=0;m<4;m++)g[u.getComponent(x,m)]&&(y+=h.getComponent(x,m));y>.12&&(c.getVertexPosition(x,n),i.fromBufferAttribute(d,x),e.push([n.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),i.clone().transformDirection(c.matrixWorld).transformDirection(s)]))}});let a=[e[0]],l=e.map(()=>9);for(;a.length<t;){let c=a.at(-1)[0],f=0;e.forEach((u,h)=>{l[h]=Math.min(l[h],u[0].distanceToSquared(c)),l[h]>l[f]&&(f=h)}),a.push(e[f])}return{par:o,pts:a.map(([c,f])=>({p:c,n:f,w:new Ye,m:new Ye}))}}hand(t,e=900){let n=[],i=new Ye,s=this.root.matrixWorld.clone().invert(),o=new RegExp("^"+t+"_(hand|index|mid|ring|pinky)");this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones.map(d=>o.test(d.name)&&!/toe/.test(d.name)?d.name:""),u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight;for(let d=0;d<u.count;d++){let g=0,x=0;for(let y=0;y<4;y++)h.getComponent(d,y)>g&&(g=h.getComponent(d,y),x=u.getComponent(d,y));g>.5&&f[x]&&(c.getVertexPosition(d,i),n.push([i.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),f[x]]))}});let a=Math.max(1,n.length/e),l=[];for(let c=0;c<n.length;c+=a)l.push(n[Math.floor(c)]);return l}update(){this.root.getWorldScale(this.s||(this.s=new Ye));for(let t of this.caps)t.A.copy(t.a).applyMatrix4(t.b.matrixWorld),t.B.copy(t.e).applyMatrix4(t.b.matrixWorld),t.R0=t.r0*this.s.y,t.R1=t.r1*this.s.y;if(this.mesh){let t=(this.im||(this.im=new Wt)).copy(this.mesh.matrixWorld).invert(),e=r.n;this.caps.forEach((n,i)=>{e.copy(n.A).applyMatrix4(t),this.u.momoCapA.value[i].set(e.x,e.y,e.z,n.r0),e.copy(n.B).applyMatrix4(t),this.u.momoCapB.value[i].set(e.x,e.y,e.z,n.r1)})}}depth(t,e,n){let i=-9,s=r.n,o=r.d;for(let a of this.caps){if(n&&a.side!==n)continue;o.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,s.subVectors(t,a.A).dot(o)/o.lengthSq()));s.copy(t).addScaledVector(o,-l).sub(a.A);let c=s.length(),f=a.R0+(a.R1-a.R0)*l-c;f>i&&(i=f,e&&(e.copy(s).divideScalar(c||1),e.cap=a))}return i}};Ji.M=.012;Ji.SKIN=.0035;Ji.n=new Ye;Ji.d=new Ye;var Gn=G,xo=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),mn=r=>(r=xo(r),r*r*(3-2*r)),ci={out:4.5,down:8,soft:130,form:500,shear:1800,give:.1,valley:.05,grav:.22,step:1/240},Yd={sdbody:{gather:5,lift:1,side:.004,under:.004,h:.018,attach:2600,stretch:.06,short:.55,bend:2400,loose:90,tau:8e-4},jeans:{trim:.17,over:.008,line:1,h:.03,attach:900,loose:70,tau:.003},cc06:{h:.022,attach:1200,loose:150,tau:6e-4},cjcurb:{h:.012,attach:160,loose:120,tau:.001,rope:1},default:{h:.022,attach:1500,loose:90,tau:.0015}},yv=/shoe|stud|heel|polish|olissia|nail|clog|boot/i,Dl=class{constructor(t,e){this.root=t,this.contact=e,this.on=!0,this.items={},this.W=64;let n=[];t.traverse(i=>{i.isSkinnedMesh&&/Momo_Body/.test(i.name)&&/Legs|Arms|_Body$/.test(i.material.name)&&n.push(i)}),this.mesh=n[0],this.tex={value:null},this.pl={value:new le(1,0,0,0)},this.body=this._item("body",n,i=>i.h),this._soft(this.body),this.dress()}_item(t,e,n,i=0){let s=[],o=[],a=[],l=[],c=[],f=new Map,u=[],h=new Gn,d=new Gn,g=[],x=0;for(let v of e){let S=v.geometry,b=S.attributes.skinIndex,M=S.attributes.skinWeight,T=S.attributes.normal,I=b.count,p=S.index,_=new Int32Array(I),E=v.skeleton.bones.map(A=>/^l_pectoral/.test(A.name)?1:/^r_pectoral/.test(A.name)?-1:0);for(let A=0;A<I;A++){Te.prototype.getVertexPosition.call(v,A,h),d.fromBufferAttribute(T,A);let C=(Math.round(h.x*5e3)+8192)*2**28+(Math.round(h.y*5e3)+4096)*2**14+(Math.round(h.z*5e3)+8192),P=0;for(let B=0;B<4;B++)P+=E[b.getComponent(A,B)]*M.getComponent(A,B);let N=C+(P>.002?"l":P<-.002?"r":""),U=f.get(N);U===void 0?(U=s.length/3,f.set(N,U),s.push(h.x,h.y,h.z),o.push(d.x,d.y,d.z),l.push(v.skeleton),a.push([0,1,2,3].map(B=>[b.getComponent(A,B),M.getComponent(A,B)]).filter(B=>B[1]>0))):(o[3*U]+=d.x,o[3*U+1]+=d.y,o[3*U+2]+=d.z),_[A]=U}let w=p?p.count:I;for(let A=0;A<w;A+=3){let C=_[p?p.getX(A):A],P=_[p?p.getX(A+1):A+1],N=_[p?p.getX(A+2):A+2];C!==P&&P!==N&&C!==N&&g.push(C,P,N)}c.push({o:v,local:_}),x+=I}let y=s.length/3,m={sew:i,name:t,meshes:c,n:y,P:new Float32Array(s),N:new Float32Array(o),B:a,K:l,tris:g};for(let v=0;v<y;v++){let S=Math.hypot(m.N[3*v],m.N[3*v+1],m.N[3*v+2])||1;m.N[3*v]/=S,m.N[3*v+1]/=S,m.N[3*v+2]/=S}m.info=v=>this._info(m,v),t==="body"&&this._split(m),m.h=new Float32Array(y);for(let v=0;v<y;v++)m.h[v]=n(m.info(v),v,m);return this._spread(m),m}_info(t,e){let n={pecL:0,pecR:0,gluL:0,gluR:0,thi:0,shin:0,arm:0,fore:0,hand:0,foot:0,head:0,belly:0,chest:0,side:0};for(let[i,s]of t.B[e]){let o=t.K[e].bones[i].name,a=o[0]==="l"&&o[1]==="_",l=o[0]==="r"&&o[1]==="_";a&&(n.side+=s),l&&(n.side-=s),/pectoral/.test(o)?n[a?"pecL":"pecR"]+=s:/glute/.test(o)?n[a?"gluL":"gluR"]+=s:/thigh/.test(o)?n.thi+=s:/shin/.test(o)?n.shin+=s:/upperarm/.test(o)?n.arm+=s:/forearm/.test(o)?n.fore+=s:/hand|carpal|thumb|index|mid|ring|pinky/.test(o)&&!/toe/.test(o)?n.hand+=s:/foot|toe|metatarsal/.test(o)?n.foot+=s:/neck|head|ear|chin/.test(o)?n.head+=s:/spine1|spine2|pelvis|hip/.test(o)?n.belly+=s:n.chest+=s}return n.pec=n.pecL+n.pecR,n.glu=n.gluL+n.gluR,n.h=n.pec>.04?.016:n.glu>.04?.022:n.hand+n.head+n.foot>.6?.05:n.fore>.5?.035:.028,n}_split(t){let{P:e,N:n,n:i,tris:s}=t,o=t.sd=new Int8Array(i),a=new Float32Array(i),l=[],c=9,f=-9;for(let v=0;v<i;v++){let S=e[3*v];if(Math.abs(S)>.06||e[3*v+2]<0)continue;let b=t.info(v),M=b.pecL-b.pecR;o[v]=Math.abs(M)>.002?Math.sign(M):Math.abs(S)<.001&&e[3*v+1]>1.12&&e[3*v+1]<1.37&&e[3*v+2]>.035?2:0,o[v]===2&&(l.push([e[3*v+1],e[3*v+2]]),c=Math.min(c,e[3*v+1]),f=Math.max(f,e[3*v+1]))}if(!l.length)return;l.sort((v,S)=>v[0]-S[0]);let u=v=>{let S=1;for(;S<l.length-1&&l[S][0]<v;)S++;let[b,M]=[l[S-1],l[S]],T=xo((v-b[0])/Math.max(1e-6,M[0]-b[0]));return b[1]+(M[1]-b[1])*T},h=new Map,d=v=>(h.has(v)||h.set(v,new Set),h.get(v));for(let v=0;v<s.length;v+=3){let S=[s[v],s[v+1],s[v+2]];if(S.every(b=>Math.abs(e[3*b])<.07&&e[3*b+2]>0))for(let b of S)for(let M of S)b!==M&&d(b).add(M)}let g=new Float32Array(i),x=[...h.keys()];for(let v of x)Math.abs(o[v])===1&&e[3*v+1]>c-.004&&e[3*v+1]<f+.004&&(g[v]=xo((e[3*v+2]-u(e[3*v+1]))*ci.valley,2e-4,.003));for(let v=0;v<30;v++)for(let S of x){if(o[S]===2){a[S]=-e[3*S];continue}if(Math.abs(e[3*S])>.05)continue;let b=0,M=h.get(S);for(let I of M)b+=o[I]===2?0:a[I];b/=M.size;let T=o[S];Math.abs(T)===1&&g[S]>0&&(e[3*S]+b)*T<g[S]&&(b=T*g[S]-e[3*S]),a[S]=b}let y=new Uint8Array(i);for(let v of x)if(Math.abs(a[v])>1e-5){y[v]=1,e[3*v]+=a[v];for(let S of h.get(v))y[S]=1}let m=new Map;for(let v=0;v<s.length;v+=3){let S=s[v],b=s[v+1],M=s[v+2];if(!y[S]&&!y[b]&&!y[M])continue;let T=e[3*b]-e[3*S],I=e[3*b+1]-e[3*S+1],p=e[3*b+2]-e[3*S+2],_=e[3*M]-e[3*S],E=e[3*M+1]-e[3*S+1],w=e[3*M+2]-e[3*S+2];for(let A of[S,b,M]){m.has(A)||m.set(A,[0,0,0]);let C=m.get(A);C[0]+=I*w-p*E,C[1]+=p*_-T*w,C[2]+=T*E-I*_}}for(let[v,S]of m){let b=Math.hypot(...S);y[v]&&b>0&&n.set(S.map(M=>M/b),3*v)}for(let{o:v,local:S}of t.meshes){let b=v.geometry.attributes.position,M=v.geometry.attributes.normal;for(let T=0;T<S.length;T++){let I=S[T];y[I]&&(b.setX(T,b.getX(T)+a[I]),M.setXYZ(T,n[3*I],n[3*I+1],n[3*I+2]))}b.needsUpdate=M.needsUpdate=!0}}_spread(t){let{P:e,n,tris:i}=t,s=.02,o=new Map,a=(p,_,E)=>(p+512)*1048576+(_+512)*1024+(E+512),l=[],c=new Int32Array(n).fill(-1),f=new Float32Array(n).fill(9),u=p=>[Math.floor(e[3*p]/s),Math.floor(e[3*p+1]/s),Math.floor(e[3*p+2]/s)],h=Array.from({length:n},(p,_)=>_);for(let p=n-1,_=9;p>0;p--){_=_*16807%2147483647;let E=_%(p+1);[h[p],h[E]]=[h[E],h[p]]}for(let p of h){let _=t.h[p],E=Math.ceil(_/s),[w,A,C]=u(p),P=!0;for(let U=-E;U<=E&&P;U++)for(let B=-E;B<=E&&P;B++)for(let H=-E;H<=E&&P;H++)for(let D of o.get(a(w+U,A+B,C+H))||[]){let F=l[D];if(Math.hypot(e[3*p]-e[3*F],e[3*p+1]-e[3*F+1],e[3*p+2]-e[3*F+2])<_&&t.N[3*p]*t.N[3*F]+t.N[3*p+1]*t.N[3*F+1]+t.N[3*p+2]*t.N[3*F+2]>-.2){P=!1;break}}if(!P)continue;let N=a(w,A,C);o.has(N)||o.set(N,[]),o.get(N).push(l.length),l.push(p)}let d=new Int32Array(n+1);for(let p=0;p<i.length;p++)d[i[p]+1]+=2;for(let p=0;p<n;p++)d[p+1]+=d[p];let g=new Int32Array(d[n]),x=d.slice();for(let p=0;p<i.length;p+=3)for(let _=0;_<3;_++){let E=i[p+_],w=i[p+(_+1)%3],A=i[p+(_+2)%3];g[x[E]++]=w,g[x[E]++]=A}let y=new Map;if(t.sew){let p=new Int32Array(n).fill(-1),_=0;for(let E=0;E<n;E++)if(p[E]<0){let w=[E];for(p[E]=_;w.length;){let A=w.pop();for(let C=d[A];C<d[A+1];C++)p[g[C]]<0&&(p[g[C]]=_,w.push(g[C]))}_++}if(_>1){let E=new Map,w=t.sew;for(let A=0;A<n;A++){let C=a(Math.floor(e[3*A]/w),Math.floor(e[3*A+1]/w),Math.floor(e[3*A+2]/w));E.has(C)||E.set(C,[]),E.get(C).push(A)}for(let A=0;A<n;A++){let C=Math.floor(e[3*A]/w),P=Math.floor(e[3*A+1]/w),N=Math.floor(e[3*A+2]/w),U=new Map;for(let B=-1;B<2;B++)for(let H=-1;H<2;H++)for(let D=-1;D<2;D++)for(let F of E.get(a(C+B,P+H,N+D))||[]){if(p[F]===p[A])continue;let k=Math.hypot(e[3*A]-e[3*F],e[3*A+1]-e[3*F+1],e[3*A+2]-e[3*F+2]);k<w&&k<(U.get(p[F])||[9])[0]&&U.set(p[F],[k,F])}for(let[,B]of U.values())y.has(A)||y.set(A,[]),y.get(A).push(B),y.has(B)||y.set(B,[]),y.get(B).push(A)}}}let m=[];for(l.forEach((p,_)=>{c[p]=_,f[p]=0,m.push(p)});m.length;){let p=[];for(let _ of m){let E=y.get(_),w=d[_+1]-d[_],A=w+(E?E.length:0);for(let C=0;C<A;C++){let P=C<w?g[d[_]+C]:E[C-w],N=f[_]+Math.hypot(e[3*_]-e[3*P],e[3*_+1]-e[3*P+1],e[3*_+2]-e[3*P+2]);N<f[P]-1e-7&&(f[P]=N,c[P]=c[_],p.push(P))}}m=p}let v=l.map(()=>new Set),S=new Map;for(let p=0;p<i.length;p+=3){let _=c[i[p]],E=c[i[p+1]],w=c[i[p+2]];if(!(_<0||E<0||w<0)&&(_!==E&&(v[_].add(E),v[E].add(_)),E!==w&&(v[E].add(w),v[w].add(E)),_!==w&&(v[_].add(w),v[w].add(_)),_!==E&&E!==w&&_!==w)){let A=[_,E,w].sort((C,P)=>C-P).join();S.has(A)||S.set(A,[_,E,w])}}for(let[p,_]of y)for(let E of _){let w=c[p],A=c[E];w>=0&&A>=0&&w!==A&&(v[w].add(A),v[A].add(w))}t.node=l,t.nb=v,t.ct=[...S.values()];let b=t.bi=new Int32Array(8*n),M=t.bw=new Float32Array(8*n),T=p=>{let[_,E,w]=u(p),A=[];for(let C=1;C<7&&A.length<9;C++){A.length=0;for(let P=-C;P<=C;P++)for(let N=-C;N<=C;N++)for(let U=-C;U<=C;U++)A.push(...o.get(a(_+P,E+N,w+U))||[])}return A},I=l.map((p,_)=>{let E=new Set([_,...v[_]]);for(let w of v[_])for(let A of v[w])E.add(A);return[...E]});for(let p=0;p<n;p++){let _=c[p]>=0?I[c[p]]:T(p),E=_.map(C=>[Math.hypot(e[3*p]-e[3*l[C]],e[3*p+1]-e[3*l[C]+1],e[3*p+2]-e[3*l[C]+2]),C]).sort((C,P)=>C[0]-P[0]),w=(E.length>8?E[8][0]:(E.at(-1)||[0])[0]*1.15)+1e-4,A=0;for(let C=0;C<8&&C<E.length;C++){let P=(1-(E[C][0]/w)**2)**3;b[8*p+C]=E[C][1],M[8*p+C]=P,A+=P}for(let C=0;C<8;C++)M[8*p+C]/=A||1}}_soft(t){let e=t.node.length;t.s=new Float32Array(e),t.part=new Array(e).fill(""),t.off=new Float32Array(3*e),t.armOf=new Int8Array(e);let n=this.piv={};for(let i of["l","r"]){let s=this.root.getObjectByName(i+"_pectoral");n[i]=new Gn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(this.mesh.matrixWorld.clone().invert())}t.node.forEach((i,s)=>{let o=t.info(i),a=t.N[3*i+2],l=o.side>0?"L":"R",c=[];if(c.push([mn(o.pec/.7),"bust"+(o.pecL>=o.pecR?"L":"R")],[.72*mn(o.glu/.6),"seat"+(o.gluL>=o.gluR?"L":"R")],[.4*mn(o.thi/.8)*(1-mn(o.shin/.3)),"thigh"+l],[.3*mn((o.arm-.45)/.4),"arm"+l],[(.34+.06*a)*mn((o.belly-.3)/.5)*(a<-.2?.7:1),"belly"],[.3*mn((o.shin-.6)/.3)*mn(.5-a),"calf"+l]),c.sort((f,u)=>u[0]-f[0]),c[0][0]>.07&&(t.s[s]=c[0][0],t.part[s]=c[0][1]),t.armOf[s]=o.arm+o.fore+o.hand>.4?o.side>0?1:-1:0,o.pec>.01){let f=o.pecL>=o.pecR,u=n[f?"l":"r"],h=new Gn(t.P[3*i],t.P[3*i+1],t.P[3*i+2]).sub(u),d=new ye().setFromEuler(new an(ci.down*Math.PI/180,(f?1:-1)*ci.out*Math.PI/180,0,"YXZ")),g=h.clone().applyQuaternion(d).sub(h).multiplyScalar(mn(o.pec/.7));t.off.set([g.x,g.y,g.z],3*s)}})}dress(){let t={};this.root.traverse(n=>{if(!n.isSkinnedMesh||!/^Wear_/.test(n.name))return;let i=n.visible;for(let o=n.parent;o;o=o.parent)i=i&&o.visible;if(!i)return;let s=n.name.split("_")[1];yv.test(s)||(t[s]=t[s]||[]).push(n)});let e=Object.entries(t).map(([n,i])=>n+":"+i.map(s=>s.name+(s.morphTargetInfluences||[]).map(o=>+(o>.5)).join("")).join()).join("|");e!==this.key&&(this.key=e,this.cloth=Object.entries(t).map(([n,i])=>{let s=n+"|"+i.map(a=>a.uuid+(a.morphTargetInfluences||[]).map(l=>+(l>.5)).join("")).join(),o=Yd[n]||Yd.default;if(!this.items[s]){let a=this.items[s]=this._item(n,i,()=>o.h,.006);a.C=o,o.line&&this._lining(a),this._onSkin(a)}return this.items[s]}),this._join())}_skinGrid(){if(this.sg)return this.sg;let t=this.body,e=new Map,n=.02;for(let i=0;i<t.n;i++){let s=(Math.floor(t.P[3*i]/n)+512)*1048576+(Math.floor(t.P[3*i+1]/n)+512)*1024+Math.floor(t.P[3*i+2]/n)+512;e.has(s)||e.set(s,[]),e.get(s).push(i)}return this.sg=e}_under(t,e,n){let i=this._skinGrid(),s=this.body,o=.02,a=Math.floor(t/o)+512,l=Math.floor(e/o)+512,c=Math.floor(n/o)+512,f=9,u=-1;for(let h=0;h<7&&!(f<(h-1)*o);h++)for(let d=-h;d<=h;d++)for(let g=-h;g<=h;g++)for(let x=-h;x<=h;x++)if(Math.max(Math.abs(d),Math.abs(g),Math.abs(x))===h)for(let y of i.get((a+d)*1048576+(l+g)*1024+c+x)||[]){let m=Math.hypot(s.P[3*y]-t,s.P[3*y+1]-e,s.P[3*y+2]-n);m<f&&(f=m,u=y)}return[u,f]}_lining(t){let e=this.body,{P:n}=t,i=.02,s=(o,a,l)=>(Math.floor(o/i)+512)*1048576+(Math.floor(a/i)+512)*1024+Math.floor(l/i)+512;for(let{o,local:a}of t.meshes){let l=o.geometry,c=l.index;if(!c||l.userData.lined!==void 0)continue;let f=c.count/3,u=new Float32Array(9*f),h=new Float32Array(3*f),d=new Float32Array(3*f),g=new Float32Array(f),x=new Map;l.userData.lined=0;for(let D=0;D<f;D++){[0,1,2].map(Lt=>3*a[c.getX(3*D+Lt)]).forEach((Lt,Ct)=>{for(let xt=0;xt<3;xt++)u[9*D+3*Ct+xt]=n[Lt+xt]});let[k,Z,nt,dt,pt,mt,Y,X,st]=u.subarray(9*D,9*D+9),ht=dt-k,ft=pt-Z,gt=mt-nt,ct=Y-k,Rt=X-Z,z=st-nt,Q=[ft*z-gt*Rt,gt*ct-ht*z,ht*Rt-ft*ct],tt=[(k+dt+Y)/3,(Z+pt+X)/3,(nt+mt+st)/3],[lt]=this._under(...tt);if(h.set(Q,3*D),lt<0)continue;let yt=Math.hypot(...Q)||1;g[D]=(Q[0]*e.N[3*lt]+Q[1]*e.N[3*lt+1]+Q[2]*e.N[3*lt+2])/yt;for(let Lt=0;Lt<3;Lt++)d[3*D+Lt]=e.N[3*lt+Lt];if(g[D]>.1){let Lt=[0,1,2].map(xt=>Math.floor(Math.min(u[9*D+xt],u[9*D+3+xt],u[9*D+6+xt])/i)),Ct=[0,1,2].map(xt=>Math.floor(Math.max(u[9*D+xt],u[9*D+3+xt],u[9*D+6+xt])/i));for(let xt=Lt[0];xt<=Ct[0];xt++)for(let V=Lt[1];V<=Ct[1];V++)for(let oe=Lt[2];oe<=Ct[2];oe++){let Zt=(xt+512)*1048576+(V+512)*1024+oe+512;x.has(Zt)||x.set(Zt,[]),x.get(Zt).push(D)}}}let y=new Map,m=new Map;for(let D=0;D<f;D++)if(g[D]>.1)for(let F=0;F<3;F++){let k=a[c.getX(3*D+F)],Z=a[c.getX(3*D+(F+1)%3)],nt=k<Z?k*1048576+Z:Z*1048576+k;y.set(nt,(y.get(nt)||0)+1)}let v=new Uint8Array(f),S=new _i,b=new Gn,M=new Gn,T=new Gn,I=new Gn,p=new Gn,_=[[1/3,1/3],[.9,.05],[.05,.9],[.05,.05],[.48,.48],[.48,.04],[.04,.48]],E=.005,w=(D,F)=>{let k=new Set;for(let Z=0;Z<3;Z++){p.copy(S.origin).addScaledVector(S.direction,.006*Z);for(let nt of x.get(s(p.x,p.y,p.z))||[])if(!(nt===D||k.has(nt))&&(k.add(nt),S.intersectTriangle(b.fromArray(u,9*nt),M.fromArray(u,9*nt+3),T.fromArray(u,9*nt+6),!1,I))){let dt=I.distanceTo(S.origin);if(dt>F&&dt<.0135)return!0}}return!1};for(let[D,F]of y){if(F>1)continue;let k=3*Math.floor(D/1048576),Z=3*(D%1048576),nt=Math.ceil(Math.hypot(n[k]-n[Z],n[k+1]-n[Z+1],n[k+2]-n[Z+2])/.003);for(let dt=0;dt<=nt;dt++){let pt=[0,1,2].map(X=>n[k+X]+(n[Z+X]-n[k+X])*dt/Math.max(1,nt)),mt=s(...pt),[Y]=this._under(...pt);Y>=0&&(S.origin.fromArray(pt),S.direction.set(e.N[3*Y],e.N[3*Y+1],e.N[3*Y+2]),w(-1,.0012))||(m.has(mt)||m.set(mt,[]),m.get(mt).push(pt))}}let A=()=>{let D=S.origin;for(let F=-1;F<2;F++)for(let k=-1;k<2;k++)for(let Z=-1;Z<2;Z++)for(let nt of m.get(s(D.x+F*E,D.y+k*E,D.z+Z*E))||[])if(Math.hypot(nt[0]-D.x,nt[1]-D.y,nt[2]-D.z)<E)return!0;return!1};for(let D=0;D<f;D++){let F=g[D]<-.2;S.direction.set(d[3*D],d[3*D+1],d[3*D+2]);let k=!0;for(let[Z,nt]of _){let dt=1-Z-nt;for(let pt=0;pt<3;pt++)S.origin.setComponent(pt,u[9*D+pt]*Z+u[9*D+3+pt]*nt+u[9*D+6+pt]*dt);if(A()){k=!1;break}if(F&&S.origin.addScaledVector(S.direction,-.0015),!w(D,F?0:.0012)){k=!1;break}}k&&(v[D]=1)}let C=new Map;for(let D=0;D<f;D++)for(let F=0;F<3;F++){let k=a[c.getX(3*D+F)];C.set(k,(C.get(k)||0)|(g[D]>.3?1:g[D]<-.3?2:0))}let P=t.C.trim?this._trims(t):null,N=[],U=new Set,B=new Map;for(let D=0;D<f;D++)for(let F=0;F<3;F++){let k=c.getX(3*D+F),Z=a[k];if(v[D]){U.add(Z),l.userData.lined++;continue}if(N.push(k),C.get(Z)===3&&(U.add(Z),g[D]<0))continue;P&&P[Z]&&U.delete(Z);let nt=B.get(Z);nt||B.set(Z,nt=[0,0,0]);for(let dt=0;dt<3;dt++)nt[dt]+=h[3*D+dt]}if(!l.userData.lined)continue;let H=l.attributes.normal;for(let D=0;D<a.length;D++){let F=U.has(a[D])&&B.get(a[D]);if(!F)continue;let k=Math.hypot(...F);k>1e-12&&H.setXYZ(D,F[0]/k,F[1]/k,F[2]/k)}H.needsUpdate=!0,l.setIndex(N),l.userData.lined/=3,l.groups.length<2&&l.clearGroups(),l.groups.length===0&&Array.isArray(o.material)&&l.addGroup(0,N.length,0)}}_onSkin(t){let e=this.body,n=t.node.length;if(t.skin=new Int32Array(n).fill(-1),t.gap=new Float32Array(n),t.tight=new Float32Array(n),t.C.rope){t.under=new Float32Array(n);let i=new Float32Array(t.n),s=new Int32Array(t.n);for(let o=0;o<t.n;o++){let[a]=this._under(t.P[3*o],t.P[3*o+1],t.P[3*o+2]);s[o]=a,i[o]=a<0?9:(t.P[3*o]-e.P[3*a])*e.N[3*a]+(t.P[3*o+1]-e.P[3*a+1])*e.N[3*a+1]+(t.P[3*o+2]-e.P[3*a+2])*e.N[3*a+2]}t.node.forEach((o,a)=>{for(let l=0;l<t.n;l++)Math.hypot(t.P[3*l]-t.P[3*o],t.P[3*l+1]-t.P[3*o+1],t.P[3*l+2]-t.P[3*o+2])<.01&&(t.under[a]=Math.max(t.under[a],Math.min(.011,i[o]-i[l])))})}t.node.forEach((i,s)=>{let o=t.P[3*i],a=t.P[3*i+1],l=t.P[3*i+2],[c,f]=this._under(o,a,l);t.gap[s]=.12,!(c<0)&&(t.skin[s]=c,t.gap[s]=Math.max((o-e.P[3*c])*e.N[3*c]+(a-e.P[3*c+1])*e.N[3*c+1]+(l-e.P[3*c+2])*e.N[3*c+2],-.004),f>.03&&(t.gap[s]=Math.max(t.gap[s],f*.8)),t.tight[s]=1-mn((t.gap[s]-.006)/.03))})}_join(){let t=[this.body,...this.cloth],e=0;for(let p of t)p.at=e,e+=p.node.length;this.n=e;let n=this.cloth.reduce((p,_)=>p+_.skin.filter(E=>E>=0).length*(_.C.rope?28:1),0),i=e+n,s=p=>new Float32Array(p*i);Object.assign(this,{X:s(3),Q:s(3),Y:s(3),S:s(3),T:s(3),T0:s(3),U:s(3),M:s(9),NN:s(3),im:s(1),w2:s(1),dm:s(1),mx:s(1),gr:s(1),th:s(1),of:s(3),rest:s(3),rn:s(3),sk:[],sb:new Int32Array(4*i),sw:s(4),armOf:new Int8Array(e),kind:new Uint8Array(e),lazy:new Uint8Array(e)});let o=new Map,a=[],l=[],c=[],f=[],u=[],h=[];this.vol={},this.pair=[];for(let p of t){let _=p.C;p.node.forEach((E,w)=>{let A=p.at+w;o.has(p.K[E])||(o.set(p.K[E],this.sk.length),this.sk.push(p.K[E]));let C=o.get(p.K[E]);this.kind[A]=_?2:p.s[w]>0?1:0,p.B[E].forEach(([P,N],U)=>{this.sb[4*A+U]=C*1024+P,this.sw[4*A+U]=N});for(let P=0;P<3;P++)this.rest[3*A+P]=p.P[3*E+P],this.rn[3*A+P]=p.N[3*E+P],p.off&&(this.of[3*A+P]=p.off[3*w+P]);if(_){let P=p.tight[w],N=p.skin[w],U=N<0?null:this.body.info(N);if(N>=0)for(let B=0;B<3;B++)this.rn[3*A+B]=this.body.N[3*N+B];if(U&&U.pec>.01&&(_.gather||_.lift||_.side||_.under)){let B=this.rest[3*A]>0,H=this.piv[B?"l":"r"],D=new Gn(this.rest[3*A],this.rest[3*A+1],this.rest[3*A+2]).sub(H),F=new ye().setFromEuler(new an(-(_.lift||0)*Math.PI/180,(B?-1:1)*(_.gather||0)*Math.PI/180,0,"YXZ")),k=D.clone().applyQuaternion(F).sub(D).multiplyScalar(mn(U.pec/.7)*mn(Math.abs(this.rest[3*A])/.03)),Z=this.rn[3*A],nt=this.rn[3*A+1],dt=this.rn[3*A+2],pt=-mn(U.pec/.5)*((_.side||0)*Math.max(0,B?Z:-Z)+(_.under||0)*Math.max(0,-nt));k.x+=pt*Z,k.y+=pt*nt,k.z+=pt*dt,this.of.set([k.x,k.y,k.z],3*A)}this.im[A]=1,this.w2[A]=_.loose+(_.attach-_.loose)*P,this.dm[A]=7,this.mx[A]=P>.5?.03:.03+Math.min(.05,p.gap[w]),this.gr[A]=.35,this.th[A]=.001,this.lazy[A]=_.rope?1:0}else{let P=p.s[w],N=/bust/.test(p.part[w]);this.armOf[A]=p.armOf[w],this.im[A]=P>0?1:0,this.w2[A]=ci.soft/Math.max(.004,P*P),this.dm[A]=N?6.5:10,this.mx[A]=N?.012+.05*P:.01+.035*P,this.gr[A]=N||/seat/.test(p.part[w])?ci.grav:1,this.th[A]=6e-4}}),p.nb.forEach((E,w)=>{for(let A of E)if(A>w){let C=p.at+w,P=p.at+A;if(this.im[C]+this.im[P]===0)continue;a.push(C,P),l.push(Math.hypot(this.rest[3*C]-this.rest[3*P],this.rest[3*C+1]-this.rest[3*P+1],this.rest[3*C+2]-this.rest[3*P+2])),c.push(_?1:0),f.push(_?_.short||.8:1-ci.give),u.push(_?1+(_.stretch||.03):1+ci.give)}})}let d=p=>(o.has(p)||(o.set(p,this.sk.length),this.sk.push(p)),o.get(p));this.E=new Int32Array(a),this.EL=new Float32Array(l),this.L=new Float32Array(l.length),this.EK=new Uint8Array(c),this.ES=new Float32Array(f),this.EH=new Float32Array(u),this.form=["bustL","bustR","seatL","seatR"].map(p=>{let _=[];for(let E=0;E<this.body.node.length;E++)(p[0]==="b"?this.body.part[E]===p:this.body.part[E]===p)&&_.push(E);return{l:new Int32Array(_),w:new Float32Array(_.map(E=>Math.min(1,this.body.s[E]/(p[0]==="b"?1:.72))))}}).filter(p=>p.l.length>8);let g=[],x=[],y=[];this.ns=[];for(let p of t)p.nb.forEach((_,E)=>{let w=p.at+E;if(!(this.im[w]===0||!_.size)){this.ns.push(w),g.push(x.length);for(let A of _)x.push(p.at+A);y.push(p.C?p.C.bend||1200:ci.shear)}});g.push(x.length),this.na_=new Int32Array(g),this.ni=new Int32Array(x),this.nk=new Float32Array(y),this.dd=new Float32Array(3*e);let m=this.body;for(let p of m.ct)for(let _ of new Set(p.map(E=>m.part[E]).filter(Boolean)))(this.vol[_]=this.vol[_]||{t:[]}).t.push(...p);for(let p in this.vol){let _=this.vol[p],E=[...new Set(_.t)];_.t=new Int32Array(_.t),_.n=new Int32Array(E.filter(w=>m.part[w]===p)),_.rim=new Int32Array(E.filter(w=>m.part[w]!==p)),_.rim.length||(_.rim=_.n)}this.tri=new Int32Array(m.ct.filter(p=>p.some(_=>m.s[_]>0)).flat()),this.nsoft=[];for(let p=0;p<m.node.length;p++)m.s[p]>0&&this.nsoft.push(p);let v=(p,_,E,w)=>{let A=[],C=[],P=e+h.length,N=d(m.K[E]);for(let U=0;U<8;U++){let B=m.bw[8*E+U];B>.01&&(A.push(m.bi[8*E+U]),C.push(B))}{let U=C.reduce((B,H)=>B+H,0);C.forEach((B,H)=>C[H]=B/U)}for(let U=0;U<3;U++)this.rest[3*P+U]=m.P[3*E+U],this.rn[3*P+U]=m.N[3*E+U];if(m.B[E].forEach(([U,B],H)=>{this.sb[4*P+H]=N*1024+U,this.sw[4*P+H]=B}),h.push({i:p.at+_,ids:A,ws:C,d:p.C.tau+(p.C.rope?p.under[_]:0),g:p.C.rope?0:.85*p.tight[_]}),p.gap[_]<.012)for(let U of A)this.th[U]=Math.max(this.th[U],.003+p.C.tau);h.at(-1).lim=w};for(let p of this.cloth)p.node.forEach((_,E)=>{let w=p.skin[E];if(w<0)return;if(!p.C.rope)return v(p,E,w,0);let A=[w];for(let C=0;C<m.n;C++)Math.abs(m.P[3*C+1]-m.P[3*w+1])>.035||Math.hypot(m.P[3*C]-m.P[3*w],m.P[3*C+1]-m.P[3*w+1],m.P[3*C+2]-m.P[3*w+2])>.035||A.length<26&&A.every(P=>Math.hypot(m.P[3*C]-m.P[3*P],m.P[3*C+1]-m.P[3*P+1],m.P[3*C+2]-m.P[3*P+2])>.012)&&A.push(C);for(let C of A)v(p,E,C,.0085)});this.nc=h.length,this.na=e+h.length,this.cl=new Float32Array(h.map(p=>p.lim*p.lim)),this.ci=new Int32Array(h.map(p=>p.i)),this.cb=new Int32Array(8*h.length).fill(-1),this.cw=new Float32Array(8*h.length),this.cd=new Float32Array(h.map(p=>p.d)),this.cg=new Float32Array(h.map(p=>p.g)),h.forEach((p,_)=>p.ids.forEach((E,w)=>{this.cb[8*_+w]=E,this.cw[8*_+w]=p.ws[w]}));let S=m.node.map((p,_)=>[Math.abs(m.P[3*p])+Math.abs(m.info(p).pec-.05)*.1+(m.N[3*p+2]<.3?9:0)+(m.info(p).pec>.01?0:1),_]).sort((p,_)=>p[0]-_[0])[0][1];this.mid=S,this.bust=[];for(let p=0;p<m.node.length;p++)if(/bust/.test(m.part[p])){let _=m.part[p]==="bustL"?1:-1;this.bust.push([p,_,Math.min(4e-4,Math.max(0,_*m.P[3*m.node[p]]))])}let b=Math.ceil(e/this.W);this.tex.value&&this.tex.value.dispose(),this.D=new Float32Array(this.W*b*4);let M=new En(this.D,this.W,b,ke,qe);M.needsUpdate=!0,this.tex.value=M;for(let p of t)for(let{o:_,local:E}of p.meshes)this._bind(p,_,E);{let p=-9,_=[];for(let E of this.cloth)E.C.over&&E.node.forEach((w,A)=>{E.skin[A]>=0&&E.gap[A]<.04&&(_.push([E.P[3*w+1],E.gap[A]]),p=Math.max(p,E.P[3*w+1]))});_=_.filter(E=>E[0]>p-.15).map(E=>E[1]).sort((E,w)=>E-w),this.contact.pants=_.length?[_[Math.floor(_.length*.6)],p]:null}let T=new Map,I=(p,_,E)=>(Math.floor(p/.025)+512)*1048576+(Math.floor(_/.025)+512)*1024+Math.floor(E/.025)+512;for(let p of this.cloth)if(p.C.over)for(let _=0;_<p.n;_++){let E=I(p.P[3*_],p.P[3*_+1],p.P[3*_+2]);T.set(E,Math.max(T.get(E)||0,p.C.over))}for(let{o:p,local:_}of this.body.meshes){let E=p.geometry.attributes.momoGive;if(!E)continue;let w=p.geometry.userData.giveY||(p.geometry.userData.giveY=Float32Array.from({length:E.count},(C,P)=>E.getY(P))),A=this.body.P;for(let C=0;C<E.count;C++){let P=0;if(T.size&&E.getZ(C)===0&&E.getX(C)>0){let N=3*_[C];for(let U=-1;U<2;U++)for(let B=-1;B<2;B++)for(let H=-1;H<2;H++)P=Math.max(P,T.get(I(A[N]+U*.025,A[N+1]+B*.025,A[N+2]+H*.025))||0)}E.setY(C,Math.max(w[C],P))}E.needsUpdate=!0}this.ready=!1}_trims(t){if(t.trim)return t.trim;let{n:e,P:n,tris:i}=t,s=new Int32Array(e).map((l,c)=>c),o=l=>{for(;s[l]!==l;)l=s[l]=s[s[l]];return l},a=new Map;for(let l=0;l<i.length;l+=3)s[o(i[l])]=o(i[l+1]),s[o(i[l+1])]=o(i[l+2]);for(let l=0;l<e;l++){let c=o(l);a.has(c)||a.set(c,[9,9,9,-9,-9,-9]);let f=a.get(c);for(let u=0;u<3;u++)f[u]=Math.min(f[u],n[3*l+u]),f[u+3]=Math.max(f[u+3],n[3*l+u])}t.trim=new Uint8Array(e);for(let l=0;l<e;l++){let c=a.get(o(l));t.trim[l]=Math.max(c[3]-c[0],c[4]-c[1],c[5]-c[2])<t.C.trim?1:0}return t.trim}_bind(t,e,n){let i=e.geometry,s=n.length,o=new Float32Array(4*s),a=new Float32Array(4*s),l=(h,d,g,x,y,m)=>{for(let v=0;v<8;v++)(v<4?h:d)[4*g+(v&3)]=x+y.bi[8*m+v]+Math.min(.999,y.bw[8*m+v])},c=0;for(let h=0;h<s;h++){let d=n[h];l(o,a,h,t.at,t,d);for(let g=0;g<8&&!c;g++)t.bw[8*d+g]>0&&this.im[t.at+t.bi[8*d+g]]>0&&(c=1)}if(i.attributes.momoN)i.attributes.momoN.array.set(o),i.attributes.momoN.needsUpdate=!0,i.attributes.momoW.array.set(a),i.attributes.momoW.needsUpdate=!0;else{if(!c)return;i.setAttribute("momoN",new ge(o,4)),i.setAttribute("momoW",new ge(a,4))}if(t.C&&!t.C.rope&&!i.attributes.momoB){let h=this.body,d=new Float32Array(4*s),g=new Float32Array(4*s),x=new Float32Array(4*s),y=new Map;for(let m=0;m<s;m++){let v=n[m];if(!y.has(v)){let M=t.P[3*v],T=t.P[3*v+1],I=t.P[3*v+2],[p,_]=this._under(M,T,I);y.set(v,p<0||_>.035?null:[p,(M-h.P[3*p])*h.N[3*p]+(T-h.P[3*p+1])*h.N[3*p+1]+(I-h.P[3*p+2])*h.N[3*p+2]])}let S=y.get(v);if(!S)continue;l(d,g,m,0,h,S[0]),x.set([h.N[3*S[0]],h.N[3*S[0]+1],h.N[3*S[0]+2],Math.max(0,S[1]-t.C.tau)],4*m);let b=i.attributes.momoGive;if(b&&Math.abs(b.getZ(m))<.5){let M=i.attributes.normal;b.setZ(m,M.getX(m)*h.N[3*S[0]]+M.getY(m)*h.N[3*S[0]+1]+M.getZ(m)*h.N[3*S[0]+2]<0?-.25:0)}}i.setAttribute("momoB",new ge(d,4)),i.setAttribute("momoC",new ge(g,4)),i.setAttribute("momoL",new ge(x,4))}let f=!!(t.C&&t.C.rope),u=!!t.C&&!f;if(u&&t.C.trim&&i.attributes.momoGive){let h=this._trims(t),d=i.attributes.momoGive;for(let g=0;g<s;g++)h[n[g]]&&d.setX(g,0);d.needsUpdate=!0}if(!t.C&&!i.attributes.momoS){let h=new Float32Array(s);for(let d=0;d<s;d++)h[d]=t.sd[n[d]];i.setAttribute("momoS",new ge(h,1))}for(let h of[e.material].flat())bn(h,u?"momo-nodes-cloth":f?"momo-nodes-rope":"momo-nodes",d=>{d.uniforms.momoTex=this.tex,d.uniforms.momoP=this.pl,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform highp sampler2D momoTex; attribute vec4 momoN, momoW;${u?" attribute vec4 momoB, momoC; attribute vec4 momoL;":f?"":" attribute float momoS; uniform vec4 momoP; varying float vMomoV;"}
vec3 momoAt( float i ) { int k = int( i + 0.5 ); return texelFetch( momoTex, ivec2( k & 63, k >> 6 ), 0 ).xyz; }
vec4 momoG( vec4 v ) { vec4 k = floor( v ), w = v - k; return vec4( momoAt( k.x ) * w.x + momoAt( k.y ) * w.y + momoAt( k.z ) * w.z + momoAt( k.w ) * w.w, w.x + w.y + w.z + w.w ); }
vec3 momoE( vec4 a, vec4 b ) { vec4 s = momoG( a ) + momoG( b ); return s.xyz / max( s.w, 1e-4 ); }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  vec3 momoD = momoE( momoN, momoW );
  ${u?"if ( momoB.x > 0.0 ) { vec3 b = momoE( momoB, momoC ) - momoD, m = normalize( ( skinMatrix * vec4( momoL.xyz, 0.0 ) ).xyz ); momoD += m * max( 0.0, dot( b, m ) - momoL.w + 0.35 * min( momoL.w, 0.012 ) ); }   // pressed, the layers come nearer but keep their order: lining under denim":""}
  transformed += momoD;${t.C?"":" vMomoV = 0.0; if ( momoS > 1.5 ) { vMomoV = 1.0; transformed -= momoP.xyz * ( dot( transformed, momoP.xyz ) - momoP.w ); } else if ( momoS != 0.0 ) { float d = ( dot( transformed, momoP.xyz ) - momoP.w ) * momoS, m = 0.0035; if ( d < m ) transformed += momoP.xyz * momoS * ( ( d > 0.0 ? d * smoothstep( 0.0, m, d ) : 0.0 ) - d ); vMomoV = 1.0 - smoothstep( 0.0, 0.006, d ); }"}`),t.C||(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoV;`).replace("#include <opaque_fragment>",`outgoingLight = mix( outgoingLight, max( outgoingLight, diffuseColor.rgb * vec3( 0.20, 0.085, 0.06 ) ), vMomoV );
#include <opaque_fragment>`))})}_pose(){let{S:t,T:e,M:n,NN:i,rest:s,rn:o,of:a,sb:l,sw:c,sk:f}=this,u=this.na,h=this.mesh.matrixWorld.clone().invert().elements,d=f.map(g=>(g.update(),g.boneMatrices));for(let g=0;g<u;g++){let x=0,y=0,m=0,v=0,S=0,b=0,M=0,T=0,I=0,p=0,_=0,E=0;for(let mt=4*g;mt<4*g+4;mt++){let Y=c[mt];if(Y===0)continue;let X=l[mt],st=d[X>>10],ht=(X&1023)*16;x+=Y*st[ht],y+=Y*st[ht+1],m+=Y*st[ht+2],v+=Y*st[ht+4],S+=Y*st[ht+5],b+=Y*st[ht+6],M+=Y*st[ht+8],T+=Y*st[ht+9],I+=Y*st[ht+10],p+=Y*st[ht+12],_+=Y*st[ht+13],E+=Y*st[ht+14]}let w=3*g,A=9*g,C=s[w],P=s[w+1],N=s[w+2],U=(mt,Y,X,st)=>[h[0]*mt+h[4]*Y+h[8]*X+h[12]*st,h[1]*mt+h[5]*Y+h[9]*X+h[13]*st,h[2]*mt+h[6]*Y+h[10]*X+h[14]*st],B=x*C+v*P+M*N+p,H=y*C+S*P+T*N+_,D=m*C+b*P+I*N+E;t[w]=h[0]*B+h[4]*H+h[8]*D+h[12],t[w+1]=h[1]*B+h[5]*H+h[9]*D+h[13],t[w+2]=h[2]*B+h[6]*H+h[10]*D+h[14];for(let mt=0;mt<3;mt++){let Y=mt===0?x:mt===1?v:M,X=mt===0?y:mt===1?S:T,st=mt===0?m:mt===1?b:I;n[A+mt]=h[0]*Y+h[4]*X+h[8]*st,n[A+3+mt]=h[1]*Y+h[5]*X+h[9]*st,n[A+6+mt]=h[2]*Y+h[6]*X+h[10]*st}let F=a[w],k=a[w+1],Z=a[w+2],nt=o[w],dt=o[w+1],pt=o[w+2];e[w]=t[w]+n[A]*F+n[A+1]*k+n[A+2]*Z,e[w+1]=t[w+1]+n[A+3]*F+n[A+4]*k+n[A+5]*Z,e[w+2]=t[w+2]+n[A+6]*F+n[A+7]*k+n[A+8]*Z,i[w]=n[A]*nt+n[A+1]*dt+n[A+2]*pt,i[w+1]=n[A+3]*nt+n[A+4]*dt+n[A+5]*pt,i[w+2]=n[A+6]*nt+n[A+7]*dt+n[A+8]*pt}}_normals(){let{X:t,NN:e,tri:n,nsoft:i}=this;for(let o of i)e[3*o]=e[3*o+1]=e[3*o+2]=0;let s=this.im;for(let o=0;o<n.length;o+=3){let a=3*n[o],l=3*n[o+1],c=3*n[o+2],f=t[l]-t[a],u=t[l+1]-t[a+1],h=t[l+2]-t[a+2],d=t[c]-t[a],g=t[c+1]-t[a+1],x=t[c+2]-t[a+2],y=u*x-h*g,m=h*d-f*x,v=f*g-u*d;for(let S of[a,l,c])s[S/3]>0&&(e[S]+=y,e[S+1]+=m,e[S+2]+=v)}for(let o of i){let a=Math.hypot(e[3*o],e[3*o+1],e[3*o+2])||1;e[3*o]/=a,e[3*o+1]/=a,e[3*o+2]/=a}}_vol(t,e){let n=t.rim,i=0,s=0,o=0;for(let c of n)i+=e[3*c],s+=e[3*c+1],o+=e[3*c+2];i/=n.length,s/=n.length,o/=n.length,t.c=[i,s,o];let a=0,l=t.t;for(let c=0;c<l.length;c+=3){let f=3*l[c],u=3*l[c+1],h=3*l[c+2],d=e[f]-i,g=e[f+1]-s,x=e[f+2]-o,y=e[u]-i,m=e[u+1]-s,v=e[u+2]-o,S=e[h]-i,b=e[h+1]-s,M=e[h+2]-o;a+=d*(m*M-v*b)+g*(v*S-y*M)+x*(y*b-m*S)}return a}update(t){if(!this.on||!this.n)return;this.root.updateMatrixWorld(!0),this.contact.update();let{n:e,X:n,Q:i,Y:s,S:o,T:a,T0:l,U:c,M:f,im:u,w2:h,dm:d,mx:g,gr:x,th:y,NN:m,E:v,EL:S,L:b,EK:M,ES:T,EH:I,armOf:p,kind:_,lazy:E}=this;l.set(a),this._pose();let w=0;if(this.ready)for(let X=0;X<e;X+=7)w=Math.max(w,Math.abs(a[3*X]-l[3*X])+Math.abs(a[3*X+1]-l[3*X+1])+Math.abs(a[3*X+2]-l[3*X+2]));(!this.ready||w>.35)&&(n.set(a),l.set(a),c.fill(0),this.ready=!0,this.settle=60);let A=this.settle?1:Math.min(10,Math.max(2,Math.round(t/ci.step))),C=(this.settle?1/30:t)/A,P=this.settle?90:1;if(this.settle=0,!(C>1e-6))return;for(let X=0;X<b.length;X++){let st=3*v[2*X],ht=3*v[2*X+1],ft=Math.hypot(a[st]-a[ht],a[st+1]-a[ht+1],a[st+2]-a[ht+2]);b[X]=M[X]?Math.max(ft,S[X]):ft}for(let X in this.vol)this.vol[X].v0=this._vol(this.vol[X],a);this._normals();let N=this.im4||(this.im4=new Wt),U=this.contact.caps,B=[];N.copy(this.mesh.matrixWorld).invert();let H=new Gn;U.forEach((X,st)=>{H.copy(X.A).applyMatrix4(N);let ht=[H.x,H.y,H.z];H.copy(X.B).applyMatrix4(N);let ft=[H.x,H.y,H.z],gt=X.was||{a:ht,b:ft};X.was={a:ht,b:ft},X.go={a0:gt.a,b0:gt.b,a:ht,b:ft};let ct=Math.max(X.r0,X.r1)+.05,Rt=X.side==="L"?1:-1,z=[ft[0]-ht[0],ft[1]-ht[1],ft[2]-ht[2]],Q=z[0]**2+z[1]**2+z[2]**2;for(let tt=0;tt<e;tt++){if(u[tt]===0||p[tt]===Rt)continue;let lt=n[3*tt]-ht[0],yt=n[3*tt+1]-ht[1],Lt=n[3*tt+2]-ht[2],Ct=xo((lt*z[0]+yt*z[1]+Lt*z[2])/Q);(lt-z[0]*Ct)**2+(yt-z[1]*Ct)**2+(Lt-z[2]*Ct)**2<ct*ct&&B.push(tt,st)}});let D=9*this.mid,F=f[D],k=f[D+3],Z=f[D+6],nt=Math.hypot(F,k,Z)||1,dt=o[3*this.mid]-this.rest[3*this.mid]*F,pt=o[3*this.mid+1]-this.rest[3*this.mid]*k,mt=o[3*this.mid+2]-this.rest[3*this.mid]*Z;this.pl.value.set(F/nt,k/nt,Z/nt,(dt*F+pt*k+mt*Z)/nt),this.hits=B.length/2;for(let X=0;X<P;X++)for(let st=1;st<=A;st++){let ht=P>1?1:st/A,ft=P>1?1:(st-1)/A;for(let gt=0;gt<e;gt++){let ct=3*gt;if(u[gt]===0){for(let Ct=0;Ct<3;Ct++)n[ct+Ct]=l[ct+Ct]+(a[ct+Ct]-l[ct+Ct])*ht;continue}let Rt=9*gt,z=-9.8*x[gt],Q=-f[Rt+1]*z,tt=z-f[Rt+4]*z,lt=-f[Rt+7]*z,yt=C*C*h[gt],Lt=Math.exp(-d[gt]*C);for(let Ct=0;Ct<3;Ct++){let xt=l[ct+Ct]+(a[ct+Ct]-l[ct+Ct])*ht,V=P>1?0:(a[ct+Ct]-l[ct+Ct])/(C*A),oe=(V+(c[ct+Ct]-V)*Lt)*(P>1?.8:1)+(Ct===0?Q:Ct===1?tt:lt)*C;i[ct+Ct]=n[ct+Ct],n[ct+Ct]=(n[ct+Ct]+oe*C+yt*xt)/(1+yt),s[ct+Ct]=xt}}for(let gt=0;gt<b.length;gt++){let ct=v[2*gt],Rt=v[2*gt+1],z=3*ct,Q=3*Rt,tt=n[Q]-n[z],lt=n[Q+1]-n[z+1],yt=n[Q+2]-n[z+2],Lt=Math.sqrt(tt*tt+lt*lt+yt*yt)||1e-9,Ct=M[gt]===0,xt=b[gt],V=xt*T[gt],oe=xt*I[gt],Zt=Lt<V?Lt-V:Lt>oe?Lt-oe:0;if(Zt===0)continue;let O=Ct?.5:.85,R=O*Zt/Lt/(u[ct]+u[Rt]),K=R*u[ct],$=R*u[Rt];n[z]+=tt*K,n[z+1]+=lt*K,n[z+2]+=yt*K,n[Q]-=tt*$,n[Q+1]-=lt*$,n[Q+2]-=yt*$}this._hold(C*C),this._form(C*C);for(let gt in this.vol){let ct=this.vol[gt],Rt=this._vol(ct,n)-ct.v0,[z,Q,tt]=ct.c,lt=ct.t;if(Math.abs(Rt)<1e-9)continue;let yt=this.gv||(this.gv=new Float32Array(3*this.body.node.length));for(let xt of ct.n)yt[3*xt]=yt[3*xt+1]=yt[3*xt+2]=0;for(let xt=0;xt<lt.length;xt+=3)for(let V=0;V<3;V++){let oe=lt[xt+V];if(u[oe]===0)continue;let Zt=3*lt[xt+(V+1)%3],O=3*lt[xt+(V+2)%3],R=n[Zt]-z,K=n[Zt+1]-Q,$=n[Zt+2]-tt,it=n[O]-z,_t=n[O+1]-Q,vt=n[O+2]-tt;yt[3*oe]+=K*vt-$*_t,yt[3*oe+1]+=$*it-R*vt,yt[3*oe+2]+=R*_t-K*it}let Lt=0;for(let xt of ct.n)Lt+=yt[3*xt]**2+yt[3*xt+1]**2+yt[3*xt+2]**2;if(Lt<1e-12)continue;let Ct=-.6*Rt/Lt;for(let xt of ct.n)n[3*xt]+=Ct*yt[3*xt],n[3*xt+1]+=Ct*yt[3*xt+1],n[3*xt+2]+=Ct*yt[3*xt+2]}this._touch(B,U,ht,ft);for(let[gt,ct,Rt]of this.bust){let z=3*gt,Q=((n[z]-dt)*F+(n[z+1]-pt)*k+(n[z+2]-mt)*Z)/nt*ct-Rt;Q<0&&(n[z]-=ct*Q*F/nt,n[z+1]-=ct*Q*k/nt,n[z+2]-=ct*Q*Z/nt)}if(this._lie(),this._touch(B,U,ht,ft,2),P===1)for(let gt=0;gt<e;gt++){if(E[gt]===0)continue;let ct=3*gt,Rt=(a[ct]-l[ct])/A,z=(a[ct+1]-l[ct+1])/A,Q=(a[ct+2]-l[ct+2])/A,tt=n[ct]-i[ct]-Rt,lt=n[ct+1]-i[ct+1]-z,yt=n[ct+2]-i[ct+2]-Q,Lt=Math.sqrt(tt*tt+lt*lt+yt*yt),Ct=3e-5+.7*Math.sqrt(Rt*Rt+z*z+Q*Q);if(Lt>Ct){let xt=Ct/Lt;n[ct]=i[ct]+Rt+tt*xt,n[ct+1]=i[ct+1]+z+lt*xt,n[ct+2]=i[ct+2]+Q+yt*xt}}for(let gt=0;gt<e;gt++){if(u[gt]===0)continue;let ct=3*gt,Rt=n[ct]-s[ct],z=n[ct+1]-s[ct+1],Q=n[ct+2]-s[ct+2],tt=Math.sqrt(Rt*Rt+z*z+Q*Q),lt=g[gt];if(tt>lt){let yt=(lt+(tt-lt)*.2)/tt;n[ct]=s[ct]+Rt*yt,n[ct+1]=s[ct+1]+z*yt,n[ct+2]=s[ct+2]+Q*yt}c[ct]=(n[ct]-i[ct])/C,c[ct+1]=(n[ct+1]-i[ct+1])/C,c[ct+2]=(n[ct+2]-i[ct+2])/C}}let Y=this.D;for(let X=0;X<e;X++){let st=3*X,ht=4*X;Y[ht]=n[st]-o[st],Y[ht+1]=n[st+1]-o[st+1],Y[ht+2]=n[st+2]-o[st+2]}this.tex.value.needsUpdate=!0}_hold(t){let{X:e,Y:n,dd:i,ns:s,na_:o,ni:a,nk:l,im:c,n:f}=this;for(let u=0;u<f;u++){let h=3*u;if(c[u]===0){i[h]=i[h+1]=i[h+2]=0;continue}i[h]=e[h]-n[h],i[h+1]=e[h+1]-n[h+1],i[h+2]=e[h+2]-n[h+2]}for(let u=0;u<s.length;u++){let h=3*s[u],d=o[u],g=o[u+1],x=1-1/(1+t*l[u]),y=x/(g-d),m=0,v=0,S=0;for(let b=d;b<g;b++){let M=3*a[b];m+=i[M],v+=i[M+1],S+=i[M+2]}e[h]+=m*y-x*i[h],e[h+1]+=v*y-x*i[h+1],e[h+2]+=S*y-x*i[h+2]}}_form(t){let{X:e,Y:n,form:i}=this,s=1-1/(1+t*ci.form);for(let{l:o,w:a}of i){let l=0,c=0,f=0,u=0;for(let N=0;N<o.length;N++){let U=3*o[N],B=a[N]*a[N];l+=B,c+=B*n[U],f+=B*n[U+1],u+=B*n[U+2]}c/=l,f/=l,u/=l;let h=0,d=0,g=0,x=0,y=0,m=0,v=0,S=0,b=0,M=0,T=0,I=0;for(let N=0;N<o.length;N++){let U=3*o[N],B=a[N],H=n[U]-c,D=n[U+1]-f,F=n[U+2]-u,k=(e[U]-n[U])*B,Z=(e[U+1]-n[U+1])*B,nt=(e[U+2]-n[U+2])*B,dt=B*B;h+=k,d+=Z,g+=nt,x+=D*nt-F*Z,y+=F*k-H*nt,m+=H*Z-D*k,v+=dt*(D*D+F*F),S+=dt*(H*H+F*F),b+=dt*(H*H+D*D),M-=dt*H*D,T-=dt*H*F,I-=dt*D*F}h/=l,d/=l,g/=l;let p=S*b-I*I,_=T*I-M*b,E=M*I-T*S,w=v*p+M*_+T*E||1,A=(p*x+_*y+E*m)/w,C=(_*x+(v*b-T*T)*y+(M*T-v*I)*m)/w,P=(E*x+(M*T-v*I)*y+(v*S-M*M)*m)/w;for(let N=0;N<o.length;N++){let U=3*o[N],B=a[N],H=n[U]-c,D=n[U+1]-f,F=n[U+2]-u;e[U]+=s*(B*(h+C*F-P*D)-e[U]+n[U]),e[U+1]+=s*(B*(d+P*H-A*F)-e[U+1]+n[U+1]),e[U+2]+=s*(B*(g+A*D-C*H)-e[U+2]+n[U+2])}}}_touch(t,e,n,i,s){let{X:o,th:a,kind:l}=this;for(let c=0;c<t.length;c+=2){let f=t[c];if(s&&l[f]!==s)continue;let u=e[t[c+1]],h=u.go,d=3*f,g=h.a0[0]+(h.a[0]-h.a0[0])*n,x=h.a0[1]+(h.a[1]-h.a0[1])*n,y=h.a0[2]+(h.a[2]-h.a0[2])*n,m=h.b0[0]+(h.b[0]-h.b0[0])*n-g,v=h.b0[1]+(h.b[1]-h.b0[1])*n-x,S=h.b0[2]+(h.b[2]-h.b0[2])*n-y,b=o[d]-g,M=o[d+1]-x,T=o[d+2]-y,I=xo((b*m+M*v+T*S)/(m*m+v*v+S*S));b-=m*I,M-=v*I,T-=S*I;let p=Math.sqrt(b*b+M*M+T*T)||1e-6,_=u.r0+(u.r1-u.r0)*I+a[f],E=_-p;if(E<=0)continue;if(this.armOf[f]){let F=E/p*.5;o[d]+=b*F,o[d+1]+=M*F,o[d+2]+=T*F;continue}let w=this.NN,A=mn(((b*w[d]+M*w[d+1]+T*w[d+2])/p+.2)/.7),C=(1-A)/p,P=b*C-w[d]*A,N=M*C-w[d+1]*A,U=T*C-w[d+2]*A,B=Math.sqrt(P*P+N*N+U*U)||1;P/=B,N/=B,U/=B;let H=b*P+M*N+T*U,D=Math.sqrt(H*H+_*_-p*p)-H;o[d]+=P*D,o[d+1]+=N*D,o[d+2]+=U*D}}_lie(){let{X:t,S:e,NN:n,ci:i,cb:s,cw:o,cd:a,cg:l,cl:c,im:f,nc:u,n:h}=this;for(let d=0;d<u;d++){if(c[d]>0){let C=3*i[d],P=c[d],N=i[d],U=0,B=0,H=0,D=0,F=0;for(;d<u&&i[d]===N;d++){let k=3*(h+d),Z=n[k],nt=n[k+1],dt=n[k+2],pt=t[C]-e[k],mt=t[C+1]-e[k+1],Y=t[C+2]-e[k+2];for(let ft=8*d,gt=ft+8;ft<gt;ft++){let ct=s[ft];if(ct<0)break;if(f[ct]===0)continue;let Rt=o[ft],z=3*ct;pt-=Rt*(t[z]-e[z]),mt-=Rt*(t[z+1]-e[z+1]),Y-=Rt*(t[z+2]-e[z+2])}let X=pt*Z+mt*nt+Y*dt,st=1-(pt*pt+mt*mt+Y*Y-X*X)/(3*P);if(st<=0||X<-.03)continue;let ht=st*st*st;U+=ht,B+=ht*(a[d]-X),H+=ht*Z,D+=ht*nt,F+=ht*dt}if(d--,U>0&&B>0){let k=Math.sqrt(H*H+D*D+F*F)||1,Z=B/U/k;t[C]+=H*Z,t[C+1]+=D*Z,t[C+2]+=F*Z}continue}let g=3*i[d],x=3*(h+d),y=n[x],m=n[x+1],v=n[x+2],S=e[x],b=e[x+1],M=e[x+2],T=1;for(let C=8*d,P=C+8;C<P;C++){let N=s[C];if(N<0)break;if(f[N]===0)continue;let U=o[C],B=3*N;S+=U*(t[B]-e[B]),b+=U*(t[B+1]-e[B+1]),M+=U*(t[B+2]-e[B+2]),T+=U*U}if(l[d]>.02&&T>1){let C=l[d]/T,P=(S-e[x]-t[g]+e[g])*C,N=(b-e[x+1]-t[g+1]+e[g+1])*C,U=(M-e[x+2]-t[g+2]+e[g+2])*C;t[g]+=P,t[g+1]+=N,t[g+2]+=U;let B=T-1;S-=P*B,b-=N*B,M-=U*B;for(let H=8*d,D=H+8;H<D;H++){let F=s[H];if(F<0)break;if(f[F]===0)continue;let k=o[H],Z=3*F;t[Z]-=P*k,t[Z+1]-=N*k,t[Z+2]-=U*k}}let I=t[g]-S,p=t[g+1]-b,_=t[g+2]-M,E=I*y+p*m+_*v,w=a[d]-E;if(w<=0)continue;let A=w/T;t[g]+=y*A,t[g+1]+=m*A,t[g+2]+=v*A;for(let C=8*d,P=C+8;C<P;C++){let N=s[C];if(N<0)break;if(f[N]===0)continue;let U=o[C]*A,B=3*N;t[B]-=y*U,t[B+1]-=m*U,t[B+2]-=v*U}}}};var _v="/api/avatar/",Qh="momo3d",Le=window.KosmosFace||(window.KosmosFace={on(){},get(){return null},set(){}}),Wn=G,xv={mouthSmile:.55,cheekSquint:.32,momoSmileWide:.22,momoNasolabial:.12,eyeSquint:.1,mouthDimple:.08},Kd={soft:{mouthSmile:.62,cheekSquint:.26,mouthDimple:.14,eyeSquint:.05},happy:{mouthSmile:1.05,momoSmileWide:.62,cheekSquint:.75,eyeSquint:.26,mouthUpperUp:.42,mouthLowerDown:.12,momoNasolabial:.32,browInnerUp:.12,browOuterUp:.14,jaw:.03},love:{mouthSmile:.86,momoSmileWide:.26,cheekSquint:.5,eyeSquint:.2,browInnerUp:.34,momoNasolabial:.16},shy:{mouthSmile:.74,cheekSquint:.38,mouthPress:.18,mouthRollLower:.12,browInnerUp:.26,eyeBlink:.1,down:6,pitch:3.5},playful:{mouthSmileLeft:1.05,mouthSmileRight:.66,momoSmileWideLeft:.4,cheekSquint:.46,eyeSquint:.18,browOuterUpLeft:.55,browInnerUp:.06,mouthDimple:.16},excited:{mouthSmile:1,momoSmileWide:.5,cheekSquint:.5,eyeWide:.3,mouthUpperUp:.3,browInnerUp:.42,browOuterUp:.45,momoNasolabial:.26,jaw:.08},surprised:{eyeWide:.62,browInnerUp:.7,browOuterUp:.68,mouthFunnel:.14,jaw:.13,pitch:-1.5},tired:{eyeBlink:.34,browInnerUp:.16,mouthFrown:.08,mouthShrugLower:.08,down:3,pitch:2.5},worried:{browInnerUp:1,browDown:.16,eyeWide:.14,mouthStretch:.28,mouthPress:.26,mouthFrown:.2},sad:{browInnerUp:1.2,browDown:.12,eyeBlink:.18,mouthFrown:.5,mouthShrugLower:.4,mouthPress:.1,down:6,pitch:4},hurt:{browInnerUp:1,browDown:.24,eyeSquint:.2,eyeBlink:.14,mouthFrown:.42,mouthShrugLower:.42,mouthPress:.2,mouthStretch:.14,down:5,pitch:3.5},crying:{browInnerUp:1,browDown:.34,eyeSquint:.42,eyeBlink:.24,cheekSquint:.2,mouthFrown:.6,mouthShrugLower:.55,mouthStretch:.3,noseSneer:.16,down:7,pitch:5},pouty:{mouthPucker:.52,mouthShrugLower:.55,mouthFrown:.14,browInnerUp:.36,browDown:.16,down:2},annoyed:{browDown:.95,eyeSquint:.36,mouthPress:.45,mouthFrown:.26,noseSneer:.14},angry:{browDown:1.3,eyeSquint:.46,noseSneer:.38,mouthPress:.55,mouthFrown:.4,pitch:2}},vv={grin:[{mouthSmile:.4,momoSmileWide:.3,cheekSquint:.3,mouthUpperUp:.22,momoNasolabial:.12},.25,.8],smile:[xv,.5,.8],giggle:[{mouthSmile:.35,momoSmileWide:.2,cheekSquint:.4,eyeSquint:.24,jaw:.06},.12,.5],laugh:[{mouthSmile:.4,momoSmileWide:.35,cheekSquint:.5,eyeSquint:.34,mouthUpperUp:.25,jaw:.16},.1,.6],smirk:[{mouthSmileLeft:.5,cheekSquintLeft:.25,mouthDimpleLeft:.2,browOuterUpLeft:.15},.2,.5],wink:[{eyeBlinkLeft:1,cheekSquintLeft:.55,mouthSmileLeft:.35},.08,.15],sigh:[{eyeBlink:.35,browInnerUp:.2,mouthFunnel:.1,jaw:.04},.3,.6],gasp:[{eyeWide:.55,browInnerUp:.45,browOuterUp:.45,jaw:.18},.12,.6],eyeroll:[{browOuterUp:.25,eyeBlink:.12,mouthPress:.15,up:12},.2,.3],sniffle:[{noseSneer:.35,mouthUpperUp:.1,mouthShrugLower:.15},.08,.25]},Mv=/^mouth(Frown|Shrug|Press|Stretch|Pucker|Roll|Upper|Funnel)/,bv={jawOpen:.42,eyeSquint:.6,noseSneer:.4,mouthUpperUp:.5,eyeWide:.7},vo={studio:{name:"Soft studio",bg:["#7d766f","#4d4742"],tint:[1,1,1],exp:1},warm:{name:"Warm lamp",bg:["#3b2d24","#1c1613"],tint:[1.1,.9,.7],exp:.92},daylight:{name:"Daylight",bg:["#e9eff4","#c9d4dd"],tint:[.97,1,1.06],exp:1.08},night:{name:"Evening",bg:["#1b2233","#0c1019"],tint:[.8,.88,1.1],exp:.74}},jd=!0,Zd={33071:Fe,33648:Vi,10497:Tn},Sv=r=>({name:"MOMO_astc",loadTexture(t){let e=r.json.textures[t],n=e.extensions?.MOMO_astc;return n?(jd||Le.trouble?.("This phone can\u2019t read her skin and cloth pictures (no ASTC)."),r.getDependency("bufferView",n.bufferView).then(i=>{let s=0,o=n.levels.map(([c,f,u])=>{let h={data:new Uint8Array(i,s,u),width:c,height:f};return s+=u,h}),a=new Br(o,o[0].width,o[0].height,sr),l=r.json.samplers?.[e.sampler]||{};return Object.assign(a,{wrapS:Zd[l.wrapS]||Tn,wrapT:Zd[l.wrapT]||Tn,flipY:!1,magFilter:ae,minFilter:o.length>1?dn:ae,needsUpdate:!0}),a.onUpdate=()=>{for(let c of o)c.data=null;a.onUpdate=null},r.associations.set(a,{textures:t}),a})):null}}),tu=class{constructor(){this.hidden=!0,this.ready=!1,this.stage=new wl(Le),this.talk=new Ml,this.voice={v:0,round:0,hum:!1,at:0},this.lip={j:0,r:0,h:0,w:0,peak:0,want:0},this.feel=new bl,this.look=Le.get("kosmos.momo.look")||"studio",this.bright=parseFloat(Le.get("kosmos.momo.bright")||"1")||1,this.touchKick=null,this.last=0,this.raf=0,this.step=0,this.q={level:0,sum:0,n:0,was:0,done:!1},this.loop=this.loop.bind(this),Le.on(t=>{t.type==="heard"?this.talk.note=t.text:this.feel.event(t)}),this.stage.bind({on:t=>this.here(t),top:()=>this.box?.top||1.7,tap:(t,e,n)=>this.tap(t,e,n),twice:()=>{this.stage.room?this.closet?.go(this.closet.tab):this.stage.reset()},down:()=>{try{Le.touch?.onTouchStart?.()}catch{}}}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!this.hidden&&this.start()}),this.mood(),setInterval(()=>this.mood(),6e4)}async mood(){try{let t=await fetch("/api/mood",{cache:"no-store"});t.ok&&this.feel.setMood(await t.json())}catch{}}speak(t,e=0,n=!1){this.voice={v:+t||0,round:+e||0,hum:!!n,at:performance.now()}}set(t){this.feel.cue(String(t||""),performance.now())}blink(){this.moves?._blink()}touch(t,e="left"){let n=performance.now(),i=e==="right"?1:-1,s=this.feel,o=this.moves,a=this.talk,l=this.pokes=(this.pokes||[]).filter(u=>n-u<9e3).concat(n);if(!o||!this.ready)return;let c=!o.busy&&!(Le.playing&&!Le.playing.paused),f=(u,h)=>c&&a.ok(u,n,h)&&a.play(o,u,n);this.touchKick={side:i,t0:n,k:{noseboop:.3,chinrub:.4,body:.5}[t]??1,up:t==="chinrub"?1:0},t==="praise"?(s.cue("blush",n),s.accent("smile",1,n),f(Math.random()<.5?"cheeks":"touched",15)):t==="headpat"||t==="headstroke"?(s.accent("smile",.9,n),this.lids={t0:n,dur:900,k:.55},l.length>2&&s.cue("blush",n)):t==="noseboop"?(s.accent("sniffle",1,n),setTimeout(()=>s.accent("giggle",.9,performance.now()),260),this.lids={t0:n,dur:260,k:.9},l.length>2&&f("laugh",20)):t==="eyepoke"?(this.lids={t0:n,dur:420,k:1},s.accent("grin",.6,n+300)):t==="lips"?(s.cue("blush",n),s.accent("smile",.8,n),l.length>1&&f("kiss",25)):t==="chinrub"?(s.accent("smile",1,n),this.lids={t0:n,dur:1100,k:.45}):t==="body"?(s.accent("giggle",1,n),l.length>2&&f("laugh",20)):t==="tease"?(s.cue("pouty",n),f("nono",20)||this.talk.stance(o,"annoyed",n,!0)):t==="earpoke"||t==="cheekpoke"||t==="cheekpull"||t==="cheekstroke"?(s.accent(l.length>1?"giggle":"smile",.9,n),t==="cheekstroke"&&s.cue("blush",n)):s.accent("smile",.6,n)}releaseTouch(){}sideView(){}frameView(t){let e={closeup:"face",face:"face",waist:"waist",full:"full"}[t];e&&!this.stage.room&&this.stage.pick(e)}gazeTo(t=0,e=0){(t||e)&&(this.glance={x:Se(+t||0,-1,1)*9,y:Se(-(+e||0),-1,1)*6,until:performance.now()+1500})}here(t){if(this.hidden||!this.ready||document.documentElement.dataset.deskDialog)return!1;let e=document.getElementById("face"),n=t.target;return!!e&&(n===e||e.contains(n))&&!n.closest?.("button,a,input,select,dialog")}tap(t,e,n){let i=Le.touch,s=this.spot(t,e);if(this.stage.room){n?s.area!=="background"&&this.touch(s.kind==="tap"?"body":s.kind,s.side):this.closet?.clear();return}if(!i||i.canInteract?.()===!1)return;let o=n&&s.kind==="headpat"?"praise":s.kind,a=Date.now(),l=this.pats||(this.pats=[]),c=this.boops||(this.boops=[]);if(o==="headpat"){for(;l.length&&a-l[0]>2600;)l.shift();l.push(a),l.length>=3&&(o="praise",l.length=0)}if(["cheekpoke","eyepoke","noseboop"].includes(o)){for(;c.length&&a-c[0]>2600;)c.shift();c.push(a),c.length>=4&&(o="tease",c.length=0)}this.touch(o,s.side);let f={lips:"chinrub",body:"tap"}[o]||o;f!=="tap"&&i.onGesture?.({type:f,gesture:f,side:s.side,area:s.area}),i.onTouchEnd?.()}spot(t,e){let n=this.eyes||(this.eyes=[this.root.getObjectByName("l_eye"),this.root.getObjectByName("r_eye")]),i=n[0].getWorldPosition(new Wn).add(n[1].getWorldPosition(new Wn)).multiplyScalar(.5),s=i.clone().project(this.cam),o=this.stage.now.V/innerHeight,a=Math.abs(this.stage.now.t)>1.1,l=((s.x+1)/2*innerWidth-t)*-o,c=((1-s.y)/2*innerHeight-e)*o,f=l>0?"left":"right",u=Math.abs(l),h=(d,g)=>({kind:d,area:g,side:f});if(c>.03&&c<.21&&u<.12)return h("headpat","head");if(a){if(u<.1&&c>-.12&&c<=.03)return h("headpat","head")}else{if(u<.016&&c<-.018&&c>-.052)return h("noseboop","nose");if(u<.03&&c<=-.052&&c>-.082)return h("lips","mouth");if(u<.035&&c<=-.082&&c>-.125)return h("chinrub","chin");if(u>.012&&u<.055&&c<=.022&&c>-.016)return h("eyepoke","eye-"+f);if(u>.016&&u<.075&&c<=-.012&&c>-.1)return h("cheekpoke","cheek-"+f);if(u>=.06&&u<.1&&c<.03&&c>-.06)return h("earpoke","ear-"+f)}return c<=-.1&&u<(c<-.75?.2:.24)&&i.y+c>0?h("body","body"):h("tap","background")}show(t){this.off&&(clearTimeout(this.off),this.off=0),!(!this.canvas&&(this.mount(t),!this.canvas))&&this.hidden&&(this.hidden=!1,this.canvas.style.display="block",this.note&&(this.note.hidden=this.ready),this.start())}hide(){!this.canvas||this.hidden||(this.hidden=!0,this.canvas.style.display="none",this.note.hidden=!0,cancelAnimationFrame(this.raf),this.off=setTimeout(()=>this.free(),5e3))}start(){cancelAnimationFrame(this.raf),this.last=0,this.raf=requestAnimationFrame(this.loop)}free(){if(!(!this.hidden||!this.canvas)){this.run=(this.run||0)+1,this.ready=!1,this.watch?.disconnect(),this.tone?.dispose(),this.scene?.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of Object.values(t.material))e?.isTexture&&e.dispose();t.material.dispose()}}),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.canvas.remove(),this.note.remove();for(let t of["renderer","canvas","scene","tone","root","moves","nodes","contact","springs","face","wr","spots","note","key","eyes","closet"])this[t]=null;this.stage.leave(),this.stage.s=null}}mount(t){let e=this.canvas=document.createElement("canvas");e.id="momo3d",e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;",t.insertBefore(e,t.firstChild),e.addEventListener("webglcontextlost",()=>{if(this.canvas!==e)return;let a=Date.now();if(this.lost=(this.lost||[]).filter(l=>a-l<6e4).concat(a),this.lost.length>2)return this.fail("The phone stopped her graphics three times in a minute. Close a few apps, then pick her again.");cancelAnimationFrame(this.raf),this.hidden=!0,this.free()});let n=this.note=document.createElement("div");if(n.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:600 17px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.86);",n.textContent="Momo is getting ready",n.hidden=!0,t.insertBefore(n,e.nextSibling),!document.getElementById("momo3d-css")){let a=document.createElement("style");a.id="momo3d-css",a.textContent=`[data-style="${Qh}"] #art,[data-style="${Qh}"] #photo{visibility:hidden!important} #momo3d~[hidden]{display:none!important}`,document.head.appendChild(a)}let i=vo[this.look]||vo.studio;t.style.background=`linear-gradient(${i.bg[0]},${i.bg[1]})`;try{this.renderer=new ul({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch(a){this.fail("The phone gives no 3D graphics here ("+(a&&a.message||a)+").");return}let s=this.renderer;s.outputColorSpace=Ce,s.shadowMap.enabled=!0,s.shadowMap.type=Wi,s.shadowMap.autoUpdate=!1,s.debug.onShaderError=(a,l,c,f)=>{let u=[a.getProgramInfoLog(l),a.getShaderInfoLog(c),a.getShaderInfoLog(f)].map(h=>(h||"").replace(/\0/g,"").trim()).filter(Boolean).join(" \xB7 ");console.error("Momo shader:",u),Le.trouble?.("A part of Momo can\u2019t be drawn: "+u.slice(0,220))},jd=s.extensions.has("WEBGL_compressed_texture_astc"),this.scene=new as,this.cam=new Ue(24,1,.05,30);let o=this.run=(this.run||0)+1;this.load(o).catch(a=>{o===this.run&&this.fail(a&&a.say&&/\.$/.test(a.say)?a.say:"Momo couldn\u2019t load: "+String(a&&a.message||a).slice(0,220))})}fail(t){console.warn("Momo:",t),this.why=t,this.hide(),clearTimeout(this.off),this.off=0,this.free(),Le.fallback?.(Qh,t)}size(){let t=this.canvas,e=t?.clientWidth||innerWidth,n=t?.clientHeight||innerHeight,i=this.renderer;if(!i||!e||!n)return;i.setPixelRatio(Math.min([2,1.6,1.3][this.q.level],window.devicePixelRatio||1)),i.setSize(e,n,!1);let s=i.getDrawingBufferSize(new jt);this.tone?.setSize(s.x,s.y),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}async file(t){let e=this.run;for(let n=0;;n++)try{return await this.fetched(t)}catch(i){if(i.last||n>2||e!==this.run||(this.note&&(this.note.textContent="Momo is getting ready. Trying again"),await new Promise(s=>setTimeout(s,[1500,4e3,8e3][n])),e!==this.run))throw i}}async fetched(t){let e=(o,a)=>Object.assign(new Error(o),{last:a,say:o}),n=await fetch(_v+t);if(n.status===401)throw e("This phone isn\u2019t paired with Moo. Pair it in Setup, then pick Momo again.",!0);if(n.status===404)throw e("Moo doesn\u2019t have Momo\u2019s file "+t+".",!0);if(n.status>=500)throw e("Moo\u2019s PC can\u2019t be reached just now ("+n.status+"). Pick Momo again when it is on.");if(!n.ok)throw e(t+": "+n.status);let i=+n.headers.get("content-length")||0,s;if(n.body&&i>5e6){let o=n.body.getReader(),a=new Uint8Array(i),l=0;for(;;){let{done:c,value:f}=await o.read();if(c)break;if(l+f.length>i)throw new Error(t+" size");a.set(f,l),l+=f.length;let u=Math.round(l/i*100);this.note&&u%5===0&&(this.note.textContent="Momo is getting ready, "+u+"%")}if(l<i)throw e(t+" stopped at "+Math.round(l/i*100)+"%");s=a}else s=new Uint8Array(await n.arrayBuffer());if(!s.length)throw e(t+" came empty");return s[0]!==31||s[1]!==139?s:typeof DecompressionStream>"u"?Td(s):new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async model(t){let e=await this.file(t);return new pl().register(Sv).parseAsync(e.buffer.byteLength===e.length?e.buffer:e.slice().buffer,"")}async her(){let t=await this.model("momo.glb"),e=t.parser.json.extras,n=i=>t.parser.getDependency("bufferView",i);return[t.scene,await n(e.lut),await n(e.hdr)]}async load(t){let e=this.renderer,n=()=>t!==this.run,i=this.cfg=JSON.parse(new TextDecoder().decode(await this.file("momo.json")));if(n())return;let[s,o,a]=await this.her();if(n())return;this.root=s,this.tone=await Gd(e,o);let l=new yl().parse(a),c=new En(l.data,l.width,l.height,ke,l.type);Object.assign(c,{colorSpace:Ee,minFilter:ae,magFilter:ae,flipY:!0,mapping:tr,needsUpdate:!0});let f=new hr(e),u=this.scene;u.environment=f.fromEquirectangular(c).texture,f.dispose(),c.dispose();let h=i.light,d=w=>new Wn(w[0],w[2],-w[1]),g=d(h.key.at),x=d(h.key.loc),y=x.distanceTo(g),m=h.key.size/2,v=.85;u.environmentIntensity=h.hdri_strength*.3*v,u.environmentRotation.set(0,Math.PI+(h.hdri_turn||0)*Math.PI/180,0);let S=this.key=new Ei(new Ht().setRGB(...h.key.color,Ee),h.key.power/(Math.PI*(y*y+m*m))*v);S.position.copy(x),S.target.position.copy(g),u.add(S,S.target),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:y-1.5,far:y+1.5}),S.shadow.camera.updateProjectionMatrix(),Object.assign(S.shadow,{radius:6.25,blurSamples:10,bias:-4e-4,normalBias:.003});let b=new _n;b.add(s),u.add(b),this.holder=b,El(s,i.cfg,u,{aniso:4});let M=this.face=new Tl(s,i.cfg);this.names=M.names,M.update(),this.blushOn(s);let T=this.wr=new Al({root:s,wardrobe:i.wardrobe,base:"",loader:{loadAsync:w=>this.model(w)},scene:u,look:{aniso:4}});if(T.coverLight(S,{size:1024}),s.traverse(w=>{w.isMesh&&/Legs/.test(w.material.name)&&(w.receiveShadow=!1)}),await T.wear(mo.last(Le,i.wardrobe)).catch(()=>T.wear(i.wardrobe.default)),n())return;let I=this.contact=new Ji(s),p=this.nodes=new Dl(s,I);I.dress(),p.dress(),this.springs=new Il(s,Object.fromEntries(Object.entries(i.cfg.looks.jiggle||{}).filter(([w])=>!/pectoral|glute/.test(w))),{colliders:i.cfg.looks.colliders||[],contact:null});let _=this.moves=new Nl(s,i.moves,{face:M,contact:I,seed:Math.random()*1e9|0});_.mood="none",this.box={top:0,low:0},s.updateMatrixWorld(!0);let E=s.getObjectByName("head");this.headBone=E,this.box.top=E.getWorldPosition(new Wn).y+.2,this.feet(),this.applyLook(),this.size(),this.frameNow(1,!0),this.closet=new mo(this,Le),this.watch=new ResizeObserver(()=>this.size()),this.watch.observe(this.canvas);for(let w=0;w<3;w++)this.pose(1/60,performance.now());e.shadowMap.needsUpdate=!0,e.compileAsync&&await e.compileAsync(u,this.cam).catch(()=>{}),!n()&&(this.draw(1/60),s.traverse(w=>{for(let A of Object.values(w.geometry?.morphAttributes||{}))for(let C of A)C.isBufferAttribute&&(C.array=new C.array.constructor(0))}),this.ready=!0,this.note.hidden=!0,document.getElementById("face").style.background="",Le.tell?.())}blushOn(t){let e=null;t.traverse(S=>{S.isMesh&&S.material.name==="phone_Head"&&(e=S)});let n=t.getObjectByName("l_eye"),i=t.getObjectByName("r_eye");if(this.blush={value:new jt(0,0)},!e||!n||!i)return;t.updateMatrixWorld(!0);let s=e.geometry.attributes.position,o=e.geometry.attributes.uv,a=n.getWorldPosition(new Wn),l=i.getWorldPosition(new Wn),c=new Wn,f=a.clone().add(l).multiplyScalar(.5),u=(S,b,M)=>{let T=-1,I=-1;for(let p=0;p<s.count;p++)c.fromBufferAttribute(s,p).applyMatrix4(e.matrixWorld),Math.hypot(c.x-S,c.y-b)<.004&&c.z>I&&p!==M&&(I=c.z,T=p);return T},h=(S,b)=>{let M=u(S,b),T=u(S,b-.012,M),I=u(S*.86,b,M);if(M<0||T<0||I<0)return null;let p=new jt(o.getX(M),o.getY(M));return[p,Math.hypot(o.getX(T)-p.x,o.getY(T)-p.y)/.012]},d=h(a.x*1.22,a.y-.036),g=h(l.x*1.22,l.y-.036),x=h(f.x+.001,f.y-.042);if(!d||!g||!x)return;let y=S=>S.toFixed(5),m=(S,b,M)=>`exp( - dot( ( vMapUv - vec2( ${y(S[0].x)}, ${y(S[0].y)} ) ) / vec2( ${y(S[1]*b)}, ${y(S[1]*M)} ), ( vMapUv - vec2( ${y(S[0].x)}, ${y(S[0].y)} ) ) / vec2( ${y(S[1]*b)}, ${y(S[1]*M)} ) ) )`,v=this.blush;bn(e.material,"momo-blush",S=>{S.uniforms.momoBlush=v,S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 momoBlush;`).replace("#include <map_fragment>",`#include <map_fragment>
 { float k = ( ${m(d,.022,.017)} + ${m(g,.022,.017)} ) * momoBlush.x + ${m(x,.012,.011)} * momoBlush.y; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.60, 0.62 ), clamp( k, 0.0, 1.0 ) ); }`)})}feet(){let t=new vi(1,1).rotateX(-Math.PI/2),e=this.root;this.spots=["l_foot","r_foot"].map(i=>{let s=new Te(t,new We({transparent:!0,depthWrite:!1,uniforms:{k:{value:.6}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec2 v; uniform float k; void main() { float d = 1.0 - clamp( length( v ), 0.0, 1.0 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, k * d * d * ( 3.0 - 2.0 * d ) ); }"}));return s.scale.set(.46,1,.62),s.position.y=.002,s.renderOrder=-5,this.scene.add(s),[s,e.getObjectByName(i)]}).filter(([,i])=>i);let n=new Wn;this.spots.forEach(([,i],s)=>{this.spots[s].push(i.getWorldPosition(n).y)})}feetNow(){let t=this.tmp||(this.tmp=new Wn);for(let[e,n,i]of this.spots||[])n.getWorldPosition(t),e.position.x=t.x,e.position.z=t.z+.06,e.material.uniforms.k.value=.72*Se(1-(t.y-i)/.12,.15,1)}applyLook(){let t=vo[this.look]||vo.studio;this.tone?.exposure(Math.pow(2,this.cfg?.light?.exposure||0)*t.exp*this.bright).tint(...t.tint).background(new Ht(t.bg[0]),new Ht(t.bg[1]))}frameNow(t=1/60,e=!1){this.stage.frame(this.cam,this.headBone.getWorldPosition(this.hp||(this.hp=new Wn)),this.box.top,t,e)}light(t,e){vo[t]&&(this.look=t,Le.set("kosmos.momo.look",t)),e&&(this.bright=Se(+e||1,.6,1.5),Le.set("kosmos.momo.bright",this.bright)),this.applyLook()}loop(t){if(this.raf=requestAnimationFrame(this.loop),this.hidden||document.hidden||!this.ready||this.q.level===2&&this.last&&t-this.last<30)return;let e=this.last?(t-this.last)/1e3:1/60;this.last=t;let n=Math.min(.05,e);try{this.pose(n,t),this.draw(n)}catch(i){this.fail("drawing stopped ("+(i&&i.message||i)+")");return}this.pace(e)}draw(t){this.frameNow(t),this.feetNow(),this.step++%2===0&&(this.renderer.shadowMap.needsUpdate=!0),this.tone.render(this.scene,this.cam)}pace(t){let e=this.q;if(e.done||t>.25||(e.sum+=t,++e.n<150))return;let n=e.sum/e.n*1e3;if(e.sum=e.n=0,this.ms=n,e.was&&n>e.was*.9){e.level=Math.max(0,e.level-1),e.done=!0,this.size();return}n>23&&e.level<2?(e.was=e.level===1?0:n,e.level++,this.size(),e.level===2&&(e.done=!0)):e.was=0}pose(t,e){let n=this.feel,i=this.moves;n.tick(t,e,Le.playing);let s=this.talk,o=document.body.classList.contains("quiet"),a=!!this.stage.room;s.tick(e,t,{F:n,M:i,audio:Le.playing,state:document.getElementById("face")?.dataset.state,quiet:o||a}),a&&(i.auto=!1,this.closet?.tick(e));let l={},c={jaw:0,down:0,up:0,pitch:0},f=[0,0,0],u=0,h=(F,k)=>{if(k)for(let Z in F)Z in c?c[Z]+=F[Z]*k:l[Z]=(l[Z]||0)+F[Z]*k},d=n.x,g=i.busy&&i.em.e.face.length?.35:1,x=F=>Math.min(1,.35+F);h(Kd[n.e],n.w*x(d)*g),n.from!==n.e&&h(Kd[n.from],(1-n.w)*x(d)*g);let y=n.w*(Kh[n.e]??1)+(1-n.w)*(Kh[n.from]??1),m=(F,k)=>{let Z=Hd[F];Z&&(f[1]+=Z[0]*k,f[2]+=Z[1]*k)};m(n.e,n.w*d*1.6),n.from!==n.e&&m(n.from,(1-n.w)*d*1.6);for(let F of n.acc){let k=(e-F.t0)/F.dur,Z=vv[F.name],nt=F.peak||1;if(Z){let pt=F.dur/1e3;h(Z[0],nt*g*po(k,Math.min(.45,Z[1]/pt),Math.min(.5,Z[2]/pt)))}let dt=Vd[F.name]?.(k,nt);if(dt){let pt=po(k,.1,.3);if(dt.h)for(let mt=0;mt<3;mt++)f[mt]+=dt.h[mt]*pt;u+=(dt.c||0)*pt}}let v=this.lip,S=e-this.voice.at<160,b=S?this.voice.v:0,M=Se((b-.05)*.5,0,.3),T=S?ri((this.voice.round-.5)/.45)*.85:0,I=(F,k,Z)=>F+(k-F)*(1-Math.exp(-t/Z));b>v.peak+.06?(v.rise||(v.rise=!0,v.want=Math.random()*2-1),v.peak=b):b<v.peak-.08&&(v.rise=!1,v.peak=b),v.j=I(v.j,M,M>v.j?.035:.06),v.r=I(v.r,T,.07),v.h=I(v.h,S&&this.voice.hum?1:0,.04),v.w=I(v.w,S?v.want:0,.07);let p=v.j,_=v.r,E=Se(p/.3,0,1),w=Se(p/.05,0,1),A=v.h,C=Math.max(0,v.w)*(1-_),P=Math.max(0,-v.w);for(let F in l)Mv.test(F)?l[F]*=1-.7*Se(p/.14,0,1):/^mouth(Smile|Dimple)|^momoSmile/.test(F)&&(l[F]*=1-.38*E);c.jaw*=1-w,h({jawOpen:p*(1-.35*_)*(1-A)+c.jaw,mouthLowerDown:(.03+.1*E)*w*(1-.7*_),mouthUpperUp:(.06+.16*E)*w*(1-.7*_),mouthStretch:.26*C*w,mouthFunnel:(.46*_+.1*P)*w,mouthPucker:(.5*_+.12*P)*w,mouthPress:.4*A,mouthRollLower:.22*A,mouthClose:0},1);let N=e/1e3;f[0]+=-2.2*p*y*2+(S?1.1*Math.sin(N*2.1)*E*y:0),f[1]+=1.6*Math.sin(N*1.3)*E,f[2]+=1.1*Math.sin(N*.9+1)*E,S&&(l.browInnerUp=(l.browInnerUp||0)+.16*Se((b-.5)*2,0,1)),h(s.face,1);for(let F=0;F<3;F++)f[F]+=s.head[F];if(s.state==="listening"&&h({browInnerUp:.1,browOuterUp:.08,mouthSmile:.1},Se((e-s.since)/700,0,1)),this.lids){let F=(e-this.lids.t0)/this.lids.dur;F>1?this.lids=null:h({eyeBlink:this.lids.k,cheekSquint:.3*this.lids.k},po(F,.22,.4))}if(this.touchKick){let F=this.touchKick,k=(e-F.t0)/900;if(k>1)this.touchKick=null;else{let Z=po(k,.2,.5)*F.k;f[2]+=6*F.side*Z,f[1]+=3*F.side*Z,f[0]-=5*F.up*Z}}f[0]+=c.pitch,this.H=(this.H||[0,0,0]).map((F,k)=>I(F,f[k],.09));let U={};for(let F in l)for(let k of this.keys(F))U[k]=Math.max(0,Math.min(bv[F]??1,(U[k]||0)+l[F]));let B=this.eye||(this.eye=new Wn),H=this.glance&&e<this.glance.until?this.glance:s.gaze?{x:s.gaze[0],y:s.gaze[1]}:null;i.extraFace=U,i.talk=Se(p/.08,0,1)*.8,i.shoes=this.wr.shoePose||{},i.eye=this.cam.getWorldPosition(B),i.look=[H?H.x:0,(H?H.y:0)-c.down+c.up],i.energy=(.85+.4*He[n.e][1])*(o?.6:1),i.extraTurn={neck1:this.H.map(F=>F*.25),neck2:this.H.map(F=>F*.25),head:this.H.map(F=>F*.5),spine4:[-.5*u+s.lean*.6,0,0],spine3:[s.lean*.4,0,0]},i.update(t);let D=n.body;this.blush.value.set(Se(D.blush*.75+D.flush*.4+(n.e==="shy"||n.e==="love"?.12*d:0),0,.8),Se(D.redness*.5,0,.5)),this.holder.updateMatrixWorld(!0),this.springs.update(t),this.nodes.update(t),this.face.update()}keys(t){let e=this.kn||(this.kn=new Map),n=e.get(t);return n||(n=this.names.has(t)?[t]:this.names.has(t+"Left")?[t+"Left",t+"Right"]:[],e.set(t,n),n.length||console.warn("Momo: no face key",t)),n}};Le.momo3d||(Le.momo3d=new tu);var E1=Le.momo3d;export{E1 as default};
