var nf=0,wc=1,sf=2;var $r=1,rf=2,Xi=3,ti=0,ln=1,cn=2,ei=0,tr=1,Jr=2,Tc=3,Ec=4,of=5;var fs=100,af=101,lf=102,cf=103,hf=104,uf=200,ff=201,df=202,pf=203,Ac=204,Rc=205,mf=206,gf=207,yf=208,xf=209,_f=210,vf=211,Mf=212,bf=213,Sf=214,Qo=0,ta=1,ea=2,Bs=3,na=4,ia=5,sa=6,ra=7,Cc=0,wf=1,Tf=2,vn=0,Ic=1,Pc=2,Lc=3,Nc=4,Dc=5,Uc=6,Fc=7,fc="attached",Ef="detached",Oc=300,qi=301,ds=302,er=303,Sa=304,Qr=306,Tn=1e3,Oe=1001,Hi=1002,Le=1003,wa=1004;var ps=1005;var ae=1006,nr=1007;var dn=1008;var pn=1009,Bc=1010,kc=1011,ir=1012,Ta=1013,Vn=1014,qe=1015,ke=1016,Ea=1017,Aa=1018,sr=1020,zc=35902,Vc=35899,Hc=1021,Gc=1022,ze=1023,jn=1026,Yi=1027,Ra=1028,Ca=1029,Ki=1030,Ia=1031;var Pa=1033,to=33776,eo=33777,no=33778,io=33779,La=35840,Na=35841,Da=35842,Ua=35843,Fa=36196,Oa=37492,Ba=37496,ka=37488,za=37489,so=37490,Va=37491,rr=37808,Ha=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Ka=37815,ja=37816,Za=37817,$a=37818,Ja=37819,Qa=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,ro=36285,ol=36286;var rs=2300,os=2301,Zo=2302,dc=2303,pc=2400,mc=2401,gc=2402,Af=2500;var Wc=0,oo=1,or=2,Rf=3200;var al=0,Cf=1,Ri="",Pe="srgb",Re="srgb-linear",Cr="linear",pe="srgb";var $o=7680;var If=519,Pf=512,Lf=513,Nf=514,ll=515,Df=516,Uf=517,cl=518,Ff=519,Xc=35044;var qc="300 es",On=2e3,ks=2001;function lp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function cp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Of(){let r=zs("canvas");return r.style.display="block",r}var _u={},Vs=null;function Ir(...r){let t="THREE."+r.shift();Vs?Vs("log",t,...r):console.log(t,...r)}function Bf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=Bf(r);let t="THREE."+r.shift();if(Vs)Vs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=Bf(r);let t="THREE."+r.shift();if(Vs)Vs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ss(...r){let t=r.join(" ");t in _u||(_u[t]=!0,Wt(...r))}function kf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var zf={[Qo]:ta,[ea]:sa,[na]:ra,[Bs]:ia,[ta]:Qo,[sa]:ea,[ra]:na,[ia]:Bs},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,Ar=Math.PI/180,as=180/Math.PI;function Bn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function Yc(r,t){return(r%t+t)%t}function hp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function up(r,t,e){return r!==t?(e-r)/(t-r):0}function Rr(r,t,e){return(1-e)*r+e*t}function fp(r,t,e,n){return Rr(r,t,1-Math.exp(-e*n))}function dp(r,t=1){return t-Math.abs(Yc(r,t*2)-t)}function pp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function mp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function gp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function yp(r,t){return r+Math.random()*(t-r)}function xp(r){return r*(.5-Math.random())}function _p(r){r!==void 0&&(vu=r);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(r){return r*Ar}function Mp(r){return r*as}function bp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Sp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Tp(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),f=o((t+n)/2),u=s((t-n)/2),h=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*f,l*u,l*h,a*c);break;case"YZY":r.set(l*h,a*f,l*u,a*c);break;case"ZXZ":r.set(l*u,l*h,a*f,a*c);break;case"XZX":r.set(a*f,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*f,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*f,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ye(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ar={DEG2RAD:Ar,RAD2DEG:as,generateUUID:Bn,clamp:se,euclideanModulo:Yc,mapLinear:hp,inverseLerp:up,lerp:Rr,damp:fp,pingpong:dp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:yp,randFloatSpread:xp,seededRandom:_p,degToRad:vp,radToDeg:Mp,isPowerOfTwo:bp,ceilPowerOfTwo:Sp,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Tp,normalize:ye,denormalize:Fn},Jt=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==g){let y=l*h+c*d+f*g+u*x;y<0&&(h=-h,d=-d,g=-g,x=-x,y=-y);let m=1-a;if(y<.9995){let b=Math.acos(y),S=Math.sin(b);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S,l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a}else{l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a;let b=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=b,c*=b,f*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-a*d,t[e+2]=c*g+f*d+a*h-l*u,t[e+3]=f*g-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(s/2),h=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-s*l,this._y=i*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=i+l*u+s*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new Z,Mu=new me,Qt=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],x=i[0],y=i[3],m=i[6],b=i[1],S=i[4],v=i[7],M=i[2],T=i[5],C=i[8];return s[0]=o*x+a*b+l*M,s[3]=o*y+a*S+l*T,s[6]=o*m+a*v+l*C,s[1]=c*x+f*b+u*M,s[4]=c*y+f*S+u*T,s[7]=c*m+f*v+u*C,s[2]=h*x+d*b+g*M,s[5]=h*y+d*S+g*T,s[8]=h*m+d*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*s*f+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,g=e*u+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Qt,bu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let r={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Re]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),r}var ie=Ep();function yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Os(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=zs("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wl(i[o].image)):s.push(Wl(i[o]))}else s=Wl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?oa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Rp=0,Xl=new Z,Be=class r extends Zn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Oe,i=Oe,s=ae,o=dn,a=ze,l=pn,c=r.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Bn(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Oe:t.x=t.x<0?0:1;break;case Hi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Oe:t.y=t.y<0?0:1;break;case Hi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Oc;Be.DEFAULT_ANISOTROPY=1;var le=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],x=l[2],y=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-y)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+y)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,M=(m+1)/2,T=(f+h)/4,C=(u+x)/4,p=(g+y)/4;return S>v&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=C/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=p/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=C/s,i=p/s),this.set(n,i,s,e),this}let b=Math.sqrt((y-g)*(y-g)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(y-g)/b,this.y=(u-x)/b,this.z=(h-f)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Be(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gs=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y)}set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-h*u,e[8]=g*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=o*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Ip)}lookAt(t,e,n){let i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ui.crossVectors(n,gn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ui.crossVectors(n,gn)),Ui.normalize(),To.crossVectors(gn,Ui),i[0]=Ui.x,i[4]=To.x,i[8]=gn.x,i[1]=Ui.y,i[5]=To.y,i[9]=gn.y,i[2]=Ui.z,i[6]=To.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],x=n[6],y=n[10],m=n[14],b=n[3],S=n[7],v=n[11],M=n[15],T=i[0],C=i[4],p=i[8],_=i[12],A=i[1],E=i[5],R=i[9],I=i[13],P=i[2],D=i[6],U=i[10],k=i[14],K=i[3],O=i[7],G=i[11],V=i[15];return s[0]=o*T+a*A+l*P+c*K,s[4]=o*C+a*E+l*D+c*O,s[8]=o*p+a*R+l*U+c*G,s[12]=o*_+a*I+l*k+c*V,s[1]=f*T+u*A+h*P+d*K,s[5]=f*C+u*E+h*D+d*O,s[9]=f*p+u*R+h*U+d*G,s[13]=f*_+u*I+h*k+d*V,s[2]=g*T+x*A+y*P+m*K,s[6]=g*C+x*E+y*D+m*O,s[10]=g*p+x*R+y*U+m*G,s[14]=g*_+x*I+y*k+m*V,s[3]=b*T+S*A+v*P+M*K,s[7]=b*C+S*E+v*D+M*O,s[11]=b*p+S*R+v*U+M*G,s[15]=b*_+S*I+v*k+M*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],x=t[7],y=t[11],m=t[15],b=l*d-c*h,S=a*d-c*u,v=a*h-l*u,M=o*d-c*f,T=o*h-l*f,C=o*u-a*f;return e*(x*b-y*S+m*v)-n*(g*b-y*M+m*T)+i*(g*S-x*M+m*C)-s*(g*v-x*T+y*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(s*f-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],x=t[13],y=t[14],m=t[15],b=e*a-n*o,S=e*l-i*o,v=e*c-s*o,M=n*l-i*a,T=n*c-s*a,C=i*c-s*l,p=f*x-u*g,_=f*y-h*g,A=f*m-d*g,E=u*y-h*x,R=u*m-d*x,I=h*m-d*y,P=b*I-S*R+v*E+M*A-T*_+C*p;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*I-l*R+c*E)*D,t[1]=(i*R-n*I-s*E)*D,t[2]=(x*C-y*T+m*M)*D,t[3]=(h*T-u*C-d*M)*D,t[4]=(l*A-o*I-c*_)*D,t[5]=(e*I-i*A+s*_)*D,t[6]=(y*v-g*C-m*S)*D,t[7]=(f*C-h*v+d*S)*D,t[8]=(o*R-a*A+c*p)*D,t[9]=(n*A-e*R-s*p)*D,t[10]=(g*T-x*v+m*b)*D,t[11]=(u*v-f*T-d*b)*D,t[12]=(a*_-o*E-l*p)*D,t[13]=(e*E-n*_+i*p)*D,t[14]=(x*S-g*M-y*b)*D,t[15]=(f*M-u*S+h*b)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,g=s*u,x=o*f,y=o*u,m=a*u,b=l*c,S=l*f,v=l*u,M=n.x,T=n.y,C=n.z;return i[0]=(1-(x+m))*M,i[1]=(d+v)*M,i[2]=(g-S)*M,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(h+m))*T,i[6]=(y+b)*T,i[7]=0,i[8]=(g+S)*C,i[9]=(y-b)*C,i[10]=(1-(h+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(i[0],i[1],i[2]).length(),a=ws.set(i[4],i[5],i[6]).length(),l=ws.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ln.copy(this);let c=1/o,f=1/a,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=On,l=!1){let c=this.elements,f=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ks)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=On,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===On)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ks)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new Z,Ln=new Yt,Cp=new Z(0,0,0),Ip=new Z(1,1,1),Ui=new Z,To=new Z,gn=new Z,wu=new Yt,Tu=new me,an=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,Eu=new Z,Ts=new me,hi=new Yt,Eo=new Z,_r=new Z,Lp=new Z,Np=new me,Au=new Z(1,0,0),Ru=new Z(0,1,0),Cu=new Z(0,0,1),Iu={type:"added"},Dp={type:"removed"},Es={type:"childadded",child:null},ql={type:"childremoved",child:null},Ee=class r extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Z,e=new an,n=new me,i=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_r,Eo,this.up):hi.lookAt(Eo,_r,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(hi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Es.child=t,this.dispatchEvent(Es),Es.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ee.DEFAULT_UP=new Z(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let y=e.getJointPose(x,n),m=this._getHandJoint(c,x);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Yl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Yc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Yl(o,s,t+1/3),this.g=Yl(o,s,t),this.b=Yl(o,s,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ie.workingToColorSpace(Ze.copy(this),t),Math.round(se(Ze.r*255,0,255))*65536+Math.round(se(Ze.g*255,0,255))*256+Math.round(se(Ze.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Pe){ie.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Ao);let n=Rr(Fi.h,Ao.h,e),i=Rr(Fi.s,Ao.s,e),s=Rr(Fi.l,Ao.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Xt;Xt.NAMES=Vf;var ls=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new Z,ui=new Z,Kl=new Z,fi=new Z,As=new Z,Rs=new Z,Pu=new Z,jl=new Z,Zl=new Z,$l=new Z,Jl=new le,Ql=new le,tc=new le,Vi=class r{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Nn.subVectors(i,e),ui.subVectors(n,e),Kl.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ui),l=Nn.dot(Kl),c=ui.dot(ui),f=ui.dot(Kl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),Jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jl,s.x),o.addScaledVector(Ql,s.y),o.addScaledVector(tc,s.z),o}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),ui.subVectors(t,e),Nn.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Nn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;As.subVectors(i,n),Rs.subVectors(s,n),jl.subVectors(t,n);let l=As.dot(jl),c=Rs.dot(jl);if(l<=0&&c<=0)return e.copy(n);Zl.subVectors(t,i);let f=As.dot(Zl),u=Rs.dot(Zl);if(f>=0&&u<=f)return e.copy(i);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(As,o);$l.subVectors(t,s);let d=As.dot($l),g=Rs.dot($l);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Rs,a);let y=f*g-d*u;if(y<=0&&u-f>=0&&d-g>=0)return Pu.subVectors(s,i),a=(u-f)/(u-f+(d-g)),e.copy(i).addScaledVector(Pu,a);let m=1/(y+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Co.subVectors(this.max,vr),Cs.subVectors(t.a,vr),Is.subVectors(t.b,vr),Ps.subVectors(t.c,vr),Oi.subVectors(Is,Cs),Bi.subVectors(Ps,Is),ts.subVectors(Cs,Ps);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ts.z,ts.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ts.z,0,-ts.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ts.y,ts.x,0];return!ec(e,Cs,Is,Ps,Co)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,Cs,Is,Ps,Co))?!1:(Io.crossVectors(Oi,Bi),e=[Io.x,Io.y,Io.z],ec(e,Cs,Is,Ps,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Dn=new Z,Ro=new _n,Cs=new Z,Is=new Z,Ps=new Z,Oi=new Z,Bi=new Z,ts=new Z,vr=new Z,Co=new Z,Io=new Z,es=new Z;function ec(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){es.fromArray(r,s);let a=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),f=n.dot(es);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var gi=Fp();function Fp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Op(r){Math.abs(r)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),r=se(r,-65504,65504),gi.floatView[0]=r;let t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function Bp(r){let t=r>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(r&1023)]+gi.exponentTable[t],gi.floatView[0]}var $n=class{static toHalfFloat(t){return Op(t)}static fromHalfFloat(t){return Bp(t)}},Ue=new Z,Po=new Jt,kp=0,_e=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Nr=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},zp=new _n,Mr=new Z,nc=new Z,hn=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(nc)),this.expandByPoint(Mr.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,wn=new Yt,ic=new Ee,Ls=new Z,yn=new _n,br=new _n,Ge=new Z,Je=class r extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?Dr:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,br.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,br.max),yn.expandByPoint(Ge)):(yn.expandByPoint(br.min),yn.expandByPoint(br.max))}yn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ge.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Ge.add(Ls)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let p=0;p<n.count;p++)a[p]=new Z,l[p]=new Z;let c=new Z,f=new Z,u=new Z,h=new Jt,d=new Jt,g=new Jt,x=new Z,y=new Z;function m(p,_,A){c.fromBufferAttribute(n,p),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),h.fromBufferAttribute(s,p),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,A),f.sub(c),u.sub(c),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),y.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(E),a[p].add(x),a[_].add(x),a[A].add(x),l[p].add(y),l[_].add(y),l[A].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let p=0,_=b.length;p<_;++p){let A=b[p],E=A.start,R=A.count;for(let I=E,P=E+R;I<P;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new Z,v=new Z,M=new Z,T=new Z;function C(p){M.fromBufferAttribute(i,p),T.copy(M);let _=a[p];S.copy(_),S.sub(M.multiplyScalar(M.dot(_))).normalize(),v.crossVectors(T,_);let E=v.dot(l[p])<0?-1:1;o.setXYZW(p,S.x,S.y,S.z,E)}for(let p=0,_=b.length;p<_;++p){let A=b[p],E=A.start,R=A.count;for(let I=E,P=E+R;I<P;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,f=new Z,u=new Z;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),y=t.getX(h+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,g=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let m=0;m<f;m++)h[g++]=c[d++]}return new _e(h,f,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let s=t.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},rn=new Z,qs=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sc=new Z,Hp=new Z,Gp=new Qt,Un=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sc.subVectors(n,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(sc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),i=this.coplanarPoint(sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wp=0,un=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=tr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new Z,rc=new Z,Lo=new Z,No=new Z,xi=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rc.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),No.copy(this.origin).sub(rc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=No.dot(this.direction),l=-No.dot(Lo),c=No.lengthSq(),f=Math.abs(1-o*o),u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=s*f,u>=0)if(h>=-g)if(h<=g){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rc).addScaledVector(Lo,h),d}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,y=e.z-o.z,m=n.x-o.x,b=n.y-o.y,S=n.z-o.z,v=Math.abs(l),M=Math.abs(c),T=Math.abs(f),C,p,_,A,E,R,I,P,D,U,k,K;if(v>=M&&v>=T?(_=l,R=u,D=g,K=m,l>=0?(C=c,p=f,A=h,E=d,I=x,P=y,U=b,k=S):(C=f,p=c,A=d,E=h,I=y,P=x,U=S,k=b)):M>=T?(_=c,R=h,D=x,K=b,c>=0?(C=f,p=l,A=d,E=u,I=y,P=g,U=S,k=m):(C=l,p=f,A=u,E=d,I=g,P=y,U=m,k=S)):(_=f,R=d,D=y,K=S,f>=0?(C=l,p=c,A=u,E=h,I=g,P=x,U=m,k=b):(C=c,p=l,A=h,E=u,I=x,P=g,U=b,k=m)),_===0)return null;let O=C/_,G=p/_,V=1/_,rt=A-O*R,lt=E-G*R,Mt=I-O*D,Tt=P-G*D,Rt=U-O*K,tt=k-G*K,$=Rt*Tt-tt*Mt,gt=rt*tt-lt*Rt,St=Mt*lt-Tt*rt;if(i){if($<0||gt<0||St<0)return null}else if(($<0||gt<0||St<0)&&($>0||gt>0||St>0))return null;let At=$+gt+St;if(At===0)return null;let it=V*($*R+gt*D+St*K);return(At>0?it<0:it>0)?null:this.at(it/At,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lu=new Yt,ns=new xi,Do=new hn,Nu=new Z,Uo=new Z,Fo=new Z,Oo=new Z,oc=new Z,Bo=new Z,Du=new Z,ko=new Z,Ae=class extends Ee{constructor(t=new Je,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(oc.fromBufferAttribute(u,t),o?Bo.addScaledVector(oc,f):Bo.addScaledVector(oc.sub(e),f))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),ns.copy(t.ray).recast(t.near),!(Do.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Do,Nu)===null||ns.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Lu.copy(s).invert(),ns.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],b=Math.max(y.start,d.start),S=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let v=b,M=S;v<M;v+=3){let T=a.getX(v),C=a.getX(v+1),p=a.getX(v+2);i=zo(this,m,t,n,c,f,u,T,C,p),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let b=a.getX(y),S=a.getX(y+1),v=a.getX(y+2);i=zo(this,o,t,n,c,f,u,b,S,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],b=Math.max(y.start,d.start),S=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let v=b,M=S;v<M;v+=3){let T=v,C=v+1,p=v+2;i=zo(this,m,t,n,c,f,u,T,C,p),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let b=y,S=y+1,v=y+2;i=zo(this,o,t,n,c,f,u,b,S,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function Xp(r,t,e,n,i,s,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ti,a),l===null)return null;ko.copy(a),ko.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:r}}function zo(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Uo),r.getVertexPosition(l,Fo),r.getVertexPosition(c,Oo);let f=Xp(r,t,e,n,Uo,Fo,Oo,Du);if(f){let u=new Z;Vi.getBarycoord(Du,Uo,Fo,Oo,u),i&&(f.uv=Vi.getInterpolatedAttribute(i,a,l,c,u,new Jt)),s&&(f.uv1=Vi.getInterpolatedAttribute(s,a,l,c,u,new Jt)),o&&(f.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new Z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Z,materialIndex:0};Vi.getNormal(Uo,Fo,Oo,h.normal),f.face=h,f.barycoord=u}return f}var Sr=new le,Uu=new le,Fu=new le,qp=new le,Ou=new Yt,Vo=new Z,ac=new hn,Bu=new Yt,lc=new xi,Ur=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),t.ray.intersectsSphere(ac)!==!1&&(Bu.copy(i).invert(),lc.copy(t.ray).applyMatrix4(Bu),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Uu.fromBufferAttribute(i.attributes.skinIndex,t),Fu.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Sr.copy(e),e.set(0,0,0,0)):(Sr.set(...e,1),e.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Fu.getComponent(s);if(o!==0){let a=Uu.getComponent(s);Ou.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qp.copy(Sr).applyMatrix4(Ou),o)}}return e.isVector4&&(e.w=Sr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends Be{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Le,f=Le,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new Yt,Yp=new Yt,cs=class r{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Yp;ku.multiplyMatrices(a,e[s]),ku.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new En(e,t,t,ze,qe);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(Wt("Skeleton: No bone found with UUID:",s),o=new Ys),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},_i=class extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Yt,zu=new Yt,Ho=[],Vu=new _n,Kp=new Yt,wr=new Ae,Tr=new hn,Fr=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Vu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Tr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ns),zu.multiplyMatrices(n,Ns),wr.matrixWorld=zu,wr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=s,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Ra,qe));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new hn,jp=new Jt(.5,.5),Go=new Z,Ks=class{constructor(t=new Un,e=new Un,n=new Un,i=new Un,s=new Un,o=new Un){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],g=s[8],x=s[9],y=s[10],m=s[11],b=s[12],S=s[13],v=s[14],M=s[15];if(i[0].setComponents(c-o,d-f,m-g,M-b).normalize(),i[1].setComponents(c+o,d+f,m+g,M+b).normalize(),i[2].setComponents(c+a,d+u,m+x,M+S).normalize(),i[3].setComponents(c-a,d-u,m-x,M-S).normalize(),n)i[4].setComponents(l,h,y,v).normalize(),i[5].setComponents(c-l,d-h,m-y,M-v).normalize();else if(i[4].setComponents(c-l,d-h,m-y,M-v).normalize(),e===On)i[5].setComponents(c+l,d+h,m+y,M+v).normalize();else if(e===ks)i[5].setComponents(l,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=jp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Go.x=i.normal.x>0?t.max.x:t.min.x,Go.y=i.normal.y>0?t.max.y:t.min.y,Go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new Z,ca=new Z,Hu=new Yt,Er=new xi,Wo=new hn,cc=new Z,Gu=new Z,hs=class extends Ee{constructor(t=new Je,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)la.fromBufferAttribute(e,i-1),ca.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=la.distanceTo(ca);t.setAttribute("lineDistance",new on(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;Hu.copy(i).invert(),Er.copy(t.ray).applyMatrix4(Hu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=f.getX(x),b=f.getX(x+1),S=Xo(this,t,Er,l,m,b,x);S&&e.push(S)}if(this.isLineLoop){let x=f.getX(g-1),y=f.getX(d),m=Xo(this,t,Er,l,x,y,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=Xo(this,t,Er,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Xo(this,t,Er,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xo(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(la.fromBufferAttribute(a,i),ca.fromBufferAttribute(a,s),e.distanceSqToSegment(la,ca,cc,Gu)>n)return;cc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:Gu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Wu=new Z,Xu=new Z,Or=class extends hs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Wu.fromBufferAttribute(e,i),Xu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wu.distanceTo(Xu);t.setAttribute("lineDistance",new on(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Br=class extends hs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zs=class extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new Yt,yc=new xi,qo=new hn,Yo=new Z,kr=class extends Ee{constructor(t=new Je,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=s,t.ray.intersectsSphere(qo)===!1)return;qu.copy(i).invert(),yc.copy(t.ray).applyMatrix4(qu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,x=d;g<x;g++){let y=c.getX(g);Yo.fromBufferAttribute(u,y),Yu(Yo,y,l,i,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,x=d;g<x;g++)Yo.fromBufferAttribute(u,g),Yu(Yo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yu(r,t,e,n,i,s,o){let a=yc.distanceSqToPoint(r);if(a<e){let l=new Z;yc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zr=class extends Be{constructor(t,e,n,i,s,o,a,l,c,f,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var Vr=class extends Be{constructor(t=[],e=qi,n,i,s,o,a,l,c,f){super(t,e,n,i,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gi=class extends Be{constructor(t,e,n=Vn,i,s,o,a=Le,l=Le,c,f=jn,u=1){if(f!==jn&&f!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Gi{constructor(t,e=Vn,n=qi,i,s,o=Le,a=Le,l,c=jn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$s=class r extends Je{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(u,2));function g(x,y,m,b,S,v,M,T,C,p,_){let A=v/C,E=M/p,R=v/2,I=M/2,P=T/2,D=C+1,U=p+1,k=0,K=0,O=new Z;for(let G=0;G<U;G++){let V=G*E-I;for(let rt=0;rt<D;rt++){let lt=rt*A-R;O[x]=lt*b,O[y]=V*S,O[m]=P,c.push(O.x,O.y,O.z),O[x]=0,O[y]=0,O[m]=T>0?1:-1,f.push(O.x,O.y,O.z),u.push(rt/C),u.push(1-G/p),k+=1}}for(let G=0;G<p;G++)for(let V=0;V<C;V++){let rt=h+V+D*G,lt=h+V+D*(G+1),Mt=h+(V+1)+D*(G+1),Tt=h+(V+1)+D*G;l.push(rt,lt,Tt),l.push(lt,Mt,Tt),K+=6}a.addGroup(d,K,_),d+=K,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class r extends Je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=t/a,h=e/l,d=[],g=[],x=[],y=[];for(let m=0;m<f;m++){let b=m*h-o;for(let S=0;S<c;S++){let v=S*u-s;g.push(v,-b,0),x.push(0,0,1),y.push(S/a),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let S=b+c*m,v=b+c*(m+1),M=b+1+c*(m+1),T=b+1+c*m;d.push(S,v,T),d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function ms(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Ku(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ku(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(r){let t={};for(let e=0;e<r.length;e++){let n=ms(r[e]);for(let i in n)t[i]=n[i]}return t}function Ku(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Zp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Kc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Hf={clone:ms,merge:Qe},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends Mi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fa=class extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Jo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Qp(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ju(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function tm(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Jn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Jn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:s=t,a=2*e-n;break;case gc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:o=t,l=2*n-e;break;case gc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,y=x*g,m=-h*y+2*h*x-h*g,b=(1+h)*y+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-d)*y+(1.5+d)*x+.5*g,v=d*y-d*x;for(let M=0;M!==a;++M)s[M]=m*o[f+M]+b*o[c+M]+S*o[l+M]+v*o[u+M];return s}},ma=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},ga=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Jn{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-e)/(i-e),x=1-g;for(let y=0;y!==a;++y)s[y]=o[c+y]*x+o[l+y]*g;return s}let h=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],y=o[l+g],m=d*h+g*2,b=u[m],S=u[m+1],v=t*h+g*2,M=f[v],T=f[v+1],C=nm(n,e,b,M,i);s[g]=Gf(C,x,S,T,y)}return s}};function Gf(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function em(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function nm(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Gf(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=em(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Jo(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rs:e=this.InterpolantFactoryMethodDiscrete;break;case os:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return os;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Jo(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&cp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zo,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[h+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Jo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zu(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=os;var bi=class extends fn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=rs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Gr.prototype.ValueTypeName="color";var Si=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Si.prototype.ValueTypeName="number";var xa=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)me.slerpFlat(s,0,o,c-a,o,c,l);return s}},wi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=rs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Wi.prototype.ValueTypeName="vector";var Wr=class{constructor(t="",e=-1,n=[],i=Af){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(sm(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let f=Qp(l);l=ju(l,1,f),c=ju(c,1,f),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(s);if(f&&f.length>1){let u=f[1],h=i[u];h||(i[u]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function im(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Gr;case"quaternion":return wi;case"bool":case"boolean":return bi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function sm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=im(r.type);if(r.times===void 0){let n=[],i=[];tm(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),Jo(r.settings)&&(e.settings={inTangents:zi(r.settings.inTangents,Float32Array),outTangents:zi(r.settings.outTangents,Float32Array)}),e}var Kn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&($u(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!$u(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function $u(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _a=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new _a,zn=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},xc=class extends Error{constructor(t,e){super(t),this.response=e}},us=class extends zn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Kn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(mi[t]!==void 0){mi[t].push({onLoad:e,onProgress:n,onError:i});return}mi[t]=[],mi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=mi[t],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,y=new ReadableStream({start(m){b();function b(){u.read().then(({done:S,value:v})=>{if(S)m.close();else{x+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,C=f.length;T<C;T++){let p=f[T];p.onProgress&&p.onProgress(M)}m.enqueue(v),b()}},S=>{m.error(S)})}}});return new Response(y)}else throw new xc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(`file:${t}`,c);let f=mi[t];delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=mi[t];if(f===void 0)throw this.manager.itemError(t),c;delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ds=new WeakMap,va=class extends zn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Ds.get(o);u===void 0&&(u=[],Ds.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=zs("img");function l(){f(),e&&e(this);let u=Ds.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Ds.delete(this),s.manager.itemEnd(t)}function c(u){f(),i&&i(u),Kn.remove(`image:${t}`);let h=Ds.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(u)}Ds.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Xr=class extends zn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new En,a=new us(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(f){i!==void 0?i(f):Zt(f);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new En;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Oe,t.wrapT=e.wrapT!==void 0?e.wrapT:Oe,t.magFilter=e.magFilter!==void 0?e.magFilter:ae,t.minFilter=e.minFilter!==void 0?e.minFilter:ae,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=dn),e.mipmapCount===1&&(t.minFilter=ae),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},qr=class extends zn{constructor(t){super(t)}load(t,e,n,i){let s=new Be,o=new va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Js=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var hc=new Yt,Ju=new Z,Qu=new Z,Qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new Z,jo=new me,Yn=new Z,Yr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,jo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ko,jo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new Z,tf=new Jt,ef=new Jt,Fe=class extends Yr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_c=class extends Qs{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=as*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Kr=class extends Js{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _c}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},vc=class extends Qs{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends Js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qn=class extends Yr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends Qs{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var uc=new WeakMap,Zr=class extends zn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Wt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Wt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{uc.has(o)===!0?(i&&i(uc.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),uc.set(l,c),Kn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Kn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=-90,Fs=1,Ma=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(Us,Fs,t,e);i.layers=this.layers,this.add(i);let s=new Fe(Us,Fs,t,e);s.layers=this.layers,this.add(s);let o=new Fe(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jc="\\[\\]\\.:\\/",rm=new RegExp("["+jc+"]","g"),Zc="[^"+jc+"]",om="[^"+jc.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",Zc),lm=/(WCOD+)?/.source.replace("WCOD",om),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),um=new RegExp("^"+am+lm+cm+hm+"$"),fm=["material","materials","bones","map"],bc=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);fm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=bc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Sc=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function $c(r,t,e,n){let i=dm(n);switch(e){case Hc:return r*t;case Ra:return r*t/i.components*i.byteLength;case Ca:return r*t/i.components*i.byteLength;case Ki:return r*t*2/i.components*i.byteLength;case Ia:return r*t*2/i.components*i.byteLength;case Gc:return r*t*3/i.components*i.byteLength;case ze:return r*t*4/i.components*i.byteLength;case Pa:return r*t*4/i.components*i.byteLength;case to:case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Na:case Ua:return Math.max(r,16)*Math.max(t,8)/4;case La:case Da:return Math.max(r,8)*Math.max(t,8)/2;case Fa:case Oa:case ka:case za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ba:case so:case Va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(r/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ro:case ol:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(r){switch(r){case pn:case Bc:return{byteLength:1,components:1};case ir:case kc:case ke:return{byteLength:2,components:1};case Ea:case Aa:return{byteLength:2,components:4};case Vn:case Ta:case qe:return{byteLength:4,components:1};case zc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function fd(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function mm(r){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,p0=`uniform sampler2D dfgLUT;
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:gm,alphahash_pars_fragment:ym,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:vm,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Sm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:km,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Km,envmap_common_pars_fragment:jm,envmap_pars_fragment:Zm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:l0,envmap_vertex:Jm,fog_vertex:Qm,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:f0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:y0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:E0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:N0,normal_fragment_begin:D0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:K0,dithering_pars_fragment:j0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:yg,backgroundCube_vert:xg,backgroundCube_frag:_g,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distance_vert:wg,distance_frag:Tg,equirect_vert:Eg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ng,meshmatcap_vert:Dg,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:kg,meshphysical_vert:zg,meshphysical_frag:Vg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:jg},Nt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Z},probesMax:{value:new Z},probesResolution:{value:new Z}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ii={basic:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Qe([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Qe([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Qe([Nt.points,Nt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Qe([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Qe([Nt.common,Nt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Qe([Nt.sprite,Nt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Qe([Nt.common,Nt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Qe([Nt.lights,Nt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:Qe([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var hl={r:0,b:0,g:0},Zg=new Yt,dd=new Qt;dd.set(-1,0,0,0,1,0,0,0,1);function $g(r,t,e,n,i,s){let o=new Xt(0),a=i===!0?0:1,l,c,f=null,u=0,h=null;function d(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let v=b.backgroundBlurriness>0;S=t.get(S,v)}return S}function g(b){let S=!1,v=d(b);v===null?y(o,a):v&&v.isColor&&(y(v,1),S=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(b,S){let v=d(S);v&&(v.isCubeTexture||v.mapping===Qr)?(c===void 0&&(c=new Ae(new $s(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,(f!==v||u!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new vi(2,2),new We({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,S){b.getRGB(hl,Kc(r)),e.buffers.color.setClear(hl.r,hl.g,hl.b,S,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:g,addToRenderList:x,dispose:m}}function Jg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(E,R,I,P,D){let U=!1,k=u(E,P,I,R);s!==k&&(s=k,c(s.object)),U=d(E,P,I,D),U&&g(E,P,I,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(E,R,I,P),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function f(E){return r.deleteVertexArray(E)}function u(E,R,I,P){let D=P.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let k=E.isInstancedMesh===!0?E.id:0,K=U[k];K===void 0&&(K={},U[k]=K);let O=K[I.id];O===void 0&&(O={},K[I.id]=O);let G=O[D];return G===void 0&&(G=h(l()),O[D]=G),G}function h(E){let R=[],I=[],P=[];for(let D=0;D<e;D++)R[D]=0,I[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:P,object:E,attributes:{},index:null}}function d(E,R,I,P){let D=s.attributes,U=R.attributes,k=0,K=I.getAttributes();for(let O in K)if(K[O].location>=0){let V=D[O],rt=U[O];if(rt===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(rt=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(rt=E.instanceColor)),V===void 0||V.attribute!==rt||rt&&V.data!==rt.data)return!0;k++}return s.attributesNum!==k||s.index!==P}function g(E,R,I,P){let D={},U=R.attributes,k=0,K=I.getAttributes();for(let O in K)if(K[O].location>=0){let V=U[O];V===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(V=E.instanceColor));let rt={};rt.attribute=V,V&&V.data&&(rt.data=V.data),D[O]=rt,k++}s.attributes=D,s.attributesNum=k,s.index=P}function x(){let E=s.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function y(E){m(E,0)}function m(E,R){let I=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;I[E]=1,P[E]===0&&(r.enableVertexAttribArray(E),P[E]=1),D[E]!==R&&(r.vertexAttribDivisor(E,R),D[E]=R)}function b(){let E=s.newAttributes,R=s.enabledAttributes;for(let I=0,P=R.length;I<P;I++)R[I]!==E[I]&&(r.disableVertexAttribArray(I),R[I]=0)}function S(E,R,I,P,D,U,k){k===!0?r.vertexAttribIPointer(E,R,I,D,U):r.vertexAttribPointer(E,R,I,P,D,U)}function v(E,R,I,P){x();let D=P.attributes,U=I.getAttributes(),k=R.defaultAttributeValues;for(let K in U){let O=U[K];if(O.location>=0){let G=D[K];if(G===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),G!==void 0){let V=G.normalized,rt=G.itemSize,lt=t.get(G);if(lt===void 0)continue;let Mt=lt.buffer,Tt=lt.type,Rt=lt.bytesPerElement,tt=Tt===r.INT||Tt===r.UNSIGNED_INT||G.gpuType===Ta;if(G.isInterleavedBufferAttribute){let $=G.data,gt=$.stride,St=G.offset;if($.isInstancedInterleavedBuffer){for(let At=0;At<O.locationSize;At++)m(O.location+At,$.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let At=0;At<O.locationSize;At++)y(O.location+At);r.bindBuffer(r.ARRAY_BUFFER,Mt);for(let At=0;At<O.locationSize;At++)S(O.location+At,rt/O.locationSize,Tt,V,gt*Rt,(St+rt/O.locationSize*At)*Rt,tt)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)m(O.location+$,G.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<O.locationSize;$++)y(O.location+$);r.bindBuffer(r.ARRAY_BUFFER,Mt);for(let $=0;$<O.locationSize;$++)S(O.location+$,rt/O.locationSize,Tt,V,rt*Rt,rt/O.locationSize*$*Rt,tt)}}else if(k!==void 0){let V=k[K];if(V!==void 0)switch(V.length){case 2:r.vertexAttrib2fv(O.location,V);break;case 3:r.vertexAttrib3fv(O.location,V);break;case 4:r.vertexAttrib4fv(O.location,V);break;default:r.vertexAttrib1fv(O.location,V)}}}}b()}function M(){_();for(let E in n){let R=n[E];for(let I in R){let P=R[I];for(let D in P){let U=P[D];for(let k in U)f(U[k].object),delete U[k];delete P[D]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let I in R){let P=R[I];for(let D in P){let U=P[D];for(let k in U)f(U[k].object),delete U[k];delete P[D]}}delete n[E.id]}function C(E){for(let R in n){let I=n[R];for(let P in I){let D=I[P];if(D[E.id]===void 0)continue;let U=D[E.id];for(let k in U)f(U[k].object),delete U[k];delete D[E.id]}}}function p(E){for(let R in n){let I=n[R],P=E.isInstancedMesh===!0?E.id:0,D=I[P];if(D!==void 0){for(let U in D){let k=D[U];for(let K in k)f(k[K].object),delete k[K];delete D[U]}delete I[P],Object.keys(I).length===0&&delete n[R]}}}function _(){A(),o=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:p,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function Qg(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(r.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ty(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==ze&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let p=C===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pn&&C!==qe&&!p&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:M,samples:T}}function ey(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Un,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,x=u.clipIntersection,y=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!y)s?f(null):c();else{let b=s?0:n,S=b*4,v=m.clippingState||null;l.value=v,v=f(g,h,S,d);for(let M=0;M!==S;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,g){let x=u!==null?u.length:0,y=null;if(x!==0){if(y=l.value,g!==!0||y===null){let m=d+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(y===null||y.length<m)&&(y=new Float32Array(m));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(y,v),y[v+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,y}}var cr=4,ny=6,iy=20,sy=256,ao=new Qn,Xf=new Xt,Jc=null,Qc=0,th=0,eh=!1,ry=new Z,gs=new Z,ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=ry}=s;Jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Jc,Qc,th),this._renderer.xr.enabled=eh,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:ke,format:ze,colorSpace:Re,depthBuffer:!1},i=qf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=oy(s)),this._blurMaterial=ly(s,t,e),this._ggxMaterial=ay(s,t,e)}return i}_compileMaterial(t){let e=new Ae(new Je,t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,i,s){let l=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Xf),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new $s,new kn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,y=x.material,m=!1,b=t.background;b?b.isColor&&(y.color.copy(b),t.background=null,m=!0):(y.color.copy(Xf),m=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[S],s.y,s.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[S]));let M=this._cubeSize;lr(i,v*M,S>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===qi||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ao)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=c*1.25,d=u*h,{_lodMax:g}=this,x=this._sizeLods[n],y=3*x*(n>g-cr?n-g+cr:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,lr(s,y,m,3*x,2*x),i.setRenderTarget(s),i.render(a,ao),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,lr(t,y,m,3*x,2*x),i.setRenderTarget(t),i.render(a,ao)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,o=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,o),this._blurPass(s,t,n,n,o)}_blurPass(t,e,n,i,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[i];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let f=this._sizeLods[i],u=3*f*(i>this._lodMax-cr?i-this._lodMax+cr:0),h=4*(this._cubeSize-f);lr(e,u,h,3*f,2*f),o.setRenderTarget(e),o.render(l,ao)}};function oy(r){let t=[],e=[],n=r,i=r-cr+1+ny;for(let s=0;s<i;s++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,d=3,g=new Float32Array(d*h*u),x=new Float32Array(d*h*u);for(let m=0;m<u;m++){let b=m%3*2/3-1,S=m>2?0:-1,v=[b,S,0,b+2/3,S,0,b+2/3,S+1,0,b,S,0,b+2/3,S+1,0,b,S+1,0];g.set(v,d*h*m);for(let M=0;M<h;M++){let T=f[M*2]*2-1,C=f[M*2+1]*2-1;m===0?gs.set(1,C,T):m===1?gs.set(-T,1,-C):m===2?gs.set(-T,C,1):m===3?gs.set(-1,C,-T):m===4?gs.set(-T,-1,C):gs.set(T,C,-1),gs.toArray(x,(m*h+M)*d)}}let y=new Je;y.setAttribute("position",new _e(g,d)),y.setAttribute("outputDirection",new _e(x,d)),e.push(new Ae(y,null)),n>cr&&n--}return{lodMeshes:e,sizeLods:t}}function qf(r,t,e){let n=new $e(r,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ay(r,t,e){return new We({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ly(r,t,e){return new We({name:"SphericalGaussianBlur",defines:{SAMPLES:iy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Yf(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Kf(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function pl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var fl=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $s(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ei});s.uniforms.tEquirect.value=e;let o=new Ae(i,s),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=ae),new Ma(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}};function cy(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===er||d===Sa)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new fl(g.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let d=h.mapping,g=d===er||d===Sa,x=d===qi||d===ds;if(g||x){let y=e.get(h),m=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ur(r)),y=g?n.fromEquirectangular(h,y):n.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),y.texture;if(y!==void 0)return y.texture;{let b=h.image;return g&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new ur(r)),y=g?n.fromEquirectangular(h):n.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),h.addEventListener("dispose",f),y.texture):null}}}return h}function a(h,d){return d===er?h.mapping=qi:d===Sa&&(h.mapping=ds),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function hy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ss("WebGLRenderer: "+n+" extension not supported."),i}}}function uy(r,t,e,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],r.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,g=u.attributes.position,x=0;if(g===void 0)return;if(d!==null){let b=d.array;x=d.version;for(let S=0,v=b.length;S<v;S+=3){let M=b[S+0],T=b[S+1],C=b[S+2];h.push(M,T,T,C,C,M)}}else{let b=g.array;x=g.version;for(let S=0,v=b.length/3-1;S<v;S+=3){let M=S+0,T=S+1,C=S+2;h.push(M,T,T,C,C,M)}}let y=new(g.count>=65535?Dr:Nr)(h,1);y.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,y)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function fy(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){r.drawElements(n,h,s,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(r.drawElementsInstanced(n,h,s,u*o,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let y=0;y<d;y++)x+=h[y];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function dy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function py(r,t,e){let n=new WeakMap,i=new le;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let A=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Uint16Array(v*M*4*u),C=$n.toHalfFloat,p=new Pr(T,v,M,u);p.type=ke,p.onUpdate=()=>{p.image.data=null,p.onUpdate=null},p.needsUpdate=!0;let _=S*4;for(let E=0;E<u;E++){let R=y[E],I=m[E],P=b[E],D=v*M*4*E;for(let U=0;U<R.count;U++){let k=U*_;d===!0&&(i.fromBufferAttribute(R,U),T[D+k+0]=C(i.x),T[D+k+1]=C(i.y),T[D+k+2]=C(i.z),T[D+k+3]=C(0)),g===!0&&(i.fromBufferAttribute(I,U),T[D+k+4]=C(i.x),T[D+k+5]=C(i.y),T[D+k+6]=C(i.z),T[D+k+7]=C(0)),x===!0&&(i.fromBufferAttribute(P,U),T[D+k+8]=C(i.x),T[D+k+9]=C(i.y),T[D+k+10]=i.z,T[D+k+11]=P.itemSize===4?i.w:1)}}h={count:u,texture:p,size:new Jt(v,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function my(r,t,e,n,i){let s=new WeakMap;function o(c){let f=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var gy={[Ic]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Nc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function yy(r,t,e,n,i,s){let o=new $e(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Je;c.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new on([0,2,0,0,2,0],2));let f=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(c,f),h=new Qn(-1,1,1,-1,0,1),d=null,g=null,x=!1,y,m=null,b=[],S=!1;this.setSize=function(v,M){o.setSize(v,M),a!==null&&a.setSize(v,M),l!==null&&l.setSize(v,M);for(let T=0;T<b.length;T++){let C=b[T];C.setSize&&C.setSize(v,M)}},this.setEffects=function(v){b=v,S=b.length>0&&b[0].isRenderPass===!0;let M=o.width,T=o.height;b.length>0&&a===null&&(a=new $e(M,T,{type:ke,depthBuffer:!1,stencilBuffer:!1}),l=new $e(M,T,{type:ke,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){let p=b[C];p.setSize&&p.setSize(M,T)}},this.begin=function(v,M){if(x||v.toneMapping===vn&&b.length===0)return!1;if(m=M,M!==null){let T=M.width,C=M.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return S===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=vn,!0},this.hasRenderPass=function(){return S},this.end=function(v,M){v.toneMapping=y,x=!0;let T=o,C=a;for(let p=0;p<b.length;p++){let _=b[p];_.enabled!==!1&&(_.render(v,C,T,M),_.needsSwap!==!1&&(T=C,C=C===a?l:a))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,f.defines={},ie.getTransfer(d)===pe&&(f.defines.SRGB_TRANSFER="");let p=gy[g];p&&(f.defines[p]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(m),v.render(u,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var pd=new Be,sh=new Gi(1,1),md=new Pr,gd=new Gs,yd=new Vr,jf=[],Zf=[],$f=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function fr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=jf[i];if(s===void 0&&(s=new Float32Array(i),jf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ml(r,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function xy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function _y(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function vy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function My(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function by(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Qf.set(n),r.uniformMatrix2fv(this.addr,!1,Qf),He(e,n)}}function Sy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Jf.set(n),r.uniformMatrix3fv(this.addr,!1,Jf),He(e,n)}}function wy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;$f.set(n),r.uniformMatrix4fv(this.addr,!1,$f),He(e,n)}}function Ty(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ey(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function Ay(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function Ry(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function Cy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Iy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Py(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function Ly(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function Ny(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(sh.compareFunction=e.isReversedDepthBuffer()?cl:ll,s=sh):s=pd,e.setTexture2D(t||s,i)}function Dy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gd,i)}function Uy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yd,i)}function Fy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||md,i)}function Oy(r){switch(r){case 5126:return xy;case 35664:return _y;case 35665:return vy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ey;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Iy;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(r,t){r.uniform1fv(this.addr,t)}function ky(r,t){let e=fr(t,this.size,2);r.uniform2fv(this.addr,e)}function zy(r,t){let e=fr(t,this.size,3);r.uniform3fv(this.addr,e)}function Vy(r,t){let e=fr(t,this.size,4);r.uniform4fv(this.addr,e)}function Hy(r,t){let e=fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Gy(r,t){let e=fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Wy(r,t){let e=fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Xy(r,t){r.uniform1iv(this.addr,t)}function qy(r,t){r.uniform2iv(this.addr,t)}function Yy(r,t){r.uniform3iv(this.addr,t)}function Ky(r,t){r.uniform4iv(this.addr,t)}function jy(r,t){r.uniform1uiv(this.addr,t)}function Zy(r,t){r.uniform2uiv(this.addr,t)}function $y(r,t){r.uniform3uiv(this.addr,t)}function Jy(r,t){r.uniform4uiv(this.addr,t)}function Qy(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=sh:o=pd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function tx(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gd,s[o])}function ex(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||yd,s[o])}function nx(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||md,s[o])}function ix(r){switch(r){case 5126:return By;case 35664:return ky;case 35665:return zy;case 35666:return Vy;case 35674:return Hy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return jy;case 36294:return Zy;case 36295:return $y;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function td(r,t){r.seq.push(t),r.map[t.id]=t}function sx(r,t,e){let n=r.name,i=n.length;for(nh.lastIndex=0;;){let s=nh.exec(n),o=nh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){td(e,c===void 0?new rh(a,r,t):new oh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new ah(a),td(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);sx(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ed(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var rx=37297,ox=0;function ax(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nd=new Qt;function lx(r){ie._getMatrix(nd,ie.workingColorSpace,r);let t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Cr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function id(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ax(r.getShaderSource(t),a)}else return s}function cx(r,t){let e=lx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var hx={[Ic]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Nc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Dc]:"Custom"};function ux(r,t){let e=hx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new Z;function fx(){ie.getLuminanceCoefficients(ul);let r=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function px(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mx(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function co(r){return r!==""}function sd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(r){return r.replace(gx,xx)}var yx=new Map;function xx(r,t){let e=te[t];if(e===void 0){let n=yx.get(t);if(n!==void 0)e=te[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return lh(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(r){return r.replace(_x,vx)}function vx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ad(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[$r]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function bx(r){return Mx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[qi]:"ENVMAP_TYPE_CUBE",[ds]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE_UV"};function wx(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Sx[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var Tx={[ds]:"ENVMAP_MODE_REFRACTION"};function Ex(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function Rx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[r.combine]||"ENVMAP_BLENDING_NONE"}function Cx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ix(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bx(e),c=wx(e),f=Ex(e),u=Rx(e),h=Cx(e),d=dx(e),g=px(s),x=i.createProgram(),y,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),m.length>0&&(m+=`
`)):(y=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?te.tonemapping_pars_fragment:"",e.toneMapping!==vn?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),o=lh(o),o=sd(o,e),o=rd(o,e),a=lh(a),a=sd(a,e),a=rd(a,e),o=od(o),a=od(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=b+y+o,v=b+m+a,M=ed(i,i.VERTEX_SHADER,S),T=ed(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(E){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",I=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(T)||"",D=R.trim(),U=I.trim(),k=P.trim(),K=!0,O=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,T);else{let G=id(i,M,"vertex"),V=id(i,T,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+G+`
`+V)}else D!==""?Wt("WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(O=!1);O&&(E.diagnostics={runnable:K,programLog:D,vertexShader:{log:U,prefix:y},fragmentShader:{log:k,prefix:m}})}i.deleteShader(M),i.deleteShader(T),p=new hr(i,x),_=mx(i,x)}let p;this.getUniforms=function(){return p===void 0&&C(this),p};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,rx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var Px=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Lx(r){return r===Ki||r===so||r===ro}function Nx(r,t,e,n,i,s){let o=new Lr,a=new ch,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,A,E,R,I){let P=E.fog,D=R.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,K=t.get(p.envMap||U,k),O=K&&K.mapping===Qr?K.image.height:null,G=d[p.type];p.precision!==null&&(h=n.getMaxPrecision(p.precision),h!==p.precision&&Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",h,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=V!==void 0?V.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let Mt,Tt,Rt,tt;if(G){let be=ii[G];Mt=be.vertexShader,Tt=be.fragmentShader}else{Mt=p.vertexShader,Tt=p.fragmentShader;let be=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,be,fe),Rt=be.id,tt=fe.id}let $=r.getRenderTarget(),gt=r.state.buffers.depth.getReversed(),St=R.isInstancedMesh===!0,At=R.isBatchedMesh===!0,it=!!p.map,q=!!p.matcap,ot=!!K,F=!!p.aoMap,H=!!p.lightMap,W=!!p.bumpMap&&p.wireframe===!1,B=!!p.normalMap,j=!!p.displacementMap,at=!!p.emissiveMap,pt=!!p.metalnessMap,st=!!p.roughnessMap,z=p.anisotropy>0,mt=p.clearcoat>0,Ct=p.dispersion>0,N=p.retroreflectivity>0,w=p.iridescence>0,Y=p.sheen>0,et=p.transmission>0,X=z&&!!p.anisotropyMap,dt=mt&&!!p.clearcoatMap,yt=mt&&!!p.clearcoatNormalMap,nt=mt&&!!p.clearcoatRoughnessMap,ut=w&&!!p.iridescenceMap,_t=w&&!!p.iridescenceThicknessMap,vt=Y&&!!p.sheenColorMap,bt=Y&&!!p.sheenRoughnessMap,wt=!!p.specularMap,Lt=!!p.specularColorMap,Ut=!!p.specularIntensityMap,Kt=et&&!!p.transmissionMap,J=et&&!!p.thicknessMap,It=!!p.gradientMap,xt=!!p.alphaMap,Pt=p.alphaTest>0,Ft=!!p.alphaHash,Et=!!p.extensions,qt=vn;p.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(qt=r.toneMapping);let Ht={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:Mt,fragmentShader:Tt,defines:p.defines,customVertexShaderID:Rt,customFragmentShaderID:tt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:h,batching:At,batchingColor:At&&R._colorsTexture!==null,instancing:St,instancingColor:St&&R.instanceColor!==null,instancingMorph:St&&R.morphTexture!==null,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:it,matcap:q,envMap:ot,envMapMode:ot&&K.mapping,envMapCubeUVHeight:O,aoMap:F,lightMap:H,bumpMap:W,normalMap:B,displacementMap:j,emissiveMap:at,normalMapObjectSpace:B&&p.normalMapType===Cf,normalMapTangentSpace:B&&p.normalMapType===al,packedNormalMap:B&&p.normalMapType===al&&Lx(p.normalMap.format),metalnessMap:pt,roughnessMap:st,anisotropy:z,anisotropyMap:X,clearcoat:mt,clearcoatMap:dt,clearcoatNormalMap:yt,clearcoatRoughnessMap:nt,dispersion:Ct,retroreflection:N,iridescence:w,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:bt,specularMap:wt,specularColorMap:Lt,specularIntensityMap:Ut,transmission:et,transmissionMap:Kt,thicknessMap:J,gradientMap:It,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:xt,alphaTest:Pt,alphaHash:Ft,combine:p.combine,mapUv:it&&g(p.map.channel),aoMapUv:F&&g(p.aoMap.channel),lightMapUv:H&&g(p.lightMap.channel),bumpMapUv:W&&g(p.bumpMap.channel),normalMapUv:B&&g(p.normalMap.channel),displacementMapUv:j&&g(p.displacementMap.channel),emissiveMapUv:at&&g(p.emissiveMap.channel),metalnessMapUv:pt&&g(p.metalnessMap.channel),roughnessMapUv:st&&g(p.roughnessMap.channel),anisotropyMapUv:X&&g(p.anisotropyMap.channel),clearcoatMapUv:dt&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:yt&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(p.sheenRoughnessMap.channel),specularMapUv:wt&&g(p.specularMap.channel),specularColorMapUv:Lt&&g(p.specularColorMap.channel),specularIntensityMapUv:Ut&&g(p.specularIntensityMap.channel),transmissionMapUv:Kt&&g(p.transmissionMap.channel),thicknessMapUv:J&&g(p.thicknessMap.channel),alphaMapUv:xt&&g(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(B||z),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(it||xt),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&B===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:lt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:qt,decodeVideoTexture:it&&p.map.isVideoTexture===!0&&ie.getTransfer(p.map.colorSpace)===pe,decodeVideoTextureEmissive:at&&p.emissiveMap.isVideoTexture===!0&&ie.getTransfer(p.emissiveMap.colorSpace)===pe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===cn,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Et&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&p.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function y(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)_.push(A),_.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(m(_,p),b(_,p),_.push(r.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapCubeUVHeight),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.morphAttributeCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbes),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function b(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function S(p){let _=d[p.type],A;if(_){let E=ii[_];A=Hf.clone(E.uniforms)}else A=p.uniforms;return A}function v(p,_){let A=f.get(_);return A!==void 0?++A.usedTimes:(A=new Ix(r,_,p,i),c.push(A),f.set(_,A)),A}function M(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:C}}function Dx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Ux(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function ld(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function cd(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,x,y,m){let b=r[t];return b===void 0?(b={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},r[t]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=g,b.materialVariant=o(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=y,b.group=m),t++,b}function l(h,d,g,x,y,m,b){b.reversedDepth===!0&&(y=-y);let S=a(h,d,g,x,y,m);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):e.push(S)}function c(h,d,g,x,y,m){let b=a(h,d,g,x,y,m);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):e.unshift(b)}function f(h,d){e.length>1&&e.sort(h||Ux),n.length>1&&n.sort(d||ld),i.length>1&&i.sort(d||ld)}function u(){for(let h=t,d=r.length;h<d;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:f}}function Fx(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new cd,r.set(n,[o])):i>=s.length?(o=new cd,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ox(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Xt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[t.id]=e,e}}}function Bx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var kx=0;function zx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Vx(r){let t=new Ox,e=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let i=new Z,s=new Yt,o=new Yt;function a(c){let f=0,u=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,x=0,y=0,m=0,b=0,S=0,v=0,M=0,T=0,C=0,p=0,_=0,A=0;c.sort(zx);for(let R=0,I=c.length;R<I;R++){let P=c[R],D=P.color,U=P.intensity,k=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=D.r*U,u+=D.g*U,h+=D.b*U;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],U);A++}else if(P.isSunLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=K;let rt=G.getViewportCount();for(let lt=0;lt<rt;lt++)n.sunShadowMatrix[x+lt]=G.getMatrix(lt),n.sunShadowCascade[x+lt]=G._cascadeData[lt];x+=rt,g++}n.sun[d]=O,d++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[y]=V,n.directionalShadowMap[y]=K,n.directionalShadowMatrix[y]=P.shadow.matrix,M++}n.directional[y]=O,y++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(D).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[b]=O;let G=P.shadow;if(P.map&&(n.spotLightMap[p]=P.map,p++,G.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[b]=G.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=K,C++}b++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(D).multiplyScalar(U),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=O,S++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=O,m++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(U),O.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[v]=O,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let E=n.hash;(E.sunLength!==d||E.directionalLength!==y||E.pointLength!==m||E.spotLength!==b||E.rectAreaLength!==S||E.hemiLength!==v||E.numSunShadows!==g||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==C||E.numSpotMaps!==p||E.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=y,n.spot.length=b,n.rectArea.length=S,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+p-_,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,E.sunLength=d,E.directionalLength=y,E.pointLength=m,E.spotLength=b,E.rectAreaLength=S,E.hemiLength=v,E.numSunShadows=g,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=C,E.numSpotMaps=p,E.numLightProbes=A,n.version=kx++)}function l(c,f){let u=0,h=0,d=0,g=0,x=0,y=0,m=f.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let v=c[b];if(v.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function hd(r){let t=new Vx(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Hx(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new hd(r),t.set(i,[a])):s>=o.length?(a=new hd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],qx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],ud=new Yt,lo=new Z,ih=new Z;function Yx(r,t,e){let n=new Ks,i=new Jt,s=new Jt,o=new le,a=new fa,l=new da,c={},f=e.maxTextureSize,u={[ti]:ln,[ln]:ti,[cn]:cn},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let m=this.type;this.render=function(T,C,p){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===rf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let _=r.getRenderTarget(),A=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),R=r.state;R.setBlending(ei),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=m!==this.type;I&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=T.length;P<D;P++){let U=T[P],k=U.shadow;if(k===void 0){Wt("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let K=k.getFrameExtents();i.multiply(K),s.copy(k.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/K.x),i.x=s.x*K.x,k.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/K.y),i.y=s.y*K.y,k.mapSize.y=s.y));let O=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xi){if(U.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new $e(i.x,i.y,{format:Ki,type:ke,minFilter:ae,magFilter:ae,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new Gi(i.x,i.y,qe),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else U.isPointLight?(k.map=new fl(i.x),k.map.depthTexture=new ha(i.x,Vn)):(k.map=new $e(i.x,i.y),k.map.depthTexture=new Gi(i.x,i.y,Vn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=jn,this.type===$r?(k.map.depthTexture.compareFunction=O?cl:ll,k.map.depthTexture.minFilter=ae,k.map.depthTexture.magFilter=ae):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,p);for(let V=0;V<G;V++){let rt=k.getCamera(V);if(U.isPointLight){let lt=k.camera,Mt=k.matrix,Tt=U.distance||lt.far;Tt!==lt.far&&(lt.far=Tt,lt.updateProjectionMatrix()),lo.setFromMatrixPosition(U.matrixWorld),lt.position.copy(lo),ih.copy(lt.position),ih.add(Xx[V]),lt.up.copy(qx[V]),lt.lookAt(ih),lt.updateMatrixWorld(),Mt.makeTranslation(-lo.x,-lo.y,-lo.z),ud.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ud,lt.coordinateSystem,lt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,V),r.clear();else{V===0&&(r.setRenderTarget(k.map),r.clear());let lt=k.getViewport(V);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),R.viewport(o)}n=k.getFrustum(V),v(C,p,rt,U,this.type)}k.isPointLightShadow!==!0&&this.type===Xi&&b(k,p),k.needsUpdate=!1}m=this.type,y.needsUpdate=!1,r.setRenderTarget(_,A,E)};function b(T,C){let p=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new $e(i.x,i.y,{format:Ki,type:ke}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,p,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,p,d,x,null)}function S(T,C,p,_){let A=null,E=p.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)A=E;else if(A=p.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=A.uuid,I=C.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let D=P[I];D===void 0&&(D=A.clone(),P[I]=D,C.addEventListener("dispose",M)),A=D}if(A.visible=C.visible,A.wireframe=C.wireframe,_===Xi?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,p.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=r.properties.get(A);R.light=p}return A}function v(T,C,p,_,A){if(T.visible===!1)return;if(T.layers.test(C.layers)&&T.layers.test(p.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Xi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,T.matrixWorld);let I=t.update(T),P=T.material;if(Array.isArray(P)){let D=I.groups;for(let U=0,k=D.length;U<k;U++){let K=D[U],O=P[K.materialIndex];if(O&&O.visible){let G=S(T,O,_,A);T.onBeforeShadow(r,T,C,p,I,G,K),r.renderBufferDirect(p,null,I,G,T,K),T.onAfterShadow(r,T,C,p,I,G,K)}}}else if(P.visible){let D=S(T,P,_,A);T.onBeforeShadow(r,T,C,p,I,D,null),r.renderBufferDirect(p,null,I,D,T,null),T.onAfterShadow(r,T,C,p,I,D,null)}}let R=T.children;for(let I=0,P=R.length;I<P;I++)v(R[I],C,p,_,A)}function M(T){T.target.removeEventListener("dispose",M);for(let p in c){let _=c[p],A=T.target.uuid;A in _&&(_[A].dispose(),delete _[A])}}}function Kx(r,t){function e(){let J=!1,It=new le,xt=null,Pt=new le(0,0,0,0);return{setMask:function(Ft){xt!==Ft&&!J&&(r.colorMask(Ft,Ft,Ft,Ft),xt=Ft)},setLocked:function(Ft){J=Ft},setClear:function(Ft,Et,qt,Ht,be){be===!0&&(Ft*=Ht,Et*=Ht,qt*=Ht),It.set(Ft,Et,qt,Ht),Pt.equals(It)===!1&&(r.clearColor(Ft,Et,qt,Ht),Pt.copy(It))},reset:function(){J=!1,xt=null,Pt.set(-1,0,0,0)}}}function n(){let J=!1,It=!1,xt=null,Pt=null,Ft=null;return{setReversed:function(Et){if(It!==Et){let qt=t.get("EXT_clip_control");Et?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),It=Et;let Ht=Ft;Ft=null,this.setClear(Ht)}},getReversed:function(){return It},setTest:function(Et){Et?$(r.DEPTH_TEST):gt(r.DEPTH_TEST)},setMask:function(Et){xt!==Et&&!J&&(r.depthMask(Et),xt=Et)},setFunc:function(Et){if(It&&(Et=zf[Et]),Pt!==Et){switch(Et){case Qo:r.depthFunc(r.NEVER);break;case ta:r.depthFunc(r.ALWAYS);break;case ea:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case na:r.depthFunc(r.EQUAL);break;case ia:r.depthFunc(r.GEQUAL);break;case sa:r.depthFunc(r.GREATER);break;case ra:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Pt=Et}},setLocked:function(Et){J=Et},setClear:function(Et){Ft!==Et&&(Ft=Et,It&&(Et=1-Et),r.clearDepth(Et))},reset:function(){J=!1,xt=null,Pt=null,Ft=null,It=!1}}}function i(){let J=!1,It=null,xt=null,Pt=null,Ft=null,Et=null,qt=null,Ht=null,be=null;return{setTest:function(fe){J||(fe?$(r.STENCIL_TEST):gt(r.STENCIL_TEST))},setMask:function(fe){It!==fe&&!J&&(r.stencilMask(fe),It=fe)},setFunc:function(fe,Pn,Xn){(xt!==fe||Pt!==Pn||Ft!==Xn)&&(r.stencilFunc(fe,Pn,Xn),xt=fe,Pt=Pn,Ft=Xn)},setOp:function(fe,Pn,Xn){(Et!==fe||qt!==Pn||Ht!==Xn)&&(r.stencilOp(fe,Pn,Xn),Et=fe,qt=Pn,Ht=Xn)},setLocked:function(fe){J=fe},setClear:function(fe){be!==fe&&(r.clearStencil(fe),be=fe)},reset:function(){J=!1,It=null,xt=null,Pt=null,Ft=null,Et=null,qt=null,Ht=null,be=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,b=null,S=null,v=null,M=null,T=null,C=null,p=new Xt(0,0,0),_=0,A=!1,E=null,R=null,I=null,P=null,D=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=K>=2);let G=null,V={},rt=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),Mt=new le().fromArray(rt),Tt=new le().fromArray(lt);function Rt(J,It,xt,Pt){let Ft=new Uint8Array(4),Et=r.createTexture();r.bindTexture(J,Et),r.texParameteri(J,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(J,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<xt;qt++)J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?r.texImage3D(It,0,r.RGBA,1,1,Pt,0,r.RGBA,r.UNSIGNED_BYTE,Ft):r.texImage2D(It+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ft);return Et}let tt={};tt[r.TEXTURE_2D]=Rt(r.TEXTURE_2D,r.TEXTURE_2D,1),tt[r.TEXTURE_CUBE_MAP]=Rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[r.TEXTURE_2D_ARRAY]=Rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),tt[r.TEXTURE_3D]=Rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(r.DEPTH_TEST),o.setFunc(Bs),W(!1),B(wc),$(r.CULL_FACE),F(ei);function $(J){f[J]!==!0&&(r.enable(J),f[J]=!0)}function gt(J){f[J]!==!1&&(r.disable(J),f[J]=!1)}function St(J,It){return h[J]!==It?(r.bindFramebuffer(J,It),h[J]=It,J===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=It),J===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=It),!0):!1}function At(J,It){let xt=g,Pt=!1;if(J){xt=d.get(It),xt===void 0&&(xt=[],d.set(It,xt));let Ft=J.textures;if(xt.length!==Ft.length||xt[0]!==r.COLOR_ATTACHMENT0){for(let Et=0,qt=Ft.length;Et<qt;Et++)xt[Et]=r.COLOR_ATTACHMENT0+Et;xt.length=Ft.length,Pt=!0}}else xt[0]!==r.BACK&&(xt[0]=r.BACK,Pt=!0);Pt&&r.drawBuffers(xt)}function it(J){return x!==J?(r.useProgram(J),x=J,!0):!1}let q={[fs]:r.FUNC_ADD,[af]:r.FUNC_SUBTRACT,[lf]:r.FUNC_REVERSE_SUBTRACT};q[cf]=r.MIN,q[hf]=r.MAX;let ot={[uf]:r.ZERO,[ff]:r.ONE,[df]:r.SRC_COLOR,[Ac]:r.SRC_ALPHA,[_f]:r.SRC_ALPHA_SATURATE,[yf]:r.DST_COLOR,[mf]:r.DST_ALPHA,[pf]:r.ONE_MINUS_SRC_COLOR,[Rc]:r.ONE_MINUS_SRC_ALPHA,[xf]:r.ONE_MINUS_DST_COLOR,[gf]:r.ONE_MINUS_DST_ALPHA,[vf]:r.CONSTANT_COLOR,[Mf]:r.ONE_MINUS_CONSTANT_COLOR,[bf]:r.CONSTANT_ALPHA,[Sf]:r.ONE_MINUS_CONSTANT_ALPHA};function F(J,It,xt,Pt,Ft,Et,qt,Ht,be,fe){if(J===ei){y===!0&&(gt(r.BLEND),y=!1);return}if(y===!1&&($(r.BLEND),y=!0),J!==of){if(J!==m||fe!==A){if((b!==fs||M!==fs)&&(r.blendEquation(r.FUNC_ADD),b=fs,M=fs),fe)switch(J){case tr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jr:r.blendFunc(r.ONE,r.ONE);break;case Tc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ec:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",J);break}else switch(J){case tr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Tc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",J);break}S=null,v=null,T=null,C=null,p.set(0,0,0),_=0,m=J,A=fe}return}Ft=Ft||It,Et=Et||xt,qt=qt||Pt,(It!==b||Ft!==M)&&(r.blendEquationSeparate(q[It],q[Ft]),b=It,M=Ft),(xt!==S||Pt!==v||Et!==T||qt!==C)&&(r.blendFuncSeparate(ot[xt],ot[Pt],ot[Et],ot[qt]),S=xt,v=Pt,T=Et,C=qt),(Ht.equals(p)===!1||be!==_)&&(r.blendColor(Ht.r,Ht.g,Ht.b,be),p.copy(Ht),_=be),m=J,A=!1}function H(J,It){J.side===cn?gt(r.CULL_FACE):$(r.CULL_FACE);let xt=J.side===ln;It&&(xt=!xt),W(xt),J.blending===tr&&J.transparent===!1?F(ei):F(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);let Pt=J.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),at(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function W(J){E!==J&&(J?r.frontFace(r.CW):r.frontFace(r.CCW),E=J)}function B(J){J!==nf?($(r.CULL_FACE),J!==R&&(J===wc?r.cullFace(r.BACK):J===sf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):gt(r.CULL_FACE),R=J}function j(J){J!==I&&(k&&r.lineWidth(J),I=J)}function at(J,It,xt){J?($(r.POLYGON_OFFSET_FILL),(P!==It||D!==xt)&&(P=It,D=xt,o.getReversed()&&(It=-It),r.polygonOffset(It,xt))):gt(r.POLYGON_OFFSET_FILL)}function pt(J){J?$(r.SCISSOR_TEST):gt(r.SCISSOR_TEST)}function st(J){J===void 0&&(J=r.TEXTURE0+U-1),G!==J&&(r.activeTexture(J),G=J)}function z(J,It,xt){xt===void 0&&(G===null?xt=r.TEXTURE0+U-1:xt=G);let Pt=V[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},V[xt]=Pt),(Pt.type!==J||Pt.texture!==It)&&(G!==xt&&(r.activeTexture(xt),G=xt),r.bindTexture(J,It||tt[J]),Pt.type=J,Pt.texture=It)}function mt(){let J=V[G];J!==void 0&&J.type!==void 0&&(r.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Ct(){try{r.compressedTexImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function N(){try{r.compressedTexImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function w(){try{r.texSubImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function Y(){try{r.texSubImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function et(){try{r.compressedTexSubImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function X(){try{r.compressedTexSubImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function dt(){try{r.texStorage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function yt(){try{r.texStorage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function nt(){try{r.texImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function ut(){try{r.texImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function _t(J){return u[J]!==void 0?u[J]:r.getParameter(J)}function vt(J,It){u[J]!==It&&(r.pixelStorei(J,It),u[J]=It)}function bt(J){Mt.equals(J)===!1&&(r.scissor(J.x,J.y,J.z,J.w),Mt.copy(J))}function wt(J){Tt.equals(J)===!1&&(r.viewport(J.x,J.y,J.z,J.w),Tt.copy(J))}function Lt(J,It){let xt=c.get(It);xt===void 0&&(xt=new WeakMap,c.set(It,xt));let Pt=xt.get(J);Pt===void 0&&(Pt=r.getUniformBlockIndex(It,J.name),xt.set(J,Pt))}function Ut(J,It){let Pt=c.get(It).get(J);l.get(It)!==Pt&&(r.uniformBlockBinding(It,Pt,J.__bindingPointIndex),l.set(It,Pt))}function Kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},u={},G=null,V={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,b=null,S=null,v=null,M=null,T=null,C=null,p=new Xt(0,0,0),_=0,A=!1,E=null,R=null,I=null,P=null,D=null,Mt.set(0,0,r.canvas.width,r.canvas.height),Tt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:gt,bindFramebuffer:St,drawBuffers:At,useProgram:it,setBlending:F,setMaterial:H,setFlipSided:W,setCullFace:B,setLineWidth:j,setPolygonOffset:at,setScissorTest:pt,activeTexture:st,bindTexture:z,unbindTexture:mt,compressedTexImage2D:Ct,compressedTexImage3D:N,texImage2D:nt,texImage3D:ut,pixelStorei:vt,getParameter:_t,updateUBOMapping:Lt,uniformBlockBinding:Ut,texStorage2D:dt,texStorage3D:yt,texSubImage2D:w,texSubImage3D:Y,compressedTexSubImage2D:et,compressedTexSubImage3D:X,scissor:bt,viewport:wt,reset:Kt}}function jx(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,u=new Set,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):zs("canvas")}function y(N,w,Y){let et=1,X=Ct(N);if((X.width>Y||X.height>Y)&&(et=Y/Math.max(X.width,X.height)),et<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let dt=Math.floor(et*X.width),yt=Math.floor(et*X.height);h===void 0&&(h=x(dt,yt));let nt=w?x(dt,yt):h;return nt.width=dt,nt.height=yt,nt.getContext("2d").drawImage(N,0,0,dt,yt),Wt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+dt+"x"+yt+")."),nt}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),N;return N}function m(N){return N.generateMipmaps}function b(N){r.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(N,w,Y,et,X,dt=!1){if(N!==null){if(r[N]!==void 0)return r[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let yt;et&&(yt=t.get("EXT_texture_norm16"),yt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===r.RED&&(Y===r.FLOAT&&(nt=r.R32F),Y===r.HALF_FLOAT&&(nt=r.R16F),Y===r.UNSIGNED_BYTE&&(nt=r.R8),Y===r.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),Y===r.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.R8UI),Y===r.UNSIGNED_SHORT&&(nt=r.R16UI),Y===r.UNSIGNED_INT&&(nt=r.R32UI),Y===r.BYTE&&(nt=r.R8I),Y===r.SHORT&&(nt=r.R16I),Y===r.INT&&(nt=r.R32I)),w===r.RG&&(Y===r.FLOAT&&(nt=r.RG32F),Y===r.HALF_FLOAT&&(nt=r.RG16F),Y===r.UNSIGNED_BYTE&&(nt=r.RG8),Y===r.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),Y===r.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RG8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RG16UI),Y===r.UNSIGNED_INT&&(nt=r.RG32UI),Y===r.BYTE&&(nt=r.RG8I),Y===r.SHORT&&(nt=r.RG16I),Y===r.INT&&(nt=r.RG32I)),w===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),Y===r.UNSIGNED_INT&&(nt=r.RGB32UI),Y===r.BYTE&&(nt=r.RGB8I),Y===r.SHORT&&(nt=r.RGB16I),Y===r.INT&&(nt=r.RGB32I)),w===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),Y===r.UNSIGNED_INT&&(nt=r.RGBA32UI),Y===r.BYTE&&(nt=r.RGBA8I),Y===r.SHORT&&(nt=r.RGBA16I),Y===r.INT&&(nt=r.RGBA32I)),w===r.RGB&&(Y===r.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),Y===r.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),Y===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),w===r.RGBA){let ut=dt?Cr:ie.getTransfer(X);Y===r.FLOAT&&(nt=r.RGBA32F),Y===r.HALF_FLOAT&&(nt=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(nt=ut===pe?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),Y===r.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),Y===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(N,w){let Y;return N?w===null||w===Vn||w===sr?Y=r.DEPTH24_STENCIL8:w===qe?Y=r.DEPTH32F_STENCIL8:w===ir&&(Y=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vn||w===sr?Y=r.DEPTH_COMPONENT24:w===qe?Y=r.DEPTH_COMPONENT32F:w===ir&&(Y=r.DEPTH_COMPONENT16),Y}function T(N,w){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Le&&N.minFilter!==ae?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function C(N){let w=N.target;w.removeEventListener("dispose",C),_(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function p(N){let w=N.target;w.removeEventListener("dispose",p),E(w)}function _(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Y=N.source,et=d.get(Y);if(et){let X=et[w.__cacheKey];X.usedTimes--,X.usedTimes===0&&A(N),Object.keys(et).length===0&&d.delete(Y)}n.remove(N)}function A(N){let w=n.get(N);r.deleteTexture(w.__webglTexture);let Y=N.source,et=d.get(Y);delete et[w.__cacheKey],o.memory.textures--}function E(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let X=0;X<w.__webglFramebuffer[et].length;X++)r.deleteFramebuffer(w.__webglFramebuffer[et][X]);else r.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)r.deleteFramebuffer(w.__webglFramebuffer[et]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=N.textures;for(let et=0,X=Y.length;et<X;et++){let dt=n.get(Y[et]);dt.__webglTexture&&(r.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Y[et])}n.remove(N)}let R=0;function I(){R=0}function P(){return R}function D(N){R=N}function U(){let N=R;return N>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),R+=1,N}function k(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function K(N,w){let Y=n.get(N);if(N.isVideoTexture&&z(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let et=N.image;if(et===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Y,N,w);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+w)}function O(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){gt(Y,N,w);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+w)}function G(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){gt(Y,N,w);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+w)}function V(N,w){let Y=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Y.__version!==N.version){St(Y,N,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+w)}let rt={[Tn]:r.REPEAT,[Oe]:r.CLAMP_TO_EDGE,[Hi]:r.MIRRORED_REPEAT},lt={[Le]:r.NEAREST,[wa]:r.NEAREST_MIPMAP_NEAREST,[ps]:r.NEAREST_MIPMAP_LINEAR,[ae]:r.LINEAR,[nr]:r.LINEAR_MIPMAP_NEAREST,[dn]:r.LINEAR_MIPMAP_LINEAR},Mt={[Pf]:r.NEVER,[Ff]:r.ALWAYS,[Lf]:r.LESS,[ll]:r.LEQUAL,[Nf]:r.EQUAL,[cl]:r.GEQUAL,[Df]:r.GREATER,[Uf]:r.NOTEQUAL};function Tt(N,w){if(w.type===qe&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ae||w.magFilter===nr||w.magFilter===ps||w.magFilter===dn||w.minFilter===ae||w.minFilter===nr||w.minFilter===ps||w.minFilter===dn)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,rt[w.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,rt[w.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,rt[w.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,lt[w.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Le||w.minFilter!==ps&&w.minFilter!==dn||w.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(N,w){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",C));let et=w.source,X=d.get(et);X===void 0&&(X={},d.set(et,X));let dt=k(w);if(dt!==N.__cacheKey){X[dt]===void 0&&(X[dt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),X[dt].usedTimes++;let yt=X[N.__cacheKey];yt!==void 0&&(X[N.__cacheKey].usedTimes--,yt.usedTimes===0&&A(w)),N.__cacheKey=dt,N.__webglTexture=X[dt].texture}return Y}function tt(N,w,Y){return Math.floor(Math.floor(N/Y)/w)}function $(N,w,Y,et){let dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Y,et,w.data);else{dt.sort((vt,bt)=>vt.start-bt.start);let yt=0;for(let vt=1;vt<dt.length;vt++){let bt=dt[yt],wt=dt[vt],Lt=bt.start+bt.count,Ut=tt(wt.start,w.width,4),Kt=tt(bt.start,w.width,4);wt.start<=Lt+1&&Ut===Kt&&tt(wt.start+wt.count-1,w.width,4)===Ut?bt.count=Math.max(bt.count,wt.start+wt.count-bt.start):(++yt,dt[yt]=wt)}dt.length=yt+1;let nt=e.getParameter(r.UNPACK_ROW_LENGTH),ut=e.getParameter(r.UNPACK_SKIP_PIXELS),_t=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let vt=0,bt=dt.length;vt<bt;vt++){let wt=dt[vt],Lt=Math.floor(wt.start/4),Ut=Math.ceil(wt.count/4),Kt=Lt%w.width,J=Math.floor(Lt/w.width),It=Ut,xt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(r.UNPACK_SKIP_ROWS,J),e.texSubImage2D(r.TEXTURE_2D,0,Kt,J,It,xt,Y,et,w.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t)}}function gt(N,w,Y){let et=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=r.TEXTURE_3D);let X=Rt(N,w),dt=w.source;e.bindTexture(et,N.__webglTexture,r.TEXTURE0+Y);let yt=n.get(dt);if(dt.version!==yt.__version||X===!0){if(e.activeTexture(r.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xt=ie.getPrimaries(ie.workingColorSpace),Pt=w.colorSpace===Ri?null:ie.getPrimaries(w.colorSpace),Ft=w.colorSpace===Ri||xt===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=y(w.image,!1,i.maxTextureSize);ut=mt(w,ut);let _t=s.convert(w.format,w.colorSpace),vt=s.convert(w.type),bt=v(w.internalFormat,_t,vt,w.normalized,w.colorSpace,w.isVideoTexture);Tt(et,w);let wt,Lt=w.mipmaps,Ut=w.isVideoTexture!==!0,Kt=yt.__version===void 0||X===!0,J=dt.dataReady,It=T(w,ut);if(w.isDepthTexture)bt=M(w.format===Yi,w.type),Kt&&(Ut?e.texStorage2D(r.TEXTURE_2D,1,bt,ut.width,ut.height):e.texImage2D(r.TEXTURE_2D,0,bt,ut.width,ut.height,0,_t,vt,null));else if(w.isDataTexture)if(Lt.length>0){Ut&&Kt&&e.texStorage2D(r.TEXTURE_2D,It,bt,Lt[0].width,Lt[0].height);for(let xt=0,Pt=Lt.length;xt<Pt;xt++)wt=Lt[xt],Ut?J&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,wt.width,wt.height,_t,vt,wt.data):e.texImage2D(r.TEXTURE_2D,xt,bt,wt.width,wt.height,0,_t,vt,wt.data);w.generateMipmaps=!1}else Ut?(Kt&&e.texStorage2D(r.TEXTURE_2D,It,bt,ut.width,ut.height),J&&$(w,ut,_t,vt)):e.texImage2D(r.TEXTURE_2D,0,bt,ut.width,ut.height,0,_t,vt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&Kt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,bt,Lt[0].width,Lt[0].height,ut.depth);for(let xt=0,Pt=Lt.length;xt<Pt;xt++)if(wt=Lt[xt],w.format!==ze)if(_t!==null)if(Ut){if(J)if(w.layerUpdates.size>0){let Ft=$c(wt.width,wt.height,w.format,w.type);for(let Et of w.layerUpdates){let qt=wt.data.subarray(Et*Ft/wt.data.BYTES_PER_ELEMENT,(Et+1)*Ft/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Et,wt.width,wt.height,1,_t,qt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,wt.width,wt.height,ut.depth,_t,wt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,bt,wt.width,wt.height,ut.depth,0,wt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?J&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,wt.width,wt.height,ut.depth,_t,vt,wt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,xt,bt,wt.width,wt.height,ut.depth,0,_t,vt,wt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ut&&Kt&&e.texStorage2D(r.TEXTURE_2D,It,bt,Lt[0].width,Lt[0].height);for(let xt=0,Pt=Lt.length;xt<Pt;xt++)wt=Lt[xt],w.format!==ze?_t!==null?Ut?J&&e.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,wt.width,wt.height,_t,wt.data):e.compressedTexImage2D(r.TEXTURE_2D,xt,bt,wt.width,wt.height,0,wt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?J&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,wt.width,wt.height,_t,vt,wt.data):e.texImage2D(r.TEXTURE_2D,xt,bt,wt.width,wt.height,0,_t,vt,wt.data)}else if(w.isDataArrayTexture)if(Ut){if(Kt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,bt,ut.width,ut.height,ut.depth),J)if(w.layerUpdates.size>0){let xt=$c(ut.width,ut.height,w.format,w.type);for(let Pt of w.layerUpdates){let Ft=ut.data.subarray(Pt*xt/ut.data.BYTES_PER_ELEMENT,(Pt+1)*xt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Pt,ut.width,ut.height,1,_t,vt,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,_t,vt,ut.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,bt,ut.width,ut.height,ut.depth,0,_t,vt,ut.data);else if(w.isData3DTexture)Ut?(Kt&&e.texStorage3D(r.TEXTURE_3D,It,bt,ut.width,ut.height,ut.depth),J&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,_t,vt,ut.data)):e.texImage3D(r.TEXTURE_3D,0,bt,ut.width,ut.height,ut.depth,0,_t,vt,ut.data);else if(w.isFramebufferTexture){if(Kt)if(Ut)e.texStorage2D(r.TEXTURE_2D,It,bt,ut.width,ut.height);else{let xt=ut.width,Pt=ut.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(r.TEXTURE_2D,Ft,bt,xt,Pt,0,_t,vt,null),xt>>=1,Pt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let xt=r.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),ut.parentNode!==xt){xt.appendChild(ut),u.add(w),xt.onpaint=Pt=>{let Ft=Pt.changedElements;for(let Et of u)Ft.includes(Et.image)&&(Et.needsUpdate=!0)},xt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ut);else{let Ft=r.RGBA,Et=r.RGBA,qt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ft,Et,qt,ut)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Ut&&Kt){let xt=Ct(Lt[0]);e.texStorage2D(r.TEXTURE_2D,It,bt,xt.width,xt.height)}for(let xt=0,Pt=Lt.length;xt<Pt;xt++)wt=Lt[xt],Ut?J&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,_t,vt,wt):e.texImage2D(r.TEXTURE_2D,xt,bt,_t,vt,wt);w.generateMipmaps=!1}else if(Ut){if(Kt){let xt=Ct(ut);e.texStorage2D(r.TEXTURE_2D,It,bt,xt.width,xt.height)}J&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,vt,ut)}else e.texImage2D(r.TEXTURE_2D,0,bt,_t,vt,ut);m(w)&&b(et),yt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function St(N,w,Y){if(w.image.length!==6)return;let et=Rt(N,w),X=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Y);let dt=n.get(X);if(X.version!==dt.__version||et===!0){e.activeTexture(r.TEXTURE0+Y);let yt=ie.getPrimaries(ie.workingColorSpace),nt=w.colorSpace===Ri?null:ie.getPrimaries(w.colorSpace),ut=w.colorSpace===Ri||yt===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let Et=0;Et<6;Et++)!_t&&!vt?bt[Et]=y(w.image[Et],!0,i.maxCubemapSize):bt[Et]=vt?w.image[Et].image:w.image[Et],bt[Et]=mt(w,bt[Et]);let wt=bt[0],Lt=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type),Kt=v(w.internalFormat,Lt,Ut,w.normalized,w.colorSpace),J=w.isVideoTexture!==!0,It=dt.__version===void 0||et===!0,xt=X.dataReady,Pt=T(w,wt);Tt(r.TEXTURE_CUBE_MAP,w);let Ft;if(_t){J&&It&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,Kt,wt.width,wt.height);for(let Et=0;Et<6;Et++){Ft=bt[Et].mipmaps;for(let qt=0;qt<Ft.length;qt++){let Ht=Ft[qt];w.format!==ze?Lt!==null?J?xt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Ht.width,Ht.height,Lt,Ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Kt,Ht.width,Ht.height,0,Ht.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Ht.width,Ht.height,Lt,Ut,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Kt,Ht.width,Ht.height,0,Lt,Ut,Ht.data)}}}else{if(Ft=w.mipmaps,J&&It){Ft.length>0&&Pt++;let Et=Ct(bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,Kt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(vt){J?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,bt[Et].width,bt[Et].height,Lt,Ut,bt[Et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Kt,bt[Et].width,bt[Et].height,0,Lt,Ut,bt[Et].data);for(let qt=0;qt<Ft.length;qt++){let be=Ft[qt].image[Et].image;J?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,be.width,be.height,Lt,Ut,be.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Kt,be.width,be.height,0,Lt,Ut,be.data)}}else{J?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Lt,Ut,bt[Et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Kt,Lt,Ut,bt[Et]);for(let qt=0;qt<Ft.length;qt++){let Ht=Ft[qt];J?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,Lt,Ut,Ht.image[Et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Kt,Lt,Ut,Ht.image[Et])}}}m(w)&&b(r.TEXTURE_CUBE_MAP),dt.__version=X.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function At(N,w,Y,et,X,dt){let yt=s.convert(Y.format,Y.colorSpace),nt=s.convert(Y.type),ut=v(Y.internalFormat,yt,nt,Y.normalized,Y.colorSpace),_t=n.get(w),vt=n.get(Y);if(vt.__renderTarget=w,!_t.__hasExternalTextures){let bt=Math.max(1,w.width>>dt),wt=Math.max(1,w.height>>dt);X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?e.texImage3D(X,dt,ut,bt,wt,w.depth,0,yt,nt,null):e.texImage2D(X,dt,ut,bt,wt,0,yt,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),st(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,X,vt.__webglTexture,0,pt(w)):(X===r.TEXTURE_2D||X>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,X,vt.__webglTexture,dt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(N,w,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,N),w.depthBuffer){let et=w.depthTexture,X=et&&et.isDepthTexture?et.type:null,dt=M(w.stencilBuffer,X),yt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;st(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt(w),dt,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt(w),dt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,dt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,N)}else{let et=w.textures;for(let X=0;X<et.length;X++){let dt=et[X],yt=s.convert(dt.format,dt.colorSpace),nt=s.convert(dt.type),ut=v(dt.internalFormat,yt,nt,dt.normalized,dt.colorSpace);st(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt(w),ut,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt(w),ut,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ut,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function q(N,w,Y){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(w.depthTexture);if(X.__renderTarget=w,(!X.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),et){if(X.__webglInit===void 0&&(X.__webglInit=!0,w.depthTexture.addEventListener("dispose",C)),X.__webglTexture===void 0){X.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),Tt(r.TEXTURE_CUBE_MAP,w.depthTexture);let _t=s.convert(w.depthTexture.format),vt=s.convert(w.depthTexture.type),bt;w.depthTexture.format===jn?bt=r.DEPTH_COMPONENT24:w.depthTexture.format===Yi&&(bt=r.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,w.width,w.height,0,_t,vt,null)}}else K(w.depthTexture,0);let dt=X.__webglTexture,yt=pt(w),nt=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+Y:r.TEXTURE_2D,ut=w.depthTexture.format===Yi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===jn)st(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,nt,dt,0,yt):r.framebufferTexture2D(r.FRAMEBUFFER,ut,nt,dt,0);else if(w.depthTexture.format===Yi)st(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,nt,dt,0,yt):r.framebufferTexture2D(r.FRAMEBUFFER,ut,nt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(N){let w=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let et=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let X=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",X)};et.addEventListener("dispose",X),w.__depthDisposeCallback=X}w.__boundDepthTexture=et}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let et=0;et<6;et++)q(w.__webglFramebuffer[et],N,et);else{let et=N.texture.mipmaps;et&&et.length>0?q(w.__webglFramebuffer[0],N,0):q(w.__webglFramebuffer,N,0)}else if(Y){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=r.createRenderbuffer(),it(w.__webglDepthbuffer[et],N,!1);else{let X=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,dt)}}else{let et=N.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),it(w.__webglDepthbuffer,N,!1);else{let X=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,dt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function F(N,w,Y){let et=n.get(N);w!==void 0&&At(et.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&ot(N)}function H(N){let w=N.texture,Y=n.get(N),et=n.get(w);N.addEventListener("dispose",p);let X=N.textures,dt=N.isWebGLCubeRenderTarget===!0,yt=X.length>1;if(yt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=w.version,o.memory.textures++),dt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let ut=0;ut<w.mipmaps.length;ut++)Y.__webglFramebuffer[nt][ut]=r.createFramebuffer()}else Y.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(yt)for(let nt=0,ut=X.length;nt<ut;nt++){let _t=n.get(X[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&st(N)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<X.length;nt++){let ut=X[nt];Y.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let _t=s.convert(ut.format,ut.colorSpace),vt=s.convert(ut.type),bt=v(ut.internalFormat,_t,vt,ut.normalized,ut.colorSpace,N.isXRRenderTarget===!0),wt=pt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,bt,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),it(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(dt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),Tt(r.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)At(Y.__webglFramebuffer[nt][ut],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut);else At(Y.__webglFramebuffer[nt],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(w)&&b(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let nt=0,ut=X.length;nt<ut;nt++){let _t=X[nt],vt=n.get(_t),bt=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(bt,vt.__webglTexture),Tt(bt,_t),At(Y.__webglFramebuffer,N,_t,r.COLOR_ATTACHMENT0+nt,bt,0),m(_t)&&b(bt)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,et.__webglTexture),Tt(nt,w),w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)At(Y.__webglFramebuffer[ut],N,w,r.COLOR_ATTACHMENT0,nt,ut);else At(Y.__webglFramebuffer,N,w,r.COLOR_ATTACHMENT0,nt,0);m(w)&&b(nt),e.unbindTexture()}N.depthBuffer&&ot(N)}function W(N){let w=N.textures;for(let Y=0,et=w.length;Y<et;Y++){let X=w[Y];if(m(X)){let dt=S(N),yt=n.get(X).__webglTexture;e.bindTexture(dt,yt),b(dt),e.unbindTexture()}}}let B=[],j=[];function at(N){if(N.samples>0){if(st(N)===!1){let w=N.textures,Y=N.width,et=N.height,X=r.COLOR_BUFFER_BIT,dt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(N),nt=w.length>1;if(nt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let ut=N.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(X|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(X|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let vt=n.get(w[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,vt,0)}r.blitFramebuffer(0,0,Y,et,0,0,Y,et,X,r.NEAREST),l===!0&&(B.length=0,j.length=0,B.push(r.COLOR_ATTACHMENT0+_t),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(B.push(dt),j.push(dt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,j)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let vt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,vt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function pt(N){return Math.min(i.maxSamples,N.samples)}function st(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function z(N){let w=o.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function mt(N,w){let Y=N.colorSpace,et=N.format,X=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Re&&Y!==Ri&&(ie.getTransfer(Y)===pe?(et!==ze||X!==pn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",Y)),w}function Ct(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=K,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=F,this.setupRenderTarget=H,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=At,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Zx(r,t){function e(n,i=Ri){let s,o=ie.getTransfer(i);if(n===pn)return r.UNSIGNED_BYTE;if(n===Ea)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return r.BYTE;if(n===kc)return r.SHORT;if(n===ir)return r.UNSIGNED_SHORT;if(n===Ta)return r.INT;if(n===Vn)return r.UNSIGNED_INT;if(n===qe)return r.FLOAT;if(n===ke)return r.HALF_FLOAT;if(n===Hc)return r.ALPHA;if(n===Gc)return r.RGB;if(n===ze)return r.RGBA;if(n===jn)return r.DEPTH_COMPONENT;if(n===Yi)return r.DEPTH_STENCIL;if(n===Ra)return r.RED;if(n===Ca)return r.RED_INTEGER;if(n===Ki)return r.RG;if(n===Ia)return r.RG_INTEGER;if(n===Pa)return r.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Na||n===Da||n===Ua)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===La)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba||n===ka||n===za||n===so||n===Va)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fa||n===Oa)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ka)return s.COMPRESSED_R11_EAC;if(n===za)return s.COMPRESSED_SIGNED_R11_EAC;if(n===so)return s.COMPRESSED_RG11_EAC;if(n===Va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rr||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===ja||n===Za||n===$a||n===Ja||n===Qa||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rr)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===el)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===ro||n===ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:$x,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Zn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",y=new uh,m={},b=e.getContextAttributes(),S=null,v=null,M=[],T=[],C=new Jt,p=null,_=null,A=new Fe;A.viewport=new le;let E=new Fe;E.viewport=new le;let R=[A,E],I=new ba,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let $=M[tt];return $===void 0&&($=new Ws,M[tt]=$),$.getTargetRaySpace()},this.getControllerGrip=function(tt){let $=M[tt];return $===void 0&&($=new Ws,M[tt]=$),$.getGripSpace()},this.getHand=function(tt){let $=M[tt];return $===void 0&&($=new Ws,M[tt]=$),$.getHandSpace()};function U(tt){let $=T.indexOf(tt.inputSource);if($===-1)return;let gt=M[$];gt!==void 0&&(gt.update(tt.inputSource,tt.frame,c||o),gt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",K);for(let tt=0;tt<M.length;tt++){let $=T[tt];$!==null&&(T[tt]=null,M[tt].disconnect($))}P=null,D=null,y.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(S),d=null,h=null,u=null,i=null,v=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(C.width,C.height,!1),_!==null){let tt=_.camera;tt.fov=_.fov,tt.zoom=_.zoom,tt.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,St=null,At=null;b.depth&&(At=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=b.stencil?Yi:jn,St=b.stencil?sr:Vn);let it={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(it),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new $e(h.textureWidth,h.textureHeight,{format:ze,type:pn,depthTexture:new Gi(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let gt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new $e(d.framebufferWidth,d.framebufferHeight,{format:ze,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(tt){for(let $=0;$<tt.removed.length;$++){let gt=tt.removed[$],St=T.indexOf(gt);St>=0&&(T[St]=null,M[St].disconnect(gt))}for(let $=0;$<tt.added.length;$++){let gt=tt.added[$],St=T.indexOf(gt);if(St===-1){for(let it=0;it<M.length;it++)if(it>=T.length){T.push(gt),St=it;break}else if(T[it]===null){T[it]=gt,St=it;break}if(St===-1)break}let At=M[St];At&&At.connect(gt)}}let O=new Z,G=new Z;function V(tt,$,gt){O.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(gt.matrixWorld);let St=O.distanceTo(G),At=$.projectionMatrix.elements,it=gt.projectionMatrix.elements,q=At[14]/(At[10]-1),ot=At[14]/(At[10]+1),F=(At[9]+1)/At[5],H=(At[9]-1)/At[5],W=(At[8]-1)/At[0],B=(it[8]+1)/it[0],j=q*W,at=q*B,pt=St/(-W+B),st=pt*-W;if($.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(st),tt.translateZ(pt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),At[10]===-1)tt.projectionMatrix.copy($.projectionMatrix),tt.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let z=q+pt,mt=ot+pt,Ct=j-st,N=at+(St-st),w=F*ot/mt*z,Y=H*ot/mt*z;tt.projectionMatrix.makePerspective(Ct,N,w,Y,z,mt),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function rt(tt,$){$===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices($.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let $=tt.near,gt=tt.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(gt=y.depthFar)),I.near=E.near=A.near=$,I.far=E.far=A.far=gt,(P!==I.near||D!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,D=I.far),I.layers.mask=tt.layers.mask|6,A.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let St=tt.parent,At=I.cameras;rt(I,St);for(let it=0;it<At.length;it++)rt(At[it],St);At.length===2?V(I,A,E):I.projectionMatrix.copy(A.projectionMatrix),_===null&&tt.isPerspectiveCamera&&(_={camera:tt,fov:tt.fov,zoom:tt.zoom}),lt(tt,I,St)};function lt(tt,$,gt){gt===null?tt.matrix.copy($.matrixWorld):(tt.matrix.copy(gt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply($.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy($.projectionMatrix),tt.projectionMatrixInverse.copy($.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=as*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(I)},this.getCameraTexture=function(tt){return m[tt]};let Mt=null;function Tt(tt,$){if(f=$.getViewerPose(c||o),g=$,f!==null){let gt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let St=!1;gt.length!==I.cameras.length&&(I.cameras.length=0,St=!0);for(let ot=0;ot<gt.length;ot++){let F=gt[ot],H=null;if(d!==null)H=d.getViewport(F);else{let B=u.getViewSubImage(h,F);H=B.viewport,ot===0&&(t.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(v))}let W=R[ot];W===void 0&&(W=new Fe,W.layers.enable(ot),W.viewport=new le,R[ot]=W),W.matrix.fromArray(F.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(F.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(H.x,H.y,H.width,H.height),ot===0&&(I.matrix.copy(W.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),St===!0&&I.cameras.push(W)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ot=u.getDepthInformation(gt[0]);ot&&ot.isValid&&ot.texture&&y.init(ot,i.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<gt.length;ot++){let F=gt[ot].camera;if(F){let H=m[F];H||(H=new Hr,m[F]=H);let W=u.getCameraImage(F);H.sourceTexture=W}}}}for(let gt=0;gt<M.length;gt++){let St=T[gt],At=M[gt];St!==null&&At!==void 0&&At.update(St,$,c||o)}Mt&&Mt(tt,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Rt=new fd;Rt.setAnimationLoop(Tt),this.setAnimationLoop=function(tt){Mt=tt},this.dispose=function(){}}},Qx=new Yt,xd=new Qt;xd.set(-1,0,0,0,1,0,0,0,1);function t_(r,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,Kc(r)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function i(y,m,b,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(y,m):m.isMeshLambertMaterial?(s(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(y,m),u(y,m)):m.isMeshPhongMaterial?(s(y,m),f(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(y,m),h(y,m),m.isMeshPhysicalMaterial&&d(y,m,v)):m.isMeshMatcapMaterial?(s(y,m),g(y,m)):m.isMeshDepthMaterial?s(y,m):m.isMeshDistanceMaterial?(s(y,m),x(y,m)):m.isMeshNormalMaterial?s(y,m):m.isLineBasicMaterial?(o(y,m),m.isLineDashedMaterial&&a(y,m)):m.isPointsMaterial?l(y,m,b,S):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===ln&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===ln&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let b=t.get(m),S=b.envMap,v=b.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(xd),y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function o(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function a(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,b,S){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*b,y.scale.value=S*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function f(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function h(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function d(y,m,b){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.retroreflectivity>0&&(y.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,m){m.matcap&&(y.matcap.value=m.matcap)}function x(y,m){let b=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function e_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let T=M.program;n.uniformBlockBinding(v,T)}function c(v,M){let T=i[v.id];T===void 0&&(y(v),T=f(v),i[v.id]=T,v.addEventListener("dispose",b));let C=M.program;n.updateUBOMapping(v,C);let p=t.render.frame;s[v.id]!==p&&(h(v),s[v.id]=p)}function f(v){let M=u();v.__bindingPointIndex=M;let T=r.createBuffer(),C=v.__size,p=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,C,p),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,T),T}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=i[v.id],T=v.uniforms,C=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let p=0,_=T.length;p<_;p++){let A=T[p];if(Array.isArray(A))for(let E=0,R=A.length;E<R;E++)d(A[E],p,E,C);else d(A,p,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,M,T,C){if(x(v,M,T,C)===!0){let p=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let E=0;E<_.length;E++){let R=_[E],I=m(R);g(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,p,v.__data)}}function g(v,M,T){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,T)}function x(v,M,T,C){let p=v.value,_=M+"_"+T;if(C[_]===void 0)return typeof p=="number"||typeof p=="boolean"?C[_]=p:ArrayBuffer.isView(p)?C[_]=p.slice():C[_]=p.clone(),!0;{let A=C[_];if(typeof p=="number"||typeof p=="boolean"){if(A!==p)return C[_]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(A.equals(p)===!1)return A.copy(p),!0}}return!1}function y(v){let M=v.uniforms,T=0,C=16;for(let _=0,A=M.length;_<A;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=E.length;R<I;R++){let P=E[R],D=Array.isArray(P.value)?P.value:[P.value];for(let U=0,k=D.length;U<k;U++){let K=D[U],O=m(K),G=T%C,V=G%O.boundary,rt=G+V;T+=V,rt!==0&&C-rt<O.storage&&(T+=C-rt),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=T,T+=O.storage}}}let p=T%C;return p>0&&(T+=C-p),v.__size=T,v.__cache={},this}function m(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),M}function b(v){let M=v.target;M.removeEventListener("dispose",b);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function S(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:S}}var n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function i_(){return ni===null&&(ni=new En(n_,16,16,Ki,ke),ni.name="DFG_LUT",ni.minFilter=ae,ni.magFilter=ae,ni.wrapS=Oe,ni.wrapT=Oe,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var dl=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,y=new Set([Pa,Ia,Ca]),m=new Set([pn,Vn,ir,sr,Ea,Aa]),b=new Uint32Array(4),S=new Int32Array(4),v=new Z,M=null,T=null,C=[],p=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,R=null,I=null,P=null,D=null;this._outputColorSpace=Pe;let U=0,k=0,K=null,O=-1,G=null,V=new le,rt=new le,lt=null,Mt=new Xt(0),Tt=0,Rt=e.width,tt=e.height,$=1,gt=null,St=null,At=new le(0,0,Rt,tt),it=new le(0,0,Rt,tt),q=!1,ot=new Ks,F=!1,H=!1,W=new Yt,B=new Z,j=new le,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function st(){return K===null?$:1}let z=n;function mt(L,Q){return e.getContext(L,Q)}let Ct,N,w,Y,et,X,dt,yt,nt,ut,_t,vt,bt,wt,Lt,Ut,Kt,J,It,xt,Pt,Ft,Et;try{let L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Pn,!1),z===null){let Q="webgl2";if(z=mt(Q,L),z===null)throw mt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(L){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Pn,!1),Zt("WebGLRenderer: "+L.message),L}function qt(){Ct=new hy(z),Ct.init(),Pt=new Zx(z,Ct),N=new ty(z,Ct,t,Pt),w=new Kx(z,Ct),N.reversedDepthBuffer&&h&&w.buffers.depth.setReversed(!0),I=z.createFramebuffer(),P=z.createFramebuffer(),D=z.createFramebuffer(),Y=new dy(z),et=new Dx,X=new jx(z,Ct,w,et,N,Pt,Y),dt=new cy(A),yt=new mm(z),Ft=new Jg(z,yt),nt=new uy(z,yt,Y,Ft),ut=new my(z,nt,yt,Ft,Y),J=new py(z,N,X),Lt=new ey(et),_t=new Nx(A,dt,Ct,N,Ft,Lt),vt=new t_(A,et),bt=new Fx,wt=new Hx(Ct),Kt=new $g(A,dt,w,ut,g,l),Ut=new Yx(A,ut,N),Et=new e_(z,Y,N,w),It=new Qg(z,Ct,Y),xt=new fy(z,Ct,Y),Y.programs=_t.programs,A.capabilities=N,A.extensions=Ct,A.properties=et,A.renderLists=bt,A.shadowMap=Ut,A.state=w,A.info=Y}x!==pn&&(_=new yy(x,e.width,e.height,a,i,s));let Ht=new fh(A,z);this.xr=Ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let L=Ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(L){L!==void 0&&($=L,this.setSize(Rt,tt,!1))},this.getSize=function(L){return L.set(Rt,tt)},this.setSize=function(L,Q,ft=!0){if(Ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=L,tt=Q,e.width=Math.floor(L*$),e.height=Math.floor(Q*$),ft===!0&&(e.style.width=L+"px",e.style.height=Q+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(Rt*$,tt*$).floor()},this.setDrawingBufferSize=function(L,Q,ft){Rt=L,tt=Q,$=ft,e.width=Math.floor(L*ft),e.height=Math.floor(Q*ft),this.setViewport(0,0,L,Q)},this.setEffects=function(L){if(x===pn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Q=0;Q<L.length;Q++)if(L[Q].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(At)},this.setViewport=function(L,Q,ft,ct){L.isVector4?At.set(L.x,L.y,L.z,L.w):At.set(L,Q,ft,ct),w.viewport(V.copy(At).multiplyScalar($).round())},this.getScissor=function(L){return L.copy(it)},this.setScissor=function(L,Q,ft,ct){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,Q,ft,ct),w.scissor(rt.copy(it).multiplyScalar($).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(L){w.setScissorTest(q=L)},this.setOpaqueSort=function(L){gt=L},this.setTransparentSort=function(L){St=L},this.getClearColor=function(L){return L.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ft=!0){let ct=0;if(L){let ht=!1;if(K!==null){let Ot=K.texture.format;ht=y.has(Ot)}if(ht){let Ot=K.texture.type,kt=m.has(Ot),Dt=Kt.getClearColor(),zt=Kt.getClearAlpha(),Gt=Dt.r,ee=Dt.g,oe=Dt.b;kt?(b[0]=Gt,b[1]=ee,b[2]=oe,b[3]=zt,z.clearBufferuiv(z.COLOR,0,b)):(S[0]=Gt,S[1]=ee,S[2]=oe,S[3]=zt,z.clearBufferiv(z.COLOR,0,S))}else ct|=z.COLOR_BUFFER_BIT}Q&&(ct|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(ct|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&z.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Pn,!1),Kt.dispose(),bt.dispose(),wt.dispose(),et.dispose(),dt.dispose(),ut.dispose(),Ft.dispose(),Et.dispose(),_t.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",hu),Ht.removeEventListener("sessionend",uu),Qi.stop()};function be(L){L.preventDefault(),Ir("WebGLRenderer: Context Lost."),E=!0}function fe(){Ir("WebGLRenderer: Context Restored."),E=!1;let L=Y.autoReset,Q=Ut.enabled,ft=Ut.autoUpdate,ct=Ut.needsUpdate,ht=Ut.type;qt(),Y.autoReset=L,Ut.enabled=Q,Ut.autoUpdate=ft,Ut.needsUpdate=ct,Ut.type=ht}function Pn(L){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xn(L){let Q=L.target;Q.removeEventListener("dispose",Xn),ep(Q)}function ep(L){np(L),et.remove(L)}function np(L){let Q=et.get(L).programs;Q!==void 0&&(Q.forEach(function(ft){_t.releaseProgram(ft)}),L.isShaderMaterial&&_t.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ft,ct,ht,Ot){Q===null&&(Q=at);let kt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Dt=rp(L,Q,ft,ct,ht);w.setMaterial(ct,kt);let zt=ft.index,Gt=1;if(ct.wireframe===!0){if(zt=nt.getWireframeAttribute(ft),zt===void 0)return;Gt=2}let ee=ft.drawRange,oe=ft.attributes.position,Vt=ee.start*Gt,de=(ee.start+ee.count)*Gt;Ot!==null&&(Vt=Math.max(Vt,Ot.start*Gt),de=Math.min(de,(Ot.start+Ot.count)*Gt)),zt!==null?(Vt=Math.max(Vt,0),de=Math.min(de,zt.count)):oe!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,oe.count));let De=de-Vt;if(De<0||De===1/0)return;Ft.setup(ht,ct,Dt,ft,zt);let we,ve=It;if(zt!==null&&(we=yt.get(zt),ve=xt,ve.setIndex(we)),ht.isMesh)ct.wireframe===!0?(w.setLineWidth(ct.wireframeLinewidth*st()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(ht.isLine){let Ke=ct.linewidth;Ke===void 0&&(Ke=1),w.setLineWidth(Ke*st()),ht.isLineSegments?ve.setMode(z.LINES):ht.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else ht.isPoints?ve.setMode(z.POINTS):ht.isSprite&&ve.setMode(z.TRIANGLES);if(ht.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ve.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Ke=ht._multiDrawStarts,Bt=ht._multiDrawCounts,sn=ht._multiDrawCount,ce=zt?yt.get(zt).bytesPerElement:1,Sn=et.get(ct).currentProgram.getUniforms();for(let qn=0;qn<sn;qn++)Sn.setValue(z,"_gl_DrawID",qn),ve.render(Ke[qn]/ce,Bt[qn])}else if(ht.isInstancedMesh)ve.renderInstances(Vt,De,ht.count);else if(ft.isInstancedBufferGeometry){let Ke=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Bt=Math.min(ft.instanceCount,Ke);ve.renderInstances(Vt,De,Bt)}else ve.render(Vt,De)};function cu(L,Q,ft,ct){R!==null&&L.isNodeMaterial&&R.setObject(ct,L),F===!0&&Lt.setState(L,ft,!1),L.transparent===!0&&L.side===cn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,wo(L,Q,ct),L.side=ti,L.needsUpdate=!0,wo(L,Q,ct),L.side=cn):wo(L,Q,ct)}this.compile=function(L,Q,ft=null){ft===null&&(ft=L),R!==null&&R.renderStart(L,Q,ft),T=wt.get(ft),T.init(Q),p.push(T),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Q.layers)&&(T.pushLight(ht),ht.castShadow&&T.pushShadow(ht))}),L!==ft&&L.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Q.layers)&&(T.pushLight(ht),ht.castShadow&&T.pushShadow(ht))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),H=this.localClippingEnabled,F=Lt.init(this.clippingPlanes,H),F===!0&&Lt.setGlobalState(this.clippingPlanes,Q),R!==null&&Ut.render(T.state.shadowsArray,ft,Q);let ct=new Set;return L.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ot=ht.material;if(Ot)if(Array.isArray(Ot))for(let kt=0;kt<Ot.length;kt++){let Dt=Ot[kt];cu(Dt,ft,Q,ht),ct.add(Dt)}else cu(Ot,ft,Q,ht),ct.add(Ot)}),T=p.pop(),R!==null&&R.renderEnd(),ct},this.compileAsync=function(L,Q,ft=null){let ct=this.compile(L,Q,ft);return new Promise(ht=>{function Ot(){if(ct.forEach(function(kt){let zt=et.get(kt).currentProgram;(zt===void 0||zt.isReady())&&ct.delete(kt)}),ct.size===0){ht(L);return}setTimeout(Ot,10)}Ct.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let zl=null;function ip(L){zl&&zl(L)}function hu(){Qi.stop()}function uu(){Qi.start()}let Qi=new fd;Qi.setAnimationLoop(ip),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(L){zl=L,Ht.setAnimationLoop(L),L===null?Qi.stop():Qi.start()},Ht.addEventListener("sessionstart",hu),Ht.addEventListener("sessionend",uu),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(L,Q);let ft=Ht.enabled===!0&&Ht.isPresenting===!0,ct=_!==null&&(K===null||ft)&&_.begin(A,K);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(Q),Q=Ht.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,Q,K),T=wt.get(L,p.length),T.init(Q),T.state.textureUnits=X.getTextureUnits(),p.push(T),W.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ot.setFromProjectionMatrix(W,On,Q.reversedDepth),H=this.localClippingEnabled,F=Lt.init(this.clippingPlanes,H),M=bt.get(L,C.length),M.init(),C.push(M),Ht.enabled===!0&&Ht.isPresenting===!0){let kt=A.xr.getDepthSensingMesh();kt!==null&&Vl(kt,Q,-1/0,A.sortObjects)}Vl(L,Q,0,A.sortObjects),M.finish(),R!==null&&R.updateLights(T.state.lightsArray),A.sortObjects===!0&&M.sort(gt,St),pt=Ht.enabled===!1||Ht.isPresenting===!1||Ht.hasDepthSensing()===!1,pt&&Kt.addToRenderList(M,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),F===!0&&Lt.beginShadows();let ht=T.state.shadowsArray;if(Ut.render(ht,L,Q),F===!0&&Lt.endShadows(),(ct&&_.hasRenderPass())===!1){let kt=M.opaque,Dt=M.transmissive;if(T.setupLights(),Q.isArrayCamera){let zt=Q.cameras;if(Dt.length>0)for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt];du(kt,Dt,L,oe)}pt&&Kt.render(L);for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt];fu(M,L,oe,oe.viewport)}}else Dt.length>0&&du(kt,Dt,L,Q),pt&&Kt.render(L),fu(M,L,Q)}K!==null&&k===0&&(X.updateMultisampleRenderTarget(K),X.updateRenderTargetMipmap(K)),ct&&_.end(A),L.isScene===!0&&L.onAfterRender(A,L,Q),Ft.resetDefaultState(),O=-1,G=null,p.pop(),p.length>0?(T=p[p.length-1],X.setTextureUnits(T.state.textureUnits),F===!0&&Lt.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,R!==null&&R.renderEnd()};function Vl(L,Q,ft,ct){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ft=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLightProbeGrid)T.pushLightProbeGrid(L);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(ot)){ct&&j.setFromMatrixPosition(L.matrixWorld).applyMatrix4(W);let kt=ut.update(L),Dt=L.material;Dt.visible&&M.push(L,kt,Dt,ft,j.z,null,Q)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(ot))){let kt=ut.update(L),Dt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),j.copy(L.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),j.copy(kt.boundingSphere.center)),j.applyMatrix4(L.matrixWorld).applyMatrix4(W)),Array.isArray(Dt)){let zt=kt.groups;for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt],Vt=Dt[oe.materialIndex];Vt&&Vt.visible&&M.push(L,kt,Vt,ft,j.z,oe,Q)}}else Dt.visible&&M.push(L,kt,Dt,ft,j.z,null,Q)}}let Ot=L.children;for(let kt=0,Dt=Ot.length;kt<Dt;kt++)Vl(Ot[kt],Q,ft,ct)}function fu(L,Q,ft,ct){let{opaque:ht,transmissive:Ot,transparent:kt}=L;T.setupLightsView(ft),F===!0&&Lt.setGlobalState(A.clippingPlanes,ft),ct&&w.viewport(V.copy(ct)),ht.length>0&&So(ht,Q,ft),Ot.length>0&&So(Ot,Q,ft),kt.length>0&&So(kt,Q,ft),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function du(L,Q,ft,ct){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ct.id]===void 0){let Vt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ct.id]=new $e(1,1,{generateMipmaps:!0,type:Vt?ke:pn,minFilter:dn,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let Ot=T.state.transmissionRenderTarget[ct.id],kt=ct.viewport||V;Ot.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);let Dt=A.getRenderTarget(),zt=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(Mt),Tt=A.getClearAlpha(),Tt<1&&A.setClearColor(16777215,.5),A.clear(),pt&&Kt.render(ft);let ee=A.toneMapping;A.toneMapping=vn;let oe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),T.setupLightsView(ct),F===!0&&Lt.setGlobalState(A.clippingPlanes,ct),So(L,ft,ct),X.updateMultisampleRenderTarget(Ot),X.updateRenderTargetMipmap(Ot),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,De=Q.length;de<De;de++){let we=Q[de],{object:ve,geometry:Ke,material:Bt,group:sn}=we;if(Bt.side===cn&&ve.layers.test(ct.layers)){let ce=Bt.side;Bt.side=ln,Bt.needsUpdate=!0,pu(ve,ft,ct,Ke,Bt,sn),Bt.side=ce,Bt.needsUpdate=!0,Vt=!0}}Vt===!0&&(X.updateMultisampleRenderTarget(Ot),X.updateRenderTargetMipmap(Ot))}A.setRenderTarget(Dt,zt,Gt),A.setClearColor(Mt,Tt),oe!==void 0&&(ct.viewport=oe),A.toneMapping=ee}function So(L,Q,ft){let ct=Q.isScene===!0?Q.overrideMaterial:null;for(let ht=0,Ot=L.length;ht<Ot;ht++){let kt=L[ht],{object:Dt,geometry:zt,group:Gt}=kt,ee=kt.material;ee.allowOverride===!0&&ct!==null&&(ee=ct),Dt.layers.test(ft.layers)&&pu(Dt,Q,ft,zt,ee,Gt)}}function pu(L,Q,ft,ct,ht,Ot){R!==null&&ht.isNodeMaterial&&R.setObject(L,ht),L.onBeforeRender(A,Q,ft,ct,ht,Ot),L.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ht.onBeforeRender(A,Q,ft,ct,L,Ot),ht.transparent===!0&&ht.side===cn&&ht.forceSinglePass===!1?(ht.side=ln,ht.needsUpdate=!0,A.renderBufferDirect(ft,Q,ct,ht,L,Ot),ht.side=ti,ht.needsUpdate=!0,A.renderBufferDirect(ft,Q,ct,ht,L,Ot),ht.side=cn):A.renderBufferDirect(ft,Q,ct,ht,L,Ot),L.onAfterRender(A,Q,ft,ct,ht,Ot)}function wo(L,Q,ft){Q.isScene!==!0&&(Q=at);let ct=et.get(L),ht=T.state.lights,Ot=T.state.shadowsArray,kt=ht.state.version,Dt=_t.getParameters(L,ht.state,Ot,Q,ft,T.state.lightProbeGridArray),zt=_t.getProgramCacheKey(Dt),Gt=ct.programs;ct.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Q.environment:null,ct.fog=Q.fog;let ee=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ct.envMap=dt.get(L.envMap||ct.environment,ee),ct.envMapRotation=ct.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",Xn),Gt=new Map,ct.programs=Gt);let oe=Gt.get(zt);if(oe!==void 0){if(ct.currentProgram===oe&&ct.lightsStateVersion===kt)return gu(L,Dt),oe}else Dt.uniforms=_t.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,ft,Dt),L.onBeforeCompile(Dt,A),oe=_t.acquireProgram(Dt,zt),Gt.set(zt,oe),ct.uniforms=Dt.uniforms;let Vt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Vt.clippingPlanes=Lt.uniform),gu(L,Dt),ct.needsLights=ap(L),ct.lightsStateVersion=kt,ct.needsLights&&(Vt.ambientLightColor.value=ht.state.ambient,Vt.lightProbe.value=ht.state.probe,Vt.sunLights.value=ht.state.sun,Vt.sunLightShadows.value=ht.state.sunShadow,Vt.directionalLights.value=ht.state.directional,Vt.directionalLightShadows.value=ht.state.directionalShadow,Vt.spotLights.value=ht.state.spot,Vt.spotLightShadows.value=ht.state.spotShadow,Vt.rectAreaLights.value=ht.state.rectArea,Vt.ltc_1.value=ht.state.rectAreaLTC1,Vt.ltc_2.value=ht.state.rectAreaLTC2,Vt.pointLights.value=ht.state.point,Vt.pointLightShadows.value=ht.state.pointShadow,Vt.hemisphereLights.value=ht.state.hemi,Vt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Vt.sunShadowCascade.value=ht.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ht.state.spotLightMatrix,Vt.spotLightMap.value=ht.state.spotLightMap,Vt.pointShadowMatrix.value=ht.state.pointShadowMatrix),ct.lightProbeGrid=T.state.lightProbeGridArray.length>0,ct.currentProgram=oe,ct.uniformsList=null,oe}function mu(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=hr.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function gu(L,Q){let ft=et.get(L);ft.outputColorSpace=Q.outputColorSpace,ft.batching=Q.batching,ft.batchingColor=Q.batchingColor,ft.instancing=Q.instancing,ft.instancingColor=Q.instancingColor,ft.instancingMorph=Q.instancingMorph,ft.skinning=Q.skinning,ft.morphTargets=Q.morphTargets,ft.morphNormals=Q.morphNormals,ft.morphColors=Q.morphColors,ft.morphTargetsCount=Q.morphTargetsCount,ft.numClippingPlanes=Q.numClippingPlanes,ft.numIntersection=Q.numClipIntersection,ft.vertexAlphas=Q.vertexAlphas,ft.vertexTangents=Q.vertexTangents,ft.toneMapping=Q.toneMapping}function sp(L,Q){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition(Q.matrixWorld);for(let ft=0,ct=L.length;ft<ct;ft++){let ht=L[ft];if(ht.texture!==null&&ht.boundingBox.containsPoint(v))return ht}return null}function rp(L,Q,ft,ct,ht){Q.isScene!==!0&&(Q=at),X.resetTextureUnits();let Ot=Q.fog,kt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?Q.environment:null,Dt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,zt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Gt=dt.get(ct.envMap||kt,zt),ee=ct.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,oe=!!ft.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Vt=!!ft.morphAttributes.position,de=!!ft.morphAttributes.normal,De=!!ft.morphAttributes.color,we=vn;ct.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(we=A.toneMapping);let ve=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ke=ve!==void 0?ve.length:0,Bt=et.get(ct),sn=T.state.lights;if(F===!0&&(H===!0||L!==G)){let Se=L===G&&ct.id===O;Lt.setState(ct,L,Se)}let ce=!1;ct.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==sn.state.version||Bt.outputColorSpace!==Dt||ht.isBatchedMesh&&Bt.batching===!1||!ht.isBatchedMesh&&Bt.batching===!0||ht.isBatchedMesh&&Bt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Bt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Bt.instancing===!1||!ht.isInstancedMesh&&Bt.instancing===!0||ht.isSkinnedMesh&&Bt.skinning===!1||!ht.isSkinnedMesh&&Bt.skinning===!0||ht.isInstancedMesh&&Bt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Bt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Bt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Bt.instancingMorph===!1&&ht.morphTexture!==null||Bt.envMap!==Gt||ct.fog===!0&&Bt.fog!==Ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Lt.numPlanes||Bt.numIntersection!==Lt.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==oe||Bt.morphTargets!==Vt||Bt.morphNormals!==de||Bt.morphColors!==De||Bt.toneMapping!==we||Bt.morphTargetsCount!==Ke||!!Bt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Bt.__version=ct.version);let Sn=Bt.currentProgram;ce===!0&&(Sn=wo(ct,Q,ht),R&&ct.isNodeMaterial&&R.onUpdateProgram(ct,Sn,Bt));let qn=!1,Li=!1,Ms=!1,xe=Sn.getUniforms(),Ie=Bt.uniforms;if(w.useProgram(Sn.program)&&(qn=!0,Li=!0,Ms=!0),ct.id!==O&&(O=ct.id,Li=!0),Bt.needsLights){let Se=sp(T.state.lightProbeGridArray,ht);Bt.lightProbeGrid!==Se&&(Bt.lightProbeGrid=Se,Li=!0)}if(qn||G!==L){w.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",L.projectionMatrix),xe.setValue(z,"viewMatrix",L.matrixWorldInverse);let Di=xe.map.cameraPosition;Di!==void 0&&Di.setValue(z,B.setFromMatrixPosition(L.matrixWorld)),N.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&xe.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,Li=!0,Ms=!0)}if(Bt.needsLights&&(sn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",sn.state.sunShadowMap,X),sn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",sn.state.directionalShadowMap,X),sn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",sn.state.spotShadowMap,X),sn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",sn.state.pointShadowMap,X)),ht.isSkinnedMesh){xe.setOptional(z,ht,"bindMatrix"),xe.setOptional(z,ht,"bindMatrixInverse");let Se=ht.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),xe.setValue(z,"boneTexture",Se.boneTexture,X))}ht.isBatchedMesh&&(xe.setOptional(z,ht,"batchingTexture"),xe.setValue(z,"batchingTexture",ht._matricesTexture,X),xe.setOptional(z,ht,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",ht._indirectTexture,X),xe.setOptional(z,ht,"batchingColorTexture"),ht._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",ht._colorsTexture,X));let Ni=ft.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&J.update(ht,ft,Sn),(Li||Bt.receiveShadow!==ht.receiveShadow)&&(Bt.receiveShadow=ht.receiveShadow,xe.setValue(z,"receiveShadow",ht.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&Q.environment!==null&&(Ie.envMapIntensity.value=Q.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=i_()),Li){if(xe.setValue(z,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&op(Ie,Ms),Ot&&ct.fog===!0&&vt.refreshFogUniforms(Ie,Ot),vt.refreshMaterialUniforms(Ie,ct,$,tt,T.state.transmissionRenderTarget[L.id]),Bt.needsLights&&Bt.lightProbeGrid){let Se=Bt.lightProbeGrid;Ie.probesSH.value=Se.texture,Ie.probesMin.value.copy(Se.boundingBox.min),Ie.probesMax.value.copy(Se.boundingBox.max),Ie.probesResolution.value.copy(Se.resolution)}hr.upload(z,mu(Bt),Ie,X)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(hr.upload(z,mu(Bt),Ie,X),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&xe.setValue(z,"center",ht.center),xe.setValue(z,"modelViewMatrix",ht.modelViewMatrix),xe.setValue(z,"normalMatrix",ht.normalMatrix),xe.setValue(z,"modelMatrix",ht.matrixWorld),ct.uniformsGroups!==void 0){let Se=ct.uniformsGroups;for(let Di=0,bs=Se.length;Di<bs;Di++){let xu=Se[Di];Et.update(xu,Sn),Et.bind(xu,Sn)}}return Sn}function op(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.sunLights.needsUpdate=Q,L.sunLightShadows.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function ap(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(L,Q,ft){let ct=et.get(L);ct.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),et.get(L.texture).__webglTexture=Q,et.get(L.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ft,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let ft=et.get(L);ft.__webglFramebuffer=Q,ft.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(L,Q=0,ft=0){K=L,U=Q,k=ft;let ct=null,ht=!1,Ot=!1;if(L){let Dt=et.get(L);if(Dt.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(z.FRAMEBUFFER,Dt.__webglFramebuffer),V.copy(L.viewport),rt.copy(L.scissor),lt=L.scissorTest,w.viewport(V),w.scissor(rt),w.setScissorTest(lt),O=-1;return}else if(Dt.__webglFramebuffer===void 0)X.setupRenderTarget(L);else if(Dt.__hasExternalTextures)X.rebindTextures(L,et.get(L.texture).__webglTexture,et.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ee=L.depthTexture;if(Dt.__boundDepthTexture!==ee){if(ee!==null&&et.has(ee)&&(L.width!==ee.image.width||L.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(L)}}let zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ot=!0);let Gt=et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Gt[Q])?ct=Gt[Q][ft]:ct=Gt[Q],ht=!0):L.samples>0&&X.useMultisampledRTT(L)===!1?ct=et.get(L).__webglMultisampledFramebuffer:Array.isArray(Gt)?ct=Gt[ft]:ct=Gt,V.copy(L.viewport),rt.copy(L.scissor),lt=L.scissorTest}else V.copy(At).multiplyScalar($).floor(),rt.copy(it).multiplyScalar($).floor(),lt=q;if(ft!==0&&(ct=I),w.bindFramebuffer(z.FRAMEBUFFER,ct)&&w.drawBuffers(L,ct),w.viewport(V),w.scissor(rt),w.setScissorTest(lt),ht){let Dt=et.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,ft)}else if(Ot){let Dt=Q;for(let zt=0;zt<L.textures.length;zt++){let Gt=et.get(L.textures[zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,ft,Dt)}}else if(L!==null&&ft!==0){let Dt=et.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,ft)}O=-1};function yu(L){let Q=et.get(L);return(Q.__readFormat!==L.format||Q.__readType!==L.type)&&(Q.__readFormat=L.format,Q.__readType=L.type,Q.__formatReadable=N.textureFormatReadable(L.format),Q.__typeReadable=N.textureTypeReadable(L.type)),Q}this.readRenderTargetPixels=function(L,Q,ft,ct,ht,Ot,kt,Dt=0){if(!(L&&L.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt){w.bindFramebuffer(z.FRAMEBUFFER,zt);try{let Gt=L.textures[Dt],ee=Gt.format,oe=Gt.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);let Vt=yu(Gt);if(Vt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-ct&&ft>=0&&ft<=L.height-ht&&z.readPixels(Q,ft,ct,ht,Pt.convert(ee),Pt.convert(oe),Ot)}finally{let Gt=K!==null?et.get(K).__webglFramebuffer:null;w.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ft,ct,ht,Ot,kt,Dt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt)if(Q>=0&&Q<=L.width-ct&&ft>=0&&ft<=L.height-ht){w.bindFramebuffer(z.FRAMEBUFFER,zt);let Gt=L.textures[Dt],ee=Gt.format,oe=Gt.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);let Vt=yu(Gt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.bufferData(z.PIXEL_PACK_BUFFER,Ot.byteLength,z.STREAM_READ),z.readPixels(Q,ft,ct,ht,Pt.convert(ee),Pt.convert(oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let De=K!==null?et.get(K).__webglFramebuffer:null;w.bindFramebuffer(z.FRAMEBUFFER,De);let we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await kf(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ot),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(de),z.deleteSync(we),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ft=0){let ct=Math.pow(2,-ft),ht=Math.floor(L.image.width*ct),Ot=Math.floor(L.image.height*ct),kt=Q!==null?Q.x:0,Dt=Q!==null?Q.y:0;X.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,ft,0,0,kt,Dt,ht,Ot),w.unbindTexture()},this.copyTextureToTexture=function(L,Q,ft=null,ct=null,ht=0,Ot=0){let kt,Dt,zt,Gt,ee,oe,Vt,de,De,we=L.isCompressedTexture?L.mipmaps[Ot]:L.image;if(ft!==null)kt=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,zt=ft.isBox3?ft.max.z-ft.min.z:1,Gt=ft.min.x,ee=ft.min.y,oe=ft.isBox3?ft.min.z:0;else{let Ie=Math.pow(2,-ht);kt=Math.floor(we.width*Ie),Dt=Math.floor(we.height*Ie),L.isDataArrayTexture?zt=we.depth:L.isData3DTexture?zt=Math.floor(we.depth*Ie):zt=1,Gt=0,ee=0,oe=0}ct!==null?(Vt=ct.x,de=ct.y,De=ct.z):(Vt=0,de=0,De=0);let ve=Pt.convert(Q.format),Ke=Pt.convert(Q.type),Bt;Q.isData3DTexture?(X.setTexture3D(Q,0),Bt=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(X.setTexture2DArray(Q,0),Bt=z.TEXTURE_2D_ARRAY):(X.setTexture2D(Q,0),Bt=z.TEXTURE_2D),w.activeTexture(z.TEXTURE0),w.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),w.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),w.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);let sn=w.getParameter(z.UNPACK_ROW_LENGTH),ce=w.getParameter(z.UNPACK_IMAGE_HEIGHT),Sn=w.getParameter(z.UNPACK_SKIP_PIXELS),qn=w.getParameter(z.UNPACK_SKIP_ROWS),Li=w.getParameter(z.UNPACK_SKIP_IMAGES);w.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),w.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),w.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),w.pixelStorei(z.UNPACK_SKIP_ROWS,ee),w.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Ms=L.isDataArrayTexture||L.isData3DTexture,xe=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let Ie=et.get(L),Ni=et.get(Q),Se=et.get(Ie.__renderTarget),Di=et.get(Ni.__renderTarget);w.bindFramebuffer(z.READ_FRAMEBUFFER,Se.__webglFramebuffer),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let bs=0;bs<zt;bs++)Ms&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(L).__webglTexture,ht,oe+bs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(Q).__webglTexture,Ot,De+bs)),z.blitFramebuffer(Gt,ee,kt,Dt,Vt,de,kt,Dt,z.DEPTH_BUFFER_BIT,z.NEAREST);w.bindFramebuffer(z.READ_FRAMEBUFFER,null),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ht!==0||L.isRenderTargetTexture||et.has(L)){let Ie=et.get(L),Ni=et.get(Q);w.bindFramebuffer(z.READ_FRAMEBUFFER,P),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let Se=0;Se<zt;Se++)Ms?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.__webglTexture,ht,oe+Se):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,ht),xe?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ni.__webglTexture,Ot,De+Se):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ni.__webglTexture,Ot),ht!==0?z.blitFramebuffer(Gt,ee,kt,Dt,Vt,de,kt,Dt,z.COLOR_BUFFER_BIT,z.NEAREST):xe?z.copyTexSubImage3D(Bt,Ot,Vt,de,De+Se,Gt,ee,kt,Dt):z.copyTexSubImage2D(Bt,Ot,Vt,de,Gt,ee,kt,Dt);w.bindFramebuffer(z.READ_FRAMEBUFFER,null),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else xe?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,Ke,we.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,we.data):z.texSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,Ke,we):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ot,Vt,de,kt,Dt,ve,Ke,we.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ot,Vt,de,we.width,we.height,ve,we.data):z.texSubImage2D(z.TEXTURE_2D,Ot,Vt,de,kt,Dt,ve,Ke,we);w.pixelStorei(z.UNPACK_ROW_LENGTH,sn),w.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ce),w.pixelStorei(z.UNPACK_SKIP_PIXELS,Sn),w.pixelStorei(z.UNPACK_SKIP_ROWS,qn),w.pixelStorei(z.UNPACK_SKIP_IMAGES,Li),Ot===0&&Q.generateMipmaps&&z.generateMipmap(Bt),w.unbindTexture()},this.initRenderTarget=function(L){et.get(L).__webglFramebuffer===void 0&&X.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?X.setTextureCube(L,0):L.isData3DTexture?X.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?X.setTexture2DArray(L,0):X.setTexture2D(L,0),w.unbindTexture()},this.resetState=function(){U=0,k=0,K=null,w.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function dh(r,t){if(t===Wc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===or||t===oo){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===or)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function _d(r){let t=new Map,e=new Map,n=r.clone();return vd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function vd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)vd(r.children[n],t.children[n],e)}var gl=class extends zn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new vh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new yl(e,re.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yl(e,re.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Nh(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ai.extractUrlBase(t);o=Ai.resolveURL(c,this.path)}else o=Ai.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(f){e(f),s.manager.itemEnd(t)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Td){try{o[re.KHR_BINARY_GLTF]=new Dh(t)}catch(u){i&&i(u);return}s=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vh(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new xh;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new Uh(s,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new Fh;break;case re.KHR_MESH_QUANTIZATION:o[u]=new Oh;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function s_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Ne(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yh=class{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,f=new Xt(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Re);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ei(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jr(f),c.distance=u;break;case"spot":c=new Kr(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},xh=class{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(t,e,n){let i=[];t.color=new Xt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Re),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Pe))}return Promise.all(i)}},_h=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(s,s)}return Promise.all(i)}},Mh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Sh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Re)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Pe)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},wh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Th=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(s[0],s[1],s[2],Re),Promise.all(i)}},Eh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Ah=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(s[0],s[1],s[2],Re),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Pe)),Promise.all(i)}},Rh=class{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ch=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ih=class{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Ph=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Lh=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},yl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,u=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(d),f,u,h,i.mode,i.filter),d})})}else return null}},Nh=class{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==An.TRIANGLES&&c.mode!==An.TRIANGLE_STRIP&&c.mode!==An.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let g of u){let x=new Yt,y=new Z,m=new me,b=new Z(1,1,1),S=new Fr(g.geometry,g.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(y,m,b));let v=null;for(let M in l)if(M==="_COLOR_0"){let T=l[M];S.instanceColor=new _i(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let C=S.geometry;v=new Je,v.name=C.name;for(let p in C.attributes)v.setAttribute(p,C.attributes[p]);for(let p in C.morphAttributes)v.morphAttributes[p]=C.morphAttributes[p];C.index!==null&&v.setIndex(C.index),v.morphTargetsRelative=C.morphTargetsRelative;for(let p of C.groups)v.addGroup(p.start,p.count,p.materialIndex);C.boundingBox!==null&&(v.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(v.boundingSphere=C.boundingSphere.clone()),v.drawRange.start=C.drawRange.start,v.drawRange.count=C.drawRange.count,v.userData=Object.assign({},C.userData),S.geometry=v}let T=l[M];v.setAttribute(M,new _i(T.array,T.itemSize,T.normalized))}Ee.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Td="glTF",ho=12,Md={JSON:1313821514,BIN:5130562},Dh=class{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ho,s=new DataView(t,ho),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Md.JSON){let c=new Uint8Array(t,ho+o,a);this.content=n.decode(c)}else if(l===Md.BIN){let c=ho+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let u=kh[f]||f.toLowerCase();a[u]=o[f]}for(let f in t.attributes){let u=kh[f]||f.toLowerCase();if(o[f]!==void 0){let h=n.accessors[t.attributes[f]],d=dr[h.componentType];c[u]=d.name,l[u]=h.normalized===!0}}return e.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){i.decodeDracoFile(f,function(d){for(let g in d.attributes){let x=d.attributes[g],y=l[g];y!==void 0&&(x.normalized=y)}u(d)},a,c,Re,h)})})}},Fh=class{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Oh=class{constructor(){this.name=re.KHR_MESH_QUANTIZATION}},xl=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-e,u=(n-e)/f,h=u*u,d=h*u,g=t*c,x=g-c,y=-2*d+3*h,m=d-h,b=1-y,S=m-h+u;for(let v=0;v!==a;v++){let M=o[x+v+a],T=o[x+v+l]*f,C=o[g+v+a],p=o[g+v]*f;s[v]=b*M+S*T+y*C+m*p}return s}},r_=new me,Bh=class extends xl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return r_.fromArray(s).normalize().toArray(s),s}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bd={9728:Le,9729:ae,9984:wa,9985:nr,9986:ps,9987:dn},Sd={33071:Oe,33648:Hi,10497:Tn},ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},o_={CUBICSPLINE:void 0,LINEAR:os,STEP:rs},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),r.DefaultMaterial}function ys(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function l_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,f=t.length;c<f;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,f=t.length;c<f;c++){let u=t[c];if(n){let h=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function c_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h_(r){let t,e=r.extensions&&r.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+gh(e.attributes):t=r.indices+":"+gh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+gh(r.targets[n]);return t}function gh(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function zh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var f_=new Yt,Vh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new s_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new qr(this.options.manager):this.textureLoader=new Zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ys(s,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())s(f,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ai.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=ph[i.type],a=dr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new _e(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=ph[i.type],c=dr[i.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,y;if(d&&d!==u){let m=Math.floor(h/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=e.cache.get(b);S||(x=new c(a,m*d,i.count*d/f),S=new Xs(x,d/f),e.cache.add(b,S)),y=new qs(S,l,h%d/f,g)}else a===null?x=new c(i.count*l):x=new c(a,h,i.count*l),y=new _e(x,l,g);if(i.sparse!==void 0){let m=ph.SCALAR,b=dr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new b(o[1],S,i.sparse.count*m),T=new c(o[2],v,i.sparse.count*l);a!==null&&(y=new _e(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let C=0,p=M.length;C<p;C++){let _=M[C];if(y.setX(_,T[C*l]),l>=2&&y.setY(_,T[C*l+1]),l>=3&&y.setZ(_,T[C*l+2]),l>=4&&y.setW(_,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=g}return y})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return f.magFilter=bd[h.magFilter]||ae,f.minFilter=bd[h.minFilter]||dn,f.wrapS=Sd[h.wrapS]||Tn,f.wrapT=Sd[h.wrapT]||Tn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Le&&f.minFilter!==ae,i.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(h,d){let g=h;e.isImageBitmapLoader===!0&&(g=function(x){let y=new Be(x);y.needsUpdate=!0,h(y)}),e.load(Ai.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||u_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[re.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new js,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Mi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){let u=i[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Re),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=cn);let f=s.alphaMode||mh.OPAQUE;if(f===mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===mh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==kn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Jt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==kn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==kn){let u=s.emissiveFactor;a.emissive=new Xt().setRGB(u[0],u[1],u[2],Re)}return s.emissiveTexture!==void 0&&o!==kn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Pe)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),si(u,s),e.associations.set(u,{materials:t}),s.extensions&&ys(i,u,s),u})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return wd(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],f=h_(c),u=i[f];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=wd(new Je,c,e),c.mode===An.TRIANGLE_STRIP?h=h.then(d=>dh(d,oo)):c.mode===An.TRIANGLE_FAN&&(h=h.then(d=>dh(d,or))),i[f]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?a_(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let d=0,g=f.length;d<g;d++){let x=f[d],y=o[d],m,b=c[d];if(y.mode===An.TRIANGLES||y.mode===An.TRIANGLE_STRIP||y.mode===An.TRIANGLE_FAN||y.mode===void 0){let S=s.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&v?new Ur(x,b):new Ae(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(y.mode===An.LINES)m=new Or(x,b);else if(y.mode===An.LINE_STRIP)m=new hs(x,b);else if(y.mode===An.LINE_LOOP)m=new Br(x,b);else if(y.mode===An.POINTS)m=new kr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(m.geometry.morphAttributes).length>0&&c_(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),si(m,s),y.extensions&&ys(i,m,y),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&ys(i,u[0],s),u[0];let h=new xn;s.extensions&&ys(i,h,s),e.associations.set(h,{meshes:t});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(ar.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let u=o[c];if(u){a.push(u);let h=new Yt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new cs(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],f=[];for(let u=0,h=i.channels.length;u<h;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,y=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],g=u[2],x=u[3],y=u[4],m=[];for(let S=0,v=h.length;S<v;S++){let M=h[S],T=d[S],C=g[S],p=x[S],_=y[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,T,C,p,_);if(A)for(let E=0;E<A.length;E++)m.push(A[E])}let b=new Wr(s,void 0,m);return si(b,i),b})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,f_)});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,g=u[0];f.pivot=new Z().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],g.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let f;if(s.isBone===!0?f=new Ys:c.length>1?f=new xn:c.length===1?f=c[0]:f=new Ee,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=o),si(f,s),s.extensions&&ys(n,f,s),s.matrix!==void 0){let u=new Yt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new xn;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&ys(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?s.add(_d(h)):s.add(h)}let c=f=>{let u=new Map;for(let[h,d]of i.associations)(h instanceof un||h instanceof Be)&&u.set(h,d);return f.traverse(h=>{let d=i.associations.get(h);d!=null&&u.set(h,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Zi[s.path]===Zi.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let f;switch(Zi[s.path]){case Zi.weights:f=Si;break;case Zi.rotation:f=wi;break;case Zi.translation:case Zi.scale:f=Wi;break;default:n.itemSize===1?f=Si:f=Wi;break}let u=i.interpolation!==void 0?o_[i.interpolation]:os,h=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new f(l[d]+"."+Zi[s.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=zh(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof wi?Bh:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d_(r,t,e){let n=t.attributes,i=new _n;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new Z(l[0],l[1],l[2]),new Z(c[0],c[1],c[2])),a.normalized){let f=zh(dr[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new Z,l=new Z;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let h=e.json.accessors[u.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let x=zh(dr[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function wd(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=kh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ie.workingColorSpace!==Re&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),si(r,t),d_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?l_(r,t.targets,e):r})}var _l=class extends Xr{constructor(t){super(t),this.type=ke}parse(t){let o=function(p,_){switch(p){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},u=function(p,_,A){_=_||1024;let R=p.pos,I=-1,P=0,D="",U=String.fromCharCode.apply(null,new Uint16Array(p.subarray(R,R+128)));for(;0>(I=U.indexOf(`
`))&&P<_&&R<p.byteLength;)D+=U,P+=U.length,R+=128,U=String.fromCharCode.apply(null,new Uint16Array(p.subarray(R,R+128)));return-1<I?(A!==!1&&(p.pos+=P+I+1),D+U.slice(0,I)):!1},h=function(p){let _=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},D,U;for((p.pos>=p.byteLength||!(D=u(p)))&&o(1,"no header found"),(U=D.match(_))||o(3,"bad initial token"),P.valid|=1,P.programtype=U[1],P.string+=D+`
`;D=u(p),D!==!1;){if(P.string+=D+`
`,D.charAt(0)==="#"){P.comments+=D+`
`;continue}if((U=D.match(A))&&(P.gamma=parseFloat(U[1])),(U=D.match(E))&&(P.exposure=parseFloat(U[1])),(U=D.match(R))&&(P.valid|=2,P.format=U[1]),(U=D.match(I))&&(P.valid|=4,P.height=parseInt(U[1],10),P.width=parseInt(U[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},d=function(p,_,A){let E=_;if(E<8||E>32767||p[0]!==2||p[1]!==2||p[2]&128)return new Uint8Array(p);E!==(p[2]<<8|p[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*_*A);R.length||o(4,"unable to allocate buffer space");let I=0,P=0,D=4*E,U=new Uint8Array(4),k=new Uint8Array(D),K=A;for(;K>0&&P<p.byteLength;){P+4>p.byteLength&&o(1),U[0]=p[P++],U[1]=p[P++],U[2]=p[P++],U[3]=p[P++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=E)&&o(3,"bad rgbe scanline format");let O=0,G;for(;O<D&&P<p.byteLength;){G=p[P++];let rt=G>128;if(rt&&(G-=128),(G===0||O+G>D)&&o(3,"bad scanline data"),rt){let lt=p[P++];for(let Mt=0;Mt<G;Mt++)k[O++]=lt}else k.set(p.subarray(P,P+G),O),O+=G,P+=G}let V=E;for(let rt=0;rt<V;rt++){let lt=0;R[I]=k[rt+lt],lt+=E,R[I+1]=k[rt+lt],lt+=E,R[I+2]=k[rt+lt],lt+=E,R[I+3]=k[rt+lt],I+=4}K--}return R},g=function(p,_,A,E){let R=p[_+3],I=Math.pow(2,R-128)/255;A[E+0]=p[_+0]*I,A[E+1]=p[_+1]*I,A[E+2]=p[_+2]*I,A[E+3]=1},x=function(p,_,A,E){let R=p[_+3],I=Math.pow(2,R-128)/255;A[E+0]=$n.toHalfFloat(Math.min(p[_+0]*I,65504)),A[E+1]=$n.toHalfFloat(Math.min(p[_+1]*I,65504)),A[E+2]=$n.toHalfFloat(Math.min(p[_+2]*I,65504)),A[E+3]=$n.toHalfFloat(1)},y=new Uint8Array(t);y.pos=0;let m=h(y),b=m.width,S=m.height,v=d(y.subarray(y.pos),b,S),M,T,C;switch(this.type){case qe:C=v.length/4;let p=new Float32Array(C*4);for(let A=0;A<C;A++)g(v,A*4,p,A*4);M=p,T=qe;break;case ke:C=v.length/4;let _=new Uint16Array(C*4);for(let A=0;A<C;A++)x(v,A*4,_,A*4);M=_,T=ke;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:S,data:M,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T,colorSpace:Re,minFilter:ae,magFilter:ae,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Mn=Uint8Array,pr=Uint16Array,p_=Int32Array,Ed=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ad=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),m_=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Rd=function(r,t){for(var e=new pr(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new p_(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Cd=Rd(Ed,2),Id=Cd.b,g_=Cd.r;Id[28]=258,g_[258]=28;var Pd=Rd(Ad,0),y_=Pd.b,Qb=Pd.r,Wh=new pr(32768);for(ue=0;ue<32768;++ue)Ci=(ue&43690)>>1|(ue&21845)<<1,Ci=(Ci&52428)>>2|(Ci&13107)<<2,Ci=(Ci&61680)>>4|(Ci&3855)<<4,Wh[ue]=((Ci&65280)>>8|(Ci&255)<<8)>>1;var Ci,ue,uo=(function(r,t,e){for(var n=r.length,i=0,s=new pr(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new pr(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new pr(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],f=t-r[i],u=o[r[i]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)a[Wh[u]>>l]=c}else for(a=new pr(n),i=0;i<n;++i)r[i]&&(a[i]=Wh[o[r[i]-1]++]>>15-r[i]);return a}),fo=new Mn(288);for(ue=0;ue<144;++ue)fo[ue]=8;var ue;for(ue=144;ue<256;++ue)fo[ue]=9;var ue;for(ue=256;ue<280;++ue)fo[ue]=7;var ue;for(ue=280;ue<288;++ue)fo[ue]=8;var ue,Ld=new Mn(32);for(ue=0;ue<32;++ue)Ld[ue]=5;var ue;var x_=uo(fo,9,1);var __=uo(Ld,5,1),Hh=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Hn=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Gh=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},v_=function(r){return(r+7)/8|0},M_=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new Mn(r.subarray(t,e))};var b_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gn=function(r,t,e){var n=new Error(t||b_[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Gn),!e)throw n;return n},S_=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new Mn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Mn(i*3));var c=function(At){var it=e.length;if(At>it){var q=new Mn(Math.max(it*2,At));q.set(e),e=q}},f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,g=t.d,x=t.m,y=t.n,m=i*8;do{if(!d){f=Hn(r,u,1);var b=Hn(r,u+1,3);if(u+=3,b)if(b==1)d=x_,g=__,x=9,y=5;else if(b==2){var T=Hn(r,u,31)+257,C=Hn(r,u+10,15)+4,p=T+Hn(r,u+5,31)+1;u+=14;for(var _=new Mn(p),A=new Mn(19),E=0;E<C;++E)A[m_[E]]=Hn(r,u+E*3,7);u+=C*3;for(var R=Hh(A),I=(1<<R)-1,P=uo(A,R,1),E=0;E<p;){var D=P[Hn(r,u,I)];u+=D&15;var S=D>>4;if(S<16)_[E++]=S;else{var U=0,k=0;for(S==16?(k=3+Hn(r,u,3),u+=2,U=_[E-1]):S==17?(k=3+Hn(r,u,7),u+=3):S==18&&(k=11+Hn(r,u,127),u+=7);k--;)_[E++]=U}}var K=_.subarray(0,T),O=_.subarray(T);x=Hh(K),y=Hh(O),d=uo(K,x,1),g=uo(O,y,1)}else Gn(1);else{var S=v_(u)+4,v=r[S-4]|r[S-3]<<8,M=S+v;if(M>i){l&&Gn(0);break}a&&c(h+v),e.set(r.subarray(S,M),h),t.b=h+=v,t.p=u=M*8,t.f=f;continue}if(u>m){l&&Gn(0);break}}a&&c(h+131072);for(var G=(1<<x)-1,V=(1<<y)-1,rt=u;;rt=u){var U=d[Gh(r,u)&G],lt=U>>4;if(u+=U&15,u>m){l&&Gn(0);break}if(U||Gn(2),lt<256)e[h++]=lt;else if(lt==256){rt=u,d=null;break}else{var Mt=lt-254;if(lt>264){var E=lt-257,Tt=Ed[E];Mt=Hn(r,u,(1<<Tt)-1)+Id[E],u+=Tt}var Rt=g[Gh(r,u)&V],tt=Rt>>4;Rt||Gn(3),u+=Rt&15;var O=y_[tt];if(tt>3){var Tt=Ad[tt];O+=Gh(r,u)&(1<<Tt)-1,u+=Tt}if(u>m){l&&Gn(0);break}a&&c(h+131072);var $=h+Mt;if(h<O){var gt=s-O,St=Math.min(O,$);for(gt+h<0&&Gn(3);h<St;++h)e[h]=n[gt+h]}for(;h<$;++h)e[h]=e[h-O]}}t.l=d,t.p=rt,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=g,t.n=y)}while(!f);return h!=e.length&&o?M_(e,0,h):e.subarray(0,h)};var w_=new Mn(0);var T_=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Gn(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},E_=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Nd(r,t){var e=T_(r);return e+8>r.length&&Gn(6,"invalid gzip data"),S_(r.subarray(e,-8),{i:2},t&&t.out||new Mn(E_(r)),t&&t.dictionary)}var A_=typeof TextDecoder<"u"&&new TextDecoder,R_=0;try{A_.decode(w_,{stream:!0}),R_=1}catch{}var Te={soft:[.35,.2,"warm"],happy:[.7,.5,"warm"],love:[.8,.35,"warm"],shy:[.45,.45,"warm"],playful:[.6,.6,"warm"],excited:[.8,.85,"warm"],surprised:[.2,.8,"open"],tired:[0,.1,"low"],worried:[-.4,.5,"low"],sad:[-.6,.25,"sad"],hurt:[-.6,.5,"sad"],crying:[-.85,.6,"sad"],pouty:[-.2,.4,"cross"],annoyed:[-.45,.6,"cross"],angry:[-.75,.85,"cross"]},C_=[["soft","happy"],["soft","love"],["soft","shy"],["soft","playful"],["soft","worried"],["soft","sad"],["soft","tired"],["soft","surprised"],["soft","pouty"],["happy","love"],["happy","playful"],["happy","excited"],["happy","shy"],["happy","surprised"],["love","shy"],["playful","shy"],["playful","excited"],["playful","pouty"],["excited","surprised"],["surprised","worried"],["worried","sad"],["worried","hurt"],["worried","annoyed"],["worried","tired"],["tired","sad"],["sad","hurt"],["sad","crying"],["sad","pouty"],["hurt","crying"],["hurt","annoyed"],["hurt","angry"],["hurt","pouty"],["pouty","annoyed"],["annoyed","angry"]],vl={};for(let r of Object.keys(Te))vl[r]=new Set;for(let[r,t]of C_)vl[r].add(t),vl[t].add(r);var mr={grin:2.5,smile:3,giggle:1.2,laugh:1.8,smirk:1.5,wink:.5,sigh:3.5,gasp:.8,eyeroll:1,sniffle:.6},Xh={grin:{cross:"smirk",sad:"smile",low:"smile"},giggle:{cross:"smirk",sad:"smile",low:"smile"},laugh:{cross:"smirk"},wink:{cross:null,sad:null,low:null,open:null},smirk:{sad:null},eyeroll:{sad:null,low:null}},Dd={grin:"happy",smile:"soft",giggle:"playful",laugh:"happy",smirk:"playful",wink:"playful",gasp:"surprised",sniffle:"sad",blush:"shy"},I_={smiling:"smile",smiles:"smile",grins:"grin",grinning:"grin",giggles:"giggle",giggling:"giggle",laughs:"laugh",laughing:"laugh",smirks:"smirk",smirking:"smirk",winks:"wink",winking:"wink",sighs:"sigh",sighing:"sigh",gasps:"gasp","eye roll":"eyeroll","eye-roll":"eyeroll","rolls eyes":"eyeroll",sniff:"sniffle",sniffles:"sniffle",blushes:"blush",blushing:"blush",teary:"crying",tearful:"crying",tears:"crying",cry:"crying",cries:"crying",sobbing:"crying",weeping:"crying",warm:"soft",calm:"soft",gentle:"soft",neutral:"soft",serious:"soft",tender:"love",loving:"love",cheeky:"playful",teasing:"playful",naughty:"playful",pout:"pouty",pouting:"pouty",sulky:"pouty",naraz:"pouty",irritated:"annoyed",cross:"annoyed",mad:"angry",furious:"angry",upset:"hurt",low:"sad",concerned:"worried",sleepy:"tired",shocked:"surprised"},Fd=new Set([...Object.keys(Te),...Object.keys(mr),"blush"]);function Od(r){let t=String(r||"").toLowerCase().split(/\s+/).filter(Boolean).join(" ");return t=I_[t]||t,Fd.has(t)?t:null}var Ml=1.5,Bd=.6,P_=20,L_=90,qh=.6,N_=.3,D_={sad:45,cross:30},bl={tears:{attack:4,half:90},redness:{attack:12,half:360},blush:{attack:8,half:60},flush:{attack:5,half:60}},mo=Object.keys(bl),U_={surprised:.55,annoyed:.75,angry:.8,excited:.8,sad:.93,hurt:.92,crying:.88},F_={crying:{tears:1,redness:.8},hurt:{tears:.35,redness:.25},sad:{tears:.2},shy:{blush:.6},love:{blush:.25},angry:{flush:.7},annoyed:{flush:.3}},O_={loving:"love",playful:"playful",caring:"soft",excited:"excited",pouty:"pouty",tired:"tired",thoughtful:"soft",low:"sad"},B_={playful:"playful",pouty:"pouty",low:"sad",excited:"excited",caring:"soft",loving:"love",thoughtful:"soft"},k_=/(?<=[.!?।…])\s+|\n+/u,z_=[["laugh",/\b(?:haha+\w*|lol|lmao)\b|हाहा|😂|🤣/iu],["giggle",/\b(?:hehe+|hihi+)\b|हेहे|🤭/iu],["sigh",/^\W*(?:uff+|haye|hmm+)\b|^\W*(?:उफ़्फ़|उफ़|हाय|हम्म)/iu],["wink",/😉|😜/u],["blush",/\bsharma\w*|शर्मा|😳|☺|🙈/iu],["gasp",/^\W*(?:omg|oh my god)\b|हे भगवान|😱/iu],["crying",/😭|\bro (?:rahi|padi|di)\b|रो (?:रही|पड़ी|दी)/iu],["pouty",/\bhmph\b|😤|😒|\bkutti\b/iu],["sad",/😢|😔|🥺/u]];function Yh(r){return String(r||"").split(k_).map(t=>(t||"").trim()).filter(Boolean)}function Sl(r){return z_.filter(([,t])=>t.test(r||"")).map(([t])=>t)}var Ud=r=>String(r).toLowerCase().replace(/[^\p{L}\p{N}\p{M}_]/gu,"");function V_(r,t){let e=(i,s,o,a)=>{let l=0,c=0,f=0,u={};for(let h=i;h<s;h++){let d={};for(let g=o;g<a;g++)if(r[h]===t[g]){let x=(u[g-1]||0)+1;d[g]=x,x>l&&(l=x,c=h-x+1,f=g-x+1)}Object.assign(u,{});for(let g in u)delete u[g];Object.assign(u,d)}return l?l+e(i,c,o,f)+e(c+l,s,f+l,a):0},n=r.length+t.length;return n?2*e(0,r.length,0,t.length)/n:0}var H_=(r,t)=>Math.hypot(Te[r][0]-Te[t][0],Te[r][1]-Te[t][1]);function po(r,t){if(r===t)return[r];let e={[r]:[0,[r]]},n=[[0,[r]]];for(;n.length;){n.sort((a,l)=>a[0]-l[0]);let[i,s]=n.shift(),o=s[s.length-1];if(o===t)return s;if(!(i>e[o][0]))for(let a of[...vl[o]].sort()){let l=i+1e3+H_(o,a)+([Te[r][2],Te[t][2]].includes(Te[a][2])?0:.5);(!(a in e)||l<e[a][0])&&(e[a]=[l,[...s,a]],n.push([l,[...s,a]]))}}return[r,t]}function kd(r){let t=r||{},e=parseInt(t.level||1,10)||1;return[O_[t.mood]||"soft",Math.round((.25+.1*Math.min(3,Math.max(1,e)))*100)/100,!!t.residue]}function zd(r=["soft",.35]){return{t:0,emotion:r[0],intensity:r[1],body:Object.fromEntries(mo.map(t=>[t,0]))}}var $i=r=>Math.round(r*1e3)/1e3;function Kh(r,t,e=["soft",.35]){if(!r)return zd(e);let n=Math.max(0,Number(t)-Number(r.t||0)),i={};for(let c of mo)i[c]=$i(Number((r.body||{})[c]||0)*Math.pow(.5,n/bl[c].half));let s=r.emotion in Te?r.emotion:e[0],o=po(s,e[0]),a=D_[Te[s][2]]||P_;s=o[Math.min(o.length-1,Math.floor(n/a))];let l=Number(r.intensity||e[1]);return l=e[1]+(l-e[1])*Math.pow(.5,n/L_),{t:Number(t),emotion:s,intensity:$i(l),body:i}}function G_(r){let t=(r.toLowerCase().match(/[aeiouy]+/g)||[]).length,e=(r.match(/[अ-औा-ौ]/g)||[]).length+(r.match(/[क-ह](?![ा-्])/g)||[]).length;return t+e}function jh(r){return Math.round((Math.max(.8,G_(r)/3.95)+.45)*100)/100}function wl(r,t,e=!1){let n=Object.fromEntries(mo.map(i=>[i,0]));for(let[i,s]of Object.entries(F_[r]||{}))n[i]=s*t;return e&&(n.blush=Math.max(n.blush,.8)),n}function Zh(r,t,e){let n={};for(let i of mo){let s=r[i]||0,o=t[i]||0;i==="redness"&&(o=Math.max(o,.7*(r.tears||0))),o>s?s=o+(s-o)*Math.exp(-e/bl[i].attack):s=o+(s-o)*Math.pow(.5,e/bl[i].half),n[i]=s}return n}function W_(r,t,e,n=.1){let i={...r},s=Math.max(1,Math.round(e/n));for(let o=0;o<s;o++){let a=o/s,l=t.beats.filter(c=>c.at<=a).pop();i=Zh(i,wl(l.emotion,l.intensity,t.blush),n)}return i}function Vd(r,{prev:t=null,now:e=null,base:n=["soft",.35],residue:i=!1,fallbackMood:s=null,durs:o=null,step:a=Ml}={}){e=e===null?Date.now()/1e3:Number(e);let l=t?Kh(t,e,n):zd(n),c=JSON.parse(JSON.stringify(l)),f=l.emotion,u=Number(l.intensity),h=[];r.forEach((x,y)=>{let m=(x.cues||[]).filter(I=>Fd.has(I)),b="tag";if(!m.length&&(m=Sl(x.text),b="text",s&&!m.some(I=>I in Te))){let I=B_[s(x.text)||""];I&&I!==n[0]&&m.push(I)}let S=m.find(I=>I in Te)||null,v=m.filter(I=>I in mr),M,T;S?(M=S,T={crying:.8,angry:.75}[S]??(b==="tag"?.65:.45),x.want&&(T=x.want),S===f&&(T=Math.min(1,Math.max(T,u+.1)))):v.length&&Dd[v[0]]||m.includes("blush")?(M=v.length?Dd[v[0]]:"shy",T=.5):(T=Math.max(Math.min(n[1],u),u*(U_[f]??.85)),M=T<N_&&f!==n[0]?po(f,n[0])[1]:f),i&&Te[M][0]>.3&&(T=Math.min(T,.5));let C=Number(o&&y<o.length?o[y]:jh(x.text)),p=po(f,M).slice(1),_=(p.length?p:[f]).slice(0,Math.max(1,Math.floor(C/a))),A=_.map((I,P)=>({at:$i(a<Ml?Math.min(P/_.length,P*.85/C):P/_.length),emotion:I,intensity:$i(I===M?T:Math.max(.45,Math.min(T,u)))}));f=A[A.length-1].emotion,u=A[A.length-1].intensity;let E=Te[A[0].emotion][2],R=[];for(let I of v){let P=Xh[I]||{},D=E in P?P[E]:I;D===null||D==="sniffle"&&E!=="sad"&&(l.body.tears||0)<.15||R.push({name:D,peak:D==="laugh"&&E==="sad"?.6:1,was:D!==I?I:null})}h.push({text:x.text,cues:m,how:b,dur:C,beats:A,accents:R,blush:m.includes("blush")&&E!=="cross"}),l.body=W_(l.body,h[h.length-1],C)});let d=h.reduce((x,y)=>x+y.dur,0),g={t:$i(e+d),emotion:f,intensity:$i(u),body:Object.fromEntries(mo.map(x=>[x,$i(l.body[x])]))};return{v:1,t:$i(e),rest:[...n],residue:!!i,start:c,sentences:h,end:g}}function Hd(r,t,e=0){let n=t.map(Ud),i=[],s=e;for(let o of Yh(r)){let a=Ud(o),l=0,c=-1;for(let f=s;f<t.length;f++){let u=a&&n[f]?V_(a,n[f]):0;u>l&&(l=u,c=f)}c>=0&&l>=.5&&(i.push(c),s=c+1)}return i}var $t=(r,t)=>new RegExp(`(?<![\\p{L}\\p{M}])(?:${r})(?![\\p{L}\\p{M}])${t?"|"+t:""}`,"iu"),X_=[[["namaste"],$t("namaste?y?|namaskar|pranaam|pranam","\u0928\u092E\u0938\u094D\u0924\u0947|\u0928\u092E\u0938\u094D\u0915\u093E\u0930|\u092A\u094D\u0930\u0923\u093E\u092E"),{every:60}],[["wave"],$t("bye+|bye bye|good ?night|see you|see ya|ta-?ta|phir milte|milte hain|shubh raatri","\u092C\u093E\u092F|\u0917\u0941\u0921 ?\u0928\u093E\u0907\u091F|\u0936\u0941\u092D \u0930\u093E\u0924\u094D\u0930\u093F|\u092B\u093F\u0930 \u092E\u093F\u0932\u0924\u0947|\u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902"),{every:20,low:1}],[["wave"],/^\W*(?:hi+|hey+ (?:you|there|jaan|baby|babe)|hello+|good (?:morning|evening|afternoon))(?![\p{L}])|^\W*(?:हेलो|हैलो|हाय|गुड मॉर्निंग)/iu,{every:150}],[["kiss"],$t("mu+a+h+|kiss(?:es)?|chumm?[aiy]+|pappi","\u092E\u0941\u0906\u0939|\u091A\u0941\u092E\u094D\u092E\u0940|\u091A\u0941\u092E\u094D\u092E\u093E|\u0915\u093F\u0938 \u0926\u0947|\u{1F618}|\u{1F48B}"),{every:40}],[["clap","yay"],$t("congrat\\w*|well done|shaa?baa?sh|badhai|mubarak|proud of you|you did it|bravo|good job","\u092C\u0927\u093E\u0908|\u0936\u093E\u092C\u093E\u0936|\u092E\u0941\u092C\u093E\u0930\u0915"),{every:25}],[["luck"],$t("good luck|all the best|fingers crossed|best of luck","\u0911\u0932 \u0926 \u092C\u0947\u0938\u094D\u091F|\u0917\u0941\u0921 \u0932\u0915"),{every:30}],[["please"],$t("sorry|maaf\\w*|forgive me|my bad|galti ho gayi","\u0938\u0949\u0930\u0940|\u092E\u093E\u092B\u093C|\u092E\u093E\u092B"),{low:1,every:30}],[["please"],$t("please+|plea?se|plz+|pretty please|maan jao|maan ja na","\u092A\u094D\u0932\u0940\u091C\u093C|\u092A\u094D\u0932\u0940\u091C|\u092E\u093E\u0928 \u091C\u093E\u0913|\u092E\u093E\u0928 \u091C\u093E"),{low:1,every:30}],[["touched"],$t("(?:love|miss(?:ed)?|missing|adore) (?:you|u)|aww+|so sweet|pya+r|yaad aa\\w*|dil se|means a lot|meri jaan|mere paas","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906|\u0926\u093F\u0932 \u0938\u0947|\u0906\u0908 \u0932\u0935|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928"),{low:1,every:22}],[["cheeks","shy"],$t("sharma\\w*|blush\\w*|embarrass\\w*|sharam|you'?re making me|aise mat dekh\\w*|stop teasing|chhedo mat|chhed rahe","\u0936\u0930\u094D\u092E|\u0910\u0938\u0947 \u092E\u0924 \u0926\u0947\u0916|\u091B\u0947\u0921\u093C"),{every:22}],[["touched","cheeks"],$t("so cute|handsome|you'?re (?:so |really |the )?(?:cute|sweet|best|amazing)|kitne (?:cute|pyaa?re|acche|achhe)|cutie|cute ho","\u0915\u093F\u0924\u0928\u0947 \u092A\u094D\u092F\u093E\u0930\u0947|\u0915\u093F\u0924\u0928\u0947 \u0905\u091A\u094D\u091B\u0947|\u0939\u0948\u0902\u0921\u0938\u092E|\u0915\u094D\u092F\u0942\u091F"),{every:25}],[["shh"],$t("shh+|secret|kisi ko mat|don'?t tell|between us|raaz|chupke","\u0915\u093F\u0938\u0940 \u0915\u094B \u092E\u0924|\u0930\u093E\u091C\u093C|\u0938\u0940\u0915\u094D\u0930\u0947\u091F|\u091A\u0941\u092A\u0915\u0947"),{every:30}],[["yay","clap"],$t("ya+y+|wo+hoo+|hurray|finally|let'?s go|maza aa\\w*|khush (?:ho gayi|hoon|hu)|so happy|can'?t wait|party","\u092E\u091C\u093C\u093E \u0906|\u0916\u0941\u0936 \u0939\u094B \u0917\u0908|\u0916\u0941\u0936 \u0939\u0942\u0901|\u092B\u093E\u0907\u0928\u0932\u0940|\u092A\u093E\u0930\u094D\u091F\u0940"),{every:18}],[["wow"],$t("wo+w+|omg|oh my god|arr?e+ wa+h|wa+h|kya baat|unbelievable|no way|amazing|incredible|itna sab|mind ?blow\\w*","\u0905\u0930\u0947 \u0935\u093E\u0939|\u0935\u093E\u0939|\u0915\u094D\u092F\u093E \u092C\u093E\u0924|\u0913\u090F\u092E\u091C\u0940"),{every:16}],[["facepalm"],$t("oh god|hey bhagwan|uff+o?|not again|seriously|buddhu|pagal ho|hadd hai","\u0939\u0947 \u092D\u0917\u0935\u093E\u0928|\u0909\u092B\u093C|\u0909\u092B|\u092C\u0941\u0926\u094D\u0927\u0942|\u092A\u093E\u0917\u0932 \u0939\u094B|\u0939\u0926 \u0939\u0948"),{every:35}],[["hear"],$t("kya bola|kya kaha|say (?:that |it )?again|didn'?t (?:hear|catch)|come again|phir se bolo|sunai nahin?","\u0915\u094D\u092F\u093E \u092C\u094B\u0932\u093E|\u0915\u094D\u092F\u093E \u0915\u0939\u093E|\u0938\u0941\u0928\u093E\u0908 \u0928\u0939\u0940\u0902|\u092B\u093F\u0930 \u0938\u0947 \u092C\u094B\u0932"),{low:1,every:12}],[["nono"],$t("no no|nahin? nahin?|na na|never|bilkul nahin?|kabhi nahin?|not at all|aisa nahin?|mat kar\\w*|mat socho|no way","\u0928\u0939\u0940\u0902 \u0928\u0939\u0940\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902|\u0915\u092D\u0940 \u0928\u0939\u0940\u0902|\u092E\u0924 \u0915\u0930\u094B|\u092E\u0924 \u0938\u094B\u091A\u094B|\u0910\u0938\u093E \u0928\u0939\u0940\u0902"),{low:1,every:16}],[["wait"],$t("wait|ruk(?:o|iye)?|ruk ja\\w*|ek (?:min(?:ute)?|sec(?:ond)?)|hold on|one (?:sec(?:ond)?|minute)|hang on|slow down","\u0930\u0941\u0915\u094B|\u0930\u0941\u0915 \u091C\u093E|\u090F\u0915 \u092E\u093F\u0928\u091F|\u090F\u0915 \u0938\u0947\u0915\u0902\u0921"),{every:18}],[["shrug"],$t("no idea|(?:i )?don'?t know|not sure|who knows|pata nahin?|kya pata|idk|koi na|whatever|jo bhi","\u092A\u0924\u093E \u0928\u0939\u0940\u0902|\u0915\u094D\u092F\u093E \u092A\u0924\u093E|\u091C\u094B \u092D\u0940"),{low:1,every:12}],[["hmm","think"],/^\W*(?:hm+|umm*|let me (?:think|see)|sochne do|so+ch(?:ti|ne)?)(?![\p{L}])|(?<![\p{L}])(?:soch rahi|maybe|shayad|i wonder)(?![\p{L}])|^\W*हम्म|सोच रही|शायद/iu,{low:1,every:16}],[["idea"],$t("idea|i know|pata hai(?: kya)?|guess what|suno na|sun na|by the way|ek baat|you know what","\u092A\u0924\u093E \u0939\u0948|\u0938\u0941\u0928\u094B \u0928\u093E|\u0938\u0941\u0928 \u0928\u093E|\u090F\u0915 \u092C\u093E\u0924|\u0906\u0907\u0921\u093F\u092F\u093E"),{every:16}],[["little"],$t("thod[aiy]+(?: s[aie])?|a (?:little|bit)|little bit|just a (?:bit|little)|zara(?: s[aie])?|chhot[aiu]\\w*|tiny|slightly","\u0925\u094B\u0921\u093C|\u091C\u093C\u0930\u093E|\u091C\u0930\u093E|\u091B\u094B\u091F\u093E|\u091B\u094B\u091F\u0940"),{every:16}],[["phone"],$t("call (?:me|you|karo|karna|kar|karungi|back)|phone (?:kar\\w*|pe)","\u0915\u0949\u0932 \u0915\u0930|\u092B\u093C\u094B\u0928 \u0915\u0930|\u092B\u094B\u0928 \u0915\u0930"),{every:30}],[["eat"],$t("eat(?:ing|en)?|food|khana+|kha(?:ya|o|le|liya|ye|yi)|lunch|dinner|breakfast|nashta|hungry|bhook\\w*|pizza|biryani|momos","\u0916\u093E\u0928\u093E|\u0916\u093E\u092F\u093E|\u0916\u093E\u0913|\u0916\u093E \u0932\u0947|\u0916\u093E \u0932\u094B|\u092D\u0942\u0916|\u0928\u093E\u0936\u094D\u0924\u093E|\u0932\u0902\u091A|\u0921\u093F\u0928\u0930"),{every:30,p:.8}],[["hot"],$t("garmi|so hot|hot (?:today|day|weather)|spicy|mirchi|pasina","\u0917\u0930\u094D\u092E\u0940|\u092E\u093F\u0930\u094D\u091A\u0940|\u092A\u0938\u0940\u0928\u093E"),{every:40}],[["yawn"],$t("(?:mujhe|i'?m|so|bahut) (?:neend|sleepy|tired)|neend aa\\w*|sleepy|yawn\\w*","\u0928\u0940\u0902\u0926 \u0906|\u092E\u0941\u091D\u0947 \u0928\u0940\u0902\u0926"),{low:1,every:60}],[["touched"],$t("so ja(?:o|na)|sleep well|rest kar\\w*|take rest|aaram|sweet dreams|soya karo","\u0938\u094B \u091C\u093E\u0913|\u0906\u0930\u093E\u092E|\u0938\u094D\u0935\u0940\u091F \u0921\u094D\u0930\u0940\u092E"),{low:1,every:40}],[["type"],$t("typing|cod(?:e|ing)|laptop|email|office|slack|meeting\\w*|deadline|kaam (?:kar|hai|kaisa|khatam)\\w*","\u0932\u0948\u092A\u091F\u0949\u092A|\u0911\u092B\u093F\u0938|\u092E\u0940\u091F\u093F\u0902\u0917|\u0915\u093E\u092E \u0915\u0930|\u0915\u093E\u092E \u0915\u0948\u0938\u093E"),{every:45,p:.6}],[["write"],$t("note (?:kar|down)\\w*|likh\\w*|write|list|remind\\w*","\u0932\u093F\u0916|\u0928\u094B\u091F \u0915\u0930"),{every:45,p:.6}],[["thumbs","okay"],/^\W*(?:perfect|great|done|nice|sure|deal|got it|ho gaya|set hai|mast|badhiya|superb?|awesome)(?![\p{L}])|^\W*(?:हो गया|बढ़िया|मस्त)/iu,{every:14}],[["okay","thumbs"],/^\W*(?:ok(?:ay)?|okie|theek hai|thik hai|sahi hai|no problem|koi baat nahin?)(?![\p{L}])|^\W*(?:ठीक है|सही है|कोई बात नहीं|ओके)/iu,{every:14,p:.6}],[["come"],$t("batao(?: na)?|bata(?: na)?|bolo(?: na)?|tell me|come (?:here|on|to me)|idhar aa\\w*|aa ?jao|share karo|i'?m listening","\u092C\u0924\u093E\u0913|\u092C\u094B\u0932\u094B|\u0907\u0927\u0930 \u0906|\u0906 \u091C\u093E\u0913|\u0906\u0913 \u0928\u093E"),{low:1,every:9,p:.75}],[["both"],$t("ya phir|either|or maybe|dono|both|this or that|on (?:the|one) (?:other )?hand","\u092F\u093E \u092B\u093F\u0930|\u0926\u094B\u0928\u094B\u0902"),{every:12}]],q_=$t("i(?:'?m| am| was| will|'?ll| feel| think| really| want| just|'?ve)|main|maine|mujhe|mera|meri|mere|myself","\u092E\u0948\u0902|\u092E\u0948\u0902\u0928\u0947|\u092E\u0941\u091D\u0947|\u092E\u0947\u0930\u093E|\u092E\u0947\u0930\u0940|\u092E\u0947\u0930\u0947"),Y_=$t("you(?:'?re| are| did| can| will| should| have)|tum|tumne|tumhara|tumhari|tumhare|tumhe|tumse|aap|aapne|aapka|aapki","\u0924\u0941\u092E|\u0906\u092A"),K_=/[?？]\s*["'”’)]*\s*$|^\W*(?:what|how|when|who|why|where|which|kya|kaise|kaisa|kaisi|kab|kaun|kitn\w*|kyun?|kahan?)(?![\p{L}])|क्या|कैसे|कैसा|कब |कौन|कितन|क्यों|कहाँ|कहां/iu,j_=/^\W*(?:ha+n+(?: ?ha+n+)*|yes+|yeah|yep|yup|ji|bilkul|exactly|of course|absolutely|right|sahi|sach|true)(?![\p{L}])|^\W*(?:हाँ|हां|जी|बिल्कुल|सही|सच)/iu,Z_=/^\W*(?:no+|nope|nah+i?n?|not really|na)(?![\p{L}])|^\W*(?:नहीं|ना )/iu,$_=$t("so|very|really|too|always|never|every|best|most|bahu?t|bohot|sabse|itn[aie]|kitn[aie]|hamesha|sirf|only|sach mein|pakka|promise","\u092C\u0939\u0941\u0924|\u0938\u092C\u0938\u0947|\u0907\u0924\u0928\u093E|\u0907\u0924\u0928\u0940|\u0907\u0924\u0928\u0947|\u0939\u092E\u0947\u0936\u093E|\u0938\u093F\u0930\u094D\u092B\u093C|\u0938\u093F\u0930\u094D\u092B|\u092A\u0915\u094D\u0915\u093E|\u0938\u091A \u092E\u0947\u0902"),J_=[["love",$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)|meri? jaan|mere jaan|adore","\u092A\u094D\u092F\u093E\u0930|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928|\u092F\u093E\u0926 \u0906")],["excited",$t("ya+y+|wo+w+|amazing|congrat\\w*|badhai|can'?t wait|wa+h|maza aa\\w*|finally|party","\u0935\u093E\u0939|\u092C\u0927\u093E\u0908|\u092E\u091C\u093C\u093E \u0906")],["shy",$t("sharma\\w*|blush\\w*|aww+|aise mat dekh\\w*|sharam","\u0936\u0930\u094D\u092E")],["playful",$t("ha(?:ha)+h?|he(?:he)+|lol|teas\\w*|pagal|buddhu|shaitan|naughty|dramebaaz|chalu|hmph","\u0939\u093E\u0939\u093E|\u0939\u0947\u0939\u0947|\u092A\u093E\u0917\u0932|\u092C\u0941\u0926\u094D\u0927\u0942|\u0936\u0948\u0924\u093E\u0928")],["worried",$t("worr\\w*|darr?\\w*|scared|not (?:okay|ok|well|feeling)|theek nahin?|hospital|tension|fikar|careful|dhyaa?n|are you ok(?:ay)?|kya hua|theek ho|sab theek|stress\\w*|bimar|sick|hurt","\u091A\u093F\u0902\u0924\u093E|\u0921\u0930 |\u0921\u0930 \u0932|\u0920\u0940\u0915 \u0928\u0939\u0940\u0902|\u0924\u092C\u0940\u092F\u0924|\u091F\u0947\u0902\u0936\u0928|\u092B\u093C\u093F\u0915\u094D\u0930|\u0927\u094D\u092F\u093E\u0928|\u0915\u094D\u092F\u093E \u0939\u0941\u0906|\u0920\u0940\u0915 \u0939\u094B|\u092C\u0940\u092E\u093E\u0930")],["sad",$t("sad|udaa?s|dukh\\w*|sorry|bura laga|akel\\w*|lonely|cry\\w*|rona","\u0909\u0926\u093E\u0938|\u0926\u0941\u0916|\u0938\u0949\u0930\u0940|\u092C\u0941\u0930\u093E \u0932\u0917\u093E|\u0905\u0915\u0947\u0932")],["tired",$t("sleepy|neend|tired|thak\\w*|yawn","\u0928\u0940\u0902\u0926|\u0925\u0915")],["pouty",$t("naraz|gussa|kutti|ignor\\w*|bhool gaye|forgot me|jao main","\u0928\u093E\u0930\u093E\u091C\u093C|\u0928\u093E\u0930\u093E\u091C|\u0917\u0941\u0938\u094D\u0938\u093E|\u092D\u0942\u0932 \u0917\u090F")],["happy",$t("happy|khush\\w*|great|mast|accha laga|achha laga|badhiya|proud|glad|nice|perfect|maza","\u0916\u0941\u0936|\u0905\u091A\u094D\u091B\u093E \u0932\u0917\u093E|\u092C\u0922\u093C\u093F\u092F\u093E|\u092E\u0938\u094D\u0924|\u092E\u091C\u093C\u093E")],["surprised",/(?<![\p{L}])(?:no way|omg)(?![\p{L}])|^\W*(?:arr?e+|what|kya|really|seriously|sach ?(?:mein|me|i)?|sacchi|अरे|सच(?: में)?|सच्ची|क्या)\s*[!?？]/iu]],Wd=r=>{let t=J_.find(([,e])=>e.test(r));return t?[t[0]]:[]},eu=new Set(["sad","hurt","crying","tired","worried"]),Jh=new Set(["annoyed","angry","pouty"]),Q_=r=>eu.has(r)?4.5:["excited","happy","playful"].includes(r)?1.5:2.4,tv={warm:[["tell",3],["tell1",4],["low",3],["both",1.5],["me",.6],["clasp",1]],low:[["clasp",4],["tell1",2],["low",1]],cross:[["tell",2],["both",2],["ask",1],["tell1",2]]},ev={warm:[["ask1",4],["ask",3],["come",1.5]],low:[["ask1",3],["clasp",1]],cross:[["ask",4],["ask1",1]]},Gd={soft:["easy","hip","clasp"],happy:["hip","easy","hips"],love:["clasp","behind","easy"],shy:["behind","clasp"],playful:["hip","hips"],excited:["easy","hip"],surprised:["easy"],tired:["easy","clasp"],worried:["clasp","easy"],sad:["clasp","easy"],hurt:["clasp","cross"],crying:["clasp"],pouty:["cross","hips"],annoyed:["cross","hips"],angry:["cross","hips"]},Qh={laugh:"laugh",giggle:"laugh",wink:"peace"},nv={think:"think",soft:"soft",ack:"nod",hello:"wave",quiet:"hear",unclear:"hear",language:"hear",night:"wave",bye:"wave"},iv=[[$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906"),"love","touched"],[$t("beautiful|pretty|cute|gorgeous|sundar|khoobsurat|hot|sexy|lovely","\u0938\u0941\u0902\u0926\u0930|\u0916\u0942\u092C\u0938\u0942\u0930\u0924|\u092A\u094D\u092F\u093E\u0930\u0940|\u0915\u094D\u092F\u0942\u091F"),"shy","shy"],[$t("got (?:the |a )?(?:job|promotion)|promoted|i won|we won|passed|good news|it worked|ho gaya|selected","\u0939\u094B \u0917\u092F\u093E|\u091C\u0940\u0924 \u0917\u092F\u093E|\u092A\u093E\u0938 \u0939\u094B"),"excited","yay"],[$t("ha(?:ha)+h?|lol|joke|funny","\u0939\u093E\u0939\u093E|\u092E\u091C\u093C\u093E\u0915"),"playful","laugh"],[$t("sad|upset|tired|stressed|lonely|hurt|sick|thak\\w*|udaa?s|bimar|pareshan|bad day|rough day|headache|dard","\u0925\u0915|\u0909\u0926\u093E\u0938|\u092A\u0930\u0947\u0936\u093E\u0928|\u092C\u0940\u092E\u093E\u0930|\u0926\u0930\u094D\u0926|\u0905\u0915\u0947\u0932"),"worried","touched"],[$t("guess what|no way|really|pata hai","\u092A\u0924\u093E \u0939\u0948"),"surprised",null],[$t("hello|hi+|hey+|good morning|namaste","\u0939\u0947\u0932\u094B|\u0939\u093E\u092F|\u0928\u092E\u0938\u094D\u0924\u0947"),"happy","wave"]],sv={soft:[["smile",3,2],["brows",2,1.1],["glance",1,1.3]],happy:[["grin",3,1.9],["scrunch",2,1],["brows",2,1.1]],love:[["melt",3,2],["smile",2,2.2],["bite",1,1.3]],playful:[["scrunch",3,1.1],["smirk",3,1.6],["onebrow",2,1.4],["wink",1,.5],["glance",1,1.2]],excited:[["grin",3,1.8],["brows",2,1],["scrunch",1.5,1]],shy:[["bite",3,1.5],["glance",2,1.4],["melt",1,1.8]],surprised:[["brows",3,1.1],["onebrow",2,1.3]],pouty:[["puff",2,1.2],["glance",2,1.5],["eyeroll",1,1]],annoyed:[["eyeroll",2,1],["onebrow",2,1.4],["puff",1,1.1]],worried:[["press",2,1.3],["melt",1,1.6]],sad:[["press",2,1.5],["melt",1,1.8]],tired:[["melt",1,2]]},tu=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},Tl=class{constructor(t=Math.random){this.rnd=t,this.seg=null,this.plan=[],this.last={},this.recent=[],this.free=0,this.bits=[],this.state="",this.since=0,this.hello=!1,this.stanceAt=-1e9,this.head=[0,0,0],this.face={},this.gaze=null,this.lean=0,this.leanTo=0,this.nodAt=0,this.log=[]}bit(t,e,n={}){this.bits.push({kind:t,t0:e,dur:{nod:520,nods:950,shake:1e3,tilt:1600,lift:700,flash:520,beat:560,away:1100,dip:900}[t]||800,amp:1,...n})}bitsNow(t){let e=this.head=[0,0,0],n=this.face={},i=(s,o)=>{n[s]=(n[s]||0)+o};this.gaze=null,this.push=0,this.bits=this.bits.filter(s=>t<s.t0+s.dur);for(let s of this.bits){let o=(t-s.t0)/s.dur;if(o<0)continue;let a=ri(Math.min(1,o/.25))*ri(Math.min(1,(1-o)/.35)),l=s.amp,c=Math.sin(Math.PI*o);s.kind==="nod"?e[0]+=6*l*c*c-1.2*l*Math.sin(2*Math.PI*o)*a:s.kind==="nods"?e[0]+=5.5*l*Math.max(0,Math.sin(Math.PI*2*o))+3.6*l*Math.max(0,-Math.sin(Math.PI*2*o))*.9+0:s.kind==="shake"?e[1]+=9*l*Math.sin(2*Math.PI*1.75*o)*(1-o)*a*1.3:s.kind==="tilt"?(e[2]+=5.5*l*a*(s.side||1),e[0]+=.8*l*a):s.kind==="lift"?e[0]-=3*l*a:s.kind==="dip"?e[0]+=5*l*a:s.kind==="beat"?(s.how==="lift"?e[0]-=4.6*l*c:s.how==="turn"?(e[1]+=4.4*l*a*s.side,e[2]+=2.6*l*a*s.side,e[0]+=1.6*l*c):e[0]+=6.4*l*c*c,this.push+=l*c,s.fam==="cross"?(i("browDown",.34*l*a),i("noseSneer",.1*l*a)):s.fam==="low"?i("browInnerUp",.34*l*a):(i("browInnerUp",.24*l*a),i(s.side>0?"browOuterUpLeft":"browOuterUpRight",.4*l*a),i(s.side>0?"browOuterUpRight":"browOuterUpLeft",.26*l*a),i("eyeWide",.16*l*a))):s.kind==="glow"&&(i("mouthSmile",.24*l*a),i("cheekSquint",.24*l*a),i("eyeSquint",.06*l*a)),s.brow&&(n.browOuterUp=(n.browOuterUp||0)+.34*s.brow*a,n.browInnerUp=(n.browInnerUp||0)+.22*s.brow*a),s.look&&(this.gaze=[s.look[0]*a,s.look[1]*a])}return e}family(t){return eu.has(t)?"low":Jh.has(t)?"cross":"warm"}ok(t,e,n){return e-(this.last[t]??-1e9)>=n*1e3}play(t,e,n,{size:i=1,mirror:s}={}){let o=t.D.emotes[e];return o?(s===void 0&&(s=!(o.use.L&&o.use.R)&&this.rnd()<.35),t.play(e,{size:i,mirror:s}),this.last[e]=n,this.recent=[e,...this.recent].slice(0,4),this.free=n+t.em.dur*1e3,this.log.push([Math.round(n),e]),this.log.length>60&&this.log.shift(),!0):!1}stance(t,e,n,i=!1){if(!i&&n-this.stanceAt<11e3)return;let s=(Gd[e]||Gd.soft).filter(o=>o!==t.st?.name);!s.length||!t.D.stances[s[0]]||(this.stanceAt=n,t.stance(s[Math.floor(this.rnd()*s.length)],{mirror:this.rnd()<.4,time:2.2}))}read(t,e,n,i){let s=t.seg,o=s.tr;if(this.plan=[],!o)return;let a=s.sum||1,l=s.exact?s.read:null,c=s.read?.how.lean||[],f=(s.read?.T||0)/100,u=f?a/f:1,h=0,d=Math.max(0,(this.free-n)/1e3-.5),g=0;o.sentences.forEach((y,m)=>{let b=s.est[m],S=h,v=y.text||"";h+=b;let M=y.beats?.at(-1)||{},T=M.emotion||t.e,C=this.family(T),p=v.split(/\s+/).filter(Boolean).length,_=V=>(l&&V?i.when(l,m,v,V.index):null)??S+he((V&&V.index||0)/Math.max(1,v.length),0,.92)*Math.max(.2,b-.35),A=(V,rt,lt=0)=>this.plan.push({at:V,lead:lt,f:rt}),E=K_.test(v),R=j_.exec(v),I=!R&&Z_.exec(v),P=$_.exec(v);R?A(_(R),V=>this.bit("nods",V,{amp:C==="low"?.6:1}),.1):I?A(_(I),V=>this.bit("shake",V,{amp:.85}),.1):!c.length&&(S>0||g)&&A(S,V=>this.bit("lift",V,{amp:.6+.5*this.rnd()}),.15),E&&A(S+b*.55,V=>this.bit("tilt",V,{side:this.rnd()<.5?1:-1,amp:1,brow:1.1,dur:Math.max(1200,b*700)})),c.length||(P&&!(R&&P.index<4)?A(_(P),V=>this.bit("nod",V,{amp:.7,brow:C==="low"?.3:.8}),.12):!E&&p>4&&A(S+b*(.4+.3*this.rnd()),V=>this.bit("nod",V,{amp:.5}))),p>7&&this.rnd()<.45&&A(S+.1,V=>this.bit("away",V,{look:[(this.rnd()<.5?-1:1)*(6+4*this.rnd()),2+3*this.rnd()],dur:700+500*this.rnd()}));let D=(.72+.5*Te[T][1])*(C==="low"?.75:1)*(1+.12*(s.act?.[m]||0)),U=c.filter(V=>V[0]/100*u>=S-.05&&V[0]/100*u<S+b-.05),k=this.rnd()<.5?1:-1;U.forEach((V,rt)=>{k=-k;let lt=this.rnd(),Mt=k;A(V[0]/100*u,Tt=>this.bit("beat",Tt,{amp:D*V[1],how:R&&rt===0||lt<.5?"nod":lt<.72||V&&b<1.2?"lift":"turn",side:Mt,fam:C,dur:470+190*this.rnd()}),.2)});let K=(sv[T]||[]).filter(([V])=>V!==this.small&&(V!=="wink"||this.ok("wink",n+S*1e3,40)));if(K.length&&!(y.accents||[]).length&&S-(this.smallAt??-9)>2.6&&this.rnd()<.8){let V=tu(K,this.rnd),rt=K.find(Mt=>Mt[0]===V)[2],lt=U.length?U.at(-1)[0]/100*u:S+b*.6;this.small=V,this.smallAt=lt,V==="wink"&&(this.last.wink=n+S*1e3),A(lt,Mt=>{V==="glance"&&this.bit("away",Mt,{look:[(this.rnd()<.5?-1:1)*(9+4*this.rnd()),-2+5*this.rnd()],dur:rt*1e3}),t.acc.push({name:V,t0:Mt,dur:rt*1e3*(.85+.3*this.rnd()),peak:.85+.2*this.rnd()})},.15)}let O=[],G=null;for(let[V,rt,lt]of X_){let Mt=rt.exec(v);if(!Mt||C==="low"&&!lt.low||this.rnd()>(lt.p??1))continue;let Tt=V.filter(Rt=>e.D.emotes[Rt]&&this.ok(Rt,n+S*1e3,lt.every));if(Tt.length){G=[Tt[0]===this.recent[0]&&Tt[1]||Tt[0],_(Mt),1];break}}if(!G){for(let V of y.accents||[])if(Qh[V.name]&&this.ok(Qh[V.name],n,18)&&this.rnd()<.7){G=[Qh[V.name],S+.2,1];break}}if(G)O.push(G);else{let V=E?ev:tv,rt=(E?.72:p<4?.18:.66)*(C==="low"?.6:1),lt=Y_.exec(v),Mt=q_.exec(v);if(this.rnd()<rt){let Tt=.86+.14*this.rnd();if(!E&&lt&&lt.index<14&&this.ok("you",n,14)&&this.rnd()<.5&&C!=="low")O.push(["you",_(lt),Tt]);else if(!E&&Mt&&Mt.index<14&&this.ok("me",n,14)&&this.rnd()<.45)O.push(["me",_(Mt),Tt]);else{let Rt=V[C].filter(([tt])=>e.D.emotes[tt]&&!this.recent.slice(0,2).includes(tt));Rt.length&&O.push([tu(Rt,this.rnd),S+Math.min(.55,b*.3),C==="low"?.85:Tt])}}b>5.2&&!E&&O.push([tu(V[C],this.rnd),S+b*.62,.9])}for(let[V,rt,lt]of O){let Mt=e.D.emotes[V];if(!Mt)continue;let Tt=Math.min(.9,Mt.keys[0].t*.85),Rt=Math.max(0,rt-Tt),tt=Mt.keys.at(-1).t;Rt<d&&!(G&&Rt>d-.9)&&(!G||d-Rt>1.4)||(d=Math.max(Rt,0)+tt-.55+Q_(T)*(G?.4:1),g++,this.recent=[V,...this.recent].slice(0,4),this.plan.push({at:rt,lead:Tt,hand:V,f:($,gt)=>this.play(gt,V,$,{size:lt})}))}});let x=s.read?.how.ph||[];this.smallAt=-9,x.forEach((y,m)=>{let b=y[1]/100*u,S=((x[m+1]?.[0]??s.read.T+60)-y[1])/100,v=this.family(t.e);this.rnd()<.7&&this.plan.push({at:b,lead:.03,f:(M,T)=>T._blink()}),S>.25&&this.plan.push({at:b,lead:.05,f:M=>{!eu.has(t.e)&&!Jh.has(t.e)&&this.bit("glow",M,{amp:.9+.3*this.rnd(),dur:700+Math.min(900,S*900)}),this.rnd()<.4&&this.bit("tilt",M,{amp:.7,side:this.rnd()<.5?1:-1,dur:1500})}}),y[2]>2.2&&v!=="cross"&&this.plan.push({at:b,lead:.3,f:M=>this.bit("lift",M,{amp:.7,brow:.9,dur:760})})}),this.plan.forEach(y=>{y.u=y.at/a,y.by=y.at}),this.plan.sort((y,m)=>y.by-y.lead-(m.by-m.lead))}heard(t,e,n,i){let s=String(t||""),o=iv.find(([a])=>a.test(s));this.said=null,o&&(e.goal={e:o[1],x:.55,until:i+7e3},o[2]&&this.ok(o[2],i,25)&&!n.busy&&(this.play(n,o[2],i+1),this.took=i)),this.bit("nod",i+120,{amp:.8})}turn(t,e,n,i){let s=this.state;if(this.state=t,this.since=i,this.did=0,t==="listening")n.busy&&!["wave","namaste"].includes(n.em.name)&&n.ease(),this.bit("tilt",i,{amp:.5,side:this.rnd()<.5?1:-1,dur:2400,brow:.4}),this.nodAt=i+1800+1200*this.rnd(),(["cross","behind"].includes(n.st?.name)||this.rnd()<.3)&&this.stance(n,"soft",i,!Jh.has(e.e));else if(t==="thinking"){let o=this.side=this.rnd()<.5?-1:1;this.bit("away",i+260,{look:[9*o,8],dur:1500}),this.bit("tilt",i+260,{side:o,amp:.7,dur:1900,brow:.5})}else t==="speaking"&&n.busy&&["hmm","think","clasp"].includes(n.em.name)?n.ease():t==="idle"&&s==="speaking"&&(this.nodAt=i+2500)}tick(t,e,{F:n,M:i,audio:s,state:o,quiet:a,lips:l}){let c=s&&!s.paused&&!s.ended,f=c?"speaking":o==="opening"?"listening":o==="speaking"?this.state==="speaking"||!this.state?"speaking":"thinking":o||"idle";f!==this.state&&this.turn(f,n,i,t),this.note&&(this.heard(this.note,n,i,t),this.note=null);let u=t-this.since;if(c&&n.seg&&!n.seg.hold&&n.seg!==this.seg){this.seg=n.seg;let h=/desk-prompts\/([a-z]+)-/.exec(n.seg.src||s.currentSrc||s.src||"")?.[1],d=nv[h];!this.hello&&h!=="think"&&h!=="soft"&&h!=="ack"?(this.hello=!0,/namast|नमस्/i.test(n.seg.tr?.sentences?.[0]?.text||"")||this.play(i,"wave",t)):d==="wave"&&this.ok("wave",t,8)?this.play(i,"wave",t):d==="hear"&&this.ok("hear",t,8)?this.play(i,"hear",t):d==="think"?i.busy||this.play(i,"hmm",t):d==="soft"?this.bit("tilt",t,{amp:1,dur:1800,side:1}):d==="nod"&&this.bit("nods",t,{amp:.8}),a||this.stance(i,n.e,t),this.read(n,i,t,l),a&&(this.plan=this.plan.filter(g=>!g.hand))}if(c&&this.plan.length&&this.seg===n.seg){let h=isFinite(s.duration)&&s.duration>0?s.duration:this.seg.sum,d=s.currentTime;for(;this.plan.length;){let g=this.plan[0],x=g.u*h-g.lead;if(d<x)break;this.plan.shift(),d-x<.7&&(!g.hand||!i.busy||i.em.t>i.em.dur-.9||["_rest","hmm","clasp"].includes(i.em.name))&&g.f(t,i)}}f==="listening"?t>this.nodAt&&(this.bit(this.rnd()<.3?"nods":"nod",t,{amp:.45+.35*this.rnd(),brow:this.rnd()<.35?.5:0}),this.nodAt=t+2100+2600*this.rnd(),this.rnd()<.22&&this.bit("tilt",t+300,{side:this.rnd()<.5?1:-1,amp:.7,dur:2600})):f==="thinking"&&!a&&(!this.did&&u>1300&&!i.busy?(this.did=1,this.play(i,this.rnd()<.7?"hmm":"think",t)):this.did===1&&u>8e3&&!i.busy&&(this.did=2,this.play(i,"hair",t))),this.leanTo=f==="listening"?2.6:f==="thinking"?-.8:0,this.lean+=(this.leanTo-this.lean)*(1-Math.exp(-e/.6)),i.auto=!a&&f==="idle"&&u>6e3,i.auto||(i.nextStance=Math.max(i.nextStance,i.t+5),i.nextFidget=Math.max(i.nextFidget,i.t+4)),this.bitsNow(t)}};var sS=Math.PI/180,he=(r,t,e)=>Math.min(e,Math.max(t,r)),ri=r=>(r=he(r,0,1),r*r*(3-2*r)),gr=(r,t,e)=>r<t?ri(r/t):r>1-e?ri((1-r)/e):1,nu={sad:.6,hurt:.55,crying:.45,tired:.6,worried:.8,shy:.8},Xd={giggle:(r,t)=>({h:[-1.2*Math.sin(r*Math.PI*6)*t,0,1.5*t],c:.6*t*Math.abs(Math.sin(r*Math.PI*6))}),laugh:(r,t)=>{let e=Math.abs(Math.sin(r*Math.PI*7));return{h:[(-3-1.2*e)*t,0,2*t],c:1.2*t*e}},smirk:(r,t)=>({h:[0,1.5*t,2*t]}),wink:(r,t)=>({h:[0,0,3*t]}),sigh:(r,t)=>({h:[(r<.4?-1.5*r/.4:-1.5+5*(r-.4)/.6)*t,0,0],c:(r<.4?1.6*r/.4:1.6*(1-(r-.4)/.6))*t}),gasp:(r,t)=>({h:[-2.5*t,0,0],c:.9*t}),eyeroll:(r,t)=>({h:[0,-2.5*t,-2.5*t]}),sniffle:(r,t)=>({h:[-1.5*t,0,0],c:.35*t})},qd={happy:[0,1],love:[0,-2],shy:[2.5,-3],playful:[0,2.5],tired:[0,1.5],sad:[0,1],hurt:[0,-1],crying:[0,1.5],pouty:[-3,-1.5],annoyed:[-1.5,0]},rv={relieved:"soft",thinking:"soft",celebrate:"excited",sleepy:"tired",confused:"worried",dizzy:"surprised",listening:"soft",idle:"soft",serious:"soft"},ov={excited:"excited",happy:"happy",sad:"sad"},av=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},El=class{constructor(t=Math.random){this.rnd=t,this.past=[],this.base=["soft",.35],this.residue=!1,this.e=this.from="soft",this.tc=-1e9,this.x=.35,this.w=1,this.lastStep=0,this.body={tears:0,redness:0,blush:0,flush:0},this.seg=null,this.acc=[],this.clips=new Map,this.final=null,this.goal=null,this.idleSince=performance.now(),this.home=null}setMood(t){let e=kd(t);this.base=[e[0],e[1]],this.residue=e[2]}state(t){return{t,emotion:this.e,intensity:this.x,body:{...this.body}}}event(t){if(t.type==="audio"&&t.url){try{this.clips.set(new URL(t.url,location.href).href,{text:t.text||"",face:t.face||null,mood:t.mood||""})}catch{}this.clips.size>30&&this.clips.delete(this.clips.keys().next().value)}else t.type==="final"&&(this.final={text:t.text||"",face:t.face||null})}parsed(t,e){if(e&&e.length)return e.map(([i,s])=>({text:i,cues:s||[]}));let n=this.final?.face;if(n&&n.length){let i=Hd(t,n.map(s=>s[0]));if(i.length)return i.map(s=>({text:n[s][0],cues:n[s][1]||[]}))}return Yh(t).map(i=>({text:i,cues:Sl(i).length?[]:Wd(i)}))}colour(t,e,n,i,s){let o=n.slice(0,e).reverse().find(c=>c.e)?.e||(this.x>.4?this.e:"soft"),a=Te[o][2],l=ov[i];if(!l){let c=o==="worried"&&e>0;if(i==="serious"||a!=="warm"&&a!=="open"&&!c||Te[this.base[0]][2]!=="warm")return;let f=/[?？]/.test(t.text),u=/!/.test(t.text),h=this.past.slice(0,2),d=c?{love:3,soft:2}:s>.8?{happy:3,playful:2.4,excited:u||s>1.6?2:.5}:s<-.8?{love:3,soft:2,shy:.5}:{soft:2,happy:2+(u?2:0),love:f?.8:1.8,playful:f?2:1.4};l=av(Object.entries(d).map(([g,x])=>[g,h.includes(g)?x*.3:x]),this.rnd)}t.cues=[l,...t.cues||[]],t.e=l,t.want=he(.5+.09*s+(/!/.test(t.text)?.06:0),.4,.75),this.past.unshift(l),this.past.length=Math.min(3,this.past.length)}clip(t,e,n){let i=this.clips.get(t.currentSrc||t.src)||{text:""},s=this.parsed(i.text,i.face);if(!s.length){this.seg={audio:t,tr:null};return}let o=n?.read(t)||null,a=isFinite(t.duration)&&t.duration>0?t.duration:o?o.T/100:0,l=o&&a?n.starts(o,s.map(x=>x.text)):null,c=l&&l.every(x=>x!==null)&&l.every((x,y)=>!y||x>l[y-1])&&l.at(-1)<a?l.map((x,y)=>(l[y+1]??a)-x):null,f=c||s.map(x=>jh(x.text)),u=f.reduce((x,y)=>x+y,0)||1,h=0;s.forEach((x,y)=>{let m=h/u*(a||u)*100,b=m+f[y]/u*(a||u)*100,S=(o?.how.ph||[]).filter(M=>M[1]>m+8&&M[0]<b-8),v=S.reduce((M,T)=>M+T[1]-T[0],0);h+=f[y],x.act=v?S.reduce((M,T)=>M+T[3]*(T[1]-T[0]),0)/v:0,x.e=x.cues.find(M=>M in Te)||Sl(x.text).find(M=>M in Te)||null,x.e?x.act>.3&&(x.want=x.cues.includes(x.e)?he(.65+.08*x.act,.6,.85):void 0):this.colour(x,y,s,i.mood,x.act)});let d=Vd(s,{step:.75,durs:c,prev:this.state(e/1e3),now:e/1e3,base:this.base,residue:this.residue}),g=d.sentences.map(x=>x.dur);this.seg={audio:t,tr:d,est:g,sum:g.reduce((x,y)=>x+y,0)||1,i:-1,read:o,exact:!!c,act:s.map(x=>x.act)}}cue(t,e){let n=Od(rv[t]||t);n&&(n in mr?this.accent(n,1,e):n==="blush"?this.goal={e:"shy",x:.5,until:e+5e3,blush:!0}:this.seg?.tr||(this.goal={e:n,x:.5,until:e+6e3}))}accent(t,e,n){let i=Te[this.e][2],s=Xh[t]||{},o=i in s?s[i]:t;o&&this.acc.push({name:o,t0:n,dur:(mr[o]||1)*1e3,peak:e})}tick(t,e,n,i=null){if(n&&!n.paused&&!n.ended&&(!this.seg||this.seg.audio!==n||(n.currentSrc||n.src)!==this.seg.src)&&(this.seg={audio:n,tr:null,hold:!0,src:n.currentSrc||n.src}),this.seg?.hold&&!(i&&i.waiting(this.seg.audio))){let u=this.seg.src;this.clip(this.seg.audio,e,i),this.seg.src=u}let s=this.e,o=this.x,a=!1,l=this.seg?.audio,c=l&&!l.paused&&!l.ended;if(c&&this.seg.tr){let u=this.seg,h=isFinite(l.duration)&&l.duration>0?l.duration:u.sum,d=l.currentTime/h*u.sum,g=0,x=0;for(;g<u.est.length-1&&x+u.est[g]<=d;)x+=u.est[g],g++;let y=u.tr.sentences[g],m=he((d-x)/(u.est[g]||1),0,1),b=y.beats.filter(S=>S.at<=m).pop()||y.beats[0];if(g!==u.i){u.i=g;for(let S of y.accents)this.acc.push({name:S.name,t0:e,dur:(mr[S.name]||1)*1e3,peak:S.peak})}s=b.emotion,o=b.intensity,a=!!y.blush,this.idleSince=e,this.home=null,this.goal=null}else{if(this.seg&&!c&&e-this.idleSince>600&&(this.seg=null),c&&(this.idleSince=e),!this.home&&e-this.idleSince>1500&&(this.home=this.state(e/1e3)),this.goal&&e<this.goal.until)s=this.goal.e,o=this.goal.x,a=!!this.goal.blush;else if(this.home){let u=Kh(this.home,e/1e3,this.base);s=u.emotion,o=u.intensity,this.goal=null}s!==this.e&&(s=e-this.lastStep>=Ml*1e3?po(this.e,s)[1]:this.e)}s!==this.e&&(this.from=this.e,this.tc=e,this.e=s,this.lastStep=e),this.x+=he(o-this.x,-qh*t,qh*t),this.w=ri((e-this.tc)/(Bd*1e3));let f=wl(this.e,this.x,a);if(this.from!==this.e&&this.w<1){let u=wl(this.from,this.x);for(let h in f)f[h]=this.w*f[h]+(1-this.w)*u[h]}this.body=Zh(this.body,f,t),this.acc=this.acc.filter(u=>e-u.t0<u.dur)}};var oi=Math.PI*2,iu=r=>r-oi*Math.round(r/oi),Al={face:{V:.66,top:.075},waist:{V:1.16,top:.1},full:{V:0,top:0}},Rl=class{constructor(t){this.K=t,this.v=this.read(),this.s=null,this.pts=new Map,this.spin=0,this.room=null,this.taps=[]}read(){let t={};try{t=JSON.parse(this.K.get("kosmos.momo.view")||"{}")||{}}catch{}let e=(s,o,a,l=0)=>Number.isFinite(s)?he(s,o,a):l,n=e(t.z,.4,6,1),i=Math.max(0,1-1/n);return{m:Al[t.m]?t.m:"waist",z:n,x:e(t.x,-.3*i,.3*i),y:e(t.y,-1.2*i,1.2*i),t:e(t.t,-Math.PI,Math.PI)}}keep(){clearTimeout(this.saving),this.saving=setTimeout(()=>{this.room||this.K.set("kosmos.momo.view",JSON.stringify({...this.v,t:iu(this.v.t)})),this.K.tell?.()},400)}pick(t){Al[t]&&(this.spin=0,this.v={m:t,z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.keep())}reset(){this.pick(this.v.m)}enter(t=.36){this.room||(this.room={back:{...this.v},low:t,at:null}),this.v={m:"room",z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.spin=0}leave(){if(!this.room)return;let t=this.room.back;this.room=null,this.spin=0,this.v={...t,t:t.t+oi*Math.round((this.v.t-t.t)/oi)}}toward(t){this.room&&(this.room.at=t,Object.assign(this.v,{z:1,x:0,y:0}),t&&t.t!==void 0&&(this.v.t=t.t+oi*Math.round((this.v.t-t.t)/oi)),this.spin=0)}base(t,e){if(this.v.m==="room"){let s=this.room?.at,o=this.room?.low||0,a=Math.max(t+.17,.95/e*(1-o)),l=s?Math.max(s.V,s.W/e*(1-o)):a,c=l/(1-o);return[c,(s?s.floor?l/2-s.floor:s.y:t/2+.03)-c*o/2]}let n=Al[this.v.m]||Al.waist;if(this.v.m==="full"){let s=Math.max((t+.02)*1.12,.86/e);return[s,s*.45]}let i=Math.max(n.V,n.V*.46/e*.9);return[i,t+n.top-i/2]}frame(t,e,n,i,s=!1){let o=t.aspect||.46,a=this.v,l=this.pts.size>0,[c,f]=this.base(n,o);!l&&Math.abs(this.spin)>.02&&(a.t+=this.spin*i,this.spin*=Math.exp(-i/.45),Math.abs(this.spin)<=.02&&this.keep());let u=c/a.z,h=ri((1.3-u)/.7),d={V:u,px:a.x,cy:f+a.y,t:a.t},g=this.s||(this.s={x:e.x*.6,...d}),x=s?1:1-Math.exp(-i/(l?.045:.16));g.x+=(e.x*(.35+.5*h)-g.x)*(s?1:1-Math.exp(-i/.9));for(let M in d)g[M]+=(d[M]-g[M])*x;let y=g.V/2/Math.tan(t.fov*Math.PI/360),m=Math.cos(g.t),b=Math.sin(g.t),S=g.x+m*g.px,v=-b*g.px;t.position.set(S+b*y,g.cy+y*.02,v+m*y),t.lookAt(S,g.cy,v),this.now={V:g.V,asp:o,t:iu(g.t)}}hold(t){let e=this.v,n=this.now?.asp||.46,[i,s]=this.base(t,n);e.z=he(e.z,i/2.9,i/.24);let o=i/e.z,a=Math.max(.12,.3-o*n*.12);if(e.x=he(e.x,-a,a),e.y=he(s+e.y,Math.min(.35,s),Math.max(t-.03,s))-s,!this.room){let l=Math.max(0,i-o)/2;e.x=he(e.x,-l*n,l*n),e.y=he(e.y,-l,l)}}bind({on:t,top:e,tap:n,twice:i,down:s}){let o=()=>this.now?this.now.V/innerHeight:.001,a=this.pts,l=()=>{let[h,d]=[...a.values()];return{d:Math.hypot(h.x-d.x,h.y-d.y)||1,a:Math.atan2(d.y-h.y,d.x-h.x),x:(h.x+d.x)/2,y:(h.y+d.y)/2}},c=h=>h.isTrusted!==!1&&t(h),f=h=>{h.stopImmediatePropagation(),h.preventDefault()};addEventListener("pointerdown",h=>{!c(h)||h.button!==void 0&&h.button>0||(f(h),!(a.size>=2)&&(s?.(),a.set(h.pointerId,{x:h.clientX,y:h.clientY}),this.spin=0,a.size===1?this.one={id:h.pointerId,x:h.clientX,y:h.clientY,at:h.timeStamp||performance.now(),moved:!1,vx:0,t:performance.now()}:(this.g={...l(),turn:0,slide:0,mode:""},this.one&&(this.one.moved=!0))))},!0),addEventListener("pointermove",h=>{let d=a.get(h.pointerId);if(!d)return;f(h);let g=h.clientX-d.x,x=h.clientY-d.y;d.x=h.clientX,d.y=h.clientY;let y=this.v,m=o(),b=e();if(a.size===1){let P=this.one;if(!P||P.id!==h.pointerId)return;if(!P.moved){if(Math.hypot(d.x-P.x,d.y-P.y)<9)return;P.moved=!0;return}let D=performance.now(),U=Math.max(4,D-P.t);P.t=D,y.t-=g*.0105,P.vx+=(-g*.0105/U*1e3-P.vx)*.4,this.room&&(y.y+=x*m,this.hold(b));return}let S=this.g,v=l();if(!S)return;let M=y.z,T=!this.room,C=T?0:iu(v.a-S.a),p=v.d/S.d,_=T?0:v.x-S.x,A=T?0:v.y-S.y;S.turn+=C,S.slide+=_,S.grow=(S.grow||1)*p,!S.mode&&(Math.abs(S.turn)>.14||Math.abs(S.slide)>26)?S.mode=Math.abs(Math.log(S.grow))>.16?"zoom":"turn":!S.mode&&Math.abs(Math.log(S.grow))>.1&&(S.mode="zoom"),y.z*=p,this.hold(b);let E=m*innerHeight,R=E*M/y.z,I=(E-R)/innerHeight;S.mode!=="turn"?(y.x+=(v.x-innerWidth/2)*I-_*m,y.y+=-(v.y-innerHeight/2)*I+A*m):(y.t+=-C*1.15-_*.0075,y.y+=A*m),this.hold(b),Object.assign(S,v)},!0);let u=h=>{if(!a.delete(h.pointerId))return;f(h);let d=this.one;if(a.size){this.g=null;let[g,x]=[...a.entries()][0];this.one={id:g,x:x.x,y:x.y,at:0,moved:!0,vx:0,t:performance.now()}}else{if(d&&!d.moved&&h.type==="pointerup"){let g=h.timeStamp||performance.now(),x=this.last,y=this.room?300:320;if(this.last={t:g,x:h.clientX,y:h.clientY},x&&g-x.t<y&&Math.hypot(x.x-h.clientX,x.y-h.clientY)<40)this.last=null,clearTimeout(this.wait),i();else{clearTimeout(this.wait);let m=h.clientX,b=h.clientY,S=g-d.at>600;this.wait=setTimeout(()=>n(m,b,S),y+10)}}else d&&Math.abs(d.vx)>.6&&performance.now()-d.t<60&&(this.spin=he(d.vx,-9,9));this.one=this.g=null,this.keep()}};for(let h of["pointerup","pointercancel"])addEventListener(h,u,!0);for(let h of["blur","pagehide"])addEventListener(h,()=>{a.clear(),this.one=this.g=null})}};var lS=Math.PI/180,lv={shoes:{V:.62,floor:.07,W:.74,t:.35},anklets:{V:.46,floor:.07,W:.66,t:.35},necklace:{V:.5,top:-.38,W:.38},earrings:{V:.34,top:-.19,W:.32,t:.75},head:{V:.36,top:-.15,W:.34},bracelet:{V:.58,top:-.66,W:.56},nails:{V:.5,top:-.66,W:.5}},cv={bracelet:1,nails:1},su=new Set(["b","c","d","e"]),hv={outfit:["down","peace","hair"],shoes:["down"],necklace:["touched"],earrings:["hair"],bracelet:[],head:["cheeks","hair"],anklets:["down"],nails:[]},go=class{constructor(t,e){this.m=t,this.K=e,this.slots=(t.cfg.wardrobe.closet||[]).map(n=>n.key==="nails"?{...n,options:n.options.filter(i=>i.key!=="natural")}:n),this.choice={...t.wr.choice},this.tab="outfit",this.busy=null,this.old=[],this.seq=0,this.open=!1,this.why=""}static last(t,e){let n={};try{n=JSON.parse(t.get("kosmos.momo.wear")||"{}")||{}}catch{}let i={...e.default};for(let s of e.closet||[])(s.options.some(o=>o.key===n[s.key])||n[s.key]==="none"&&s.key!=="outfit")&&(i[s.key]=n[s.key]);return su.has(i.outfit)&&(i.inner=e.default.inner),i}state(){return{open:this.open,bare:!!this.bare,tab:this.tab,busy:this.busy,why:this.why,slots:this.slots,choice:Object.fromEntries(this.slots.map(t=>[t.key,t.options.some(e=>e.key===this.choice[t.key])?this.choice[t.key]:"none"]))}}enter(t){let e=this.m;this.open=!0,this.bare=!1,this.why="",e.stage.enter(t),e.moves.ease(),this.go(this.tab="outfit"),this.sent||(this.sent=!0,e.file("momo-thumbs.json").then(n=>this.K.post?.({thumbs:JSON.parse(new TextDecoder().decode(n))})).catch(()=>{this.sent=!1}))}clear(t=!this.bare){this.bare=t,this.K.tell?.()}leave(){this.open&&(this.open=this.bare=!1,this.m.stage.leave(),this.m.moves.st?.name==="clasp"&&this.m.moves.stance("easy",{time:1.8}),this.free(1),this.K.tell?.())}go(t){let e=lv[t],n=this.m,i=n.box.top;this.tab=t,this.why="",n.stage.toward(e?{V:e.V,W:e.W,y:e.floor?null:i+e.top,floor:e.floor,t:e.t||0}:null),e||(n.stage.v.t=Math.PI*2*Math.round(n.stage.v.t/(Math.PI*2))),n.moves.stance(cv[t]?"clasp":"easy",{time:1.6}),this.K.tell?.()}async wear(t,e){let n=this.slots.find(s=>s.key===t);if(!n||e!=="none"&&!n.options.some(s=>s.key===e)||e==="none"&&t==="outfit")return;if(e==="none"&&t==="inner"&&su.has(this.choice.outfit))return this.why="Stays on under a skirt",this.K.tell?.();let i={...this.choice,[t]:e};t==="anklets"&&e!=="none"&&(i.shoes="none"),t==="shoes"&&e!=="none"&&(i.anklets="none"),await this.put(i,t,e)}async put(t,e,n){let i=this.m,s=i.wr,o=++this.seq,a={...this.choice};su.has(t.outfit)&&(t.inner=this.m.cfg.wardrobe.default.inner),this.choice=t,this.busy=e+"."+n,this.why="",this.K.tell?.();try{if(await Promise.all(s.worn({...s.choice,...t}).map(c=>s.load(c))),o!==this.seq||i.wr!==s)return;await s.wear(t),i.contact.dress(),i.nodes.dress(),i.shine=performance.now(),i.settle?.(),this.K.set("kosmos.momo.wear",JSON.stringify(Object.fromEntries(this.slots.map(c=>[c.key,t[c.key]||"none"]))));let l=(hv[e]||[]).filter(c=>i.talk.ok(c,performance.now(),9));i.feel.accent("smile",1,performance.now()+250),n!=="none"&&l.length&&!i.moves.busy&&setTimeout(()=>{o===this.seq&&i.ready&&i.talk.play(i.moves,l[Math.floor(Math.random()*l.length)],performance.now())},350),this.old=[...Object.keys(s.got).filter(c=>s.worn().includes(c)),...this.old].filter((c,f,u)=>u.indexOf(c)===f),this.free(3)}catch(l){console.warn("Momo: wardrobe",l),o===this.seq&&(this.choice=a,this.why="That one didn't load. Is Moo on?")}o===this.seq&&(this.busy=null,this.K.tell?.())}free(t){let e=this.m.wr.worn(),n=this.old.filter(i=>!e.includes(i));for(let i of n.slice(t))this.m.wr.drop(i);this.old=this.old.filter(i=>this.m.wr.got[i])}shuffle(){let t=s=>s[Math.floor(Math.random()*s.length)],e=s=>(this.slots.find(o=>o.key===s)?.options||[]).map(o=>o.key),n={...this.choice},i=Math.random()<.25;n.outfit=t(e("outfit").filter(s=>s!==this.choice.outfit)),n.nails=t([...e("nails"),"none"]);for(let s of["necklace","earrings","bracelet","head","anklets"]){let o=e(s),a=o.filter(l=>!["indian","tikka","nath","jhumar","tikka_nath","all"].includes(l));n[s]=i?s==="head"?"tikka":o.includes("indian")?"indian":"none":a.length&&Math.random()<.7?t(a):"none"}return n.shoes=i?"none":t(e("shoes")),this.go("outfit"),this.put(n,"outfit",n.outfit)}reset(){return this.go("outfit"),this.put({...this.m.cfg.wardrobe.default},"outfit",this.m.cfg.wardrobe.default.outfit)}tick(){}};function Ii(){let r="_aAxeEiIoOuURpbmfvwTDtdnlrszSJckgNhy",t=r.length,e=Object.fromEntries([...r].map((it,q)=>[it,q])),n={AA:"a",AE:"A",AH:"x",AO:"O",AW:"aU",AY:"aI",B:"b",CH:"c",D:"d",DH:"D",EH:"E",ER:"R",EY:"e",F:"f",G:"g",HH:"h",IH:"I",IY:"i",JH:"J",K:"k",L:"l",M:"m",N:"n",NG:"N",OW:"o",OY:"OI",P:"p",R:"r",S:"s",SH:"S",T:"t",TH:"T",UH:"U",UW:"u",V:"v",W:"w",Y:"y",Z:"z",ZH:"J"},i=new Set("aAxeEiIoOuUR"),s="",o=it=>{let q=s.indexOf(`
`+it+" ");return q<0?null:s.slice(q+it.length+2,s.indexOf(`
`,q+1))},a={\u0915:"k",\u0916:"k",\u0917:"g",\u0918:"g",\u0919:"N",\u091A:"c",\u091B:"c",\u091C:"J",\u091D:"J",\u091E:"n",\u091F:"t",\u0920:"t",\u0921:"d",\u0922:"d",\u0923:"n",\u0924:"T",\u0925:"T",\u0926:"D",\u0927:"D",\u0928:"n",\u092A:"p",\u092B:"f",\u092C:"b",\u092D:"b",\u092E:"m",\u092F:"y",\u0930:"r",\u0932:"l",\u0933:"l",\u0935:"v",\u0936:"S",\u0937:"S",\u0938:"s",\u0939:"h",\u0915\u093C:"k",\u0916\u093C:"k",\u0917\u093C:"g",\u091C\u093C:"z",\u0921\u093C:"r",\u0922\u093C:"r",\u092B\u093C:"f",\u0929:"n",\u0931:"r"},l={"\u093E":"a","\u093F":"I","\u0940":"i","\u0941":"U","\u0942":"u","\u0943":"rI","\u0947":"e","\u0948":"E","\u094B":"o","\u094C":"O","\u0949":"O","\u0945":"A","\u0946":"e","\u094A":"o"},c={\u0905:"x",\u0906:"a",\u0907:"I",\u0908:"i",\u0909:"U",\u090A:"u",\u090B:"rI",\u090F:"e",\u0910:"E",\u0913:"o",\u0914:"O",\u0911:"O",\u090D:"A",\u0912:"o",\u090E:"e"};function f(it){let q=it.normalize("NFC").replace(/([कखगजडढफनर])़/g,(j,at)=>({\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C",\u0928:"\u0929",\u0930:"\u0931"})[at]).replace(/[‌‍]/g,""),ot=[];for(let j=0;j<q.length;j++){let at=q[j];q[j+1]==="\u093C"&&(at={\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C"}[at]?at+"\u093C":at,j++);let pt=at.length>1?{\u0921:"r",\u0922:"r",\u091C:"z",\u092B:"f",\u0915:"k",\u0916:"k",\u0917:"g"}[at[0]]:a[at];if(pt){ot.push([pt,0]);let st=q[j+1];st==="\u094D"?j++:st in l?(ot.push([l[st],0]),j++):ot.push(["x",1])}else if(at in c)ot.push([c[at],0]);else if(at==="\u0902"){let st=a[q[j+1]];if(!st)continue;ot.push([/[pbmf]/.test(st)?"m":/[kg]/.test(st)?"N":"n",0])}else at==="\u0903"&&ot.push(["h",0])}let F=j=>i.has(j[0][j[0].length-1]),H=j=>j.map(at=>at[0]).join(""),W=ot.slice();W.length>2&&W.at(-1)[1]&&W.pop();let B=W.slice();for(let j=B.length-2;j>1;j--)B[j][1]&&j+2<B.length&&!F(B[j-1])&&F(B[j-2])&&!F(B[j+1])&&F(B[j+2])&&B.splice(j,1);return[...new Set([H(B),H(W)])]}let u=[["chh","c"],["tion","Sxn"],["sion","Jxn"],["igh","aI"],["aa","a"],["ai","E"],["au","O"],["aw","O"],["ay","e"],["ee","i"],["ea","i"],["ei","e"],["ey","e"],["ii","i"],["oo","u"],["uu","u"],["ou","aU"],["ow","aU"],["oy","OI"],["oi","OI"],["ch","c"],["ck","k"],["kh","k"],["gh","g"],["jh","J"],["th","T"],["dh","D"],["ph","f"],["bh","b"],["sh","S"],["zh","J"],["ng","Ng"],["qu","kv"],["wh","v"]];function h(it,q){let ot="",F=0;for(q&&(it=it.replace(/([^aeiou])e$/,"$1").replace(/([^aeiou])\1/g,"$1"));F<it.length;){let H=u.find(([at])=>it.startsWith(at,F));if(H){ot+=H[1],F+=H[0].length;continue}let W=it[F],B=F===it.length-1,j=it[F+1];ot+=W==="a"?B||it.length<3?"a":q?"A":"x":W==="e"?q?"E":"e":W==="i"?B?"i":"I":W==="o"?q?"O":"o":W==="u"?B?"u":q?"x":"U":W==="y"?B?"i":"y":W==="t"?q?"t":"T":W==="d"?q?"d":"D":W==="c"?/[eiy]/.test(j||"")?"s":"k":W==="w"?q?"w":"v":W==="q"?"k":W==="x"?"ks":W==="j"?"J":/[bfghklmnprsvz]/.test(W)?W:"",F++}return ot.replace(/(.)\1+/g,"$1")}let d={a:"e",b:"bi",c:"si",d:"di",e:"i",f:"Ef",g:"Ji",h:"ec",i:"aI",j:"Je",k:"ke",l:"El",m:"Em",n:"En",o:"o",p:"pi",q:"kyu",r:"ar",s:"Es",t:"ti",u:"yu",v:"vi",w:"dxblyu",x:"Eks",y:"vaI",z:"zEd"},g={hmm:"hm",hm:"hm",hmmm:"hm",mm:"m",mmm:"m",mhm:"mhm",umm:"xm",um:"xm",uh:"x",uhh:"x",ugh:"xg",aww:"O",aw:"O",awww:"O",ooh:"u",oh:"o",ohh:"o",ohhh:"o",ah:"a",ahh:"a",haha:"haha",hahaha:"hahaha",hehe:"hehe",hehehe:"hehehe",hihi:"hihi",shh:"S",shhh:"S",psst:"pst",boo:"bu",moo:"mu",na:"na",naa:"na",yaar:"yar",uff:"xf",arre:"are",arrey:"are",haan:"ha",han:"ha",nahi:"nxhi",nahin:"nxhi",hai:"hE",main:"mE",mein:"me",kya:"kya",kyun:"kyu",kyu:"kyu",toh:"To",woh:"vo",yeh:"ye",hoon:"hu",hun:"hu",hu:"hu",aur:"Or",bhi:"bi",hi:"hi",ho:"ho",ka:"ka",ki:"ki",ke:"ke",ko:"ko",se:"se",me:"me",mai:"mE"},x=new Set(["hi","me","ho","hu","ki","oh","ah","mm","um","na","main","han","hun","boo","moo"]);function y(it){if(/[ऀ-ॿ]/.test(it))return f(it);let q=it.toLowerCase().replace(/[’`]/g,"'").replace(/^'+|'+$/g,"");if(!q)return[];let ot=[],F=o(q);if(!F&&/'s$|s'$/.test(q)){let B=o(q.replace(/'s$|'$/,""));B&&(F=B+(/[ptkfT]$/.test(B)?"s":"z"))}if(!F){for(let[B,j]of[[/s$/,"z"],[/ed$/,"d"],[/d$/,"d"],[/ing$/,"IN"],[/in'?$/,"In"],[/er$/,"R"],[/ly$/,"li"]])if(B.test(q)&&q.length>4){let at=o(q.replace(B,""))||B.source!=="s$"&&o(q.replace(B,"e"));if(at){F=at+j;break}}}let H=q.replace(/'/g,""),W=H.replace(/(.)\1{2,}/g,"$1$1");return F&&ot.push(F),H in g&&(x.has(H)?ot.push(g[H]):ot.unshift(g[H])),/^[A-Z]{2,4}$/.test(it)&&ot.push([...q].map(B=>d[B]||"").join("")),!F&&W!==H&&o(W.replace(/(.)\1/g,"$1"))&&ot.push(o(W.replace(/(.)\1/g,"$1"))),H in g&&!x.has(H)||(ot.push(h(W,!1)),F||ot.push(h(W,!0))),[...new Set(ot)].filter(Boolean)}let m="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),b="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" "),S=it=>it<20?m[it]:it<100?b[it/10|0]+(it%10?" "+m[it%10]:""):it<1e3?m[it/100|0]+" hundred"+(it%100?" "+S(it%100):""):it<1e5?S(it/1e3|0)+" thousand"+(it%1e3?" "+S(it%1e3):""):"";function v(it){let q=String(it||"").normalize("NFC").replace(/(\d),(?=\d)/g,"$1").replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*|https?:\S+/g," "),ot=[];for(let F of q.matchAll(/[ऀ-ॣ॰-ॿ‌‍]+|[A-Za-z][A-Za-z'’]*|\d+|[%&+]/g)){let H=F[0];if(/^\d+$/.test(H)){let B=+H,j=B<1e5?S(B).split(" ").map(at=>y(at)[0]||"").join(""):"";ot.push(j?[j,"*"]:["*"]);continue}if(/^[%&+]$/.test(H)){ot.push([H==="&"?"And":H==="%"?"pRsEnt":"plxs","*"]);continue}let W=y(H);W.length&&ot.push(W)}return ot}let M=16e3,T=160,C=400,p=512,_=40,A=null;function E(){if(A)return A;let it=new Float32Array(C),q=new Float32Array(p/2),ot=new Float32Array(p/2),F=new Uint16Array(p),H=[];for(let pt=0;pt<C;pt++)it[pt]=.5-.5*Math.cos(2*Math.PI*pt/(C-1));for(let pt=0;pt<p/2;pt++)q[pt]=Math.cos(2*Math.PI*pt/p),ot[pt]=Math.sin(2*Math.PI*pt/p);for(let pt=0,st=9;pt<p;pt++){let z=0;for(let mt=0;mt<st;mt++)pt>>mt&1&&(z|=1<<st-1-mt);F[pt]=z}let W=pt=>1127*Math.log(1+pt/700),B=W(60),j=W(7600),at=[];for(let pt=0;pt<_+2;pt++)at.push(700*(Math.exp((B+(j-B)*pt/(_+1))/1127)-1)*p/M);for(let pt=0;pt<_;pt++){let[st,z,mt]=at.slice(pt,pt+3),Ct=[];for(let N=Math.ceil(st);N<=mt;N++){let w=N<=z?(N-st)/(z-st):(mt-N)/(mt-z);w>0&&Ct.push(N,w)}Ct.length||Ct.push(Math.round(z),1),H.push(Ct)}return A={win:it,cs:q,sn:ot,rev:F,bank:H}}function R(it){let{win:q,cs:ot,sn:F,rev:H,bank:W}=E(),B=Math.max(1,Math.ceil(it.length/T)),j=new Float32Array(B*_),at=new Float32Array(B),pt=new Float32Array(p),st=new Float32Array(p),z=new Float32Array(p/2+1);for(let w=0;w<B;w++){let Y=w*T-C/2,et=0;pt.fill(0),st.fill(0);for(let X=0;X<C;X++){let dt=Y+X,yt=dt>0&&dt<it.length?it[dt]-.97*it[dt-1]:0,nt=dt>=0&&dt<it.length?it[dt]:0;et+=nt*nt,pt[H[X]]=yt*q[X]}for(let X=2;X<=p;X<<=1){let dt=X>>1,yt=p/X;for(let nt=0;nt<p;nt+=X)for(let ut=0;ut<dt;ut++){let _t=nt+ut,vt=_t+dt,bt=ot[ut*yt],wt=F[ut*yt],Lt=pt[vt]*bt+st[vt]*wt,Ut=st[vt]*bt-pt[vt]*wt;pt[vt]=pt[_t]-Lt,st[vt]=st[_t]-Ut,pt[_t]+=Lt,st[_t]+=Ut}}for(let X=0;X<=p/2;X++)z[X]=pt[X]*pt[X]+st[X]*st[X];for(let X=0;X<_;X++){let dt=W[X],yt=0;for(let nt=0;nt<dt.length;nt+=2)yt+=z[dt[nt]]*dt[nt+1];j[w*_+X]=Math.log(yt+1e-7)}at[w]=Math.sqrt(et/C)}let mt=new Float32Array(B);for(let w=0;w<B;w++){let Y=0;for(let et=0;et<_;et++)Y+=j[w*_+et];mt[w]=Y/_}let Ct=[...mt].sort((w,Y)=>Y-w),N=Ct[Math.min(B-1,B*.15|0)];for(let w=0;w<j.length;w++)j[w]=Math.max(-3,(j[w]-N)/4+.5);return{F:j,L:at,T:B}}let I=null;function P(it){let q=atob(it),ot=q.length>>1,F=new Float32Array(ot);for(let H=0;H<ot;H++){let W=q.charCodeAt(2*H)|q.charCodeAt(2*H+1)<<8;W>32767&&(W-=65536),F[H]=W}return F}function D(it){it.her&&(Rt=it.her),it.dict&&(s=`
`+it.dict+`
`),it.net&&(I={layers:it.net.layers.map(q=>{let ot=P(q.w),F=P(q.b);for(let H=0;H<ot.length;H++)ot[H]*=q.ws;for(let H=0;H<F.length;H++)F[H]*=q.bs;return{...q,w:ot,b:F}}),prior:it.net.prior})}function U({F:it,T:q}){let ot=it,F=_;I.layers.forEach((H,W)=>{let{out:B,k:j,d:at,w:pt,b:st}=H,z=new Float32Array(q*B),mt=j>>1;for(let N=0;N<q;N++)for(let w=0;w<j;w++){let Y=Math.min(q-1,Math.max(0,N+(w-mt)*at))*F,et=w*B*F;for(let X=0;X<B;X++){let dt=0,yt=et+X*F;for(let nt=0;nt<F;nt++)dt+=pt[yt+nt]*ot[Y+nt];z[N*B+X]+=dt}}let Ct=W===I.layers.length-1;for(let N=0;N<q;N++)for(let w=0;w<B;w++){let Y=z[N*B+w]+st[w];z[N*B+w]=Ct||Y>0?Y:.05*Y}if(H.skip)for(let N=0;N<z.length;N++)z[N]+=ot[N];ot=z,F=B});for(let H=0;H<q;H++){let W=-1e9,B=0;for(let j=0;j<t;j++)W=Math.max(W,ot[H*t+j]);for(let j=0;j<t;j++)B+=Math.exp(ot[H*t+j]-W);B=W+Math.log(B);for(let j=0;j<t;j++)ot[H*t+j]-=B}return ot}function k(it,q,ot,{prior:F=I?.prior,scale:H=.7}={}){let W=new Float32Array(q*(t+1));for(let vt=0;vt<q;vt++){let bt=-1e9;for(let wt=0;wt<t;wt++){let Lt=Math.max(-9,it[vt*t+wt]-H*(F?F[wt]:0));W[vt*(t+1)+wt]=Lt,wt&&(bt=Math.max(bt,Lt))}W[vt*(t+1)+t]=bt-.9}let B=[],j=(vt,bt,wt,Lt=0)=>(B.push({p:vt,from:bt,w:wt,cost:Lt}),B.length-1),at=[],pt=j(0,[[-1,0]],-1),z=[[pt,0],[-1,0]];ot.forEach((vt,bt)=>{at=[],vt.forEach((Ut,Kt)=>{let J=Ut==="*",It=z.map(([xt,Pt])=>[xt,Pt+(J?6:Kt?1.2:0)]);for(let xt of J?"*":Ut){let Pt=J?t:e[xt],Ft=j(Pt,It,bt),Et=j(Pt,[[Ft,0]],bt);B[Et].stay=!0,J&&(B[Et].stay=!0),It=[[Et,0]]}at.push(...It)}),pt=j(0,at.map(([Ut])=>[Ut,1]),-1),B[pt].stay=!0;let wt=j(t,[...at.map(([Ut])=>[Ut,14]),[pt,14]],-2),Lt=j(t,[[wt,0]],-2);B[Lt].stay=!0,z=[...at,[pt,0],[Lt,1]]}),B[0].stay=!0;let mt=B.length,Ct=new Set(z.map(([vt])=>vt));if(q<ot.length)return null;let N=new Float32Array(mt).fill(-1e9),w=new Float32Array(mt),Y=new Int32Array(q*mt),et=vt=>(bt,wt)=>wt+W[vt*(t+1)+B[bt].p];for(let vt=0;vt<mt;vt++)for(let[bt,wt]of B[vt].from)bt===-1&&(N[vt]=et(0)(vt,-wt),Y[vt]=-1);for(let vt=1;vt<q;vt++){let bt=et(vt),wt=vt*mt;for(let Lt=0;Lt<mt;Lt++){let Ut=-1e9,Kt=Lt,J=B[Lt];J.stay&&(Ut=N[Lt]);for(let[It,xt]of J.from)It>=0&&N[It]-xt>Ut&&(Ut=N[It]-xt,Kt=It);w[Lt]=Ut<=-1e8?-1e9:bt(Lt,Ut),Y[wt+Lt]=Kt}[N,w]=[w,N]}let X=-1,dt=-1e9;for(let vt of Ct)vt>=0&&N[vt]>dt&&(dt=N[vt],X=vt);if(X<0||dt<=-1e8)return null;let yt=new Int32Array(q);for(let vt=q-1;vt>=0;vt--)yt[vt]=X,X=Y[vt*mt+X];let nt=[],ut=0,_t=0;for(let vt=0;vt<q;vt++){let bt=B[yt[vt]],wt=nt.at(-1);if(wt&&(yt[vt]===yt[vt-1]||B[yt[vt]].from.some(([Ut])=>Ut===yt[vt-1])&&bt.p===wt.p&&bt.w===wt.w&&bt.stay)?wt.e=vt+1:nt.push({p:bt.p,s:vt,e:vt+1,w:bt.w}),bt.p&&bt.p<t){let Ut=-1e9;for(let Kt=0;Kt<t;Kt++)Ut=Math.max(Ut,W[vt*(t+1)+Kt]);ut+=W[vt*(t+1)+bt.p]-Ut,_t++}else bt.p===t&&(ut-=1.5,_t++)}return{seg:nt,fit:_t?ut/_t:0}}function K(it,q,{prior:ot=I?.prior,scale:F=.5,sw:H=3.2}={}){let W=new Float32Array(t),B=new Float32Array(t),j=new Int8Array(q*t),at=(mt,Ct)=>Math.max(-9,it[mt*t+Ct]-F*(ot?ot[Ct]:0));for(let mt=0;mt<t;mt++)W[mt]=at(0,mt);for(let mt=1;mt<q;mt++){let Ct=0;for(let N=1;N<t;N++)W[N]>W[Ct]&&(Ct=N);for(let N=0;N<t;N++){let w=W[Ct]-H>W[N];B[N]=(w?W[Ct]-H:W[N])+at(mt,N),j[mt*t+N]=w?Ct:N}[W,B]=[B,W]}let pt=0;for(let mt=1;mt<t;mt++)W[mt]>W[pt]&&(pt=mt);let st=new Int8Array(q);for(let mt=q-1;mt>=0;mt--)st[mt]=pt,pt=j[mt*t+pt];let z=[];for(let mt=0;mt<q;mt++){let Ct=z.at(-1);Ct&&Ct.p===st[mt]?Ct.e=mt+1:z.push({p:st[mt],s:mt,e:mt+1,w:-1})}return{seg:z,fit:0}}function O(it,q,ot){if(!it.seg.some(H=>H.p===t))return it;let F=[];for(let H of it.seg)if(H.p!==t)F.push(H);else{let W=H.e-H.s,B=K(q.subarray(H.s*t,H.e*t),W);for(let j of B.seg)F.push({p:j.p,s:j.s+H.s,e:j.e+H.s,w:H.w})}return{...it,seg:F}}let G=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"],V=G.length,rt={_:[0,0,0,0,0,0,0,0,.55,.3],a:[.31,.06,.13,.02,0,0,0,0,1,.75],A:[.26,.07,.16,.14,0,0,0,0,1,.8],x:[.15,.05,.1,.04,0,0,0,0,.62,.35],e:[.16,.08,.15,.24,0,0,0,0,.9,.8],E:[.2,.07,.14,.15,0,0,0,0,.95,.75],i:[.07,.1,.15,.32,0,0,0,0,.9,.9],I:[.11,.08,.13,.18,0,0,0,0,.75,.6],o:[.15,.03,.03,0,.2,.46,0,0,.95,1],O:[.23,.04,.05,0,.18,.3,0,0,1,.9],u:[.05,.02,0,0,.12,.74,0,0,.95,1.15],U:[.09,.04,.02,0,.14,.48,0,0,.8,.9],R:[.11,.04,.06,0,.13,.26,.3,0,.8,.6],p:[.05,0,0,0,0,0,0,0,.45,.1],b:[.05,0,0,0,0,0,0,0,.45,.1],m:[.04,0,0,0,0,0,0,0,.5,.1],f:[.04,0,0,.04,0,0,0,0,.75,.35],v:[.05,0,0,.03,0,0,0,0,.65,.25],w:[.05,.01,0,0,.06,.78,0,0,.8,1.2],T:[.085,.08,.1,.05,0,0,0,.9,.75,.15],D:[.08,.08,.1,.05,0,0,0,.8,.65,.12],t:[.045,.13,.07,.09,0,0,1,0,.8,.14],d:[.05,.13,.07,.08,0,0,1,0,.75,.14],n:[.055,.11,.06,.07,0,0,1,0,.7,.12],l:[.1,.11,.06,.05,0,0,1,0,.6,.14],r:[.085,.06,.04,0,.1,.16,.5,0,.6,.28],s:[.025,.17,.11,.17,0,0,.3,0,1,.4],z:[.03,.16,.1,.15,0,0,.3,0,.95,.35],S:[.04,.05,.05,0,.3,.24,0,0,1,.7],c:[.04,.06,.05,0,.26,.2,.5,0,.95,.6],J:[.045,.06,.05,0,.24,.18,.5,0,.9,.55],k:[.09,.07,.05,.03,0,0,0,0,.35,.08],g:[.09,.07,.05,.03,0,0,0,0,.35,.08],N:[.08,.06,.04,.03,0,0,0,0,.35,.08],h:[.1,.05,.03,0,0,0,0,0,.12,.04],y:[.07,.12,.08,.24,0,0,0,0,.6,.5]},lt=[0,0,0,1,1,1,0,0];function Mt(it,q,ot){let F=new Float32Array(q*V),H=it.map(([st,z,mt])=>({c:st,s:z,e:mt,m:rt[st],v:i.has(st)})),W=new Float32Array(q),B=[];for(let st=0;st<q;st++)W[st]=20*Math.log10((ot[st]||0)+1e-5);for(let st of H){st.p=-100;for(let z=st.s;z<st.e;z++)st.p=Math.max(st.p,W[z]);st.v&&B.push(st.p)}B.sort((st,z)=>st-z);let j=B.length?B[B.length>>1]:-20;for(let st of H)st.g=st.v?Math.min(1.38,Math.max(.66,1.1+(st.p-j)*.045+Math.min(.12,(st.e-st.s-9)*.012))):1;for(let st=0,z=0;st<q;st++){for(;z<H.length-1&&H[z].e<st-34;)z++;let mt=new Float32Array(8),Ct=new Float32Array(8);for(let N=z;N<H.length&&H[N].s<=st+34;N++){let w=H[N],Y=w.e-w.s,et=Math.min(3,Y*.22),X=w.s+et,dt=w.e-1-et,yt=st<X?X-st:st>dt?st-dt:0,nt=st<X;for(let ut=0;ut<8;ut++){let _t=lt[ut],vt=_t?nt?6.5:5:nt?3.9:3.5,bt=w.m[_t?9:8]*Math.exp(-Math.pow(yt/vt,1.35));if(bt<1e-4)continue;let wt=w.m[ut];w.c==="_"&&ut===0&&Y<22&&(wt=.035),mt[ut]+=bt*wt*(ut<4||ut===4?w.g:1),Ct[ut]+=bt}}for(let N=0;N<8;N++)F[st*V+N]=Ct[N]?mt[N]/Math.max(Ct[N],.18):0}H.forEach((st,z)=>{let mt="pbm".includes(st.c),Ct="fv".includes(st.c);if(!mt&&!Ct)return;let N=mt?8:9,w=st.s-.8,Y=st.e-(mt&&st.c!=="m"?1.2:.6),et=mt?4.6:4.2;if(Y-w<et){let nt=(w+Y)/2;w=nt-et/2,Y=nt+et/2}let X=mt?4.6:5,dt=mt?4.2:4.6,yt=mt?1:st.c==="v"?.8:1;for(let nt=Math.max(0,Math.floor(w-X));nt<Math.min(q,Y+dt+1);nt++){let ut=nt<w?1-(w-nt)/X:nt>Y?1-(nt-Y)/dt:1;ut>0&&(F[nt*V+N]=Math.max(F[nt*V+N],yt*ut*ut*(3-2*ut)))}});let at=new Float32Array(q*V),pt=[.06,.24,.4,.24,.06];for(let st=0;st<q;st++)for(let z=0;z<V;z++){if(z>7){at[st*V+z]=F[st*V+z];continue}let mt=0;for(let Ct=-2;Ct<=2;Ct++)mt+=pt[Ct+2]*F[Math.min(q-1,Math.max(0,st+Ct))*V+z];at[st*V+z]=mt}return at}function Tt(it,q){let ot=it.length>>1,F=new Float32Array(ot);for(let mt=0;mt<ot;mt++)F[mt]=(it[2*mt]+it[2*mt+1])/2;let H=q.length,W=new Float32Array(H),B=[...q].sort((mt,Ct)=>Ct-mt)[H*.1|0]||0,j=280,at=16,pt=62,st=new Float32Array(pt+2);for(let mt=0;mt<H;mt++){if(q[mt]<B*.12)continue;let Ct=mt*80-j/2;if(Ct<0||Ct+j+pt+2>ot)continue;let N=1e-9;for(let _t=0;_t<j;_t++)N+=F[Ct+_t]*F[Ct+_t];let w=0,Y=0,et=N;for(let _t=1;_t<pt+2;_t++){if(et+=F[Ct+j+_t-1]**2-F[Ct+_t-1]**2,_t<at-1)continue;let vt=0;for(let bt=0;bt<j;bt++)vt+=F[Ct+bt]*F[Ct+bt+_t];st[_t]=vt/Math.sqrt(N*Math.max(et,1e-9))}for(let _t=at;_t<=pt;_t++)st[_t]>st[_t-1]&&st[_t]>=st[_t+1]&&st[_t]>w+.04&&(w=st[_t],Y=_t);if(w<.55)continue;let X=st[Y-1],dt=st[Y],yt=st[Y+1],nt=X-2*dt+yt,ut=Y+(nt?.5*(X-yt)/nt:0);W[mt]=12*Math.log2(8e3/ut/100)}let z=W.slice();for(let mt=2;mt<H-2;mt++)if(W[mt]){let Ct=[W[mt-2],W[mt-1],W[mt],W[mt+1],W[mt+2]].filter(Boolean).sort((N,w)=>N-w);z[mt]=Ct.length>2?Ct[Ct.length>>1]:0}return z}let Rt={st:14,sd:2.5,range:6,rsd:2.5},tt=it=>{let q=it.filter(ot=>ot).sort((ot,F)=>ot-F);return q.length?q[q.length>>1]:0},$=(it,q)=>{let ot=it.filter(F=>F).sort((F,H)=>F-H);return ot.length?ot[Math.min(ot.length-1,ot.length*q|0)]:0};function gt(it,q,ot,F){let H=X=>20*Math.log10((ot[X]||0)+1e-5),W=[],B=null,j=0;it.forEach(([X,dt,yt,nt])=>{if(X==="_"){B=null;return}nt>=0&&(j=Math.max(j,nt+1)),(!B||nt!==B.w||nt<0&&i.has(X))&&W.push(B={w:nt,s:dt,e:yt,v:[],n:0}),B.e=yt,B.n++,i.has(X)&&B.v.push([dt,yt])});let at=[];it.forEach(([X,dt,yt])=>{let nt=at.at(-1);if(X==="_"){yt-dt>=14&&at.push(null);return}nt?nt.e=yt:(at.length&&at.pop(),at.push({s:dt,e:yt}))});let pt=at.filter(Boolean),st=tt([...F]);for(let X of pt){let dt=[...F.slice(X.s,X.e)],yt=tt(dt),nt=[...F.slice(Math.max(X.s,X.e-22),X.e)];X.rise=tt(nt)&&yt?tt(nt)-yt:0,X.st=yt,X.range=$(dt,.92)-$(dt,.08),X.act=yt?Math.max(-2.5,Math.min(2.5,(yt-Rt.st)/Rt.sd*.6+(X.range-Rt.range)/Rt.rsd*.5)):0}for(let X of W){let dt=null;for(let[yt,nt]of X.v){let ut=-99,_t=0,vt=yt;for(let wt=yt;wt<nt;wt++){let Lt=H(wt);Lt>ut&&(ut=Lt,vt=wt),F[wt]>_t&&(_t=F[wt])}let bt=ut+(nt-yt)*.5;(!dt||bt>dt.z)&&(dt={z:bt,L:ut,p:_t,at:vt,n:nt-yt})}X.b=dt}let z=W.filter(X=>X.b),mt=X=>{let dt=z.map(X),yt=dt.reduce((ut,_t)=>ut+_t,0)/(dt.length||1),nt=Math.sqrt(dt.reduce((ut,_t)=>ut+(_t-yt)**2,0)/(dt.length||1))||1;return ut=>(ut-yt)/Math.max(nt,.001)},Ct=mt(X=>X.b.p||st),N=mt(X=>X.b.L),w=mt(X=>X.b.n);for(let X of z)X.k=.6*Ct(X.b.p||st)+.45*N(X.b.L)+.2*w(X.b.n)-(X.e-X.s<16||X.n<3?.35:0);let Y=[];for(let X of z)X.k<.15&&z.length>2||z.some(dt=>dt!==X&&Math.abs(dt.b.at-X.b.at)<38&&dt.k>X.k)||Y.push([X.b.at,Math.min(1,Math.max(.25,.35+X.k*.4)),X.w]);let et=Array.from({length:j},()=>null);for(let X of W)X.w>=0&&(et[X.w]=et[X.w]?[et[X.w][0],X.e]:[X.s,X.e]);return{words:et,lean:Y,ph:pt.map(X=>[X.s,X.e,+X.rise.toFixed(1),+X.act.toFixed(2),+X.st.toFixed(1),+X.range.toFixed(1)])}}function St(it,q){let ot=new Float32Array(q);for(let[W,B,j]of it)if(W!=="_"||j-B<14)for(let at=B;at<j;at++)ot[at]=1;let F=new Float32Array(q),H=0;for(let W=0;W<q;W++){let B=ot[Math.min(q-1,W+7)];H+=(B-H)*(B>H?.22:.09),F[W]=H}return F}function At(it,q){let ot=R(it),F=U(ot),H=v(q),W=H.length?k(F,ot.T,H):null,B=W?W.fit<-1.1?"heard":"words":"heard",j=W?W.fit:null;return B==="heard"?W=K(F,ot.T):W=O(W,F,ot.T),{way:B,fit:j,T:ot.T,loud:ot.L,seg:W.seg.map(at=>[r[at.p],at.s,at.e,at.w]),tune:Tt(it,ot.L)}}return{PH:r,N:t,MEL:_,CH:G,NC:V,SHAPES:rt,mouth:Mt,tune:Tt,how:gt,busy:St,ID:e,ARPA:n,load:D,words:v,word:y,hindi:f,roman:h,bands:R,hear:U,lay:k,free:K,fill:O,read:At,setDict:it=>{s=`
`+it+`
`}}}var yo=(r,t,e)=>Math.min(e,Math.max(t,r)),uv=.03,fv=`(${Ii.toString()})`,dv=`const L = ${fv}(); onmessage = e => { const m = e.data; try { if (m.J) { L.load(JSON.parse(m.J)); return postMessage({ ready: true }); } const r = L.read(m.x, m.text); postMessage({ id: m.id, T: r.T, way: r.way, fit: r.fit, seg: r.seg, loud: r.loud, Y: L.mouth(r.seg, r.T, r.loud), how: L.how(r.seg, r.T, r.loud, r.tune), busy: L.busy(r.seg, r.T) }); } catch (err) { postMessage({ id: m.id, no: String(err && err.message || err) }); } };`,Cl=class{constructor(t){this.K=t,this.clips=new Map,this.n=0,this.wait=[],this.lag=0,this.late=0,this.heard=[],this.mix=0,this.o={}}async start(t){if(!this.went){this.went=!0;try{let e=new TextDecoder().decode(await t("momo-lips.json")),n=()=>{let i=this.L=Ii();i.load(JSON.parse(e)),this.ask=s=>setTimeout(()=>{try{let o=i.read(s.x,s.text);this.got({id:s.id,...o,Y:i.mouth(o.seg,o.T,o.loud),how:i.how(o.seg,o.T,o.loud,o.tune),busy:i.busy(o.seg,o.T)})}catch(o){this.got({id:s.id,no:String(o)})}},0),this.go()};try{let i=this.w=new Worker(URL.createObjectURL(new Blob([dv],{type:"text/javascript"})));i.onmessage=s=>{s.data.ready?(this.ask=o=>i.postMessage(o,[o.x.buffer]),this.go()):this.got(s.data)},i.onerror=s=>{s.preventDefault?.(),this.ask||n()},i.postMessage({J:e})}catch{n()}}catch(e){this.went=!1,console.warn("Momo: her lips go by loudness",e)}}}go(){for(let t of this.wait.splice(0))this.ask(t)}event(t){t.type==="final"?this.final=t.text||"":t.type==="audio"&&t.url&&this.want(t.url,t.text||this.final||"")}want(t,e){let n;try{n=new URL(t,location.href).href}catch{return null}let i=this.clips.get(n);if(i)return i;let s={u:n,text:e,at:performance.now()};for(this.clips.set(n,s);this.clips.size>24;)this.clips.delete(this.clips.keys().next().value);return(async()=>{let o=await fetch(n);if(!o.ok)throw new Error("clip "+o.status);let a=await o.arrayBuffer(),l,c,f=window.OfflineAudioContext||window.webkitOfflineAudioContext,u=y=>{let m=new f(1,1,y);return new Promise((b,S)=>{m.decodeAudioData(a.slice(0),b,S)?.then?.(b,S)})};try{l=await u(16e3)}catch{l=await u(44100)}let h=l.length,d=l.getChannelData(0),g=l.numberOfChannels>1?l.getChannelData(1):null;c=new Float32Array(h);for(let y=0;y<h;y++)c[y]=g?(d[y]+g[y])/2:d[y];if(l.sampleRate!==16e3){let y=l.sampleRate/16e3,m=Math.floor(h/y),b=new Float32Array(m),S=Math.ceil(y);for(let v=0;v<m;v++){let M=v*y,T=0,C=0;for(let p=Math.max(0,Math.floor(M-S));p<=Math.min(h-1,M+S);p++){let _=Math.max(0,1-Math.abs(p-M)/S);T+=c[p]*_,C+=_}b[v]=C?T/C:0}c=b}s.id=++this.n;let x={id:s.id,x:c,text:e};this.ask?this.ask(x):this.wait.push(x),this.wait.length>6&&this.wait.shift()})().catch(o=>{s.no=String(o&&o.message||o)}),s}got(t){for(let e of this.clips.values())e.id===t.id&&(t.no?e.no=t.no:(Object.assign(e,{Y:t.Y,T:t.T,loud:t.loud,seg:t.seg,how:t.how,busy:t.busy,way:t.way,fit:t.fit,took:Math.round(performance.now()-e.at)}),this.last=e))}read(t){let e=t&&this.clips.get(t.currentSrc||t.src);return e?.Y?e:null}waiting(t){let e=this.want(t.currentSrc||t.src,"");return!!e&&!e.Y&&!e.no&&!!(this.ask||this.went)&&t.currentTime<.35}count(t){return(this.plain||(this.plain=Ii())).words(t).length}starts(t,e){let n=t.how?.words;if(t.way!=="words"||!n?.length)return null;let i=e.map(a=>this.count(a)),s=i.reduce((a,l)=>a+l,0);if(Math.abs(s-n.length)>1)return null;let o=0;return t.first=[],i.map((a,l)=>{t.first.push(o);let c=n.slice(o,o+a).find(Boolean);return o+=a,l&&c?Math.max(0,c[0]/100-.1):l?null:0})}when(t,e,n,i){let s=t?.first&&t.how.words[t.first[e]+this.count(n.slice(0,i))];return s?s[0]/100:null}clock(t,e){let n=t.currentTime,i=this.p;if(!i||i.a!==t||i.src!==t.currentSrc)return this.p={a:t,src:t.currentSrc,t:n,now:e},this.heard=[],this.K.post?.({lag:1}),n;let s=i.t+(e-i.now)/1e3*(t.playbackRate||1),o=n-s;return i.t=Math.abs(o)>.12?n:s+o*.08,i.now=e,i.t}meter(t){let e=this.p;e&&this.cur?.loud&&this.heard.length<400&&this.heard.push(e.t+(performance.now()-e.now)/1e3*(e.a.playbackRate||1),t)}sync(t){let e=this.heard,n=e.length/2;if(n<45||n-(t.synced||0)<45)return;t.synced=n;let i=0,s=0,o=new Float32Array(n),a=0;for(let c=0;c<n;c++)a+=e[2*c+1];a/=n;let l=0;for(let c=0;c<n;c++)l+=(e[2*c+1]-a)**2;if(!(l/n<.002)){for(let c=-.26;c<=.2601;c+=.01){let f=0,u=0;for(let x=0;x<n;x++){let y=yo((e[2*x]+c-.006)*100,0,t.T-1.001),m=y|0,b=Math.min(1,(t.loud[m]+(t.loud[m+1]-t.loud[m])*(y-m))*5.5);f+=(b-f)*(b>f?.5:.23),o[x]=f,u+=f}u/=n;let h=0,d=0;for(let x=0;x<n;x++)h+=(o[x]-u)*(e[2*x+1]-a),d+=(o[x]-u)**2;let g=d?h/Math.sqrt(d*l):0;g>i&&(i=g,s=c)}i>.86&&(this.lag+=(s-this.lag)*(this.known?.5:1),this.known=!0),this.fitted=[+i.toFixed(3),+s.toFixed(2)]}}at(t,e,n){let i=!!t&&!t.paused&&!t.ended,s=this.o,o=null;if(i){o=this.want(t.currentSrc||t.src,""),this.cur=o;let l=this.clock(t,e);if(o?.Y){this.sync(o);let c=this.lag-(this.K.outLag||0);this.late=this.mix>0?this.late+yo(c-this.late,-n*.5,n*.5):c,s.t=l+this.late+uv}}let a=o?.Y?1:0;if(this.mix+=yo(a-this.mix,-n/.12,n/.1),this.mix<=0)return null;if(o?.Y){let l=Ii.NC,c=yo(s.t*100,0,o.T-1.001),f=c|0,u=c-f,h=o.Y;for(let g=0;g<l;g++)s[Ii.CH[g]]=h[f*l+g]*(1-u)+h[(f+1)*l+g]*u;let d=[o.T-c,c+12].reduce((g,x)=>Math.min(g,x));s.talk=yo(d/12,0,1)*(o.busy?.25+.75*o.busy[f]:1)}else for(let l of Ii.CH)s[l]*=Math.exp(-n/.06);return s.beat=(s.beat||0)+(s.jaw-(s.beat||0))*(1-Math.exp(-n/.09)),s.on=this.mix,s}};Ii.CH=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"];Ii.NC=10;var pv=(r,t)=>Math.max(0,r<=t?r/t:(1-r)/(1-t)),Pi=r=>Math.min(1,Math.max(0,r)),Il=class r{constructor(t,e){let n=e?.looks?.face||{};this.names=new Set([...n.arkit||[],...n.extra||[]]),this.slots=[],t.traverse(i=>{if(!(!i.isMesh||!i.morphTargetDictionary))for(let[s,o]of Object.entries(i.morphTargetDictionary))this.slots.push([i,o,r.rule(s)])}),this.eyes=[],t.traverse(i=>{let s=i.isBone&&/^(l|r)_eye$/.exec(i.name);s&&this.eyes.push([i,i.rotation.clone(),s[1]==="l"?1:-1])}),this.w={},this.look={yaw:0,pitch:0},this.dirty=!0}static rule(t){if(t.includes("*")){let[e,n]=t.split("*");return i=>Pi(i[e]||0)*Pi(i[n]||0)}if(t.includes("@")){let[e,n]=t.split("@");return i=>i[e]?pv(Pi(i[e]),+n):0}return e=>Pi(e[t]||0)}set(t){return this.w={...t},this.dirty=!0,this}gaze(t=0,e=0){return this.look={yaw:+t||0,pitch:+e||0},this.dirty=!0,this}update(){if(!this.dirty)return;this.dirty=!1;let{yaw:t,pitch:e}=this.look,n={...this.w},i=Pi(e/20),s=Pi(-e/20),o=Pi(t/20),a=Pi(-t/20),l=(c,f)=>{f&&(n[c]=Pi((n[c]||0)+f))};l("eyeLookUpLeft",i),l("eyeLookUpRight",i),l("eyeLookDownLeft",s),l("eyeLookDownRight",s),l("eyeLookOutLeft",o),l("eyeLookInRight",o),l("eyeLookInLeft",a),l("eyeLookOutRight",a);for(let[c,f,u]of this.slots)c.morphTargetInfluences[f]=u(n);for(let[c,f]of this.eyes)c.rotation.set(f.x-e*Math.PI/180,f.y,f.z+t*Math.PI/180,f.order)}missing(){let t=new Set(this.slots.map(([e,n])=>Object.keys(e.morphTargetDictionary).find(i=>e.morphTargetDictionary[i]===n).split(/[@*]/)[0]));return[...this.names].filter(e=>!t.has(e))}};var mv={lit:1,wrap:1,ao:1,menv:.15,msharp:!0,hspec:1,henv:2.4,hsat:.5,hcol:1.2,hrough:null,cspec:!0,mrough:.35,menvm:.15,aniso:8};function bn(r,t,e){let n=r.userData.momoHooks||=[];return n.some(i=>i.key===t)||(n.push({key:t,fn:e}),r.onBeforeCompile=i=>{for(let s of n)s.fn(i)},r.customProgramCacheKey=()=>n.map(i=>i.key).join("|"),r.needsUpdate=!0),r}function gv(r){bn(r,"momo-dxl",t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;
 diffuseColor.rgb = vec3( 0.0 );`)})}var yv=new Set(["phone_Teeth","phone_Mouth","phone_Mouth Cavity"]);function ru(r,t,e){r.envMap=t.environment,r.envMapRotation.copy(t.environmentRotation),r.envMapIntensity=t.environmentIntensity*e}function xv(r,t){bn(r,"momo-skin-"+t,e=>{let n=te.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );",`float nlS = dot( momoSoftN, directLight.direction );
       vec3 w = vec3( 0.50, 0.24, 0.16 ) * ${t.toFixed(3)};
       vec3 lit = vec3( saturate( nlS ) );
       vec3 wr = saturate( ( vec3( nlS ) + w ) / ( 1.0 + w ) );
       vec3 irrD = ( lit + ( wr - lit ) * vec3( 1.0, 0.55, 0.40 ) ) * directLight.color;
       reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );`);e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`vec3 momoSoftN;
`+n).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 momoSoftN = normalize( mix( normal, nonPerturbedNormal, 0.55 ) );`)})}function Pl(r,t,e,n={}){let i={...mv,...n},s=t.looks,o=s.lit_mode==="DxL",a=new Set(Object.keys(s.skin)),l=new Set(s.moist),c=new Set(Object.keys(s.hair));return r.traverse(f=>{if(!f.isMesh)return;f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let u=f.material,h=u.name,d=(s.lit||{})[h],g=d!==void 0&&i.lit>0&&u.emissiveMap;d!==void 0&&(g&&o?(u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):g?(u.color.setScalar(0),u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):(u.emissive.setScalar(0),u.emissiveMap=null),u.needsUpdate=!0);for(let b of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"])u[b]&&(u[b].anisotropy=i.aniso);a.has(h)&&!g&&xv(u,i.wrap),u.aoMap&&(u.aoMapIntensity=i.ao),l.has(h)&&(f.castShadow=!1,Object.assign(u,{transparent:!0,blending:Jr,depthWrite:!1}),u.color.set(0),u.roughness=.04,ru(u,e,i.menv),i.msharp&&bn(u,"momo-moist-sharp",b=>{b.fragmentShader=b.fragmentShader.replace("#include <lights_physical_fragment>",te.lights_physical_fragment.replace("material.roughness += geometryRoughness;",""))})),yv.has(h)&&(u.roughnessMap=null,u.roughness=i.mrough,ru(u,e,i.menvm),u.needsUpdate=!0),(c.has(h)||s.cloth.includes(h))&&(u.side=cn);let x=(s.alpha||{})[h];x==="clip"&&Object.assign(u,{transparent:!1,alphaTest:.5,depthWrite:!0}),x==="cover"&&Object.assign(u,{transparent:!1,alphaTest:.15,alphaToCoverage:!0,depthWrite:!0}),x==="blend"&&(Object.assign(u,{transparent:!0,depthWrite:!1}),f.castShadow=!1);let y=(s.hair_shine||{})[h];if(y){let b=new Xe({name:h,color:u.color.clone(),side:cn,roughness:h==="phone_Hair"&&i.hrough!=null?i.hrough:y[0],specularIntensity:Math.min(1,y[1]/.5)*i.hspec});ru(b,e,i.henv);let S=i.hsat,v=b.color.r*.2126+b.color.g*.7152+b.color.b*.0722;b.color.setRGB(v+(b.color.r-v)*S,v+(b.color.g-v)*S,v+(b.color.b-v)*S),h==="phone_Hair"&&b.color.multiplyScalar(i.hcol),f.material=b,u.dispose();return}let m=(s.spec||{})[h];if(m!==void 0&&i.cspec){let b=new Xe;Mi.prototype.copy.call(b,u),b.defines={STANDARD:"",PHYSICAL:""},b.specularIntensity=Math.min(1,m/.5),f.material=b}g&&o&&gv(f.material)}),r}async function Yd(r,t,e=65){let n=typeof t=="string"?await fetch(t).then(u=>u.arrayBuffer()):t,i=new Gs(new Uint16Array(n),e,e,e);Object.assign(i,{format:ze,type:ke,minFilter:ae,magFilter:ae,wrapS:Oe,wrapT:Oe,wrapR:Oe,unpackAlignment:1,generateMipmaps:!1}),i.needsUpdate=!0,r.toneMapping=vn;let s=r.getDrawingBufferSize(new Jt),o=new $e(s.x,s.y,{type:ke,samples:4}),a=new We({uniforms:{src:{value:o.texture},lut:{value:i},exposure:{value:1},N:{value:e},bg:{value:new Xt(0,0,0)},bg2:{value:new Xt(0,0,0)},useBg:{value:0},tint:{value:new Z(1,1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`precision highp float; precision highp sampler3D;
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new Ae(new vi(2,2),a);l.frustumCulled=!1;let c=new ls,f=new Qn(-1,1,1,-1,0,1);return c.add(l),{exposure(u){return a.uniforms.exposure.value=u,this},tint(u,h,d){return a.uniforms.tint.value.set(u,h,d),this},dispose(){o.dispose(),i.dispose(),a.dispose()},background(u,h=u){return a.uniforms.bg.value.copy(u),a.uniforms.bg2.value.copy(h),a.uniforms.useBg.value=1,this},setSize(u,h){return o.setSize(u,h),this},render(u,h){let d=new Xt,g=r.getClearAlpha();r.getClearColor(d),r.setRenderTarget(o),a.uniforms.useBg.value&&r.setClearColor(0,0),r.render(u,h),r.setRenderTarget(null),r.setClearColor(d,g),r.render(c,f)}}}var Kd=7;function _v(r){r.userData.cover={value:0},bn(r,"momo-cover",t=>{t.uniforms.momoCover=r.userData.cover,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float _mh;
uniform float momoCover;
varying float vMomoHide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMomoHide = ( ( int( _mh + 0.5 ) & int( momoCover + 0.5 ) ) != 0 ) ? 1.0 : 0.0;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoHide;`).replace("#include <clipping_planes_fragment>",`if ( vMomoHide > 0.5 ) discard;
#include <clipping_planes_fragment>`)})}var ou=[0,6e-4,.0018,.003,.0035,.0035,.004];function vv(r,t){r.userData.lift={value:ou[Math.min(t||0,ou.length-1)]},bn(r,"momo-lift",e=>{e.uniforms.momoLift=r.userData.lift,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float momoLift;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 q = projectionMatrix * vec4( mvPosition.xy, mvPosition.z + momoLift, 1.0 ); gl_Position.z = q.z / q.w * gl_Position.w; }`)})}var Ll=class{constructor({root:t,wardrobe:e,base:n="/av/",loader:i,scene:s,look:o={}}){Object.assign(this,{root:t,W:e,base:n,loader:i,scene:s,look:o}),this.bones={},t.traverse(a=>{a.isBone&&(this.bones[a.name]=a)}),this.rest={};for(let a of e.shoe_bones||[])this.bones[a]&&(this.rest[a]=this.bones[a].quaternion.clone());this.y0=t.position.y,this.lift=0,this.pending={},this.got={},this.choice=structuredClone(e.choice||e.default||{}),this.share={value:.6},this.nails=[],t.traverse(a=>{if(a.isMesh&&(e.nail_materials||[]).includes(a.material.name)&&!this.nails.includes(a.material)){let l=a.material;l.userData.natural={map:l.map,color:l.color.clone(),rough:l.roughness,rmap:l.roughnessMap},this.nails.push(l)}})}slots(){return this.W.slots}worn(t=this.choice){let e=[];for(let n of this.W.slots){let i=n.options.find(s=>s.key===t[n.key]);for(let s of i?i.items:[])this.W.items[s]&&!e.includes(s)&&e.push(s)}return e}load(t){return this.pending[t]||=this.loader.loadAsync(this.base+this.W.items[t].glb).then(e=>this.got[t]=this.#t(t,e)).catch(e=>{throw delete this.pending[t],e})}#t(t,e){let n=this.W.items[t],i={};return e.scene.traverse(s=>{if(s.isSkinnedMesh){let o=s.skeleton;s.bind(new cs(o.bones.map(a=>this.bones[a.name]||a),o.boneInverses),s.bindMatrix)}if(s.isMesh){let o=s;for(;o&&!n.meshes[o.name];)o=o.parent;(i[o?o.name:s.name]||=[]).push(s)}}),Pl(e.scene,{looks:{skin:{},moist:[],hair:{},cloth:[],...n.looks,lit_mode:"DxL"}},this.scene,this.look),e.scene.traverse(s=>{s.isMesh&&(/^ij/.test(t)?s.castShadow=s.receiveShadow=!1:s.layers.enable(Kd),s.geometry.attributes._mh&&_v(s.material),vv(s.material,n.layer))}),e.scene.visible=!1,this.root.add(e.scene),{scene:e.scene,meshes:i}}async wear(t={}){this.choice={...this.choice,...t};let e=this.worn();await Promise.all(e.map(c=>this.load(c)));let n=this.W.items,i=new Set(e.flatMap(c=>n[c].replaces||[])),s=c=>{let f=(this.W.cover_bits||[]).indexOf(c);return f<0?0:2**f},o=0,a={};for(let[c,f]of Object.entries(this.got)){let u=e.includes(c);if(f.scene.visible=u,!u)continue;if(/neck|curb|deco|twist/.test(c))for(let d of Object.values(f.meshes).flat())d.material.userData.lift.value=e.includes("mscheer")?.016:ou[6];let h=0;for(let d of e)n[d].layer>n[c].layer&&(h|=s(d));for(let[d,g]of Object.entries(f.meshes))for(let x of g){x.visible=!i.has(d),x.material.userData.cover&&(x.material.userData.cover.value=h);for(let[y,m]of Object.entries(x.morphTargetDictionary||{}))y.startsWith("over:")&&(x.morphTargetInfluences[m]=e.includes(y.slice(5))?1:0)}Object.assign(a,n[c].pose||{}),o=Math.max(o,n[c].lift||0)}for(let[c,f]of Object.entries(this.rest)){let u=this.bones[c];u.quaternion.copy(f),a[c]&&u.quaternion.multiply(new me(...a[c]))}this.lift=o,this.shoePose=a,this.root.position.y=this.y0+o;let l=(this.W.nails||{})[this.choice.nails];for(let c of this.nails){let f=c.userData.natural;l?(Object.assign(c,{map:null,roughnessMap:null,roughness:.2}),c.color.setRGB(...l,Re)):(Object.assign(c,{map:f.map,roughnessMap:f.rmap,roughness:f.rough}),c.color.copy(f.color)),c.needsUpdate=!0}return e}drop(t){let e=this.got[t];!e||this.worn().includes(t)||(delete this.got[t],delete this.pending[t],this.root.remove(e.scene),e.scene.traverse(n=>{if(n.isMesh){n.geometry.dispose(),n.skeleton?.dispose?.();for(let i of Object.values(n.material))i?.isTexture&&i.dispose();n.material.dispose()}}))}coverLight(t,{size:e=2048,index:n=1}={}){let i=new Ei(0,0);i.position.copy(t.position),i.target=t.target,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.camera.copy(t.shadow.camera),i.shadow.camera.layers.set(Kd),Object.assign(i.shadow,{radius:t.shadow.radius,blurSamples:t.shadow.blurSamples,bias:t.shadow.bias,normalBias:t.shadow.normalBias}),t.parent.add(i),this.cover=i;let s=this.share;return this.root.traverse(o=>{let a=o.isMesh&&o.material;!a||!a.userData.momoHooks?.some(l=>l.key==="momo-dxl")||bn(a,"momo-covershade-"+n,l=>{l.uniforms.momoCoverShare=s,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float momoCoverShare;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > ${n}
  {
    DirectionalLightShadow cs = directionalLightShadows[ ${n} ];
    float s = getShadow( directionalShadowMap[ ${n} ], cs.shadowMapSize, cs.shadowIntensity, cs.shadowBias, cs.shadowRadius, vDirectionalShadowCoord[ ${n} ] );
    totalEmissiveRadiance *= mix( 1.0, s, momoCoverShare );
  }
#endif`)})}),i}};var Mv={pectoral:{stiff:85,damp:4.2,limit:.38,gain:1.35,grav:.22,soft:.45},glute:{stiff:120,damp:5.5,limit:.26,gain:1.2,grav:.12,soft:.35}},bv={skirt:{pullRoot:.3,pullTip:.012,keep:.985,grav:1,margin:.012},hair:{pullRoot:.2,pullTip:.006,keep:.982,grav:1,margin:.01}},Rn=new Z,Cn=new Z,yr=new me,xo=new me,Nl=new Yt,ai=new Z,Dl=new Z,Ul=new Z,xs=new Z,xr=new Z,_s=new me,_o=new Z,jd=new me,Sv=new Z,Zd=new me,Fl=class{constructor(t,e={},n={}){this.root=t,this.strength=1,this.step=1/120,this.acc=0,this.springs=[],this.chains=[],this.gravity=new Z(0,-9.8,0),t.updateMatrixWorld(!0);let i={};for(let[s,o]of Object.entries(e)){let a=t.getObjectByName(s);if(!a||!a.isBone)continue;let l=o.kind||(s.includes("glute")?"glute":"pectoral");if(l==="skirt"||l==="hair"){i[s]={b:a,kind:l,tip:new Z(...o.tip),parent:o.parent};continue}this.springs.push({b:a,rest:a.quaternion.clone(),tip:new Z(...o.tip),cfg:{...Mv[l],...n[l]||{}},pos:new Z,vel:new Z,ready:!1,q0:a.parent.getWorldQuaternion(new me).invert(),dg:new Z})}for(let[s,o]of Object.entries(i)){if(i[o.parent])continue;let a=[],l=s;for(;l;){let f=i[l];a.push({b:f.b,rest:f.b.quaternion.clone(),tip:f.tip}),l=Object.keys(i).find(u=>i[u].parent===l)}let c=a.length;this.chains.push({kind:o.kind,cfg:{...bv[o.kind],...n[o.kind]||{}},bones:a,dg:new Z,q0:a[0].b.parent.getWorldQuaternion(new me).invert(),p:Array.from({length:c+1},()=>new Z),o:Array.from({length:c+1},()=>new Z),T:Array.from({length:c+1},()=>new Z),len:new Float32Array(c),ready:!1})}if(this.contact=n.contact||null,this.press=n.press??190,this.contact)for(let s of this.springs)/pectoral/.test(s.b.name)&&(s.pts=this.contact.points(s.b),s.hit=new Z);this.colliders=[];for(let s of n.colliders||[]){let o=t.getObjectByName(s.bone);o&&this.colliders.push({b:o,a:new Z(...s.a),e:new Z(...s.b),r:s.r,A:new Z,B:new Z,R:s.r})}}reset(){for(let t of this.springs)t.ready=!1,t.b.quaternion.copy(t.rest);for(let t of this.chains){t.ready=!1;for(let e of t.bones)e.b.quaternion.copy(e.rest)}}#t(t,e){let n=t.b;return Nl.compose(n.position,t.rest,n.scale),Nl.premultiply(n.parent.matrixWorld),e.copy(t.tip).applyMatrix4(Nl)}#i(t){let e=null;for(let n=0;n<t.bones.length;n++){let i=t.bones[n],s=new Yt().compose(i.b.position,i.rest,i.b.scale);e=n===0?s.premultiply(i.b.parent.matrixWorld):s.premultiply(e),n===0&&t.T[0].setFromMatrixPosition(e),t.T[n+1].copy(i.tip).applyMatrix4(e)}}#e(t,e,n){return t.getWorldQuaternion(Zd).multiply(e),n.copy(this.gravity).sub(Sv.copy(this.gravity).applyQuaternion(Zd))}#n(t,e){Dl.subVectors(t.B,t.A);let n=ar.clamp(Ul.subVectors(e,t.A).dot(Dl)/Math.max(Dl.lengthSq(),1e-9),0,1);return _o.copy(t.A).addScaledVector(Dl,n),Ul.subVectors(e,_o),Ul.length()}#s(t,e,n){for(let i=0;i<this.colliders.length;i++){let s=this.colliders[i],o=e[i]*n,a=this.#n(s,t);a<o&&a>1e-6&&t.addScaledVector(Ul,(o-a)/a)}}#r(t,e,n){let i=0,s=0;Cn.set(0,0,0),_o.setFromMatrixPosition(t.b.matrixWorld);for(let o of t.pts){Rn.copy(o).applyMatrix4(t.b.matrixWorld);let a=this.contact.depth(Rn,ai)+.006*e;a>0&&(Cn.addScaledVector(Rn.sub(_o).cross(ai),a),s+=a,i=Math.max(i,a))}if(s>0){Cn.divideScalar(s);let o=Cn.lengthSq();Cn.multiplyScalar(Math.min(i,.03*e)/(o+(.03*e)**2)),Rn.copy(t.tip).applyMatrix4(t.b.matrixWorld).sub(_o),Cn.cross(Rn).multiplyScalar(this.press)}t.hit.lerp(Cn,1-Math.exp(-n/.03))}update(t){if(!this.springs.length&&!this.chains.length)return;let e=this.strength;if(this.root.updateMatrixWorld(!0),this.contact&&this.contact.update(),e<=0){this.reset();return}let n=this.root.getWorldScale(ai).y;for(let o of this.colliders)o.A.copy(o.a).applyMatrix4(o.b.matrixWorld),o.B.copy(o.e).applyMatrix4(o.b.matrixWorld),o.R=o.r*n;for(let o of this.springs)this.#e(o.b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n);for(let o of this.chains){for(let a of o.bones)a.b.quaternion.copy(a.rest);if(this.#e(o.bones[0].b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n),this.#i(o),!o.ready){for(let a=0;a<o.p.length;a++)o.p[a].copy(o.T[a]),o.o[a].copy(o.T[a]);for(let a=0;a<o.len.length;a++)o.len[a]=o.T[a].distanceTo(o.T[a+1]);o.rad=o.rad||o.T.map(a=>this.colliders.map(l=>Math.min(l.R+o.cfg.margin*n,this.#n(l,a))/n)),o.ready=!0}}if(this.contact)for(let o of this.springs)o.pts&&this.#r(o,n,t);this.acc=Math.min(this.acc+t,.1);let i=Math.floor(this.acc/this.step),s=this.step;for(let o=0;o<i;o++){this.acc-=s;for(let a of this.springs){let l=this.#t(a,Rn);if(!a.ready){a.pos.copy(l),a.vel.set(0,0,0),a.ready=!0;continue}let c=a.cfg,f=c.damp/Math.sqrt(Math.max(.3,e));Cn.subVectors(l,a.pos);let u=Math.min(1,Cn.length()/(.02*n)),h=c.stiff/Math.max(.3,e)*(1-c.soft*(1-u));Cn.multiplyScalar(h).addScaledVector(a.vel,-f).add(a.dg),a.hit&&Cn.add(a.hit),a.vel.addScaledVector(Cn,s),a.pos.addScaledVector(a.vel,s)}for(let a of this.chains){let l=a.cfg,c=a.p.length-1,f=Math.min(1,1/Math.max(.4,e));a.p[0].copy(a.T[0]),a.o[0].copy(a.T[0]);for(let u=1;u<=c;u++){let h=a.p[u],d=a.o[u];Rn.subVectors(h,d).multiplyScalar(l.keep),d.copy(h),h.add(Rn).addScaledVector(a.dg,s*s);let g=u/c,x=(l.pullRoot+(l.pullTip-l.pullRoot)*g)*f;h.lerp(a.T[u],x)}for(let u=0;u<2;u++)for(let h=1;h<=c;h++){Rn.subVectors(a.p[h],a.p[h-1]);let d=Rn.length()||1e-9;a.p[h].copy(a.p[h-1]).addScaledVector(Rn,a.len[h-1]/d),this.#s(a.p[h],a.rad[h],n)}}}for(let o of this.springs){let a=this.#t(o,Rn);ai.setFromMatrixPosition(Nl.compose(o.b.position,o.rest,o.b.scale).premultiply(o.b.parent.matrixWorld));let l=xs.subVectors(a,ai).length();if(l<1e-6)continue;xs.divideScalar(l);let c=xr.subVectors(o.pos,ai).length();if(c<1e-6)continue;xr.divideScalar(c);let f=Math.acos(ar.clamp(xs.dot(xr),-1,1));if(f<1e-6){o.b.quaternion.copy(o.rest);continue}_s.setFromUnitVectors(xs,xr);let u=o.cfg.limit*Math.max(1,e),h=u*Math.tanh(f*o.cfg.gain/u)/f;f*o.cfg.gain>2*u&&(yr.slerpQuaternions(jd,_s,2*u/o.cfg.gain/f),o.pos.copy(xs).applyQuaternion(yr).multiplyScalar(l).add(ai),o.vel.multiplyScalar(.6)),yr.slerpQuaternions(jd,_s,h),o.b.parent.getWorldQuaternion(xo),_s.copy(xo).invert().multiply(yr).multiply(xo),o.b.quaternion.copy(_s.multiply(o.rest))}for(let o of this.chains)for(let a=0;a<o.bones.length;a++){let l=o.bones[a];l.b.quaternion.copy(l.rest),l.b.updateMatrixWorld(!0),ai.setFromMatrixPosition(l.b.matrixWorld),xs.copy(l.tip).applyMatrix4(l.b.matrixWorld).sub(ai).normalize(),xr.subVectors(o.p[a+1],ai).normalize(),yr.setFromUnitVectors(xs,xr),l.b.getWorldQuaternion(_s),l.b.parent.getWorldQuaternion(xo),l.b.quaternion.copy(xo.invert().multiply(yr).multiply(_s)),l.b.updateMatrixWorld(!0)}}};var tn=Math.PI/180,Ce=me,jt=Z,ne=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),nn=r=>(r=ne(r),ne(r*r*r*(r*(6*r-15)+10))),li=r=>{let t=nn(r);return 1-Math.pow(1-t,1.25)},vs=r=>r<=0||r>=1?0:Math.sin(Math.PI*r)**2,en=(r,t,e=1)=>(Math.sin(r*.61*e+t*1.7)+.6*Math.sin(r*1.13*e+t*3.1)+.35*Math.sin(r*2.03*e+t*5.3))/1.95,wv=[[/^(hip|pelvis)$/,"hips",0],[/^spine1/,"torso",.02],[/^spine2/,"torso",.04],[/^spine3/,"torso",.06],[/^spine4/,"torso",.08],[/^neck/,"head",.08],[/^head$/,"head",.1],[/_shoulder$/,"arm",.05],[/_upperarm/,"arm",.07],[/_forearm/,"arm",.12],[/_hand$/,"arm",.18],[/metacarpal|thumb|index|mid|ring|pinky/,"fingers",.22]],vo=.24,Ol=r=>/^[lr]_/.test(r)?(r[0]==="l"?"r":"l")+r.slice(1):r,Bl=class{constructor(t,e,{face:n=null,skeleton:i=null,contact:s=null,seed:o=7}={}){this.root=t,this.D=e,this.face=n,this.give=s?.006:0,this.bust=s&&s.surface(),this.contact=s,this.thick=s&&s.caps.filter(u=>u.side==="L"),i||t.traverse(u=>{!i&&u.isSkinnedMesh&&/Body/.test(u.name)&&(i=u.skeleton)});let a={};for(let u of i.bones)a[u.name]=u;let l=Object.keys(e.rest).filter(u=>a[u]),c=["l_thigh","l_shin","l_foot","r_thigh","r_shin","r_foot"].filter(u=>a[u]),f=u=>{let h=0;for(;u.parent;)u=u.parent,h++;return h};this.order=[...l,...c].sort((u,h)=>f(a[u])-f(a[h])),this.B={};for(let u of this.order){let h=a[u],d=wv.find(g=>g[0].test(u))||[0,"leg",0];this.B[u]={n:u,b:h,par:h.parent.name,part:d[1],lag:d[2],side:/^l_/.test(u)?"L":/^r_/.test(u)?"R":"",rest:e.rest[u]?new Ce(...e.rest[u]).normalize():h.quaternion.clone(),t:h.position.clone(),q:new Ce,w:new Ce,p:new jt,R:new Ce,P:new jt}}this.poses={};for(let[u,h]of Object.entries(e.poses)){let d={};for(let g of l)d[g]=new Ce(...h[g]).normalize();this.poses[u]=d}for(let u of this.order){let h=this.B[u],d=this.B[h.par];h.q.copy(h.rest),this._fk(h,d),h.R.copy(h.w),h.P.copy(h.p)}this.leg={};for(let u of["l","r"]){let h=this.B[u+"_thigh"].P,d=this.B[u+"_shin"].P,g=this.B[u+"_foot"].P,x={a:h.distanceTo(d),b:d.distanceTo(g),foot:g.clone(),reach:h.distanceTo(g)*.9995};x.f0=this._legFrames(h,g,new jt(0,0,1),x),this.leg[u]=x}if(s){this.skinH={};for(let u of["l","r"])this.skinH[u]=s.hand(u).map(([h,d])=>{if(!this.B[d]){let g=/^[lr]_(index|mid|ring|pinky)(metacarpal|\d)/.exec(d),x=g&&u+"_"+g[1]+g[2];d=this.B[x]?x:u+"_hand"}return[h,d]})}this.hipY=this.B.hip.P.y,this.rel={},this._torso(),this.rnd=(()=>{let u=o>>>0;return()=>{u=u+1831565813>>>0;let h=Math.imul(u^u>>>15,1|u);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296}})(),this.t=0,this.eye=null,this.shoes={},this.auto=!0,this.energy=1,this.mood="soft",this.extraFace={},this.extraTurn={},this.look=[0,0],this.talk=0,this.em=null,this.queue=[],this.w={},this.blinkAt=1.4,this.blinkT=-1,this.gz={yaw:0,pitch:0,ty:0,tp:0,next:4,hy:0,hp:0,vy:0,vp:0,k:1},this.lookNow=1,this.offNow=[0,0],this.st=null,this._setStance("easy",!1,0),this.nextStance=16,this.nextFidget=11}_torso(){let s=new Float32Array(1080),o=new Float32Array(30).fill(9),a=new Float32Array(30).fill(-9),l=[],c=new jt;this.root.updateMatrixWorld(!0);let f=this.root.matrixWorld.clone().invert(),u=new Yt;this.root.traverse(d=>{if(!d.isSkinnedMesh||!/Body/.test(d.name))return;let g=d.skeleton.bones.map(m=>/shoulder|arm|hand|carpal|thumb|index|mid|ring|pinky|neck|head|shin|foot|toe/.test(m.name)),x=d.geometry.attributes.skinIndex,y=d.geometry.attributes.skinWeight;u.multiplyMatrices(f,d.matrixWorld);for(let m=0;m<x.count;m++){let b=0;for(let v=0;v<4;v++)g[x.getComponent(m,v)]&&(b+=y.getComponent(m,v));if(b>.45)continue;d.getVertexPosition(m,c),c.applyMatrix4(u);let S=Math.floor((c.y-.8)/.02);S<0||S>=30||(l.push([S,c.x,c.z]),o[S]=Math.min(o[S],c.z),a[S]=Math.max(a[S],c.z))}});let h=Array.from(o,(d,g)=>d<9?(d+a[g])/2:0);for(let[d,g,x]of l){let y=Math.atan2(g,x-h[d]),m=(Math.round(y/(2*Math.PI)*36)%36+36)%36,b=d*36+m;s[b]=Math.max(s[b],Math.hypot(g,x-h[d]))}for(let d=0;d<4;d++)for(let g=0;g<s.length;g++)if(!s[g]){let x=Math.floor(g/36),y=g%36,m=[s[x*36+(y+1)%36],s[x*36+(y+36-1)%36]].filter(Boolean);m.length&&(s[g]=m.reduce((b,S)=>b+S)/m.length)}this.tor={Y0:.8,DY:.02,NY:30,NA:36,r:s,cz:h,top:1.38}}_round(t,e){let n=this.tor,i=ne((t-n.Y0)/n.DY-.5,0,n.NY-1.001),s=Math.floor(i),o=i-s,a=(e/(2*Math.PI)*n.NA%n.NA+n.NA)%n.NA,l=Math.floor(a),c=a-l,f=(u,h)=>n.r[u*n.NA+h%n.NA];return[(f(s,l)*(1-c)+f(s,l+1)*c)*(1-o)+(f(s+1,l)*(1-c)+f(s+1,l+1)*c)*o,n.cz[s]*(1-o)+n.cz[s+1]*o]}_around(t,e,n){let i=this.B.spine4,s=t.a[2]+(t.e[2]-t.a[2])*n,o=t.a[0]+(t.e[0]-t.a[0])*n,[a,l]=this._round(s,o),c=.055*vs(n*.5+0)+.03*n,f=Math.max(t.a[1]+(t.e[1]-t.a[1])*n,(a+.03+c)*Math.min(1,n*6)),u=i.w.clone().multiply(i.R.clone().invert());return{p:new jt(Math.sin(o)*f,s,Math.cos(o)*f+l).sub(i.P).applyQuaternion(u).add(i.p),q:u.multiply(new Ce().setFromAxisAngle(new jt(0,1,0),o-t.a[0])).multiply(i.R).multiply(t.q)}}_turn(t,e,n,i){let s=e.clone().multiply(t.clone().invert());s.w<0&&s.set(-s.x,-s.y,-s.z,-s.w),s.w<.8&&s.y*i<0&&s.set(-s.x,-s.y,-s.z,-s.w);let o=new jt(s.x,s.y,s.z),a=o.length();return a<1e-5||n<=0?t.clone():new Ce().setFromAxisAngle(o.divideScalar(a),2*Math.atan2(a,s.w)*n).multiply(t)}_way(t,e,n){let i=this.B.spine4,s=(o,a)=>{let l=this._touch(o,e,"spine4",a).p.clone().applyQuaternion(i.R).add(i.P),c=this._round(l.y,0)[1],f=Math.atan2(l.x,l.z-c);return e==="R"&&f>Math.PI/2&&(f-=2*Math.PI),e==="L"&&f<-Math.PI/2&&(f+=2*Math.PI),[f,Math.hypot(l.x,l.z-c),l.y]};return{a:s(t,n),e:s("easy",!1),q:this._touch(t,e,"spine4",n).q.clone()}}_inside(t,e,n){let i=this.tor,s=0,o=0;n.set(0,0,0);for(let[a,l,c]of[["spine4",1.2,9],["spine2",1.06,1.2],["pelvis",-9,1.06]]){let f=this.B[a],u=t.clone().sub(f.p).applyQuaternion(f.w.clone().invert()).applyQuaternion(f.R).add(f.P),h=ne((u.y-l)/.05+.5)*ne((c-u.y)/.05+.5);if(h<=0)continue;o+=h;let d=ne((u.y-i.Y0)/i.DY-.5,0,i.NY-1.001),g=Math.floor(d),x=d-g,y=i.cz[g]*(1-x)+i.cz[g+1]*x,m=u.x,b=u.z-y,S=(Math.atan2(m,b)/(2*Math.PI)*i.NA+i.NA)%i.NA,v=Math.floor(S),M=S-v,T=(A,E)=>i.r[A*i.NA+E%i.NA],C=(T(g,v)*(1-M)+T(g,v+1)*M)*(1-x)+(T(g+1,v)*(1-M)+T(g+1,v+1)*M)*x,p=Math.hypot(m,b)||1e-4,_=(C+e-p)*ne((i.top-u.y)/.06)*ne((u.y-i.Y0)/.04);_<=0||(s+=_*h,n.addScaledVector(new jt(m/p,0,b/p).applyQuaternion(f.R.clone().invert()).applyQuaternion(f.w),_*h))}return o>0&&(s/=o,n.divideScalar(o)),s}_swing(t,e){let n=this.B[t+"_upperarm"],i=this.B[t+"_forearm"],s=this.B[t+"_hand"],o=new Ce().setFromAxisAngle(s.p.clone().sub(n.p).normalize(),e),a=s.w.clone(),l=o.clone().multiply(i.w);n.q.copy(this.B[n.par].w.clone().invert().multiply(o.multiply(n.w)));let c=!1;for(let f of this.order){let u=this.B[f];u===n&&(c=!0),!(!c||u.side!==n.side||u.part!=="arm"&&u.part!=="fingers")&&(u===i&&u.q.copy(this.B[u.par].w.clone().invert().multiply(l)),u===s&&u.q.copy(this.B[u.par].w.clone().invert().multiply(a)),this._fk(u,this.B[u.par]))}}_skirt(t){let e=t==="L"?"l":"r",n=this.B,i=n[e+"_hand"],s=n[e+"_mid1"],o=n[e+"_mid3"],a=n[e+"_forearm"],l=new jt,c=new jt,f=new jt,u=[[i,s,0,.022],[i,s,1,.016],[o,o,0,.01],[a,i,.7,.026],[a,i,.4,.03]],h=new jt,d=n.pelvis,g=d.w.clone().multiply(d.R.clone().invert()).invert(),x=this.contact&&this.contact.pants||[0,0];for(let y=0;y<4;y++){let m=0,b=0;h.set(0,0,0);for(let[S,v,M,T]of u){c.lerpVectors(S.p,v.p,M);let C=x[0]&&f.copy(c).sub(d.p).applyQuaternion(g).y+d.P.y,p=T+x[0]*ne((x[1]+.01-C)/.03),_=this._inside(c,p+.012,l)-.012;if(l.lengthSq()<1e-10)continue;let A=_-.004,E=.006,R=A<=-E?0:A>=E?A:(A+E)*(A+E)/(4*E);R<=0||(l.normalize(),h.addScaledVector(l,R*R),b+=R*R,m=Math.max(m,R))}if(m<5e-4)break;h.divideScalar(b),h.normalize().multiplyScalar(m),this._reach(t,{to:i.p.clone().add(h),hw:i.w.clone(),w:1},1)}}_clear(t,e=0){let n=t==="L"?"l":"r",i=this.B,s=i[n+"_upperarm"],o=i[n+"_hand"],a=i[n+"_forearm"],l=i[n+"_mid1"],c=i[n+"_mid3"],f=new jt,u=new jt,h=new jt,d=new jt,g=new jt,x=i.spine4,y=x.w.clone().multiply(x.R.clone().invert()),m=(this.off||(this.off={L:{p:new jt,a:0},R:{p:new jt,a:0}}))[t],b=o.p.clone(),S=this.order.map(K=>i[K]).filter(K=>K.side===t&&(K.part==="arm"||K.part==="fingers")),v=S.map(K=>K.q.clone()),M=(K,O)=>{S.forEach((G,V)=>{G.q.copy(v[V]),this._fk(G,i[G.par])}),K.lengthSq()>1e-9&&this._reach(t,{to:b.clone().add(K),w:1},1),Math.abs(O)>1e-4&&this._swing(n,O)},T=m.p.clone().applyQuaternion(y),C=this.give,p=m.a,_=0,A=[[s,a,.5,.041,.5],[s,a,.72,.04,.72],[s,a,.92,.038,.92],[a,o,.12,.038,.88],[a,o,.3,.036,.7],[a,o,.5,.032,.5],[a,o,.72,.027,.28]],E=[[o,l,0,.024],[o,l,1,.018],[c,c,0,.012]],R=this.bust,I=R&&R.c&&R.c.distanceTo(a.p)<.42,P=(K,O,G,V,rt,lt,Mt,Tt,Rt)=>({x:K,y:O,a:G,b:V,r0:rt,r1:lt,k0:Mt,k1:Tt,lim:Rt}),D=this.thick,U=I?[P(s,a,.34,1,D[0].r0,D[0].r1,.34,1,C),P(a,o,0,.5,D[1].r0,D[1].r1,1,.5,C),P(a,o,.5,1,D[2].r0,D[2].r1,.5,0,C),P(o,l,0,1,.017,.0125,0,0,.002),P(l,c,0,1,.0095,.006,0,0,.001)]:[];T.multiplyScalar(.5),p*=.5;for(let K=0;K<6;K++){M(T,p),_=0,h.subVectors(o.p,s.p).normalize(),d.subVectors(a.p,s.p),d.addScaledVector(h,-d.dot(h));let O=d.length();g.crossVectors(h,d).divideScalar(O||1);let G=0,V=0,rt=0,lt=new jt;for(let[Mt,Tt,Rt,tt,$]of A){let gt=this._inside(u.lerpVectors(Mt.p,Tt.p,Rt),tt,f)-C;gt>0&&(_=Math.max(_,gt),G+=gt*gt*f.dot(g)*$,V+=gt*$*$,lt.addScaledVector(f,gt*gt*(2-$)),rt+=gt)}for(let[Mt,Tt,Rt,tt]of E){let $=this._inside(u.lerpVectors(Mt.p,Tt.p,Rt),tt,f);$>0&&(_=Math.max(_,$),lt.addScaledVector(f,$*$),rt+=$)}for(let Mt of U){let Tt=Mt.x.p,Rt=Mt.y.p.x-Tt.x,tt=Mt.y.p.y-Tt.y,$=Mt.y.p.z-Tt.z,gt=Rt*Rt+tt*tt+$*$,St=0,At=0,it=0;f.set(0,0,0);for(let q of R.pts){let ot=q.w.x-Tt.x,F=q.w.y-Tt.y,H=q.w.z-Tt.z,W=ne((ot*Rt+F*tt+H*$)/gt,Mt.a,Mt.b),B=(W-Mt.a)/(Mt.b-Mt.a),j=ot-Rt*W,at=F-tt*W,pt=H-$*W,st=Mt.r0+(Mt.r1-Mt.r0)*B-Math.sqrt(j*j+at*at+pt*pt)-Mt.lim;st<=0||(St=Math.max(St,st),f.addScaledVector(q.m,st*st),At+=st*st*(Mt.k0+(Mt.k1-Mt.k0)*B),it+=st*st)}St&&(f.normalize(),At/=it,_=Math.max(_,St),G+=St*St*f.dot(g)*At,V+=St*At*At,lt.addScaledVector(f,St*St*(2-At)),rt+=St)}if(_<8e-4)break;O>.05&&V>0&&(p=ne(p+ne(G/V/O*1.3,-.25,.25),-.85,.85)),rt>0&&T.addScaledVector(lt,(K<2&&O>.05?.5:1.1)*(1-e)/rt)}T.applyQuaternion(y.clone().invert());let k=1-Math.exp(-this.dt/.07);m.p.add(T.sub(m.p).multiplyScalar(k).clampLength(0,.9*this.dt)),m.a+=ne((p-m.a)*k,-4*this.dt,4*this.dt),M(m.p.clone().applyQuaternion(y),m.a)}_apart(){let t=this.B;if(!this.contact)return;let e=this.arms||(this.arms=this.contact.caps.filter(x=>t[x.b.name]).map(x=>{let y=t[x.b.name],m=y.R.clone().invert();return{n:x.b.name,side:x.side,r0:x.r0,r1:x.r1,a:x.lo.clone().sub(y.P).applyQuaternion(m),e:x.hi.clone().sub(y.P).applyQuaternion(m),A:new jt,E:new jt}})),n=t.spine4,i=n.w.clone().multiply(n.R.clone().invert()),s=i.clone().invert(),o=this.gone||(this.gone={L:new jt,R:new jt}),a={L:o.L.clone().applyQuaternion(i).multiplyScalar(.6),R:o.R.clone().applyQuaternion(i).multiplyScalar(.6)},l={};for(let x of["L","R"]){let y=x==="L"?"l":"r";l[x]={h:t[y+"_hand"].p.clone(),m:this.order.map(m=>t[m]).filter(m=>m.side===x&&(m.part==="arm"||m.part==="fingers"))},l[x].q=l[x].m.map(m=>m.q.clone())}let c=(x,y)=>{let m=l[x];m.m.forEach((b,S)=>{b.q.copy(m.q[S]),this._fk(b,t[b.par])}),y.lengthSq()>1e-9&&this._reach(x,{to:m.h.clone().add(y),w:1},1)},f=new jt,u=new jt,h=new jt,d=new jt;for(let x=0;x<6;x++){c("L",a.L),c("R",a.R);for(let S of e){let v=t[S.n];S.A.copy(S.a).applyQuaternion(v.w).add(v.p),S.E.copy(S.e).applyQuaternion(v.w).add(v.p)}let y=0,m={L:new jt,R:new jt},b={L:0,R:0};for(let S of e)if(S.side==="L"){for(let v of e)if(v.side==="R"){f.subVectors(S.E,S.A),u.subVectors(v.E,v.A),h.subVectors(S.A,v.A);let M=f.dot(f),T=u.dot(u),C=u.dot(h),p=f.dot(h),_=f.dot(u),A=M*T-_*_,E=A>1e-12?ne((_*C-p*T)/A):0,R=(_*E+C)/T;R<0?(R=0,E=ne(-p/M)):R>1&&(R=1,E=ne((_-p)/M)),d.copy(h).addScaledVector(f,E).addScaledVector(u,-R);let I=d.length(),P=S.r0+(S.r1-S.r0)*E+v.r0+(v.r1-v.r0)*R-I-.004;if(P<=0)continue;y=Math.max(y,P),d.divideScalar(I||1);let D=S.n.includes("upper")?0:1,U=v.n.includes("upper")?0:1;if(!D&&!U)continue;let k=S.A.clone().addScaledVector(f,E).sub(n.p).applyQuaternion(s),K=v.A.clone().addScaledVector(u,R).sub(n.p).applyQuaternion(s),O=d.clone().applyQuaternion(s).dot(new jt(k.x*.3,0,k.z).normalize()),G=D&&U?ne(.5+.6*O,.15,.85):D;m.L.addScaledVector(d,P*P*G),b.L+=P,m.R.addScaledVector(d,-P*P*(1-G)),b.R+=P}}if(y<8e-4)break;for(let S of["L","R"])b[S]>0&&a[S].addScaledVector(m[S],1.15/b[S])}let g=1-Math.exp(-this.dt/.07);for(let x of["L","R"])o[x].add(a[x].applyQuaternion(s).sub(o[x]).multiplyScalar(g).clampLength(0,.6*this.dt)),c(x,o[x].clone().applyQuaternion(i))}_palm(t){let e=this.B,n=e[t+"_hand"],i=n.w.clone().invert(),s=_=>_.p.clone().sub(n.p).applyQuaternion(i),o=s(e[t+"_mid1"]),a=s(e[t+"_index1"]).sub(s(e[t+"_pinky1"])).normalize(),l=new jt().crossVectors(o,a).normalize();t==="r"&&l.negate();let c=this.skinH[t],f=c.map(([_,A])=>{let E=e[A];return[_.clone().sub(E.P).applyQuaternion(E.R.clone().invert()).applyQuaternion(E.w).add(E.p).sub(n.p).applyQuaternion(i),A]}),u=o.clone().normalize(),h=o.length(),d=l.clone(),g=new jt().crossVectors(u,l),x=[],y=[],m=[],b=[],S=[];for(let[_,A]of f){let E=_.dot(u)/h;E<.12||(S.push([_,A]),E<.5&&/hand|meta/.test(A)&&x.push(_),/(mid|ring)3$/.test(A)&&y.push(_),/index[12]$/.test(A)&&m.push(_),/(ring|pinky)[12]$/.test(A)&&b.push(_))}for(let[_,A]of[[x,/hand|meta/],[y,/(mid|ring)3$/],[m,/index[12]$/],[b,/(ring|pinky)[12]$/]])if(!_.length)for(let[E,R]of f)A.test(R)&&_.push(E);S.length||S.push(...f);let v=_=>_.reduce((A,E)=>E.dot(l)>A.dot(l)?E:A);for(let _=0;_<3;_++)for(let[A,E,R]of[[x,y,u],[m,b,g]]){let I=v(E).clone().sub(v(A)),P=I.dot(R);Math.abs(P)<.01||l.addScaledVector(R,-ne(I.dot(l)/P,-.3,.3)).normalize()}let M=l.clone(),T=M.angleTo(d);T>.5&&l.copy(d).lerp(M,.5/T).normalize();let C=v(x).clone().lerp(v(y),.5),p=Math.max(...S.map(([_])=>_.dot(l)));return C.addScaledVector(l,p-C.dot(l)),C.addScaledVector(g,o.dot(g)*.5-C.dot(g)),u.addScaledVector(l,-u.dot(l)).normalize(),{n:l,f:u,c:C,gaps:S.map(([_,A])=>[p-_.dot(l),A])}}_palms(t,e,n=0){let i=this.B,s=i.spine4,o=s.w.clone().multiply(s.R.clone().invert()),a=o.clone().invert(),l={};for(let u of this.order){let h=i[u];if(h.side!=="L"||h.part!=="fingers")continue;let d=i[Ol(u)].q;h.q.slerp(new Ce(d.x,-d.y,-d.z,d.w),t),this._fk(h,i[h.par])}for(let u of["l","r"]){let h=this._palm(u),d=i[u+"_hand"];l[u]={P:h,H:d,c:h.c.clone().applyQuaternion(d.w).add(d.p).sub(s.p).applyQuaternion(a),f:h.f.clone().applyQuaternion(d.w).applyQuaternion(a)}}let c=l.l.c.clone().add(l.r.c).multiplyScalar(.5),f=l.l.f.clone().add(l.r.f);f.x=0,f.normalize();for(let[u,h]of[["l",1],["r",-1]]){let d=l[u],g=new jt(-h,0,0),x=f.clone().applyAxisAngle(new jt(1,0,0),h*n*tn/2),y=(S,v)=>new Ce().setFromRotationMatrix(new Yt().makeBasis(S,v,new jt().crossVectors(S,v))),m=o.clone().multiply(y(g,x)).multiply(y(d.P.n,d.P.f).invert()),b=new jt(h*(e/2-.0012),c.y,c.z).applyQuaternion(o).add(s.p).sub(d.P.c.clone().applyQuaternion(m));this._reach(u==="l"?"L":"R",{to:d.H.p.clone().lerp(b,t),hw:d.H.w.clone().slerp(m,t),w:1},1)}}play(t,{mirror:e=!1,size:n=1}={}){if(!this.D.emotes[t])return!1;let i=this.D.emotes[t],s=this.st;if(s&&!this.em&&s.to.far.length===1&&!(i.use.L&&i.use.R)){let a=i.use.R?"R":"L",l=e?a==="L"?"R":"L":a;s.to.far[0]===l&&(e=!e)}let o=this.em?this._snap():null;return this.em={name:t,e:this.D.emotes[t],mirror:e,size:n,t:0,snap:o,dur:Math.max(this.D.emotes[t].keys.at(-1).t,o?1.15:0)},this.nextFidget=this.t+this.em.dur+8+8*this.rnd(),this.nextStance=Math.max(this.nextStance,this.t+this.em.dur+5),!0}stance(t,{mirror:e=!1,time:n=2.3}={}){this.D.stances[t]&&this._setStance(t,e,n)}_far(t){let e=this.st,n=this.D.stances[e.name];return[...Object.keys(n.touch||{}),...n.far||[]].map(s=>e.mirror?s==="L"?"R":"L":s).some(s=>t.e.use[t.mirror?s==="L"?"R":"L":s]&&!(t.snap&&t.snap.arm[s]>.5))}get busy(){return!!this.em}ease(){this.em&&this.em.name!=="_rest"&&(this.D.emotes._rest||={use:{},keys:[{t:1.05,p:null}],face:[],look:[]},this.play("_rest"))}release(){for(let t of this.order)/foot$/.test(t)||this.B[t].b.quaternion.copy(this.B[t].rest);this.B.hip.b.position.copy(this.B.hip.P),this.face&&this.face.set({}).gaze(0,0)}_touch(t,e,n,i){let s=[t,e,n,i].join(),o=this.rel[s];if(o)return o;let a=this.poses[t];for(let d of this.order){let g=this.B[d];g.part!=="leg"&&(g.q.copy(a[d]?this._pose(a,d,i):g.rest),d==="hip"&&g.t.copy(g.P),this._fk(g,this.B[g.par]))}let l=this.B[n],c=this.B[(e==="L"?"l":"r")+"_hand"],f=l.w.clone().invert(),u=this.B.spine4,h=u.w.clone().invert();return this.rel[s]={anchor:n,p:c.p.clone().sub(l.p).applyQuaternion(f),q:f.multiply(c.w),cq:h.multiply(c.w)}}_touches(t,e,n){let i={};for(let[s,o]of Object.entries(t||{})){let a=n?s==="L"?"R":"L":s;i[a]=this._touch(e,a,o,n)}return i}_reach(t,e,n){let i=t==="L"?"l":"r",s=this.B[i+"_upperarm"],o=this.B[i+"_forearm"],a=this.B[i+"_hand"],l=this.B[e.anchor],c=e.to||a.p.clone().lerp(e.p.clone().applyQuaternion(l.w).add(l.p),n),f=e.hw||a.w.clone();if(l){let C=l.w.clone().multiply(e.q),p=C.clone().multiply(this.B.spine4.w.clone().multiply(e.cq).invert());f=new Ce().slerp(p,n).multiply(a.w).slerp(C,nn((n-.8)/.2))}let u=o.p.clone().sub(s.p),h=a.p.clone().sub(o.p),d=u.length(),g=h.length(),x=ne(c.distanceTo(s.p),Math.abs(d-g)+.01,(d+g)*.999),y=u.clone().cross(h).normalize(),m=u.angleTo(h),b=Math.PI-Math.acos(ne((d*d+g*g-x*x)/(2*d*g),-1,1)),S=new Ce().setFromAxisAngle(y,b-m),v=h.applyQuaternion(S).add(o.p).sub(s.p).normalize(),M=new Ce().setFromUnitVectors(v,c.sub(s.p).normalize());o.q.copy(s.w.clone().invert().multiply(S).multiply(o.w)),s.q.copy(this.B[s.par].w.clone().invert().multiply(M).multiply(s.w));let T=!1;for(let C of this.order){let p=this.B[C];p.side!==t||p.part!=="arm"&&p.part!=="fingers"||p===this.B[i+"_shoulder"]||(p===a&&p.q.copy(this.B[p.par].w.clone().invert().multiply(f)),this._fk(p,this.B[p.par]),T=!0)}return T}_setStance(t,e,n){let i=this.D.stances[t],s=this.poses[i.p],o={q:{},feet:{},hips:e?[-i.hips[0],i.hips[1]]:[...i.hips],add:this._add(i.add,e),touch:this._touches(i.touch,i.p,e),far:(i.far||[]).map(h=>e?h==="L"?"R":"L":h)};for(let h in s){let d=this.B[h],g=this._pose(s,h,e).clone();(d.part==="hips"||d.part==="torso"||d.part==="head")&&i.torso<1&&g.copy(d.rest.clone().slerp(g,i.torso)),o.q[h]=g}for(let h of["l","r"]){let d=i.feet[e?h==="l"?"r":"l":h];o.feet[h]=e?[-d[0],d[1],-d[2]]:[...d]}o.front=!!i.front,o.way={};for(let h of o.far)o.way[h]=this._way(i.p,h,e);let a=this.st?this._stanceNow():o;if(this.st)for(let h of["l","r"]){let d=a.feet[h],g=o.feet[h];Math.hypot(d[0]-g[0],d[1]-g[1])<.018&&Math.abs(d[2]-g[2])<5&&(o.feet[h]=[...d])}let l=h=>Math.hypot(a.feet[h][0]-o.feet[h][0],a.feet[h][1]-o.feet[h][1])+Math.abs(a.feet[h][2]-o.feet[h][2])*.002,c=a.hips[0]-(a.feet.l[0]+a.feet.r[0])/2>0?"r":"l",f={},u=[c,c==="l"?"r":"l"].filter(h=>l(h)>.001);u.forEach((h,d)=>{f[h]=u.length===1?[.22,.66]:[.1+.42*d,.5+.42*d]}),this.st={name:t,mirror:e,from:a,to:o,t:n?0:1,T:n||1,steps:f},n&&(this.nextStance=this.t+15+13*this.rnd())}_stanceNow(){let t=this.st,e=ne(t.t/t.T),n={q:{},feet:{},hips:[0,0],add:{},touch:{},front:e<.5?t.from.front:t.to.front,far:e<.5?t.from.far:t.to.far,way:e<.5?t.from.way:t.to.way,out:{L:null,R:null},lift:{l:0,r:0},pitch:{l:0,r:0}};for(let s in t.to.q){let o=this.B[s],a=li((e-o.lag)/(1-vo));n.q[s]=o.part==="arm"&&t.from.far.includes(o.side)!==t.to.far.includes(o.side)?this._drop(t.from.q[s],this.poses.easy[s],t.to.q[s],a):o.part==="arm"&&t.from.front!==t.to.front&&(t.from.touch[o.side]||t.to.touch[o.side])?this._drop(t.from.q[s],this._pose(this.poses.via,s,o.side==="L"),t.to.q[s],a):t.from.q[s].clone().slerp(t.to.q[s],a)}{let s=li((e-.18)/(1-vo)),o=[];for(let[a,l]of Object.entries(t.from.touch)){let c=l.w===void 0?1:l.w;c*(1-s)>.001&&o.push([a,l,c*(1-s)])}for(let[a,l]of Object.entries(t.to.touch))s>.001&&o.push([a,l,s]);n.list=o;for(let[a,l,c]of o)(!n.touch[a]||c>n.touch[a].w)&&(n.touch[a]={...l,w:c})}for(let s of["L","R"])if(t.from.far.includes(s)!==t.to.far.includes(s)){let o=li((e-.12)/(1-vo)),a=t.from.far.includes(s);n.out[s]=[(a?t.from:t.to).way[s],a?o:1-o]}let i=nn(e);for(let s of new Set([...Object.keys(t.from.add),...Object.keys(t.to.add)])){let o=t.from.add[s]||[0,0,0],a=t.to.add[s]||[0,0,0];n.add[s]=o.map((l,c)=>l+(a[c]-l)*i)}n.hips=t.from.hips.map((s,o)=>s+(t.to.hips[o]-s)*i);for(let s of["l","r"]){let o=t.steps[s],a=t.from.feet[s],l=t.to.feet[s];if(!o){n.feet[s]=[...l];continue}let c=ne((e-o[0])/(o[1]-o[0])),f=nn(c),u=Math.hypot(a[0]-l[0],a[1]-l[1]);n.feet[s]=a.map((h,d)=>h+(l[d]-h)*f),n.lift[s]=vs(c)*ne(.014+u*.16,0,.035),n.pitch[s]=11*Math.sin(Math.PI*Math.min(1,c*1.15))*(c<.87?1:0)*vs(Math.min(1,c*1.15)),n.hips[0]+=(s==="l"?-1:1)*.022*vs((e-o[0]+.12)/(o[1]-o[0]+.2))}return n}_drop(t,e,n,i){let s=(l,c)=>l.clone().slerp(c,i),o=s(t,e),a=s(e,n);return s(s(o,e),s(e,a))}_pose(t,e,n){if(!n)return t[e];let i=t[Ol(e)];return new Ce(i.x,-i.y,-i.z,i.w)}_add(t,e){let n={};for(let[i,s]of Object.entries(t||{}))n[e?Ol(i):i]=e?[s[0],-s[1],-s[2]]:s;return n}_target(t,e,n){return t&&!Array.isArray(t)&&typeof t=="object"&&(t=e.part==="fingers"?t.fingers:t.arm),t?Array.isArray(t)?this._pose(this.poses[t[0]],e.n,n).clone().slerp(this._pose(this.poses[t[1]],e.n,n),t[2]):this._pose(this.poses[t],e.n,n):null}_emoteAt(t){let e=this.em,n=e.e,i=n.keys,s=e.t,o={},a={},l=0,c=M=>(n.use[e.mirror&&M==="L"?"R":e.mirror&&M==="R"?"L":M]||0)*e.size,f=M=>{let T=null,C=0;for(let p of i){let _=p.t-C,A=M*Math.min(_,.9),E=(s-C-A)/Math.max(.05,_-vo*Math.min(_,.9));if(E<1)return[T,p,Math.max(0,E)];T=p,C=p.t+(p.hold||0)}return[i.at(-1),i.at(-1),1]},u={},h={L:!!e.snap&&!c("L"),R:!!e.snap&&!c("R")},d=M=>li((s/1.15-M)/(1-vo));for(let M in t.q){let T=this.B[M];if(h[T.side]&&(T.part==="arm"||T.part==="fingers")){o[M]=T.part==="arm"&&t.far.includes(T.side)&&e.snap.arm[T.side]>.5?this._drop(e.snap.q[M],this.poses.easy[M],t.q[M],d(T.lag)):e.snap.q[M].clone().slerp(t.q[M],d(T.lag)),u[T.lag]=u[T.lag]||f(T.lag);continue}let C=u[T.lag]||(u[T.lag]=f(T.lag)),[p,_,A]=C,E=T.part==="arm"||T.part==="fingers"?c(T.side):T.part==="torso"?c("torso"):T.part==="head"?c("head"):0,R=K=>{let O=t.q[M];if(!K)return e.snap?e.snap.q[M]:O;let G=E?this._target(K.p,T,e.mirror):null;return G?T.part==="arm"||T.part==="fingers"?E>=1?G:O.clone().slerp(G,E):O.clone().multiply(new Ce().slerp(T.rest.clone().invert().multiply(G),E)):O},I=li(A);_.over&&T.part==="arm"&&(I+=_.over*vs(ne((A-.6)/.4))*1.2);let P=R(p),D=R(_),U=T.part==="arm"||T.part==="fingers",k=K=>!!(K?K.p:e.snap&&e.snap.arm[T.side]>.5);if(P===D)o[M]=P.clone();else if(U&&T.part==="arm"&&E&&k(p)!==k(_)){let K=this._pose(this.poses.via,M,T.side==="L"),O=ne(I),G=P,V=D;if(t.far.includes(T.side)){let rt=this.poses.easy[M];k(_)?G=P.clone().slerp(rt,nn(O*2.2)):V=D.clone().slerp(rt,nn((1-O)*2.2))}o[M]=G.clone().slerp(K,O).slerp(K.clone().slerp(V,O),O),I>1&&o[M].slerp(new Ce().slerpQuaternions(P,D,I),1)}else o[M]=new Ce().slerpQuaternions(P,D,I)}let g=new Set;for(let M of i)for(let T in M.add||{})g.add(T);for(let M of g){let T=e.mirror?Ol(M):M,C=this.B[T];if(!C)continue;let[p,_,A]=u[C.lag]||f(C.lag),E=li(A),R=p&&p.add&&p.add[M]||[0,0,0],I=_.add&&_.add[M]||[0,0,0],P=R.map((D,U)=>D+(I[U]-D)*E);a[T]=e.mirror?[P[0],-P[1],-P[2]]:P}if(e.snap)for(let M in e.snap.add){let[T,,C]=f(this.B[M].lag);if(!T){let p=1-li(C),_=a[M]||[0,0,0];a[M]=_.map((A,E)=>A+e.snap.add[M][E]*p)}}let x={},y={},m={L:0,R:0},b={L:null,R:null},S=this._mirTouch(e);for(let M of["L","R"]){let[T,C,p]=f(.18),_=li(p),A=I=>I?I.p?c(M):0:e.snap?e.snap.arm[M]:0;if(h[M]){let I=d(.18);x[M]=e.snap.arm[M]*(1-I),m[M]=e.snap.arm[M]*vs(I),t.far.includes(M)&&e.snap.arm[M]>.5&&(b[M]=[t.way[M],1-I]),y[M]=(e.snap.touch[M]||[]).map(([P,D])=>[P,D*(1-I)]).filter(P=>P[1]>.001);continue}x[M]=A(T)*(1-_)+A(C)*_,m[M]=Math.abs(A(T)-A(C))*vs(_),m[M]&&t.far.includes(M)&&!(e.snap&&!T&&e.snap.arm[M]>.02)&&(b[M]=[t.way[M],A(C)>A(T)?_:1-_]);let E=I=>I&&I.p&&!I.free&&S[M]?1:0,R=E(T)*(1-_)+E(C)*_;if(R>.001?y[M]=[[S[M],R]]:y[M]=[],!T&&e.snap&&e.snap.touch[M])for(let[I,P]of e.snap.touch[M])P*(1-_)>.001&&y[M].unshift([I,P*(1-_)])}let v=null;if(this.contact){let[M,T,C]=f(.18),p=E=>!!E&&E.palms!==void 0,_=p(M),A=p(T);if(_||A){let E=A?T.palms:M.palms+.12,R=_?M.palms:T.palms+.12;v=[(_?1:0)+((A?1:0)-(_?1:0))*li(C),R+(E-R)*(E<R&&_?Math.pow(C,1.7):li(C)),n.twist||0]}}{let[M,T,C]=f(0),p=nn(C);l=(M&&M.dip||0)*(1-p)+(T.dip||0)*p}if(n.shake){let[M,T,C,p]=n.shake,_=ne((s-M)/.25)*ne((T-s)/.9),A=Math.sin(2*Math.PI*C*(s-M))*_*p,E=(R,I,P)=>{let D=[...a[R]||[0,0,0]];D[I]+=P,a[R]=D};E("spine3",0,A*.8),E("neck1",0,-A*.5),E("l_shoulder",2,A),E("r_shoulder",2,-A),l+=.0025*Math.abs(A)}return{q:o,add:a,dip:l,arm:x,touch:y,arc:m,out:b,palms:v}}_mirTouch(t){return t.tk||(t.tk=t.e.touch?this._touches(t.e.touch,t.e.touchPose||t.e.keys[0].p,t.mirror):{})}_snap(){let t=this._stanceNow(),e=this._emoteAt(t);return{q:e.q,add:e.add,arm:e.arm,touch:e.touch}}_track(t,e,n){let i=n;for(let s of t||[])e>=s[0]&&(i=s);return i}_fk(t,e){t.q.normalize(),e?(t.w.copy(e.w).multiply(t.q),t.p.copy(t.t).applyQuaternion(e.w).add(e.p)):(t.w.copy(t.q),t.p.copy(t.t)),t.w.normalize()}_frame(t,e,n){let i=new jt().crossVectors(t,e).normalize(),s=new jt().crossVectors(i,t);return n.setFromRotationMatrix(new Yt().makeBasis(t,s,i))}_legFrames(t,e,n,i){let s=e.clone().sub(t),o=Math.min(s.length(),(i.a+i.b)*.99999);s.normalize();let a=ne((i.a*i.a+o*o-i.b*i.b)/(2*i.a*o),-1,1),l=Math.sqrt(1-a*a),c=n.clone().addScaledVector(s,-n.dot(s)).normalize(),f=new jt().crossVectors(c,s).normalize(),u=t.clone().addScaledVector(s,i.a*a).addScaledVector(c,i.a*l);return{t:this._frame(u.clone().sub(t).normalize(),f,new Ce),s:this._frame(e.clone().sub(u).normalize(),f,new Ce)}}update(t){this.dt=t,this.t+=t;let e=this.t,n=this.st;if(n.t+=t,this.em){let F=this.em,H=F.e.keys,W=this._far(F),B=H.length>1&&(F.t<H[0].t||F.t>H.at(-2).t+(H.at(-2).hold||0));F.t+=t*(W&&B?n.to.far.length?.55:.7:1),F.t>=F.dur&&(this.em=null)}if(this.auto&&!this.em)if(e>this.nextStance){let F=Object.keys(this.D.stances).filter(W=>W!==n.name),H=F[Math.floor(this.rnd()*F.length)];this.rnd()<.35&&(H="easy"),H===n.name&&(H="hip"),this._setStance(H,this.rnd()<.35,2.1+.6*this.rnd())}else e>this.nextFidget&&n.t>n.T+1&&(["hair","shift","shift"][Math.floor(this.rnd()*3)]==="hair"?this.play("hair"):(this.shiftT=e,this.shiftS=this.rnd()<.5?-1:1),this.nextFidget=e+14+14*this.rnd());let i=this._stanceNow(),s=this.em?this._emoteAt(i):{q:i.q,add:{},dip:0,arm:{L:0,R:0},touch:{L:[],R:[]},arc:{L:0,R:0},out:{L:null,R:null}},o=this.B,a=this.energy,l={},c=(F,H,W,B)=>{let j=l[F]||(l[F]=[0,0,0]);j[0]+=H,j[1]+=W,j[2]+=B},f={};for(let[F,H]of Object.entries(i.add))c(F,...H.map(W=>W*(1-(o[F].part==="arm"?s.arm[o[F].side]:0))));for(let[F,H]of Object.entries(s.add))o[F].part==="head"?f[F]=H:c(F,...H);for(let[F,H]of Object.entries(this.extraTurn))if(o[F])o[F].part==="head"?f[F]=f[F]?f[F].map((W,B)=>W+H[B]):H:c(F,...H);else continue;let u=e*14/60%1,h=(u<.4?nn(u/.4):1-nn((u-.4)/.6))*a;c("spine2",-.35*h,0,0),c("spine3",-.75*h,0,0),c("spine4",-.7*h,0,0),c("neck1",.9*h,0,0),c("head",.75*h,0,0),c("l_shoulder",0,0,.9*h),c("r_shoulder",0,0,-.9*h),c("l_upperarm",0,0,-.7*h),c("r_upperarm",0,0,.7*h);let d=en(e,1,.55)*a,g=en(e,2,.5)*a,x=i.hips[0]+.007*d,y=i.hips[1]+.004*g;if(this.shiftT){let F=(e-this.shiftT)/3.6;if(F>=1)this.shiftT=0;else{let H=nn(F/.35)*(1-nn((F-.6)/.4));x+=.018*H*this.shiftS,c("hip",0,0,-1.6*H*this.shiftS),c("spine2",0,0,2*H*this.shiftS)}}c("hip",0,.8*en(e,3,.4)*a,-.5*d),c("spine2",.4*en(e,4,.6)*a,0,.45*d),c("spine4",0,-.7*en(e,3,.4)*a,.3*en(e,5,.5)*a),c("neck2",.5*en(e,6,.9)*a,.9*en(e,7,.7)*a,.5*en(e,8,.6)*a),c("head",.6*en(e,9,.8)*a,1*en(e,10,.75)*a,.8*en(e,11,.55)*a);for(let F of["l","r"]){let H=F==="l"?1:-1;c(F+"_forearm",.7*en(e,12+H,.6)*a,0,.4*en(e,15+H,.5)*a),c(F+"_hand",.9*en(e,18+H,.8)*a,0,.6*en(e,21+H,.7)*a)}let m=o.hip,b=F=>{let H=l[F];return H?new Ce().setFromEuler(new an(H[0]*tn,H[1]*tn,H[2]*tn,"YXZ")):null},S=F=>{let H=o[F.par],W=b(F.n);if(F.q.copy(s.q[F.n]||F.rest),W){let B=H?H.w:new Ce,j=W.multiply(B.clone().multiply(F.q));F.q.copy(B.clone().invert().multiply(j))}this._fk(F,H)},v={};for(let F of["l","r"]){let H=i.feet[F],W=(this.shoes||{})[F+"_foot"];v[F]={a:new jt(H[0],this.leg[F].foot.y+i.lift[F],this.leg[F].foot.z+H[1]),yaw:H[2]*tn,pitch:i.pitch[F]*tn,sh:W}}m.t.set(x,this.hipY,y),S(m),S(o.pelvis);let M=[];for(let F of["l","r"]){let H=o[F+"_thigh"];H.p.copy(H.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);let W=v[F].a,B=H.p.x-W.x,j=H.p.z-W.z,at=this.leg[F].reach;M.push(W.y-i.lift[F]+Math.sqrt(Math.max(.2,at*at-B*B-j*j))-(H.p.y-this.hipY))}let T=.008,C=ne(.5+.5*(M[1]-M[0])/T),p=M[1]+(M[0]-M[1])*C-T*C*(1-C);m.t.y=p-.001-s.dip,this._fk(m,null),this._fk(o.pelvis,m);let _=new jt(0,0,1).applyQuaternion(m.w.clone().multiply(m.R.clone().invert())),A=Math.atan2(_.x,_.z);for(let F of["l","r"]){let H=o[F+"_thigh"],W=o[F+"_shin"],B=o[F+"_foot"],j=this.leg[F],at=v[F],pt=A*.45+at.yaw*.55,st=new jt(Math.sin(pt),0,Math.cos(pt)),z=at.a.clone();H.p.copy(H.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);for(let Ct=0;Ct<3;Ct++){let N=this._legFrames(H.p,z,st,j);H.w.copy(N.t).multiply(j.f0.t.clone().invert()).multiply(H.R),W.p.copy(W.t).applyQuaternion(H.w).add(H.p),W.w.copy(N.s).multiply(j.f0.s.clone().invert()).multiply(W.R),B.p.copy(B.t).applyQuaternion(W.w).add(W.p),z.add(at.a).sub(B.p)}let mt=o[H.par].w;H.q.copy(mt.clone().invert().multiply(H.w)),W.q.copy(H.w.clone().invert().multiply(W.w)),B.w.setFromEuler(new an(at.pitch,at.yaw,0,"YXZ")).multiply(B.R),at.sh&&B.w.multiply(new Ce(...at.sh)),B.q.copy(W.w.clone().invert().multiply(B.w)).normalize(),H.q.normalize(),W.q.normalize()}let E=this.gz,R=this.em,I=R?this._track(R.e.look,R.t,[0,1,0,0]):[0,1,0,0],P=R&&R.mirror?-1:1,D=(F,H,W)=>F+(H-F)*(1-Math.exp(-t/W));!R&&e>E.next?(E.away?(E.away=0,E.ty=E.tp=0,E.next=e+3.5+5*this.rnd()):(E.away=1,E.ty=(this.rnd()<.5?-1:1)*(10+14*this.rnd()),E.tp=-9+14*this.rnd(),E.next=e+.7+1.3*this.rnd()),this.rnd()<.6&&this._blink()):R&&(E.away=0,E.ty=E.tp=0,E.next=e+2.5+3*this.rnd()),this.lookNow=D(this.lookNow,I[1],.22);let U=E.ty+I[2]*P+this.look[0],k=E.tp+I[3]+this.look[1];for(let F of this.order.map(H=>o[H]))F.part==="torso"&&S(F);let K=["neck1","neck2","head"].map(F=>o[F]),O=o.head;for(let F of K)S(F);let G=0,V=0;if(this.eye){let F=this.root.worldToLocal(this.eye.clone()),H=O.p.clone().add(new jt(0,.075,.08).applyQuaternion(O.w)),W=F.sub(H);G=ne(Math.atan2(W.x,W.z)/tn,-70,70),V=ne(Math.atan2(W.y,Math.hypot(W.x,W.z))/tn,-35,35)}let rt=new jt(0,0,1).applyQuaternion(O.w.clone().multiply(O.R.clone().invert())),lt=Math.atan2(rt.x,rt.z)/tn,Mt=Math.asin(ne(rt.y,-1,1))/tn,Tt=ne((G+E.ty*.45-lt)*.72,-38,38)*this.lookNow,Rt=ne((V+E.tp*.4-Mt)*.6,-16,16)*this.lookNow,tt=(F,H,W,B)=>{let j=B*B*(H-F)-2*B*W;return[F+(W+j*t)*t,W+j*t]};[E.hy,E.vy]=tt(E.hy,Tt,E.vy,6.5),[E.hp,E.vp]=tt(E.hp,Rt,E.vp,6.5),K.forEach((F,H)=>{let W=[.22,.26,.52][H];c(F.n,-E.hp*W,E.hy*W,E.hy*W*-.06),f[F.n]&&c(F.n,...f[F.n]),S(F)});let $=new jt(0,0,1).applyQuaternion(O.w.clone().multiply(O.R.clone().invert())),gt=O.w.clone().multiply(O.R.clone().invert()).invert(),St=(G*this.lookNow+(1-this.lookNow)*Math.atan2($.x,$.z)/tn+U)*tn,At=(V*this.lookNow+(1-this.lookNow)*Math.asin(ne($.y,-1,1))/tn+k)*tn,it=new jt(Math.sin(St)*Math.cos(At),Math.sin(At),Math.cos(St)*Math.cos(At)).applyQuaternion(gt),q=ne(Math.atan2(it.x,it.z)/tn,-24,24),ot=ne(Math.asin(ne(it.y,-1,1))/tn,-16,13);E.yaw=D(E.yaw,q,.035),E.pitch=D(E.pitch,ot,.035);for(let F of this.order.map(H=>o[H]))(F.part==="arm"||F.part==="fingers")&&S(F);for(let F of["L","R"]){let H=s.arc[F],W=s.out[F]||i.out[F];if(H<.002&&!W)continue;let B=o[(F==="L"?"l":"r")+"_hand"],j=o.spine4,at=F==="L"?1:-1,pt=new jt(B.p.x-j.p.x,0,B.p.z-j.p.z).length(),st=ne((.34-pt)/.16),z=new jt(at*.04,-.02,.12).multiplyScalar(H*st);if(this._reach(F,{to:B.p.clone().add(z.applyQuaternion(j.R.clone().invert()).applyQuaternion(j.w)),w:1},1),W&&W[0]&&W[1]>0&&W[1]<.8){let mt=this._around(W[0],F,nn(W[1]*1.9)),Ct=1-nn((W[1]-.45)/.35);this._reach(F,{to:B.p.clone().lerp(mt.p,Ct),hw:this._turn(B.w,mt.q,1-nn((W[1]-.12)/.5),Math.sign(W[0].e[0]-W[0].a[0])),w:1},1)}}for(let[F,H,W]of i.list)W*(1-s.arm[F])>.002&&this._reach(F,H,W*(1-s.arm[F]));for(let F of["L","R"])for(let[H,W]of s.touch[F])this._reach(F,H,W);if(s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.bust){let F=o[this.bust.par],H=F.w.clone().multiply(F.R.clone().invert()),W=this.bust.c||(this.bust.c=new jt);W.set(0,0,0);for(let B of this.bust.pts)B.w.copy(B.p).sub(F.P).applyQuaternion(H).add(F.p),B.m.copy(B.n).applyQuaternion(H),W.add(B.w);W.divideScalar(this.bust.pts.length)}if(this.clear!==!1)for(let F of["L","R"])this._skirt(F);if(this.clear!==!1)for(let F of["L","R"])this._clear(F,Math.max(0,...s.touch[F].map(H=>H[1]),...i.list.filter(H=>H[0]===F).map(H=>H[2]*(1-s.arm[F]))));if(this.clear!==!1&&!(s.palms&&s.palms[0]>.5)&&this._apart(),s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.clear!==!1&&s.palms&&s.palms[0]>.002&&s.palms[0]<.97)for(let F of["L","R"])this._skirt(F);for(let F of this.order)o[F].b.quaternion.copy(o[F].q);if(m.b.position.copy(m.t),this.face){let F=R?this._track(R.e.face,R.t,null):null,H=F?F[1]:this.D.faces[this.mood]||{};if(R&&R.mirror){let B={};for(let[j,at]of Object.entries(H))B[j.endsWith("Left")?j.slice(0,-4)+"Right":j.endsWith("Right")?j.slice(0,-5)+"Left":j]=at;H=B}for(let B of new Set([...Object.keys(this.w),...Object.keys(H)])){let j=H[B]||0,at=B.startsWith("eyeBlink");this.w[B]=D(this.w[B]||0,j,at?.045:R?.11:.28),!j&&this.w[B]<.002&&delete this.w[B]}e>this.blinkAt&&this._blink();let W={...this.w};if(this.talk>0)for(let B in W)/^(jaw|mouth(Upper|Lower|Pucker|Funnel|Shrug|Press|Roll|Close))/.test(B)&&(W[B]*=1-this.talk);for(let[B,j]of Object.entries(this.extraFace))W[B]=ne((W[B]||0)+j);if(this.blinkT>=0){let B=e-this.blinkT,j=B<.075?nn(B/.075):B<.11?1:1-nn((B-.11)/.17);if(B>.28)this.blinkT=-1;else for(let at of["eyeBlinkLeft","eyeBlinkRight"])W[at]=Math.max(W[at]||0,j)}this.face.set(W).gaze(E.yaw,E.pitch)}}_blink(){this.blinkT<0&&(this.blinkT=this.t),this.blinkAt=this.t+(this.rnd()<.14?.35:2+3.6*this.rnd())}};var Ye=Z,Tv=[["upperarm",.17,"forearm",0,1,/_upperarm/],["forearm",0,"hand",.5,1,/_forearm/],["forearm",.5,"hand",0,1,/_forearm/],["hand",.12,"index1",0,1,/_hand|index_meta|mid_meta/],["hand",.12,"pinky1",0,1,/_hand|ring_meta|pinky_meta/],["index1",0,"index3",0,1.35,/_index/],["mid1",0,"mid3",0,1.35,/_mid\d/],["ring1",0,"ring3",0,1.35,/_ring\d/],["thumb1",.3,"thumb3",0,1.35,/_thumb/]],Ji=class r{constructor(t){this.root=t,t.updateMatrixWorld(!0);let e=null,n=[];t.traverse(u=>{u.isSkinnedMesh&&/Momo_Body/.test(u.name)&&(n.push(u),e=e||u.skeleton)});let i={};for(let u of e.bones)i[u.name]=u;this.caps=[];let s=t.matrixWorld.clone().invert(),o=u=>new Ye().setFromMatrixPosition(i[u].matrixWorld).applyMatrix4(s);for(let u of["l","r"])for(let[h,d,g,,x,y]of Tv){let m=i[u+"_"+h],b=i[u+"_"+g];if(!m||!b)continue;let S=o(u+"_"+h),v=o(u+"_"+g),M=h==="forearm",T=S.clone().lerp(v,d),C=S.clone().lerp(v,M&&!d?.5:x),p=new Yt().copy(m.matrixWorld).invert().multiply(t.matrixWorld);this.caps.push({side:u==="l"?"L":"R",part:h,re:y,pre:u+"_",b:m,a:T.clone().applyMatrix4(p),e:C.clone().applyMatrix4(p),lo:T,hi:C,r0:0,r1:0,A:new Ye,B:new Ye,ds:[[],[]]})}let a=new Ye,l=new Ye,c=new Ye;for(let u of n){let h=u.skeleton.bones.map(y=>y.name),d=u.geometry.attributes.skinIndex,g=u.geometry.attributes.skinWeight,x=s.clone().multiply(u.matrixWorld);for(let y=0;y<d.count;y++){let m=0,b=0;for(let M=0;M<4;M++)g.getComponent(y,M)>m&&(m=g.getComponent(y,M),b=d.getComponent(y,M));let S=h[b];if(!/^[lr]_/.test(S))continue;let v=!1;for(let M of this.caps){if(!S.startsWith(M.pre)||!M.re.test(S))continue;v||(u.getVertexPosition(y,a),a.applyMatrix4(x),v=!0),l.subVectors(M.hi,M.lo);let T=c.subVectors(a,M.lo).dot(l)/l.lengthSq();T<-.02||T>1.02||(c.copy(M.lo).addScaledVector(l,T).sub(a),T<.35&&M.ds[0].push(c.length()),T>.65&&M.ds[1].push(c.length()))}}}let f=(u,h)=>(u.sort((d,g)=>d-g),u.length?u[Math.floor((u.length-1)*h)]:.01);for(let u of this.caps){let h=u.part==="hand";u.r0=h?.0135:f(u.ds[0],.6),u.r1=h?.0125:f(u.ds[1],.6),delete u.ds}this.u={momoCapA:{value:this.caps.map(()=>new le)},momoCapB:{value:this.caps.map(()=>new le)}},this.mesh=n[0],this.dress(),this.update()}dress(){let t=this.caps.length;this.root.traverse(e=>{if(!e.isSkinnedMesh||e.geometry.attributes.momoGive)return;let n=e.skeleton.bones.map(h=>h.name),i=n.map(h=>/^[lr]_(upperarm|forearm|hand|thumb|index|mid|ring|pinky)/.test(h)&&!/toe/.test(h)?h[0]==="l"?1:-1:0),s=n.map(h=>/shoulder|neck|head|ear|chin|jaw|lip|eye|brow|cheek|nos/.test(h)),o=e.geometry,a=o.attributes.skinIndex,l=o.attributes.skinWeight,c=new Float32Array(a.count*3),f=/Momo_Body/.test(e.name);if(/Hair|Scalp|Brow|Lash|Eye|Mouth/.test(e.name))return;let u=0;for(let h=0;h<a.count;h++){let d=0,g=0;for(let b=0;b<4;b++){let S=l.getComponent(h,b),v=a.getComponent(h,b);d+=S*i[v],s[v]&&(g+=S)}let x=Math.abs(d),y=x>.5?Math.sign(d):0,m=y?1:Math.max(0,1-(g+x)/.5);c[3*h]=m*m*(3-2*m),c[3*h+1]=f&&!y?r.SKIN:0,c[3*h+2]=y,c[3*h]>0&&u++}if(u){o.setAttribute("momoGive",new _e(c,3));for(let h of[e.material].flat())bn(h,"momo-give",d=>{d.uniforms.momoCapA=this.u.momoCapA,d.uniforms.momoCapB=this.u.momoCapB,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)})}})}give(t,e,n){if(!(e[0]>0))return;let i=this.u.momoCapA.value,s=this.u.momoCapB.value,o=r.M,a=i.length;for(let l=0;l<a;l++){if(e[2]*(l<a/2?1:-1)>.5)continue;let c=i[l],f=s[l],u=f.x-c.x,h=f.y-c.y,d=f.z-c.z,g=t.x-c.x,x=t.y-c.y,y=t.z-c.z,m=Math.min(1,Math.max(0,(g*u+x*h+y*d)/(u*u+h*h+d*d)));g-=u*m,x-=h*m,y-=d*m;let b=Math.hypot(g,x,y),S=c.w+(f.w-c.w)*m+e[1]-b;if(S>-o){let v=S>o?S:(S+o)**2/(4*o);if(Math.abs(e[2])>.5||!n){let _=v*e[0]*.5/Math.max(b,1e-4);t.x+=g*_,t.y+=x*_,t.z+=y*_;continue}let M=r.n.set(g,x,y).divideScalar(Math.max(b,1e-4)),T=Math.min(1,Math.max(0,(M.dot(n)+.2)/.7)),C=M.multiplyScalar(1-T*T*(3-2*T)).addScaledVector(n,-T*T*(3-2*T)).normalize(),p=C.x*g+C.y*x+C.z*y;t.addScaledVector(C,(Math.sqrt(p*p+v*(2*b+v))-p)*e[0])}}}dent(t,e){let n=new Ye,i=new Ye,s=this.s.y,o=r.M*s;for(let a of this.caps){i.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,n.subVectors(t,a.A).dot(i)/i.lengthSq()));n.addScaledVector(i,-l);let c=n.length(),f=a.R0+(a.R1-a.R0)*l+(e?r.SKIN*s:0)-c;f>-o&&t.addScaledVector(n,(f>o?f:(f+o)**2/(4*o))/Math.max(c,1e-4))}}points(t,e=70){let n=[],i=new Ye,s=t.matrixWorld.clone().invert();this.root.traverse(l=>{if(!l.isSkinnedMesh||!/Momo_Body/.test(l.name))return;let c=l.skeleton.bones.map(h=>h.name===t.name),f=l.geometry.attributes.skinIndex,u=l.geometry.attributes.skinWeight;for(let h=0;h<f.count;h++){let d=0;for(let g=0;g<4;g++)c[f.getComponent(h,g)]&&(d+=u.getComponent(h,g));d>.45&&(l.getVertexPosition(h,i),n.push(i.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s)))}});let o=Math.max(1,n.length/e),a=[];for(let l=0;l<n.length;l+=o)a.push(n[Math.floor(l)]);return a}surface(t=150){let e=[],n=new Ye,i=new Ye,s=this.root.matrixWorld.clone().invert(),o=null;this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones,u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight,d=c.geometry.attributes.normal,g=f.map(x=>/pectoral/.test(x.name));if(!o){let x=f.find(y=>/pectoral$/.test(y.name));o=x&&x.parent.name}for(let x=0;x<u.count;x++){let y=0;for(let m=0;m<4;m++)g[u.getComponent(x,m)]&&(y+=h.getComponent(x,m));y>.12&&(c.getVertexPosition(x,n),i.fromBufferAttribute(d,x),e.push([n.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),i.clone().transformDirection(c.matrixWorld).transformDirection(s)]))}});let a=[e[0]],l=e.map(()=>9);for(;a.length<t;){let c=a.at(-1)[0],f=0;e.forEach((u,h)=>{l[h]=Math.min(l[h],u[0].distanceToSquared(c)),l[h]>l[f]&&(f=h)}),a.push(e[f])}return{par:o,pts:a.map(([c,f])=>({p:c,n:f,w:new Ye,m:new Ye}))}}hand(t,e=900){let n=[],i=new Ye,s=this.root.matrixWorld.clone().invert(),o=new RegExp("^"+t+"_(hand|index|mid|ring|pinky)");this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones.map(d=>o.test(d.name)&&!/toe/.test(d.name)?d.name:""),u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight;for(let d=0;d<u.count;d++){let g=0,x=0;for(let y=0;y<4;y++)h.getComponent(d,y)>g&&(g=h.getComponent(d,y),x=u.getComponent(d,y));g>.5&&f[x]&&(c.getVertexPosition(d,i),n.push([i.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),f[x]]))}});let a=Math.max(1,n.length/e),l=[];for(let c=0;c<n.length;c+=a)l.push(n[Math.floor(c)]);return l}update(){this.root.getWorldScale(this.s||(this.s=new Ye));for(let t of this.caps)t.A.copy(t.a).applyMatrix4(t.b.matrixWorld),t.B.copy(t.e).applyMatrix4(t.b.matrixWorld),t.R0=t.r0*this.s.y,t.R1=t.r1*this.s.y;if(this.mesh){let t=(this.im||(this.im=new Yt)).copy(this.mesh.matrixWorld).invert(),e=r.n;this.caps.forEach((n,i)=>{e.copy(n.A).applyMatrix4(t),this.u.momoCapA.value[i].set(e.x,e.y,e.z,n.r0),e.copy(n.B).applyMatrix4(t),this.u.momoCapB.value[i].set(e.x,e.y,e.z,n.r1)})}}depth(t,e,n){let i=-9,s=r.n,o=r.d;for(let a of this.caps){if(n&&a.side!==n)continue;o.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,s.subVectors(t,a.A).dot(o)/o.lengthSq()));s.copy(t).addScaledVector(o,-l).sub(a.A);let c=s.length(),f=a.R0+(a.R1-a.R0)*l-c;f>i&&(i=f,e&&(e.copy(s).divideScalar(c||1),e.cap=a))}return i}};Ji.M=.012;Ji.SKIN=.0035;Ji.n=new Ye;Ji.d=new Ye;var Wn=Z,Mo=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),mn=r=>(r=Mo(r),r*r*(3-2*r)),ci={out:4.5,down:8,soft:130,form:500,shear:1800,give:.1,valley:.05,grav:.22,step:1/240},$d={sdbody:{gather:5,lift:1,side:.004,under:.004,h:.018,attach:2600,stretch:.06,short:.55,bend:2400,loose:90,tau:8e-4},jeans:{trim:.17,over:.008,line:1,h:.03,attach:900,loose:70,tau:.003},cc06:{h:.022,attach:1200,loose:150,tau:6e-4},cjcurb:{h:.012,attach:160,loose:120,tau:.001,rope:1},default:{h:.022,attach:1500,loose:90,tau:.0015}},Ev=/shoe|stud|heel|polish|olissia|nail|clog|boot/i,kl=class{constructor(t,e){this.root=t,this.contact=e,this.on=!0,this.items={},this.W=64;let n=[];t.traverse(i=>{i.isSkinnedMesh&&/Momo_Body/.test(i.name)&&/Legs|Arms|_Body$/.test(i.material.name)&&n.push(i)}),this.mesh=n[0],this.tex={value:null},this.pl={value:new le(1,0,0,0)},this.body=this._item("body",n,i=>i.h),this._soft(this.body),this.dress()}_item(t,e,n,i=0){let s=[],o=[],a=[],l=[],c=[],f=new Map,u=[],h=new Wn,d=new Wn,g=[],x=0;for(let b of e){let S=b.geometry,v=S.attributes.skinIndex,M=S.attributes.skinWeight,T=S.attributes.normal,C=v.count,p=S.index,_=new Int32Array(C),A=b.skeleton.bones.map(R=>/^l_pectoral/.test(R.name)?1:/^r_pectoral/.test(R.name)?-1:0);for(let R=0;R<C;R++){Ae.prototype.getVertexPosition.call(b,R,h),d.fromBufferAttribute(T,R);let I=(Math.round(h.x*5e3)+8192)*2**28+(Math.round(h.y*5e3)+4096)*2**14+(Math.round(h.z*5e3)+8192),P=0;for(let k=0;k<4;k++)P+=A[v.getComponent(R,k)]*M.getComponent(R,k);let D=I+(P>.002?"l":P<-.002?"r":""),U=f.get(D);U===void 0?(U=s.length/3,f.set(D,U),s.push(h.x,h.y,h.z),o.push(d.x,d.y,d.z),l.push(b.skeleton),a.push([0,1,2,3].map(k=>[v.getComponent(R,k),M.getComponent(R,k)]).filter(k=>k[1]>0))):(o[3*U]+=d.x,o[3*U+1]+=d.y,o[3*U+2]+=d.z),_[R]=U}let E=p?p.count:C;for(let R=0;R<E;R+=3){let I=_[p?p.getX(R):R],P=_[p?p.getX(R+1):R+1],D=_[p?p.getX(R+2):R+2];I!==P&&P!==D&&I!==D&&g.push(I,P,D)}c.push({o:b,local:_}),x+=C}let y=s.length/3,m={sew:i,name:t,meshes:c,n:y,P:new Float32Array(s),N:new Float32Array(o),B:a,K:l,tris:g};for(let b=0;b<y;b++){let S=Math.hypot(m.N[3*b],m.N[3*b+1],m.N[3*b+2])||1;m.N[3*b]/=S,m.N[3*b+1]/=S,m.N[3*b+2]/=S}m.info=b=>this._info(m,b),t==="body"&&this._split(m),m.h=new Float32Array(y);for(let b=0;b<y;b++)m.h[b]=n(m.info(b),b,m);return this._spread(m),m}_info(t,e){let n={pecL:0,pecR:0,gluL:0,gluR:0,thi:0,shin:0,arm:0,fore:0,hand:0,foot:0,head:0,belly:0,chest:0,side:0};for(let[i,s]of t.B[e]){let o=t.K[e].bones[i].name,a=o[0]==="l"&&o[1]==="_",l=o[0]==="r"&&o[1]==="_";a&&(n.side+=s),l&&(n.side-=s),/pectoral/.test(o)?n[a?"pecL":"pecR"]+=s:/glute/.test(o)?n[a?"gluL":"gluR"]+=s:/thigh/.test(o)?n.thi+=s:/shin/.test(o)?n.shin+=s:/upperarm/.test(o)?n.arm+=s:/forearm/.test(o)?n.fore+=s:/hand|carpal|thumb|index|mid|ring|pinky/.test(o)&&!/toe/.test(o)?n.hand+=s:/foot|toe|metatarsal/.test(o)?n.foot+=s:/neck|head|ear|chin/.test(o)?n.head+=s:/spine1|spine2|pelvis|hip/.test(o)?n.belly+=s:n.chest+=s}return n.pec=n.pecL+n.pecR,n.glu=n.gluL+n.gluR,n.h=n.pec>.04?.016:n.glu>.04?.022:n.hand+n.head+n.foot>.6?.05:n.fore>.5?.035:.028,n}_split(t){let{P:e,N:n,n:i,tris:s}=t,o=t.sd=new Int8Array(i),a=new Float32Array(i),l=[],c=9,f=-9;for(let b=0;b<i;b++){let S=e[3*b];if(Math.abs(S)>.06||e[3*b+2]<0)continue;let v=t.info(b),M=v.pecL-v.pecR;o[b]=Math.abs(M)>.002?Math.sign(M):Math.abs(S)<.001&&e[3*b+1]>1.12&&e[3*b+1]<1.37&&e[3*b+2]>.035?2:0,o[b]===2&&(l.push([e[3*b+1],e[3*b+2]]),c=Math.min(c,e[3*b+1]),f=Math.max(f,e[3*b+1]))}if(!l.length)return;l.sort((b,S)=>b[0]-S[0]);let u=b=>{let S=1;for(;S<l.length-1&&l[S][0]<b;)S++;let[v,M]=[l[S-1],l[S]],T=Mo((b-v[0])/Math.max(1e-6,M[0]-v[0]));return v[1]+(M[1]-v[1])*T},h=new Map,d=b=>(h.has(b)||h.set(b,new Set),h.get(b));for(let b=0;b<s.length;b+=3){let S=[s[b],s[b+1],s[b+2]];if(S.every(v=>Math.abs(e[3*v])<.07&&e[3*v+2]>0))for(let v of S)for(let M of S)v!==M&&d(v).add(M)}let g=new Float32Array(i),x=[...h.keys()];for(let b of x)Math.abs(o[b])===1&&e[3*b+1]>c-.004&&e[3*b+1]<f+.004&&(g[b]=Mo((e[3*b+2]-u(e[3*b+1]))*ci.valley,2e-4,.003));for(let b=0;b<30;b++)for(let S of x){if(o[S]===2){a[S]=-e[3*S];continue}if(Math.abs(e[3*S])>.05)continue;let v=0,M=h.get(S);for(let C of M)v+=o[C]===2?0:a[C];v/=M.size;let T=o[S];Math.abs(T)===1&&g[S]>0&&(e[3*S]+v)*T<g[S]&&(v=T*g[S]-e[3*S]),a[S]=v}let y=new Uint8Array(i);for(let b of x)if(Math.abs(a[b])>1e-5){y[b]=1,e[3*b]+=a[b];for(let S of h.get(b))y[S]=1}let m=new Map;for(let b=0;b<s.length;b+=3){let S=s[b],v=s[b+1],M=s[b+2];if(!y[S]&&!y[v]&&!y[M])continue;let T=e[3*v]-e[3*S],C=e[3*v+1]-e[3*S+1],p=e[3*v+2]-e[3*S+2],_=e[3*M]-e[3*S],A=e[3*M+1]-e[3*S+1],E=e[3*M+2]-e[3*S+2];for(let R of[S,v,M]){m.has(R)||m.set(R,[0,0,0]);let I=m.get(R);I[0]+=C*E-p*A,I[1]+=p*_-T*E,I[2]+=T*A-C*_}}for(let[b,S]of m){let v=Math.hypot(...S);y[b]&&v>0&&n.set(S.map(M=>M/v),3*b)}for(let{o:b,local:S}of t.meshes){let v=b.geometry.attributes.position,M=b.geometry.attributes.normal;for(let T=0;T<S.length;T++){let C=S[T];y[C]&&(v.setX(T,v.getX(T)+a[C]),M.setXYZ(T,n[3*C],n[3*C+1],n[3*C+2]))}v.needsUpdate=M.needsUpdate=!0}}_spread(t){let{P:e,n,tris:i}=t,s=.02,o=new Map,a=(p,_,A)=>(p+512)*1048576+(_+512)*1024+(A+512),l=[],c=new Int32Array(n).fill(-1),f=new Float32Array(n).fill(9),u=p=>[Math.floor(e[3*p]/s),Math.floor(e[3*p+1]/s),Math.floor(e[3*p+2]/s)],h=Array.from({length:n},(p,_)=>_);for(let p=n-1,_=9;p>0;p--){_=_*16807%2147483647;let A=_%(p+1);[h[p],h[A]]=[h[A],h[p]]}for(let p of h){let _=t.h[p],A=Math.ceil(_/s),[E,R,I]=u(p),P=!0;for(let U=-A;U<=A&&P;U++)for(let k=-A;k<=A&&P;k++)for(let K=-A;K<=A&&P;K++)for(let O of o.get(a(E+U,R+k,I+K))||[]){let G=l[O];if(Math.hypot(e[3*p]-e[3*G],e[3*p+1]-e[3*G+1],e[3*p+2]-e[3*G+2])<_&&t.N[3*p]*t.N[3*G]+t.N[3*p+1]*t.N[3*G+1]+t.N[3*p+2]*t.N[3*G+2]>-.2){P=!1;break}}if(!P)continue;let D=a(E,R,I);o.has(D)||o.set(D,[]),o.get(D).push(l.length),l.push(p)}let d=new Int32Array(n+1);for(let p=0;p<i.length;p++)d[i[p]+1]+=2;for(let p=0;p<n;p++)d[p+1]+=d[p];let g=new Int32Array(d[n]),x=d.slice();for(let p=0;p<i.length;p+=3)for(let _=0;_<3;_++){let A=i[p+_],E=i[p+(_+1)%3],R=i[p+(_+2)%3];g[x[A]++]=E,g[x[A]++]=R}let y=new Map;if(t.sew){let p=new Int32Array(n).fill(-1),_=0;for(let A=0;A<n;A++)if(p[A]<0){let E=[A];for(p[A]=_;E.length;){let R=E.pop();for(let I=d[R];I<d[R+1];I++)p[g[I]]<0&&(p[g[I]]=_,E.push(g[I]))}_++}if(_>1){let A=new Map,E=t.sew;for(let R=0;R<n;R++){let I=a(Math.floor(e[3*R]/E),Math.floor(e[3*R+1]/E),Math.floor(e[3*R+2]/E));A.has(I)||A.set(I,[]),A.get(I).push(R)}for(let R=0;R<n;R++){let I=Math.floor(e[3*R]/E),P=Math.floor(e[3*R+1]/E),D=Math.floor(e[3*R+2]/E),U=new Map;for(let k=-1;k<2;k++)for(let K=-1;K<2;K++)for(let O=-1;O<2;O++)for(let G of A.get(a(I+k,P+K,D+O))||[]){if(p[G]===p[R])continue;let V=Math.hypot(e[3*R]-e[3*G],e[3*R+1]-e[3*G+1],e[3*R+2]-e[3*G+2]);V<E&&V<(U.get(p[G])||[9])[0]&&U.set(p[G],[V,G])}for(let[,k]of U.values())y.has(R)||y.set(R,[]),y.get(R).push(k),y.has(k)||y.set(k,[]),y.get(k).push(R)}}}let m=[];for(l.forEach((p,_)=>{c[p]=_,f[p]=0,m.push(p)});m.length;){let p=[];for(let _ of m){let A=y.get(_),E=d[_+1]-d[_],R=E+(A?A.length:0);for(let I=0;I<R;I++){let P=I<E?g[d[_]+I]:A[I-E],D=f[_]+Math.hypot(e[3*_]-e[3*P],e[3*_+1]-e[3*P+1],e[3*_+2]-e[3*P+2]);D<f[P]-1e-7&&(f[P]=D,c[P]=c[_],p.push(P))}}m=p}let b=l.map(()=>new Set),S=new Map;for(let p=0;p<i.length;p+=3){let _=c[i[p]],A=c[i[p+1]],E=c[i[p+2]];if(!(_<0||A<0||E<0)&&(_!==A&&(b[_].add(A),b[A].add(_)),A!==E&&(b[A].add(E),b[E].add(A)),_!==E&&(b[_].add(E),b[E].add(_)),_!==A&&A!==E&&_!==E)){let R=[_,A,E].sort((I,P)=>I-P).join();S.has(R)||S.set(R,[_,A,E])}}for(let[p,_]of y)for(let A of _){let E=c[p],R=c[A];E>=0&&R>=0&&E!==R&&(b[E].add(R),b[R].add(E))}t.node=l,t.nb=b,t.ct=[...S.values()];let v=t.bi=new Int32Array(8*n),M=t.bw=new Float32Array(8*n),T=p=>{let[_,A,E]=u(p),R=[];for(let I=1;I<7&&R.length<9;I++){R.length=0;for(let P=-I;P<=I;P++)for(let D=-I;D<=I;D++)for(let U=-I;U<=I;U++)R.push(...o.get(a(_+P,A+D,E+U))||[])}return R},C=l.map((p,_)=>{let A=new Set([_,...b[_]]);for(let E of b[_])for(let R of b[E])A.add(R);return[...A]});for(let p=0;p<n;p++){let _=c[p]>=0?C[c[p]]:T(p),A=_.map(I=>[Math.hypot(e[3*p]-e[3*l[I]],e[3*p+1]-e[3*l[I]+1],e[3*p+2]-e[3*l[I]+2]),I]).sort((I,P)=>I[0]-P[0]),E=(A.length>8?A[8][0]:(A.at(-1)||[0])[0]*1.15)+1e-4,R=0;for(let I=0;I<8&&I<A.length;I++){let P=(1-(A[I][0]/E)**2)**3;v[8*p+I]=A[I][1],M[8*p+I]=P,R+=P}for(let I=0;I<8;I++)M[8*p+I]/=R||1}}_soft(t){let e=t.node.length;t.s=new Float32Array(e),t.part=new Array(e).fill(""),t.off=new Float32Array(3*e),t.armOf=new Int8Array(e);let n=this.piv={};for(let i of["l","r"]){let s=this.root.getObjectByName(i+"_pectoral");n[i]=new Wn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(this.mesh.matrixWorld.clone().invert())}t.node.forEach((i,s)=>{let o=t.info(i),a=t.N[3*i+2],l=o.side>0?"L":"R",c=[];if(c.push([mn(o.pec/.7),"bust"+(o.pecL>=o.pecR?"L":"R")],[.72*mn(o.glu/.6),"seat"+(o.gluL>=o.gluR?"L":"R")],[.4*mn(o.thi/.8)*(1-mn(o.shin/.3)),"thigh"+l],[.3*mn((o.arm-.45)/.4),"arm"+l],[(.34+.06*a)*mn((o.belly-.3)/.5)*(a<-.2?.7:1),"belly"],[.3*mn((o.shin-.6)/.3)*mn(.5-a),"calf"+l]),c.sort((f,u)=>u[0]-f[0]),c[0][0]>.07&&(t.s[s]=c[0][0],t.part[s]=c[0][1]),t.armOf[s]=o.arm+o.fore+o.hand>.4?o.side>0?1:-1:0,o.pec>.01){let f=o.pecL>=o.pecR,u=n[f?"l":"r"],h=new Wn(t.P[3*i],t.P[3*i+1],t.P[3*i+2]).sub(u),d=new me().setFromEuler(new an(ci.down*Math.PI/180,(f?1:-1)*ci.out*Math.PI/180,0,"YXZ")),g=h.clone().applyQuaternion(d).sub(h).multiplyScalar(mn(o.pec/.7));t.off.set([g.x,g.y,g.z],3*s)}})}dress(){let t={};this.root.traverse(n=>{if(!n.isSkinnedMesh||!/^Wear_/.test(n.name))return;let i=n.visible;for(let o=n.parent;o;o=o.parent)i=i&&o.visible;if(!i)return;let s=n.name.split("_")[1];Ev.test(s)||(t[s]=t[s]||[]).push(n)});let e=Object.entries(t).map(([n,i])=>n+":"+i.map(s=>s.name+(s.morphTargetInfluences||[]).map(o=>+(o>.5)).join("")).join()).join("|");e!==this.key&&(this.key=e,this.cloth=Object.entries(t).map(([n,i])=>{let s=n+"|"+i.map(a=>a.uuid+(a.morphTargetInfluences||[]).map(l=>+(l>.5)).join("")).join(),o=$d[n]||$d.default;if(!this.items[s]){let a=this.items[s]=this._item(n,i,()=>o.h,.006);a.C=o,o.line&&this._lining(a),this._onSkin(a)}return this.items[s]}),this._join())}_skinGrid(){if(this.sg)return this.sg;let t=this.body,e=new Map,n=.02;for(let i=0;i<t.n;i++){let s=(Math.floor(t.P[3*i]/n)+512)*1048576+(Math.floor(t.P[3*i+1]/n)+512)*1024+Math.floor(t.P[3*i+2]/n)+512;e.has(s)||e.set(s,[]),e.get(s).push(i)}return this.sg=e}_under(t,e,n){let i=this._skinGrid(),s=this.body,o=.02,a=Math.floor(t/o)+512,l=Math.floor(e/o)+512,c=Math.floor(n/o)+512,f=9,u=-1;for(let h=0;h<7&&!(f<(h-1)*o);h++)for(let d=-h;d<=h;d++)for(let g=-h;g<=h;g++)for(let x=-h;x<=h;x++)if(Math.max(Math.abs(d),Math.abs(g),Math.abs(x))===h)for(let y of i.get((a+d)*1048576+(l+g)*1024+c+x)||[]){let m=Math.hypot(s.P[3*y]-t,s.P[3*y+1]-e,s.P[3*y+2]-n);m<f&&(f=m,u=y)}return[u,f]}_lining(t){let e=this.body,{P:n}=t,i=.02,s=(o,a,l)=>(Math.floor(o/i)+512)*1048576+(Math.floor(a/i)+512)*1024+Math.floor(l/i)+512;for(let{o,local:a}of t.meshes){let l=o.geometry,c=l.index;if(!c||l.userData.lined!==void 0)continue;let f=c.count/3,u=new Float32Array(9*f),h=new Float32Array(3*f),d=new Float32Array(3*f),g=new Float32Array(f),x=new Map;l.userData.lined=0;for(let O=0;O<f;O++){[0,1,2].map(at=>3*a[c.getX(3*O+at)]).forEach((at,pt)=>{for(let st=0;st<3;st++)u[9*O+3*pt+st]=n[at+st]});let[V,rt,lt,Mt,Tt,Rt,tt,$,gt]=u.subarray(9*O,9*O+9),St=Mt-V,At=Tt-rt,it=Rt-lt,q=tt-V,ot=$-rt,F=gt-lt,H=[At*F-it*ot,it*q-St*F,St*ot-At*q],W=[(V+Mt+tt)/3,(rt+Tt+$)/3,(lt+Rt+gt)/3],[B]=this._under(...W);if(h.set(H,3*O),B<0)continue;let j=Math.hypot(...H)||1;g[O]=(H[0]*e.N[3*B]+H[1]*e.N[3*B+1]+H[2]*e.N[3*B+2])/j;for(let at=0;at<3;at++)d[3*O+at]=e.N[3*B+at];if(g[O]>.1){let at=[0,1,2].map(st=>Math.floor(Math.min(u[9*O+st],u[9*O+3+st],u[9*O+6+st])/i)),pt=[0,1,2].map(st=>Math.floor(Math.max(u[9*O+st],u[9*O+3+st],u[9*O+6+st])/i));for(let st=at[0];st<=pt[0];st++)for(let z=at[1];z<=pt[1];z++)for(let mt=at[2];mt<=pt[2];mt++){let Ct=(st+512)*1048576+(z+512)*1024+mt+512;x.has(Ct)||x.set(Ct,[]),x.get(Ct).push(O)}}}let y=new Map,m=new Map;for(let O=0;O<f;O++)if(g[O]>.1)for(let G=0;G<3;G++){let V=a[c.getX(3*O+G)],rt=a[c.getX(3*O+(G+1)%3)],lt=V<rt?V*1048576+rt:rt*1048576+V;y.set(lt,(y.get(lt)||0)+1)}let b=new Uint8Array(f),S=new xi,v=new Wn,M=new Wn,T=new Wn,C=new Wn,p=new Wn,_=[[1/3,1/3],[.9,.05],[.05,.9],[.05,.05],[.48,.48],[.48,.04],[.04,.48]],A=.005,E=(O,G)=>{let V=new Set;for(let rt=0;rt<3;rt++){p.copy(S.origin).addScaledVector(S.direction,.006*rt);for(let lt of x.get(s(p.x,p.y,p.z))||[])if(!(lt===O||V.has(lt))&&(V.add(lt),S.intersectTriangle(v.fromArray(u,9*lt),M.fromArray(u,9*lt+3),T.fromArray(u,9*lt+6),!1,C))){let Mt=C.distanceTo(S.origin);if(Mt>G&&Mt<.0135)return!0}}return!1};for(let[O,G]of y){if(G>1)continue;let V=3*Math.floor(O/1048576),rt=3*(O%1048576),lt=Math.ceil(Math.hypot(n[V]-n[rt],n[V+1]-n[rt+1],n[V+2]-n[rt+2])/.003);for(let Mt=0;Mt<=lt;Mt++){let Tt=[0,1,2].map($=>n[V+$]+(n[rt+$]-n[V+$])*Mt/Math.max(1,lt)),Rt=s(...Tt),[tt]=this._under(...Tt);tt>=0&&(S.origin.fromArray(Tt),S.direction.set(e.N[3*tt],e.N[3*tt+1],e.N[3*tt+2]),E(-1,.0012))||(m.has(Rt)||m.set(Rt,[]),m.get(Rt).push(Tt))}}let R=()=>{let O=S.origin;for(let G=-1;G<2;G++)for(let V=-1;V<2;V++)for(let rt=-1;rt<2;rt++)for(let lt of m.get(s(O.x+G*A,O.y+V*A,O.z+rt*A))||[])if(Math.hypot(lt[0]-O.x,lt[1]-O.y,lt[2]-O.z)<A)return!0;return!1};for(let O=0;O<f;O++){let G=g[O]<-.2;S.direction.set(d[3*O],d[3*O+1],d[3*O+2]);let V=!0;for(let[rt,lt]of _){let Mt=1-rt-lt;for(let Tt=0;Tt<3;Tt++)S.origin.setComponent(Tt,u[9*O+Tt]*rt+u[9*O+3+Tt]*lt+u[9*O+6+Tt]*Mt);if(R()){V=!1;break}if(G&&S.origin.addScaledVector(S.direction,-.0015),!E(O,G?0:.0012)){V=!1;break}}V&&(b[O]=1)}let I=new Map;for(let O=0;O<f;O++)for(let G=0;G<3;G++){let V=a[c.getX(3*O+G)];I.set(V,(I.get(V)||0)|(g[O]>.3?1:g[O]<-.3?2:0))}let P=t.C.trim?this._trims(t):null,D=[],U=new Set,k=new Map;for(let O=0;O<f;O++)for(let G=0;G<3;G++){let V=c.getX(3*O+G),rt=a[V];if(b[O]){U.add(rt),l.userData.lined++;continue}if(D.push(V),I.get(rt)===3&&(U.add(rt),g[O]<0))continue;P&&P[rt]&&U.delete(rt);let lt=k.get(rt);lt||k.set(rt,lt=[0,0,0]);for(let Mt=0;Mt<3;Mt++)lt[Mt]+=h[3*O+Mt]}if(!l.userData.lined)continue;let K=l.attributes.normal;for(let O=0;O<a.length;O++){let G=U.has(a[O])&&k.get(a[O]);if(!G)continue;let V=Math.hypot(...G);V>1e-12&&K.setXYZ(O,G[0]/V,G[1]/V,G[2]/V)}K.needsUpdate=!0,l.setIndex(D),l.userData.lined/=3,l.groups.length<2&&l.clearGroups(),l.groups.length===0&&Array.isArray(o.material)&&l.addGroup(0,D.length,0)}}_onSkin(t){let e=this.body,n=t.node.length;if(t.skin=new Int32Array(n).fill(-1),t.gap=new Float32Array(n),t.tight=new Float32Array(n),t.C.rope){t.under=new Float32Array(n);let i=new Float32Array(t.n),s=new Int32Array(t.n);for(let o=0;o<t.n;o++){let[a]=this._under(t.P[3*o],t.P[3*o+1],t.P[3*o+2]);s[o]=a,i[o]=a<0?9:(t.P[3*o]-e.P[3*a])*e.N[3*a]+(t.P[3*o+1]-e.P[3*a+1])*e.N[3*a+1]+(t.P[3*o+2]-e.P[3*a+2])*e.N[3*a+2]}t.node.forEach((o,a)=>{for(let l=0;l<t.n;l++)Math.hypot(t.P[3*l]-t.P[3*o],t.P[3*l+1]-t.P[3*o+1],t.P[3*l+2]-t.P[3*o+2])<.01&&(t.under[a]=Math.max(t.under[a],Math.min(.011,i[o]-i[l])))})}t.node.forEach((i,s)=>{let o=t.P[3*i],a=t.P[3*i+1],l=t.P[3*i+2],[c,f]=this._under(o,a,l);t.gap[s]=.12,!(c<0)&&(t.skin[s]=c,t.gap[s]=Math.max((o-e.P[3*c])*e.N[3*c]+(a-e.P[3*c+1])*e.N[3*c+1]+(l-e.P[3*c+2])*e.N[3*c+2],-.004),f>.03&&(t.gap[s]=Math.max(t.gap[s],f*.8)),t.tight[s]=1-mn((t.gap[s]-.006)/.03))})}_join(){let t=[this.body,...this.cloth],e=0;for(let p of t)p.at=e,e+=p.node.length;this.n=e;let n=this.cloth.reduce((p,_)=>p+_.skin.filter(A=>A>=0).length*(_.C.rope?28:1),0),i=e+n,s=p=>new Float32Array(p*i);Object.assign(this,{X:s(3),Q:s(3),Y:s(3),S:s(3),T:s(3),T0:s(3),U:s(3),M:s(9),NN:s(3),im:s(1),w2:s(1),dm:s(1),mx:s(1),gr:s(1),th:s(1),of:s(3),rest:s(3),rn:s(3),sk:[],sb:new Int32Array(4*i),sw:s(4),armOf:new Int8Array(e),kind:new Uint8Array(e),lazy:new Uint8Array(e)});let o=new Map,a=[],l=[],c=[],f=[],u=[],h=[];this.vol={},this.pair=[];for(let p of t){let _=p.C;p.node.forEach((A,E)=>{let R=p.at+E;o.has(p.K[A])||(o.set(p.K[A],this.sk.length),this.sk.push(p.K[A]));let I=o.get(p.K[A]);this.kind[R]=_?2:p.s[E]>0?1:0,p.B[A].forEach(([P,D],U)=>{this.sb[4*R+U]=I*1024+P,this.sw[4*R+U]=D});for(let P=0;P<3;P++)this.rest[3*R+P]=p.P[3*A+P],this.rn[3*R+P]=p.N[3*A+P],p.off&&(this.of[3*R+P]=p.off[3*E+P]);if(_){let P=p.tight[E],D=p.skin[E],U=D<0?null:this.body.info(D);if(D>=0)for(let k=0;k<3;k++)this.rn[3*R+k]=this.body.N[3*D+k];if(U&&U.pec>.01&&(_.gather||_.lift||_.side||_.under)){let k=this.rest[3*R]>0,K=this.piv[k?"l":"r"],O=new Wn(this.rest[3*R],this.rest[3*R+1],this.rest[3*R+2]).sub(K),G=new me().setFromEuler(new an(-(_.lift||0)*Math.PI/180,(k?-1:1)*(_.gather||0)*Math.PI/180,0,"YXZ")),V=O.clone().applyQuaternion(G).sub(O).multiplyScalar(mn(U.pec/.7)*mn(Math.abs(this.rest[3*R])/.03)),rt=this.rn[3*R],lt=this.rn[3*R+1],Mt=this.rn[3*R+2],Tt=-mn(U.pec/.5)*((_.side||0)*Math.max(0,k?rt:-rt)+(_.under||0)*Math.max(0,-lt));V.x+=Tt*rt,V.y+=Tt*lt,V.z+=Tt*Mt,this.of.set([V.x,V.y,V.z],3*R)}this.im[R]=1,this.w2[R]=_.loose+(_.attach-_.loose)*P,this.dm[R]=7,this.mx[R]=P>.5?.03:.03+Math.min(.05,p.gap[E]),this.gr[R]=.35,this.th[R]=.001,this.lazy[R]=_.rope?1:0}else{let P=p.s[E],D=/bust/.test(p.part[E]);this.armOf[R]=p.armOf[E],this.im[R]=P>0?1:0,this.w2[R]=ci.soft/Math.max(.004,P*P),this.dm[R]=D?6.5:10,this.mx[R]=D?.012+.05*P:.01+.035*P,this.gr[R]=D||/seat/.test(p.part[E])?ci.grav:1,this.th[R]=6e-4}}),p.nb.forEach((A,E)=>{for(let R of A)if(R>E){let I=p.at+E,P=p.at+R;if(this.im[I]+this.im[P]===0)continue;a.push(I,P),l.push(Math.hypot(this.rest[3*I]-this.rest[3*P],this.rest[3*I+1]-this.rest[3*P+1],this.rest[3*I+2]-this.rest[3*P+2])),c.push(_?1:0),f.push(_?_.short||.8:1-ci.give),u.push(_?1+(_.stretch||.03):1+ci.give)}})}let d=p=>(o.has(p)||(o.set(p,this.sk.length),this.sk.push(p)),o.get(p));this.E=new Int32Array(a),this.EL=new Float32Array(l),this.L=new Float32Array(l.length),this.EK=new Uint8Array(c),this.ES=new Float32Array(f),this.EH=new Float32Array(u),this.form=["bustL","bustR","seatL","seatR"].map(p=>{let _=[];for(let A=0;A<this.body.node.length;A++)(p[0]==="b"?this.body.part[A]===p:this.body.part[A]===p)&&_.push(A);return{l:new Int32Array(_),w:new Float32Array(_.map(A=>Math.min(1,this.body.s[A]/(p[0]==="b"?1:.72))))}}).filter(p=>p.l.length>8);let g=[],x=[],y=[];this.ns=[];for(let p of t)p.nb.forEach((_,A)=>{let E=p.at+A;if(!(this.im[E]===0||!_.size)){this.ns.push(E),g.push(x.length);for(let R of _)x.push(p.at+R);y.push(p.C?p.C.bend||1200:ci.shear)}});g.push(x.length),this.na_=new Int32Array(g),this.ni=new Int32Array(x),this.nk=new Float32Array(y),this.dd=new Float32Array(3*e);let m=this.body;for(let p of m.ct)for(let _ of new Set(p.map(A=>m.part[A]).filter(Boolean)))(this.vol[_]=this.vol[_]||{t:[]}).t.push(...p);for(let p in this.vol){let _=this.vol[p],A=[...new Set(_.t)];_.t=new Int32Array(_.t),_.n=new Int32Array(A.filter(E=>m.part[E]===p)),_.rim=new Int32Array(A.filter(E=>m.part[E]!==p)),_.rim.length||(_.rim=_.n)}this.tri=new Int32Array(m.ct.filter(p=>p.some(_=>m.s[_]>0)).flat()),this.nsoft=[];for(let p=0;p<m.node.length;p++)m.s[p]>0&&this.nsoft.push(p);let b=(p,_,A,E)=>{let R=[],I=[],P=e+h.length,D=d(m.K[A]);for(let U=0;U<8;U++){let k=m.bw[8*A+U];k>.01&&(R.push(m.bi[8*A+U]),I.push(k))}{let U=I.reduce((k,K)=>k+K,0);I.forEach((k,K)=>I[K]=k/U)}for(let U=0;U<3;U++)this.rest[3*P+U]=m.P[3*A+U],this.rn[3*P+U]=m.N[3*A+U];if(m.B[A].forEach(([U,k],K)=>{this.sb[4*P+K]=D*1024+U,this.sw[4*P+K]=k}),h.push({i:p.at+_,ids:R,ws:I,d:p.C.tau+(p.C.rope?p.under[_]:0),g:p.C.rope?0:.85*p.tight[_]}),p.gap[_]<.012)for(let U of R)this.th[U]=Math.max(this.th[U],.003+p.C.tau);h.at(-1).lim=E};for(let p of this.cloth)p.node.forEach((_,A)=>{let E=p.skin[A];if(E<0)return;if(!p.C.rope)return b(p,A,E,0);let R=[E];for(let I=0;I<m.n;I++)Math.abs(m.P[3*I+1]-m.P[3*E+1])>.035||Math.hypot(m.P[3*I]-m.P[3*E],m.P[3*I+1]-m.P[3*E+1],m.P[3*I+2]-m.P[3*E+2])>.035||R.length<26&&R.every(P=>Math.hypot(m.P[3*I]-m.P[3*P],m.P[3*I+1]-m.P[3*P+1],m.P[3*I+2]-m.P[3*P+2])>.012)&&R.push(I);for(let I of R)b(p,A,I,.0085)});this.nc=h.length,this.na=e+h.length,this.cl=new Float32Array(h.map(p=>p.lim*p.lim)),this.ci=new Int32Array(h.map(p=>p.i)),this.cb=new Int32Array(8*h.length).fill(-1),this.cw=new Float32Array(8*h.length),this.cd=new Float32Array(h.map(p=>p.d)),this.cg=new Float32Array(h.map(p=>p.g)),h.forEach((p,_)=>p.ids.forEach((A,E)=>{this.cb[8*_+E]=A,this.cw[8*_+E]=p.ws[E]}));let S=m.node.map((p,_)=>[Math.abs(m.P[3*p])+Math.abs(m.info(p).pec-.05)*.1+(m.N[3*p+2]<.3?9:0)+(m.info(p).pec>.01?0:1),_]).sort((p,_)=>p[0]-_[0])[0][1];this.mid=S,this.bust=[];for(let p=0;p<m.node.length;p++)if(/bust/.test(m.part[p])){let _=m.part[p]==="bustL"?1:-1;this.bust.push([p,_,Math.min(4e-4,Math.max(0,_*m.P[3*m.node[p]]))])}let v=Math.ceil(e/this.W);this.tex.value&&this.tex.value.dispose(),this.D=new Float32Array(this.W*v*4);let M=new En(this.D,this.W,v,ze,qe);M.needsUpdate=!0,this.tex.value=M;for(let p of t)for(let{o:_,local:A}of p.meshes)this._bind(p,_,A);{let p=-9,_=[];for(let A of this.cloth)A.C.over&&A.node.forEach((E,R)=>{A.skin[R]>=0&&A.gap[R]<.04&&(_.push([A.P[3*E+1],A.gap[R]]),p=Math.max(p,A.P[3*E+1]))});_=_.filter(A=>A[0]>p-.15).map(A=>A[1]).sort((A,E)=>A-E),this.contact.pants=_.length?[_[Math.floor(_.length*.6)],p]:null}let T=new Map,C=(p,_,A)=>(Math.floor(p/.025)+512)*1048576+(Math.floor(_/.025)+512)*1024+Math.floor(A/.025)+512;for(let p of this.cloth)if(p.C.over)for(let _=0;_<p.n;_++){let A=C(p.P[3*_],p.P[3*_+1],p.P[3*_+2]);T.set(A,Math.max(T.get(A)||0,p.C.over))}for(let{o:p,local:_}of this.body.meshes){let A=p.geometry.attributes.momoGive;if(!A)continue;let E=p.geometry.userData.giveY||(p.geometry.userData.giveY=Float32Array.from({length:A.count},(I,P)=>A.getY(P))),R=this.body.P;for(let I=0;I<A.count;I++){let P=0;if(T.size&&A.getZ(I)===0&&A.getX(I)>0){let D=3*_[I];for(let U=-1;U<2;U++)for(let k=-1;k<2;k++)for(let K=-1;K<2;K++)P=Math.max(P,T.get(C(R[D]+U*.025,R[D+1]+k*.025,R[D+2]+K*.025))||0)}A.setY(I,Math.max(E[I],P))}A.needsUpdate=!0}this.ready=!1}_trims(t){if(t.trim)return t.trim;let{n:e,P:n,tris:i}=t,s=new Int32Array(e).map((l,c)=>c),o=l=>{for(;s[l]!==l;)l=s[l]=s[s[l]];return l},a=new Map;for(let l=0;l<i.length;l+=3)s[o(i[l])]=o(i[l+1]),s[o(i[l+1])]=o(i[l+2]);for(let l=0;l<e;l++){let c=o(l);a.has(c)||a.set(c,[9,9,9,-9,-9,-9]);let f=a.get(c);for(let u=0;u<3;u++)f[u]=Math.min(f[u],n[3*l+u]),f[u+3]=Math.max(f[u+3],n[3*l+u])}t.trim=new Uint8Array(e);for(let l=0;l<e;l++){let c=a.get(o(l));t.trim[l]=Math.max(c[3]-c[0],c[4]-c[1],c[5]-c[2])<t.C.trim?1:0}return t.trim}_bind(t,e,n){let i=e.geometry,s=n.length,o=new Float32Array(4*s),a=new Float32Array(4*s),l=(h,d,g,x,y,m)=>{for(let b=0;b<8;b++)(b<4?h:d)[4*g+(b&3)]=x+y.bi[8*m+b]+Math.min(.999,y.bw[8*m+b])},c=0;for(let h=0;h<s;h++){let d=n[h];l(o,a,h,t.at,t,d);for(let g=0;g<8&&!c;g++)t.bw[8*d+g]>0&&this.im[t.at+t.bi[8*d+g]]>0&&(c=1)}if(i.attributes.momoN)i.attributes.momoN.array.set(o),i.attributes.momoN.needsUpdate=!0,i.attributes.momoW.array.set(a),i.attributes.momoW.needsUpdate=!0;else{if(!c)return;i.setAttribute("momoN",new _e(o,4)),i.setAttribute("momoW",new _e(a,4))}if(t.C&&!t.C.rope&&!i.attributes.momoB){let h=this.body,d=new Float32Array(4*s),g=new Float32Array(4*s),x=new Float32Array(4*s),y=new Map;for(let m=0;m<s;m++){let b=n[m];if(!y.has(b)){let M=t.P[3*b],T=t.P[3*b+1],C=t.P[3*b+2],[p,_]=this._under(M,T,C);y.set(b,p<0||_>.035?null:[p,(M-h.P[3*p])*h.N[3*p]+(T-h.P[3*p+1])*h.N[3*p+1]+(C-h.P[3*p+2])*h.N[3*p+2]])}let S=y.get(b);if(!S)continue;l(d,g,m,0,h,S[0]),x.set([h.N[3*S[0]],h.N[3*S[0]+1],h.N[3*S[0]+2],Math.max(0,S[1]-t.C.tau)],4*m);let v=i.attributes.momoGive;if(v&&Math.abs(v.getZ(m))<.5){let M=i.attributes.normal;v.setZ(m,M.getX(m)*h.N[3*S[0]]+M.getY(m)*h.N[3*S[0]+1]+M.getZ(m)*h.N[3*S[0]+2]<0?-.25:0)}}i.setAttribute("momoB",new _e(d,4)),i.setAttribute("momoC",new _e(g,4)),i.setAttribute("momoL",new _e(x,4))}let f=!!(t.C&&t.C.rope),u=!!t.C&&!f;if(u&&t.C.trim&&i.attributes.momoGive){let h=this._trims(t),d=i.attributes.momoGive;for(let g=0;g<s;g++)h[n[g]]&&d.setX(g,0);d.needsUpdate=!0}if(!t.C&&!i.attributes.momoS){let h=new Float32Array(s);for(let d=0;d<s;d++)h[d]=t.sd[n[d]];i.setAttribute("momoS",new _e(h,1))}for(let h of[e.material].flat())bn(h,u?"momo-nodes-cloth":f?"momo-nodes-rope":"momo-nodes",d=>{d.uniforms.momoTex=this.tex,d.uniforms.momoP=this.pl,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform highp sampler2D momoTex; attribute vec4 momoN, momoW;${u?" attribute vec4 momoB, momoC; attribute vec4 momoL;":f?"":" attribute float momoS; uniform vec4 momoP; varying float vMomoV;"}
vec3 momoAt( float i ) { int k = int( i + 0.5 ); return texelFetch( momoTex, ivec2( k & 63, k >> 6 ), 0 ).xyz; }
vec4 momoG( vec4 v ) { vec4 k = floor( v ), w = v - k; return vec4( momoAt( k.x ) * w.x + momoAt( k.y ) * w.y + momoAt( k.z ) * w.z + momoAt( k.w ) * w.w, w.x + w.y + w.z + w.w ); }
vec3 momoE( vec4 a, vec4 b ) { vec4 s = momoG( a ) + momoG( b ); return s.xyz / max( s.w, 1e-4 ); }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  vec3 momoD = momoE( momoN, momoW );
  ${u?"if ( momoB.x > 0.0 ) { vec3 b = momoE( momoB, momoC ) - momoD, m = normalize( ( skinMatrix * vec4( momoL.xyz, 0.0 ) ).xyz ); momoD += m * max( 0.0, dot( b, m ) - momoL.w + 0.35 * min( momoL.w, 0.012 ) ); }   // pressed, the layers come nearer but keep their order: lining under denim":""}
  transformed += momoD;${t.C?"":" vMomoV = 0.0; if ( momoS > 1.5 ) { vMomoV = 1.0; transformed -= momoP.xyz * ( dot( transformed, momoP.xyz ) - momoP.w ); } else if ( momoS != 0.0 ) { float d = ( dot( transformed, momoP.xyz ) - momoP.w ) * momoS, m = 0.0035; if ( d < m ) transformed += momoP.xyz * momoS * ( ( d > 0.0 ? d * smoothstep( 0.0, m, d ) : 0.0 ) - d ); vMomoV = 1.0 - smoothstep( 0.0, 0.006, d ); }"}`),t.C||(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoV;`).replace("#include <opaque_fragment>",`outgoingLight = mix( outgoingLight, max( outgoingLight, diffuseColor.rgb * vec3( 0.20, 0.085, 0.06 ) ), vMomoV );
#include <opaque_fragment>`))})}_pose(){let{S:t,T:e,M:n,NN:i,rest:s,rn:o,of:a,sb:l,sw:c,sk:f}=this,u=this.na,h=this.mesh.matrixWorld.clone().invert().elements,d=f.map(g=>(g.update(),g.boneMatrices));for(let g=0;g<u;g++){let x=0,y=0,m=0,b=0,S=0,v=0,M=0,T=0,C=0,p=0,_=0,A=0;for(let Rt=4*g;Rt<4*g+4;Rt++){let tt=c[Rt];if(tt===0)continue;let $=l[Rt],gt=d[$>>10],St=($&1023)*16;x+=tt*gt[St],y+=tt*gt[St+1],m+=tt*gt[St+2],b+=tt*gt[St+4],S+=tt*gt[St+5],v+=tt*gt[St+6],M+=tt*gt[St+8],T+=tt*gt[St+9],C+=tt*gt[St+10],p+=tt*gt[St+12],_+=tt*gt[St+13],A+=tt*gt[St+14]}let E=3*g,R=9*g,I=s[E],P=s[E+1],D=s[E+2],U=(Rt,tt,$,gt)=>[h[0]*Rt+h[4]*tt+h[8]*$+h[12]*gt,h[1]*Rt+h[5]*tt+h[9]*$+h[13]*gt,h[2]*Rt+h[6]*tt+h[10]*$+h[14]*gt],k=x*I+b*P+M*D+p,K=y*I+S*P+T*D+_,O=m*I+v*P+C*D+A;t[E]=h[0]*k+h[4]*K+h[8]*O+h[12],t[E+1]=h[1]*k+h[5]*K+h[9]*O+h[13],t[E+2]=h[2]*k+h[6]*K+h[10]*O+h[14];for(let Rt=0;Rt<3;Rt++){let tt=Rt===0?x:Rt===1?b:M,$=Rt===0?y:Rt===1?S:T,gt=Rt===0?m:Rt===1?v:C;n[R+Rt]=h[0]*tt+h[4]*$+h[8]*gt,n[R+3+Rt]=h[1]*tt+h[5]*$+h[9]*gt,n[R+6+Rt]=h[2]*tt+h[6]*$+h[10]*gt}let G=a[E],V=a[E+1],rt=a[E+2],lt=o[E],Mt=o[E+1],Tt=o[E+2];e[E]=t[E]+n[R]*G+n[R+1]*V+n[R+2]*rt,e[E+1]=t[E+1]+n[R+3]*G+n[R+4]*V+n[R+5]*rt,e[E+2]=t[E+2]+n[R+6]*G+n[R+7]*V+n[R+8]*rt,i[E]=n[R]*lt+n[R+1]*Mt+n[R+2]*Tt,i[E+1]=n[R+3]*lt+n[R+4]*Mt+n[R+5]*Tt,i[E+2]=n[R+6]*lt+n[R+7]*Mt+n[R+8]*Tt}}_normals(){let{X:t,NN:e,tri:n,nsoft:i}=this;for(let o of i)e[3*o]=e[3*o+1]=e[3*o+2]=0;let s=this.im;for(let o=0;o<n.length;o+=3){let a=3*n[o],l=3*n[o+1],c=3*n[o+2],f=t[l]-t[a],u=t[l+1]-t[a+1],h=t[l+2]-t[a+2],d=t[c]-t[a],g=t[c+1]-t[a+1],x=t[c+2]-t[a+2],y=u*x-h*g,m=h*d-f*x,b=f*g-u*d;for(let S of[a,l,c])s[S/3]>0&&(e[S]+=y,e[S+1]+=m,e[S+2]+=b)}for(let o of i){let a=Math.hypot(e[3*o],e[3*o+1],e[3*o+2])||1;e[3*o]/=a,e[3*o+1]/=a,e[3*o+2]/=a}}_vol(t,e){let n=t.rim,i=0,s=0,o=0;for(let c of n)i+=e[3*c],s+=e[3*c+1],o+=e[3*c+2];i/=n.length,s/=n.length,o/=n.length,t.c=[i,s,o];let a=0,l=t.t;for(let c=0;c<l.length;c+=3){let f=3*l[c],u=3*l[c+1],h=3*l[c+2],d=e[f]-i,g=e[f+1]-s,x=e[f+2]-o,y=e[u]-i,m=e[u+1]-s,b=e[u+2]-o,S=e[h]-i,v=e[h+1]-s,M=e[h+2]-o;a+=d*(m*M-b*v)+g*(b*S-y*M)+x*(y*v-m*S)}return a}update(t){if(!this.on||!this.n)return;this.root.updateMatrixWorld(!0),this.contact.update();let{n:e,X:n,Q:i,Y:s,S:o,T:a,T0:l,U:c,M:f,im:u,w2:h,dm:d,mx:g,gr:x,th:y,NN:m,E:b,EL:S,L:v,EK:M,ES:T,EH:C,armOf:p,kind:_,lazy:A}=this;l.set(a),this._pose();let E=0;if(this.ready)for(let $=0;$<e;$+=7)E=Math.max(E,Math.abs(a[3*$]-l[3*$])+Math.abs(a[3*$+1]-l[3*$+1])+Math.abs(a[3*$+2]-l[3*$+2]));(!this.ready||E>.35)&&(n.set(a),l.set(a),c.fill(0),this.ready=!0,this.settle=60);let R=this.settle?1:Math.min(10,Math.max(2,Math.round(t/ci.step))),I=(this.settle?1/30:t)/R,P=this.settle?90:1;if(this.settle=0,!(I>1e-6))return;for(let $=0;$<v.length;$++){let gt=3*b[2*$],St=3*b[2*$+1],At=Math.hypot(a[gt]-a[St],a[gt+1]-a[St+1],a[gt+2]-a[St+2]);v[$]=M[$]?Math.max(At,S[$]):At}for(let $ in this.vol)this.vol[$].v0=this._vol(this.vol[$],a);this._normals();let D=this.im4||(this.im4=new Yt),U=this.contact.caps,k=[];D.copy(this.mesh.matrixWorld).invert();let K=new Wn;U.forEach(($,gt)=>{K.copy($.A).applyMatrix4(D);let St=[K.x,K.y,K.z];K.copy($.B).applyMatrix4(D);let At=[K.x,K.y,K.z],it=$.was||{a:St,b:At};$.was={a:St,b:At},$.go={a0:it.a,b0:it.b,a:St,b:At};let q=Math.max($.r0,$.r1)+.05,ot=$.side==="L"?1:-1,F=[At[0]-St[0],At[1]-St[1],At[2]-St[2]],H=F[0]**2+F[1]**2+F[2]**2;for(let W=0;W<e;W++){if(u[W]===0||p[W]===ot)continue;let B=n[3*W]-St[0],j=n[3*W+1]-St[1],at=n[3*W+2]-St[2],pt=Mo((B*F[0]+j*F[1]+at*F[2])/H);(B-F[0]*pt)**2+(j-F[1]*pt)**2+(at-F[2]*pt)**2<q*q&&k.push(W,gt)}});let O=9*this.mid,G=f[O],V=f[O+3],rt=f[O+6],lt=Math.hypot(G,V,rt)||1,Mt=o[3*this.mid]-this.rest[3*this.mid]*G,Tt=o[3*this.mid+1]-this.rest[3*this.mid]*V,Rt=o[3*this.mid+2]-this.rest[3*this.mid]*rt;this.pl.value.set(G/lt,V/lt,rt/lt,(Mt*G+Tt*V+Rt*rt)/lt),this.hits=k.length/2;for(let $=0;$<P;$++)for(let gt=1;gt<=R;gt++){let St=P>1?1:gt/R,At=P>1?1:(gt-1)/R;for(let it=0;it<e;it++){let q=3*it;if(u[it]===0){for(let pt=0;pt<3;pt++)n[q+pt]=l[q+pt]+(a[q+pt]-l[q+pt])*St;continue}let ot=9*it,F=-9.8*x[it],H=-f[ot+1]*F,W=F-f[ot+4]*F,B=-f[ot+7]*F,j=I*I*h[it],at=Math.exp(-d[it]*I);for(let pt=0;pt<3;pt++){let st=l[q+pt]+(a[q+pt]-l[q+pt])*St,z=P>1?0:(a[q+pt]-l[q+pt])/(I*R),mt=(z+(c[q+pt]-z)*at)*(P>1?.8:1)+(pt===0?H:pt===1?W:B)*I;i[q+pt]=n[q+pt],n[q+pt]=(n[q+pt]+mt*I+j*st)/(1+j),s[q+pt]=st}}for(let it=0;it<v.length;it++){let q=b[2*it],ot=b[2*it+1],F=3*q,H=3*ot,W=n[H]-n[F],B=n[H+1]-n[F+1],j=n[H+2]-n[F+2],at=Math.sqrt(W*W+B*B+j*j)||1e-9,pt=M[it]===0,st=v[it],z=st*T[it],mt=st*C[it],Ct=at<z?at-z:at>mt?at-mt:0;if(Ct===0)continue;let N=pt?.5:.85,w=N*Ct/at/(u[q]+u[ot]),Y=w*u[q],et=w*u[ot];n[F]+=W*Y,n[F+1]+=B*Y,n[F+2]+=j*Y,n[H]-=W*et,n[H+1]-=B*et,n[H+2]-=j*et}this._hold(I*I),this._form(I*I);for(let it in this.vol){let q=this.vol[it],ot=this._vol(q,n)-q.v0,[F,H,W]=q.c,B=q.t;if(Math.abs(ot)<1e-9)continue;let j=this.gv||(this.gv=new Float32Array(3*this.body.node.length));for(let st of q.n)j[3*st]=j[3*st+1]=j[3*st+2]=0;for(let st=0;st<B.length;st+=3)for(let z=0;z<3;z++){let mt=B[st+z];if(u[mt]===0)continue;let Ct=3*B[st+(z+1)%3],N=3*B[st+(z+2)%3],w=n[Ct]-F,Y=n[Ct+1]-H,et=n[Ct+2]-W,X=n[N]-F,dt=n[N+1]-H,yt=n[N+2]-W;j[3*mt]+=Y*yt-et*dt,j[3*mt+1]+=et*X-w*yt,j[3*mt+2]+=w*dt-Y*X}let at=0;for(let st of q.n)at+=j[3*st]**2+j[3*st+1]**2+j[3*st+2]**2;if(at<1e-12)continue;let pt=-.6*ot/at;for(let st of q.n)n[3*st]+=pt*j[3*st],n[3*st+1]+=pt*j[3*st+1],n[3*st+2]+=pt*j[3*st+2]}this._touch(k,U,St,At);for(let[it,q,ot]of this.bust){let F=3*it,H=((n[F]-Mt)*G+(n[F+1]-Tt)*V+(n[F+2]-Rt)*rt)/lt*q-ot;H<0&&(n[F]-=q*H*G/lt,n[F+1]-=q*H*V/lt,n[F+2]-=q*H*rt/lt)}if(this._lie(),this._touch(k,U,St,At,2),P===1)for(let it=0;it<e;it++){if(A[it]===0)continue;let q=3*it,ot=(a[q]-l[q])/R,F=(a[q+1]-l[q+1])/R,H=(a[q+2]-l[q+2])/R,W=n[q]-i[q]-ot,B=n[q+1]-i[q+1]-F,j=n[q+2]-i[q+2]-H,at=Math.sqrt(W*W+B*B+j*j),pt=3e-5+.7*Math.sqrt(ot*ot+F*F+H*H);if(at>pt){let st=pt/at;n[q]=i[q]+ot+W*st,n[q+1]=i[q+1]+F+B*st,n[q+2]=i[q+2]+H+j*st}}for(let it=0;it<e;it++){if(u[it]===0)continue;let q=3*it,ot=n[q]-s[q],F=n[q+1]-s[q+1],H=n[q+2]-s[q+2],W=Math.sqrt(ot*ot+F*F+H*H),B=g[it];if(W>B){let j=(B+(W-B)*.2)/W;n[q]=s[q]+ot*j,n[q+1]=s[q+1]+F*j,n[q+2]=s[q+2]+H*j}c[q]=(n[q]-i[q])/I,c[q+1]=(n[q+1]-i[q+1])/I,c[q+2]=(n[q+2]-i[q+2])/I}}let tt=this.D;for(let $=0;$<e;$++){let gt=3*$,St=4*$;tt[St]=n[gt]-o[gt],tt[St+1]=n[gt+1]-o[gt+1],tt[St+2]=n[gt+2]-o[gt+2]}this.tex.value.needsUpdate=!0}_hold(t){let{X:e,Y:n,dd:i,ns:s,na_:o,ni:a,nk:l,im:c,n:f}=this;for(let u=0;u<f;u++){let h=3*u;if(c[u]===0){i[h]=i[h+1]=i[h+2]=0;continue}i[h]=e[h]-n[h],i[h+1]=e[h+1]-n[h+1],i[h+2]=e[h+2]-n[h+2]}for(let u=0;u<s.length;u++){let h=3*s[u],d=o[u],g=o[u+1],x=1-1/(1+t*l[u]),y=x/(g-d),m=0,b=0,S=0;for(let v=d;v<g;v++){let M=3*a[v];m+=i[M],b+=i[M+1],S+=i[M+2]}e[h]+=m*y-x*i[h],e[h+1]+=b*y-x*i[h+1],e[h+2]+=S*y-x*i[h+2]}}_form(t){let{X:e,Y:n,form:i}=this,s=1-1/(1+t*ci.form);for(let{l:o,w:a}of i){let l=0,c=0,f=0,u=0;for(let D=0;D<o.length;D++){let U=3*o[D],k=a[D]*a[D];l+=k,c+=k*n[U],f+=k*n[U+1],u+=k*n[U+2]}c/=l,f/=l,u/=l;let h=0,d=0,g=0,x=0,y=0,m=0,b=0,S=0,v=0,M=0,T=0,C=0;for(let D=0;D<o.length;D++){let U=3*o[D],k=a[D],K=n[U]-c,O=n[U+1]-f,G=n[U+2]-u,V=(e[U]-n[U])*k,rt=(e[U+1]-n[U+1])*k,lt=(e[U+2]-n[U+2])*k,Mt=k*k;h+=V,d+=rt,g+=lt,x+=O*lt-G*rt,y+=G*V-K*lt,m+=K*rt-O*V,b+=Mt*(O*O+G*G),S+=Mt*(K*K+G*G),v+=Mt*(K*K+O*O),M-=Mt*K*O,T-=Mt*K*G,C-=Mt*O*G}h/=l,d/=l,g/=l;let p=S*v-C*C,_=T*C-M*v,A=M*C-T*S,E=b*p+M*_+T*A||1,R=(p*x+_*y+A*m)/E,I=(_*x+(b*v-T*T)*y+(M*T-b*C)*m)/E,P=(A*x+(M*T-b*C)*y+(b*S-M*M)*m)/E;for(let D=0;D<o.length;D++){let U=3*o[D],k=a[D],K=n[U]-c,O=n[U+1]-f,G=n[U+2]-u;e[U]+=s*(k*(h+I*G-P*O)-e[U]+n[U]),e[U+1]+=s*(k*(d+P*K-R*G)-e[U+1]+n[U+1]),e[U+2]+=s*(k*(g+R*O-I*K)-e[U+2]+n[U+2])}}}_touch(t,e,n,i,s){let{X:o,th:a,kind:l}=this;for(let c=0;c<t.length;c+=2){let f=t[c];if(s&&l[f]!==s)continue;let u=e[t[c+1]],h=u.go,d=3*f,g=h.a0[0]+(h.a[0]-h.a0[0])*n,x=h.a0[1]+(h.a[1]-h.a0[1])*n,y=h.a0[2]+(h.a[2]-h.a0[2])*n,m=h.b0[0]+(h.b[0]-h.b0[0])*n-g,b=h.b0[1]+(h.b[1]-h.b0[1])*n-x,S=h.b0[2]+(h.b[2]-h.b0[2])*n-y,v=o[d]-g,M=o[d+1]-x,T=o[d+2]-y,C=Mo((v*m+M*b+T*S)/(m*m+b*b+S*S));v-=m*C,M-=b*C,T-=S*C;let p=Math.sqrt(v*v+M*M+T*T)||1e-6,_=u.r0+(u.r1-u.r0)*C+a[f],A=_-p;if(A<=0)continue;if(this.armOf[f]){let G=A/p*.5;o[d]+=v*G,o[d+1]+=M*G,o[d+2]+=T*G;continue}let E=this.NN,R=mn(((v*E[d]+M*E[d+1]+T*E[d+2])/p+.2)/.7),I=(1-R)/p,P=v*I-E[d]*R,D=M*I-E[d+1]*R,U=T*I-E[d+2]*R,k=Math.sqrt(P*P+D*D+U*U)||1;P/=k,D/=k,U/=k;let K=v*P+M*D+T*U,O=Math.sqrt(K*K+_*_-p*p)-K;o[d]+=P*O,o[d+1]+=D*O,o[d+2]+=U*O}}_lie(){let{X:t,S:e,NN:n,ci:i,cb:s,cw:o,cd:a,cg:l,cl:c,im:f,nc:u,n:h}=this;for(let d=0;d<u;d++){if(c[d]>0){let I=3*i[d],P=c[d],D=i[d],U=0,k=0,K=0,O=0,G=0;for(;d<u&&i[d]===D;d++){let V=3*(h+d),rt=n[V],lt=n[V+1],Mt=n[V+2],Tt=t[I]-e[V],Rt=t[I+1]-e[V+1],tt=t[I+2]-e[V+2];for(let At=8*d,it=At+8;At<it;At++){let q=s[At];if(q<0)break;if(f[q]===0)continue;let ot=o[At],F=3*q;Tt-=ot*(t[F]-e[F]),Rt-=ot*(t[F+1]-e[F+1]),tt-=ot*(t[F+2]-e[F+2])}let $=Tt*rt+Rt*lt+tt*Mt,gt=1-(Tt*Tt+Rt*Rt+tt*tt-$*$)/(3*P);if(gt<=0||$<-.03)continue;let St=gt*gt*gt;U+=St,k+=St*(a[d]-$),K+=St*rt,O+=St*lt,G+=St*Mt}if(d--,U>0&&k>0){let V=Math.sqrt(K*K+O*O+G*G)||1,rt=k/U/V;t[I]+=K*rt,t[I+1]+=O*rt,t[I+2]+=G*rt}continue}let g=3*i[d],x=3*(h+d),y=n[x],m=n[x+1],b=n[x+2],S=e[x],v=e[x+1],M=e[x+2],T=1;for(let I=8*d,P=I+8;I<P;I++){let D=s[I];if(D<0)break;if(f[D]===0)continue;let U=o[I],k=3*D;S+=U*(t[k]-e[k]),v+=U*(t[k+1]-e[k+1]),M+=U*(t[k+2]-e[k+2]),T+=U*U}if(l[d]>.02&&T>1){let I=l[d]/T,P=(S-e[x]-t[g]+e[g])*I,D=(v-e[x+1]-t[g+1]+e[g+1])*I,U=(M-e[x+2]-t[g+2]+e[g+2])*I;t[g]+=P,t[g+1]+=D,t[g+2]+=U;let k=T-1;S-=P*k,v-=D*k,M-=U*k;for(let K=8*d,O=K+8;K<O;K++){let G=s[K];if(G<0)break;if(f[G]===0)continue;let V=o[K],rt=3*G;t[rt]-=P*V,t[rt+1]-=D*V,t[rt+2]-=U*V}}let C=t[g]-S,p=t[g+1]-v,_=t[g+2]-M,A=C*y+p*m+_*b,E=a[d]-A;if(E<=0)continue;let R=E/T;t[g]+=y*R,t[g+1]+=m*R,t[g+2]+=b*R;for(let I=8*d,P=I+8;I<P;I++){let D=s[I];if(D<0)break;if(f[D]===0)continue;let U=o[I]*R,k=3*D;t[k]-=y*U,t[k+1]-=m*U,t[k+2]-=b*U}}}};var Av="/api/avatar/",au="momo3d",ge=window.KosmosFace||(window.KosmosFace={on(){},get(){return null},set(){}}),In=Z,Rv={mouthSmile:.55,cheekSquint:.32,momoSmileWide:.22,momoNasolabial:.12,eyeSquint:.1,mouthDimple:.08},Cv={soft:{mouthSmile:.62,cheekSquint:.26,mouthDimple:.14,eyeSquint:.05},happy:{mouthSmile:1.05,momoSmileWide:.62,cheekSquint:.75,eyeSquint:.38,mouthUpperUp:.42,mouthLowerDown:.12,momoNasolabial:.32,browInnerUp:.12,browOuterUp:.14,jaw:.03},love:{mouthSmile:.86,momoSmileWide:.26,cheekSquint:.5,eyeSquint:.28,browInnerUp:.34,momoNasolabial:.16},shy:{mouthSmile:.74,cheekSquint:.38,mouthPress:.18,mouthRollLower:.12,browInnerUp:.26,eyeBlink:.1,down:6,pitch:3.5},playful:{mouthSmileLeft:1.05,mouthSmileRight:.66,momoSmileWideLeft:.4,cheekSquint:.46,eyeSquint:.18,browOuterUpLeft:.55,browInnerUp:.06,mouthDimple:.16},excited:{mouthSmile:1,momoSmileWide:.5,cheekSquint:.5,eyeWide:.3,mouthUpperUp:.3,browInnerUp:.42,browOuterUp:.45,momoNasolabial:.26,jaw:.08},surprised:{eyeWide:.66,browInnerUp:.86,browOuterUp:.95,mouthFunnel:.14,jaw:.13,pitch:-1.5},tired:{eyeBlink:.34,browInnerUp:.16,mouthFrown:.08,mouthShrugLower:.08,down:3,pitch:2.5},worried:{browInnerUp:1,browDown:.16,eyeWide:.14,mouthStretch:.28,mouthPress:.26,mouthFrown:.2},sad:{browInnerUp:1.2,browDown:.12,eyeBlink:.18,mouthFrown:.5,mouthShrugLower:.4,mouthPress:.1,down:6,pitch:4},hurt:{browInnerUp:1,browDown:.24,eyeSquint:.2,eyeBlink:.14,mouthFrown:.42,mouthShrugLower:.42,mouthPress:.2,mouthStretch:.14,down:5,pitch:3.5},crying:{browInnerUp:1,browDown:.34,eyeSquint:.42,eyeBlink:.24,cheekSquint:.2,mouthFrown:.6,mouthShrugLower:.55,mouthStretch:.3,noseSneer:.16,down:7,pitch:5},pouty:{mouthPucker:.52,mouthShrugLower:.55,mouthFrown:.14,browInnerUp:.36,browDown:.16,down:2},annoyed:{browDown:1.2,eyeSquint:.36,mouthPress:.45,mouthFrown:.26,noseSneer:.14},angry:{browDown:1.3,eyeSquint:.46,noseSneer:.38,mouthPress:.55,mouthFrown:.4,pitch:2}},Qd={grin:[{mouthSmile:.42,momoSmileWide:.46,cheekSquint:.34,eyeSquint:.12,mouthUpperUp:.3,momoNasolabial:.12},.25,.8],smile:[Rv,.5,.8],giggle:[{mouthSmile:.35,momoSmileWide:.2,cheekSquint:.4,eyeSquint:.24,jaw:.06},.12,.5],laugh:[{mouthSmile:.4,momoSmileWide:.35,cheekSquint:.5,eyeSquint:.34,mouthUpperUp:.25,jaw:.16},.1,.6],smirk:[{mouthSmileLeft:.5,cheekSquintLeft:.25,mouthDimpleLeft:.2,browOuterUpLeft:.15},.2,.5],wink:[{eyeBlinkLeft:1,cheekSquintLeft:.55,mouthSmileLeft:.35},.08,.15],sigh:[{eyeBlink:.35,browInnerUp:.2,mouthFunnel:.1,jaw:.04},.3,.6],gasp:[{eyeWide:.55,browInnerUp:.45,browOuterUp:.45,jaw:.18},.12,.6],eyeroll:[{browOuterUp:.25,eyeBlink:.12,mouthPress:.15,up:12},.2,.3],sniffle:[{noseSneer:.35,mouthUpperUp:.1,mouthShrugLower:.15},.08,.25]};Object.assign(Qd,{brows:[{browInnerUp:.34,browOuterUp:.5,eyeWide:.18,mouthSmile:.1},.18,.5],onebrow:[{browOuterUpLeft:.72,browInnerUp:.1,browDownRight:.22,mouthSmileLeft:.22,mouthDimpleLeft:.18},.22,.5],scrunch:[{noseSneer:.4,cheekSquint:.42,eyeSquint:.22,mouthSmile:.26,momoNasolabial:.12},.16,.4],melt:[{browInnerUp:.46,eyeBlink:.2,mouthSmile:.24,cheekSquint:.16,down:1},.5,.9],bite:[{mouthRollLower:.42,mouthSmile:.22,cheekSquint:.2,browInnerUp:.2},.3,.5],puff:[{cheekPuff:.3,mouthPucker:.3,mouthShrugLower:.34,browDown:.24,mouthFrown:.1},.25,.5],press:[{mouthPress:.4,mouthRollLower:.16,browInnerUp:.34,mouthFrown:.12},.3,.6]});var Iv={soft:[{browInnerUp:.2,browOuterUp:.16,mouthSmile:.16,tilt:2.5},{cheekSquint:.3,eyeSquint:.14,mouthSmile:.26,momoSmileWide:.1},{browOuterUpLeft:.34,mouthSmileLeft:.22,mouthDimpleLeft:.16,turn:3,tilt:-1.5},{eyeWide:.14,browOuterUp:.2,mouthSmile:.12,pitch:-1.5}],happy:[{eyeSquint:.12,cheekSquint:.16,noseSneer:.12,tilt:3},{browInnerUp:.26,browOuterUp:.34,eyeWide:.14,pitch:-2},{mouthUpperUp:-.34,momoSmileWide:-.42,browInnerUp:.12,tilt:-3,pitch:1.5},{browOuterUpRight:.36,turn:-3,tilt:1.5}],love:[{eyeBlink:.13,browInnerUp:.2,mouthSmile:.08,tilt:-4},{cheekSquint:.24,eyeSquint:.1,momoSmileWide:.16,tilt:2},{browInnerUp:.34,mouthRollLower:.12,down:2,pitch:2}],playful:[{noseSneer:.3,cheekSquint:.24,eyeSquint:.14,tilt:4},{browOuterUpRight:.52,browOuterUpLeft:-.4,mouthSmileRight:.36,mouthSmileLeft:-.34,turn:-4},{browInnerUp:.28,browOuterUp:.34,eyeWide:.18,pitch:-2},{browDown:.3,eyeSquint:.16,mouthDimple:.12,pitch:5,up:4}],excited:[{eyeWide:.22,browOuterUp:.2,pitch:-2.5},{eyeSquint:.24,cheekSquint:.3,noseSneer:.14,browOuterUp:-.22,eyeWide:-.28,tilt:3}],surprised:[{mouthSmile:.44,cheekSquint:.18},{browDown:.3,eyeSquint:.26,eyeWide:-.5,browInnerUp:-.4,browOuterUpRight:-.5,tilt:4,turn:-3},{}],shy:[{browInnerUp:.16,turn:5,tilt:-2},{mouthRollLower:.16,cheekSquint:.16,turn:-5,tilt:2}],worried:[{eyeSquint:.14,tilt:3.5},{mouthPress:.12,browDown:.1,pitch:1.5},{eyeWide:.14,browOuterUp:.14,pitch:-1.5}],sad:[{},{mouthRollLower:.14,turn:3},{mouthSmile:.16,browInnerUp:.1,tilt:-3}],hurt:[{},{turn:5,mouthRollLower:.12}],tired:[{},{mouthSmile:.2,tilt:3}],pouty:[{mouthPucker:-.3,mouthFrown:.22,eyeSquint:.24,turn:-6},{noseSneer:.14,browInnerUp:.16,tilt:3},{}],annoyed:[{browOuterUpLeft:.44,browDownLeft:-.5,tilt:-3.5,turn:2},{eyeBlink:.14,pitch:-2},{}],angry:[{},{eyeWide:.18,pitch:2}]},Pv=/^mouth(Frown|Shrug|Press|Stretch|Pucker|Roll|Upper|Funnel)/,Lv=[-.1,-.22,-.3,-.3],Nv={jawOpen:.42,eyeSquint:.6,noseSneer:.4,mouthUpperUp:.58,eyeWide:.75,browInnerUp:1.25,browOuterUp:1.3,browDown:1.35,mouthSmile:1.12,momoSmileWide:1.1},bo={studio:{name:"Soft studio",bg:["#7d766f","#4d4742"],tint:[1,1,1],exp:1},warm:{name:"Warm lamp",bg:["#3b2d24","#1c1613"],tint:[1.1,.9,.7],exp:.92},daylight:{name:"Daylight",bg:["#e9eff4","#c9d4dd"],tint:[.97,1,1.06],exp:1.08},night:{name:"Evening",bg:["#1b2233","#0c1019"],tint:[.8,.88,1.1],exp:.74}},tp=!0,Jd={33071:Oe,33648:Hi,10497:Tn},Dv=r=>({name:"MOMO_astc",loadTexture(t){let e=r.json.textures[t],n=e.extensions?.MOMO_astc;return n?(tp||ge.trouble?.("This phone can\u2019t read her skin and cloth pictures (no ASTC)."),r.getDependency("bufferView",n.bufferView).then(i=>{let s=0,o=n.levels.map(([c,f,u])=>{let h={data:new Uint8Array(i,s,u),width:c,height:f};return s+=u,h}),a=new zr(o,o[0].width,o[0].height,rr),l=r.json.samplers?.[e.sampler]||{};return Object.assign(a,{wrapS:Jd[l.wrapS]||Tn,wrapT:Jd[l.wrapT]||Tn,flipY:!1,magFilter:ae,minFilter:o.length>1?dn:ae,needsUpdate:!0}),a.onUpdate=()=>{for(let c of o)c.data=null;a.onUpdate=null},r.associations.set(a,{textures:t}),a})):null}}),lu=class{constructor(){this.hidden=!0,this.ready=!1,this.stage=new Rl(ge),this.talk=new Tl,this.lips=new Cl(ge),this.voice={v:0,round:0,hum:!1,at:0},this.lip={j:0,r:0,h:0,w:0,peak:0,want:0},this.feel=new El,this.look=ge.get("kosmos.momo.look")||"studio",this.bright=parseFloat(ge.get("kosmos.momo.bright")||"1")||1,this.touchKick=null,this.last=0,this.raf=0,this.step=0,this.q={level:0,sum:0,n:0,was:0,done:!1},this.tq=new me,this.tx=new In(1,0,0),this.loop=this.loop.bind(this),ge.on(t=>{t.type==="heard"?this.talk.note=t.text:t.type==="line"?this.lips.event({...t,type:"audio"}):(this.lips.event(t),this.feel.event(t))}),this.stage.bind({on:t=>this.here(t),top:()=>this.box?.top||1.7,tap:(t,e,n)=>this.tap(t,e,n),twice:()=>{this.stage.room?this.closet?.go(this.closet.tab):this.stage.reset()},down:()=>{try{ge.touch?.onTouchStart?.()}catch{}}}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!this.hidden&&this.start()}),this.mood(),setInterval(()=>this.mood(),6e4)}async mood(){try{let t=await fetch("/api/mood",{cache:"no-store"});t.ok&&this.feel.setMood(await t.json())}catch{}}speak(t,e=0,n=!1){this.voice={v:+t||0,round:+e||0,hum:!!n,at:performance.now()},this.lips.meter(+t||0)}set(t){this.feel.cue(String(t||""),performance.now())}blink(){this.moves?._blink()}touch(t,e="left"){let n=performance.now(),i=e==="right"?1:-1,s=this.feel,o=this.moves,a=this.talk,l=this.pokes=(this.pokes||[]).filter(u=>n-u<9e3).concat(n);if(!o||!this.ready)return;let c=!o.busy&&!(ge.playing&&!ge.playing.paused),f=(u,h)=>c&&a.ok(u,n,h)&&a.play(o,u,n);this.touchKick={side:i,t0:n,k:{noseboop:.3,chinrub:.4,body:.5}[t]??1,up:t==="chinrub"?1:0},t==="praise"?(s.cue("blush",n),s.accent("smile",1,n),f(Math.random()<.5?"cheeks":"touched",15)):t==="headpat"||t==="headstroke"?(s.accent("smile",.9,n),this.lids={t0:n,dur:900,k:.55},l.length>2&&s.cue("blush",n)):t==="noseboop"?(s.accent("sniffle",1,n),setTimeout(()=>s.accent("giggle",.9,performance.now()),260),this.lids={t0:n,dur:260,k:.9},l.length>2&&f("laugh",20)):t==="eyepoke"?(this.lids={t0:n,dur:420,k:1},s.accent("grin",.6,n+300)):t==="lips"?(s.cue("blush",n),s.accent("smile",.8,n),l.length>1&&f("kiss",25)):t==="chinrub"?(s.accent("smile",1,n),this.lids={t0:n,dur:1100,k:.45}):t==="body"?(s.accent("giggle",1,n),l.length>2&&f("laugh",20)):t==="tease"?(s.cue("pouty",n),f("nono",20)||this.talk.stance(o,"annoyed",n,!0)):t==="earpoke"||t==="cheekpoke"||t==="cheekpull"||t==="cheekstroke"?(s.accent(l.length>1?"giggle":"smile",.9,n),t==="cheekstroke"&&s.cue("blush",n)):s.accent("smile",.6,n)}releaseTouch(){}sideView(){}frameView(t){let e={closeup:"face",face:"face",waist:"waist",full:"full"}[t];e&&!this.stage.room&&this.stage.pick(e)}gazeTo(t=0,e=0){(t||e)&&(this.glance={x:he(+t||0,-1,1)*9,y:he(-(+e||0),-1,1)*6,until:performance.now()+1500})}here(t){if(this.hidden||!this.ready||document.documentElement.dataset.deskDialog)return!1;let e=document.getElementById("face"),n=t.target;return!!e&&(n===e||e.contains(n))&&!n.closest?.("button,a,input,select,dialog")}tap(t,e,n){let i=ge.touch,s=this.spot(t,e);if(this.stage.room){n?s.area!=="background"&&this.touch(s.kind==="tap"?"body":s.kind,s.side):this.closet?.clear();return}if(!i||i.canInteract?.()===!1)return;let o=n&&s.kind==="headpat"?"praise":s.kind,a=Date.now(),l=this.pats||(this.pats=[]),c=this.boops||(this.boops=[]);if(o==="headpat"){for(;l.length&&a-l[0]>2600;)l.shift();l.push(a),l.length>=3&&(o="praise",l.length=0)}if(["cheekpoke","eyepoke","noseboop"].includes(o)){for(;c.length&&a-c[0]>2600;)c.shift();c.push(a),c.length>=4&&(o="tease",c.length=0)}this.touch(o,s.side);let f={lips:"chinrub",body:"tap"}[o]||o;f!=="tap"&&i.onGesture?.({type:f,gesture:f,side:s.side,area:s.area}),i.onTouchEnd?.()}spot(t,e){let n=this.eyes||(this.eyes=[this.root.getObjectByName("l_eye"),this.root.getObjectByName("r_eye")]),i=n[0].getWorldPosition(new In).add(n[1].getWorldPosition(new In)).multiplyScalar(.5),s=i.clone().project(this.cam),o=this.stage.now.V/innerHeight,a=Math.abs(this.stage.now.t)>1.1,l=((s.x+1)/2*innerWidth-t)*-o,c=((1-s.y)/2*innerHeight-e)*o,f=l>0?"left":"right",u=Math.abs(l),h=(d,g)=>({kind:d,area:g,side:f});if(c>.03&&c<.21&&u<.12)return h("headpat","head");if(a){if(u<.1&&c>-.12&&c<=.03)return h("headpat","head")}else{if(u<.016&&c<-.018&&c>-.052)return h("noseboop","nose");if(u<.03&&c<=-.052&&c>-.082)return h("lips","mouth");if(u<.035&&c<=-.082&&c>-.125)return h("chinrub","chin");if(u>.012&&u<.055&&c<=.022&&c>-.016)return h("eyepoke","eye-"+f);if(u>.016&&u<.075&&c<=-.012&&c>-.1)return h("cheekpoke","cheek-"+f);if(u>=.06&&u<.1&&c<.03&&c>-.06)return h("earpoke","ear-"+f)}return c<=-.1&&u<(c<-.75?.2:.24)&&i.y+c>0?h("body","body"):h("tap","background")}show(t){this.off&&(clearTimeout(this.off),this.off=0),!(!this.canvas&&(this.mount(t),!this.canvas))&&this.hidden&&(this.hidden=!1,this.canvas.style.display="block",this.note&&(this.note.hidden=this.ready),this.start())}hide(){!this.canvas||this.hidden||(this.hidden=!0,this.canvas.style.display="none",this.note.hidden=!0,cancelAnimationFrame(this.raf),this.off=setTimeout(()=>this.free(),5e3))}start(){cancelAnimationFrame(this.raf),this.last=0,this.raf=requestAnimationFrame(this.loop)}free(){if(!(!this.hidden||!this.canvas)){this.run=(this.run||0)+1,this.ready=!1,this.watch?.disconnect(),this.tone?.dispose(),this.scene?.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of Object.values(t.material))e?.isTexture&&e.dispose();t.material.dispose()}}),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.canvas.remove(),this.note.remove();for(let t of["renderer","canvas","scene","tone","root","moves","nodes","contact","springs","face","wr","spots","note","key","eyes","closet"])this[t]=null;this.stage.leave(),this.stage.s=null}}mount(t){let e=this.canvas=document.createElement("canvas");e.id="momo3d",e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;",t.insertBefore(e,t.firstChild),e.addEventListener("webglcontextlost",()=>{if(this.canvas!==e)return;let a=Date.now();if(this.lost=(this.lost||[]).filter(l=>a-l<6e4).concat(a),this.lost.length>2)return this.fail("The phone stopped her graphics three times in a minute. Close a few apps, then pick her again.");cancelAnimationFrame(this.raf),this.hidden=!0,this.free()});let n=this.note=document.createElement("div");if(n.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:600 17px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.86);",n.textContent="Momo is getting ready",n.hidden=!0,t.insertBefore(n,e.nextSibling),!document.getElementById("momo3d-css")){let a=document.createElement("style");a.id="momo3d-css",a.textContent=`[data-style="${au}"] #art,[data-style="${au}"] #photo{visibility:hidden!important} #momo3d~[hidden]{display:none!important}`,document.head.appendChild(a)}let i=bo[this.look]||bo.studio;t.style.background=`linear-gradient(${i.bg[0]},${i.bg[1]})`;try{this.renderer=new dl({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch(a){this.fail("The phone gives no 3D graphics here ("+(a&&a.message||a)+").");return}let s=this.renderer;s.outputColorSpace=Pe,s.shadowMap.enabled=!0,s.shadowMap.type=Xi,s.shadowMap.autoUpdate=!1,s.debug.onShaderError=(a,l,c,f)=>{let u=[a.getProgramInfoLog(l),a.getShaderInfoLog(c),a.getShaderInfoLog(f)].map(h=>(h||"").replace(/\0/g,"").trim()).filter(Boolean).join(" \xB7 ");console.error("Momo shader:",u),ge.trouble?.("A part of Momo can\u2019t be drawn: "+u.slice(0,220))},tp=s.extensions.has("WEBGL_compressed_texture_astc"),this.scene=new ls,this.cam=new Fe(24,1,.05,30);let o=this.run=(this.run||0)+1;this.load(o).catch(a=>{o===this.run&&this.fail(a&&a.say&&/\.$/.test(a.say)?a.say:"Momo couldn\u2019t load: "+String(a&&a.message||a).slice(0,220))})}fail(t){console.warn("Momo:",t),this.why=t,this.hide(),clearTimeout(this.off),this.off=0,this.free(),ge.fallback?.(au,t)}size(){let t=this.canvas,e=t?.clientWidth||innerWidth,n=t?.clientHeight||innerHeight,i=this.renderer;if(!i||!e||!n)return;i.setPixelRatio(Math.min([2,1.6,1.3][this.q.level],window.devicePixelRatio||1)),i.setSize(e,n,!1);let s=i.getDrawingBufferSize(new Jt);this.tone?.setSize(s.x,s.y),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}async file(t){let e=this.run;for(let n=0;;n++)try{return await this.fetched(t)}catch(i){if(i.last||n>2||e!==this.run||(this.note&&(this.note.textContent="Momo is getting ready. Trying again"),await new Promise(s=>setTimeout(s,[1500,4e3,8e3][n])),e!==this.run))throw i}}async fetched(t){let e=(o,a)=>Object.assign(new Error(o),{last:a,say:o}),n=await fetch(Av+t);if(n.status===401)throw e("This phone isn\u2019t paired with Moo. Pair it in Setup, then pick Momo again.",!0);if(n.status===404)throw e("Moo doesn\u2019t have Momo\u2019s file "+t+".",!0);if(n.status>=500)throw e("Moo\u2019s PC can\u2019t be reached just now ("+n.status+"). Pick Momo again when it is on.");if(!n.ok)throw e(t+": "+n.status);let i=+n.headers.get("content-length")||0,s;if(n.body&&i>5e6){let o=n.body.getReader(),a=new Uint8Array(i),l=0;for(;;){let{done:c,value:f}=await o.read();if(c)break;if(l+f.length>i)throw new Error(t+" size");a.set(f,l),l+=f.length;let u=Math.round(l/i*100);this.note&&u%5===0&&(this.note.textContent="Momo is getting ready, "+u+"%")}if(l<i)throw e(t+" stopped at "+Math.round(l/i*100)+"%");s=a}else s=new Uint8Array(await n.arrayBuffer());if(!s.length)throw e(t+" came empty");return s[0]!==31||s[1]!==139?s:typeof DecompressionStream>"u"?Nd(s):new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async model(t){let e=await this.file(t);return new gl().register(Dv).parseAsync(e.buffer.byteLength===e.length?e.buffer:e.slice().buffer,"")}async her(){let t=await this.model("momo.glb"),e=t.parser.json.extras,n=i=>t.parser.getDependency("bufferView",i);return[t.scene,await n(e.lut),await n(e.hdr)]}async load(t){let e=this.renderer,n=()=>t!==this.run,i=this.cfg=JSON.parse(new TextDecoder().decode(await this.file("momo.json")));if(n())return;let[s,o,a]=await this.her();if(n())return;this.root=s,this.tone=await Yd(e,o);let l=new _l().parse(a),c=new En(l.data,l.width,l.height,ze,l.type);Object.assign(c,{colorSpace:Re,minFilter:ae,magFilter:ae,flipY:!0,mapping:er,needsUpdate:!0});let f=new ur(e),u=this.scene;u.environment=f.fromEquirectangular(c).texture,f.dispose(),c.dispose();let h=i.light,d=E=>new In(E[0],E[2],-E[1]),g=d(h.key.at),x=d(h.key.loc),y=x.distanceTo(g),m=h.key.size/2,b=.85;u.environmentIntensity=h.hdri_strength*.3*b,u.environmentRotation.set(0,Math.PI+(h.hdri_turn||0)*Math.PI/180,0);let S=this.key=new Ei(new Xt().setRGB(...h.key.color,Re),h.key.power/(Math.PI*(y*y+m*m))*b);S.position.copy(x),S.target.position.copy(g),u.add(S,S.target),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:y-1.5,far:y+1.5}),S.shadow.camera.updateProjectionMatrix(),Object.assign(S.shadow,{radius:6.25,blurSamples:10,bias:-4e-4,normalBias:.003});let v=new xn;v.add(s),u.add(v),this.holder=v,Pl(s,i.cfg,u,{aniso:4});let M=this.face=new Il(s,i.cfg);this.names=M.names,M.update(),this.blushOn(s);let T=this.wr=new Ll({root:s,wardrobe:i.wardrobe,base:"",loader:{loadAsync:E=>this.model(E)},scene:u,look:{aniso:4}});if(T.coverLight(S,{size:1024}),s.traverse(E=>{E.isMesh&&/Legs/.test(E.material.name)&&(E.receiveShadow=!1)}),await T.wear(go.last(ge,i.wardrobe)).catch(()=>T.wear(i.wardrobe.default)),n())return;let C=this.contact=new Ji(s),p=this.nodes=new kl(s,C);C.dress(),p.dress(),this.springs=new Fl(s,Object.fromEntries(Object.entries(i.cfg.looks.jiggle||{}).filter(([E])=>!/pectoral|glute/.test(E))),{colliders:i.cfg.looks.colliders||[],contact:null});let _=this.moves=new Bl(s,i.moves,{face:M,contact:C,seed:Math.random()*1e9|0});_.mood="none",this.box={top:0,low:0},s.updateMatrixWorld(!0),this.tongue=["tongue02","tongue03","tongue04","tongue05"].map(E=>s.getObjectByName(E)).filter(Boolean).map(E=>[E,E.quaternion.clone()]);let A=s.getObjectByName("head");this.headBone=A,this.box.top=A.getWorldPosition(new In).y+.2,this.feet(),this.applyLook(),this.size(),this.frameNow(1,!0),this.closet=new go(this,ge),this.watch=new ResizeObserver(()=>this.size()),this.watch.observe(this.canvas);for(let E=0;E<3;E++)this.pose(1/60,performance.now());e.shadowMap.needsUpdate=!0,e.compileAsync&&await e.compileAsync(u,this.cam).catch(()=>{}),!n()&&(this.draw(1/60),s.traverse(E=>{for(let R of Object.values(E.geometry?.morphAttributes||{}))for(let I of R)I.isBufferAttribute&&(I.array=new I.array.constructor(0))}),this.lips.start(E=>this.fetched(E)),this.ready=!0,this.note.hidden=!0,document.getElementById("face").style.background="",ge.tell?.())}blushOn(t){let e=null;t.traverse(S=>{S.isMesh&&S.material.name==="phone_Head"&&(e=S)});let n=t.getObjectByName("l_eye"),i=t.getObjectByName("r_eye");if(this.blush={value:new Jt(0,0)},!e||!n||!i)return;t.updateMatrixWorld(!0);let s=e.geometry.attributes.position,o=e.geometry.attributes.uv,a=n.getWorldPosition(new In),l=i.getWorldPosition(new In),c=new In,f=a.clone().add(l).multiplyScalar(.5),u=(S,v,M)=>{let T=-1,C=-1;for(let p=0;p<s.count;p++)c.fromBufferAttribute(s,p).applyMatrix4(e.matrixWorld),Math.hypot(c.x-S,c.y-v)<.004&&c.z>C&&p!==M&&(C=c.z,T=p);return T},h=(S,v)=>{let M=u(S,v),T=u(S,v-.012,M),C=u(S*.86,v,M);if(M<0||T<0||C<0)return null;let p=new Jt(o.getX(M),o.getY(M));return[p,Math.hypot(o.getX(T)-p.x,o.getY(T)-p.y)/.012]},d=h(a.x*1.22,a.y-.036),g=h(l.x*1.22,l.y-.036),x=h(f.x+.001,f.y-.042);if(!d||!g||!x)return;let y=S=>S.toFixed(5),m=(S,v,M)=>`exp( - dot( ( vMapUv - vec2( ${y(S[0].x)}, ${y(S[0].y)} ) ) / vec2( ${y(S[1]*v)}, ${y(S[1]*M)} ), ( vMapUv - vec2( ${y(S[0].x)}, ${y(S[0].y)} ) ) / vec2( ${y(S[1]*v)}, ${y(S[1]*M)} ) ) )`,b=this.blush;bn(e.material,"momo-blush",S=>{S.uniforms.momoBlush=b,S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 momoBlush;`).replace("#include <map_fragment>",`#include <map_fragment>
 { float k = ( ${m(d,.022,.017)} + ${m(g,.022,.017)} ) * momoBlush.x + ${m(x,.012,.011)} * momoBlush.y; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.60, 0.62 ), clamp( k, 0.0, 1.0 ) ); }`)})}feet(){let t=new vi(1,1).rotateX(-Math.PI/2),e=this.root;this.spots=["l_foot","r_foot"].map(i=>{let s=new Ae(t,new We({transparent:!0,depthWrite:!1,uniforms:{k:{value:.6}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec2 v; uniform float k; void main() { float d = 1.0 - clamp( length( v ), 0.0, 1.0 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, k * d * d * ( 3.0 - 2.0 * d ) ); }"}));return s.scale.set(.46,1,.62),s.position.y=.002,s.renderOrder=-5,this.scene.add(s),[s,e.getObjectByName(i)]}).filter(([,i])=>i);let n=new In;this.spots.forEach(([,i],s)=>{this.spots[s].push(i.getWorldPosition(n).y)})}feetNow(){let t=this.tmp||(this.tmp=new In);for(let[e,n,i]of this.spots||[])n.getWorldPosition(t),e.position.x=t.x,e.position.z=t.z+.06,e.material.uniforms.k.value=.72*he(1-(t.y-i)/.12,.15,1)}applyLook(){let t=bo[this.look]||bo.studio;this.tone?.exposure(Math.pow(2,this.cfg?.light?.exposure||0)*t.exp*this.bright).tint(...t.tint).background(new Xt(t.bg[0]),new Xt(t.bg[1]))}frameNow(t=1/60,e=!1){this.stage.frame(this.cam,this.headBone.getWorldPosition(this.hp||(this.hp=new In)),this.box.top,t,e)}light(t,e){bo[t]&&(this.look=t,ge.set("kosmos.momo.look",t)),e&&(this.bright=he(+e||1,.6,1.5),ge.set("kosmos.momo.bright",this.bright)),this.applyLook()}loop(t){if(this.raf=requestAnimationFrame(this.loop),this.hidden||document.hidden||!this.ready||this.q.level===2&&this.last&&t-this.last<30)return;let e=this.last?(t-this.last)/1e3:1/60;this.last=t;let n=Math.min(.05,e);try{this.pose(n,t),this.draw(n)}catch(i){this.fail("drawing stopped ("+(i&&i.message||i)+")");return}this.pace(e)}draw(t){this.frameNow(t),this.feetNow(),this.step++%2===0&&(this.renderer.shadowMap.needsUpdate=!0),this.tone.render(this.scene,this.cam)}pace(t){let e=this.q;if(e.done||t>.25||(e.sum+=t,++e.n<150))return;let n=e.sum/e.n*1e3;if(e.sum=e.n=0,this.ms=n,e.was&&n>e.was*.9){e.level=Math.max(0,e.level-1),e.done=!0,this.size();return}n>23&&e.level<2?(e.was=e.level===1?0:n,e.level++,this.size(),e.level===2&&(e.done=!0)):e.was=0}pose(t,e){let n=this.feel,i=this.moves;n.tick(t,e,ge.playing,this.lips);let s=this.talk,o=document.body.classList.contains("quiet"),a=!!this.stage.room;s.tick(e,t,{F:n,M:i,audio:ge.playing,state:document.getElementById("face")?.dataset.state,quiet:o||a,lips:this.lips}),a&&(i.auto=!1,this.closet?.tick(e));let l={},c={jaw:0,down:0,up:0,pitch:0,turn:0,tilt:0},f=[0,0,0],u=0,h=(B,j)=>{if(j)for(let at in B)at in c?c[at]+=B[at]*j:l[at]=(l[at]||0)+B[at]*j},d=n.x,g=i.busy&&i.em.e.face.length?.5:1,x=B=>Math.min(1.05,.42+B*.9),y=1+.18*gr(he((e-n.tc-250)/1300,0,1),.25,.65),m=ge.playing&&!ge.playing.paused?this.lips.read(ge.playing):null,b=this.en=(this.en||0)+((m?he(m.loud[Math.min(m.T-1,Math.max(0,Math.round((ge.playing.currentTime||0)*100)))]*9,0,1):.55)-(this.en||0))*(1-Math.exp(-t/.28));h(Cv[n.e],n.w*x(d)*g*y*(.86+.26*b));let S=!!ge.playing&&!ge.playing.paused&&!ge.playing.ended,v=this.vary||(this.vary={e:"",i:-1,n:-1,t:0,on:[]}),M=Iv[n.e]||[];if(n.e!==v.e||S&&n.seg?.tr&&n.seg.i!==v.i&&e-v.t>1100||e-v.t>(S?4600:7500)){let B=M.map((j,at)=>at).filter(j=>n.e!==v.e||j!==v.n);v.n=B.length?B[Math.floor(Math.random()*B.length)]:-1,v.e=n.e,v.i=n.seg?.i??-1,v.t=e,v.n>=0&&!v.on.some(j=>j.k===M[v.n])&&v.on.push({k:M[v.n],w:0})}for(let B of v.on)B.w+=((B.k===M[v.n]?1:0)-B.w)*(1-Math.exp(-t/.24)),h(B.k,B.w*x(d)*g*(o?.5:1));v.on=v.on.filter(B=>B.w>.004||B.k===M[v.n]);let T=(B,j)=>Math.sin(e*B+j)*.6+Math.sin(e*B*2.3+j*3)*.4,C=S?1:.55;h({browInnerUp:.07*T(.0011,1),browOuterUpLeft:.08*T(9e-4,2),browOuterUpRight:.08*T(83e-5,5),mouthSmileLeft:.06*T(7e-4,3),mouthSmileRight:.06*T(76e-5,7),cheekSquint:.05*T(6e-4,4)},C);let p=n.w*(nu[n.e]??1)+(1-n.w)*(nu[n.from]??1),_=(B,j)=>{let at=qd[B];at&&(f[1]+=at[0]*j,f[2]+=at[1]*j)};_(n.e,n.w*d*1.6),n.from!==n.e&&_(n.from,(1-n.w)*d*1.6);for(let B of n.acc){let j=(e-B.t0)/B.dur,at=Qd[B.name],pt=B.peak||1;if(at){let z=B.dur/1e3;h(at[0],pt*g*gr(j,Math.min(.45,at[1]/z),Math.min(.5,at[2]/z)))}let st=Xd[B.name]?.(j,pt);if(st){let z=gr(j,.1,.3);if(st.h)for(let mt=0;mt<3;mt++)f[mt]+=st.h[mt]*z;u+=(st.c||0)*z}}let A=this.lip,E=e-this.voice.at<160,R=E?this.voice.v:0,I=he((R-.05)*.5,0,.3),P=E?ri((this.voice.round-.5)/.45)*.85:0,D=(B,j,at)=>B+(j-B)*(1-Math.exp(-t/at));R>A.peak+.06?(A.rise||(A.rise=!0,A.want=Math.random()*2-1),A.peak=R):R<A.peak-.08&&(A.rise=!1,A.peak=R),A.j=D(A.j,I,I>A.j?.035:.06),A.r=D(A.r,P,.07),A.h=D(A.h,E&&this.voice.hum?1:0,.04),A.w=D(A.w,E?A.want:0,.07);let U=this.lips.at(ge.playing,e,t),k=U?U.on:0,K=U?U.on*U.talk:0,O=1-k,G=U?U.shut*k:0,V=U?U.tuck*k:0,rt=A.j*O,lt=A.r,Mt=he((rt+(U?U.jaw*k:0))/.3,0,1),Tt=he(rt/.05,0,1),Rt=A.h*O,tt=Math.max(0,A.w)*(1-lt),$=Math.max(0,-A.w),gt=he((rt+(U?U.beat*k:0))/.3,0,1),St=1-Math.max(G,V*.7),At=U?he((U.puc+U.fun)*1.3,0,1)*k:0;for(let B in l)Pv.test(B)?l[B]*=(1-.7*he(rt/.14,0,1))*(1-.85*K)*St:/^mouth(Smile|Dimple)|^momoSmile/.test(B)&&(l[B]*=(1-.38*Mt)*(1-.25*K)*(1-.55*At)*(/Wide/.test(B)?St:1));if(c.jaw*=(1-Tt)*(1-K),U){let B=U.jaw*k*(1-.3*V)+c.jaw;c.jaw=0,l.mouthLowerDown=(l.mouthLowerDown||0)*(1-K),h({jawOpen:B,mouthClose:B*Math.max(G,.75*V),mouthLowerDown:U.low*k*St*(1-V),mouthUpperUp:U.up*k*St+.24*V,mouthStretch:U.wide*.8*k*(1-.6*G),mouthFunnel:U.fun*k*St,mouthPucker:U.puc*k*(1-.35*G),mouthPress:.2*G,mouthRollLower:.09*G+.5*V,mouthRollUpper:.07*G,tongueOut:U.out*.36*k},1)}let it=U?U.tip*k:0;if(it>0||this.tipped){this.tipped=it>0;for(let[B,[j,at]]of this.tongue.entries())j.quaternion.copy(at).multiply(this.tq.setFromAxisAngle(this.tx,Lv[B]*it))}h({jawOpen:rt*(1-.35*lt)*(1-Rt)+c.jaw,mouthLowerDown:(.03+.1*Mt)*Tt*(1-.7*lt),mouthUpperUp:(.06+.16*Mt)*Tt*(1-.7*lt),mouthStretch:.26*tt*Tt,mouthFunnel:(.46*lt+.1*$)*Tt,mouthPucker:(.5*lt+.12*$)*Tt,mouthPress:.4*Rt,mouthRollLower:.22*Rt,mouthClose:0},1);let q=e/1e3;f[0]+=-2.2*(rt+(U?U.beat*k:0))*p*2+(E?1.1*Math.sin(q*2.1)*gt*p:0),f[1]+=1.6*Math.sin(q*1.3)*gt,f[2]+=1.1*Math.sin(q*.9+1)*gt,E&&(l.browInnerUp=(l.browInnerUp||0)+.16*he((R-.5)*2,0,1)),h(s.face,1);for(let B=0;B<3;B++)f[B]+=s.head[B];if(s.state==="listening"&&h({browInnerUp:.16,browOuterUp:.16,mouthSmile:.14,eyeWide:.06},he((e-s.since)/700,0,1)),this.lids){let B=(e-this.lids.t0)/this.lids.dur;B>1?this.lids=null:h({eyeBlink:this.lids.k,cheekSquint:.3*this.lids.k},gr(B,.22,.4))}if(this.touchKick){let B=this.touchKick,j=(e-B.t0)/900;if(j>1)this.touchKick=null;else{let at=gr(j,.2,.5)*B.k;f[2]+=6*B.side*at,f[1]+=3*B.side*at,f[0]-=5*B.up*at}}f[0]+=c.pitch,f[1]+=c.turn,f[2]+=c.tilt,this.H=(this.H||[0,0,0]).map((B,j)=>D(B,f[j],.075)),this.P=D(this.P||0,s.push||0,.12);let ot={};for(let B in l)for(let j of this.keys(B))ot[j]=(ot[j]||0)+l[B];for(let B in ot){let j=Nv[B.replace(/(Left|Right)$/,"")]??1,at=ot[B]/j;ot[B]=j*Math.max(0,at<.86?at:1-.14*Math.exp(-(at-.86)/.3))}let F=this.eye||(this.eye=new In),H=this.glance&&e<this.glance.until?this.glance:s.gaze?{x:s.gaze[0],y:s.gaze[1]}:null;i.extraFace=ot,i.talk=Math.max(he(rt/.08,0,1)*.8,K*.95),i.shoes=this.wr.shoePose||{},i.eye=this.cam.getWorldPosition(F),i.look=[H?H.x:0,(H?H.y:0)-c.down+c.up],i.energy=(.85+.4*Te[n.e][1])*(o?.6:1),i.extraTurn={neck1:this.H.map(B=>B*.25),neck2:this.H.map(B=>B*.25),head:this.H.map(B=>B*.5),spine4:[-.5*u+s.lean*.6+1.5*this.P,this.H[1]*.12,this.H[2]*.14],spine3:[s.lean*.4+.8*this.P,this.H[1]*.08,0]},i.update(t);let W=n.body;this.blush.value.set(he(W.blush*.75+W.flush*.4+(n.e==="shy"||n.e==="love"?.12*d:0),0,.8),he(W.redness*.5,0,.5)),this.holder.updateMatrixWorld(!0),this.springs.update(t),this.nodes.update(t),this.face.update()}keys(t){let e=this.kn||(this.kn=new Map),n=e.get(t);return n||(n=this.names.has(t)?[t]:this.names.has(t+"Left")?[t+"Left",t+"Right"]:[],e.set(t,n),n.length||console.warn("Momo: no face key",t)),n}};ge.momo3d||(ge.momo3d=new lu);var zS=ge.momo3d;export{zS as default};
